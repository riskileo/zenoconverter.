'use strict';
require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const dns = require('dns').promises;
const https = require('https');
const net = require('net');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const { execFile } = require('child_process');
const ffmpegPath = require('ffmpeg-static');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const { Transform } = require('stream');
const { pipeline } = require('stream/promises');

const app = express();
app.set('trust proxy', 1);
app.use(compression());
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));
const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'database.json');
const LEGACY_DATA_FILE = path.join(ROOT, 'data.json');
const UPLOAD_DIR = path.join(ROOT, 'uploads');
const IMPORT_DIR = path.join(DATA_DIR, 'import-staging');
const ASSET_DIR = path.join(ROOT, 'assets');
const MAX_IMPORT_BYTES = 50 * 1024 * 1024;
const MAX_IMPORT_DURATION_SECONDS = 15 * 60;
const IMPORT_PREVIEW_TTL_MS = 10 * 60 * 1000;
const importPreviewRateLimit = rateLimit({ windowMs: 60_000, limit: 8, standardHeaders: true, legacyHeaders: false });
const importProcessRateLimit = rateLimit({ windowMs: 60_000, limit: 8, standardHeaders: true, legacyHeaders: false });
const DEFAULT_DISCORD_ADMIN_URL = 'https://discord.com/users/1565417358716043384';
const DISCORD_REDIRECT_URI = process.env.DISCORD_REDIRECT_URI || 'https://zenowebsite.kdns.fr/auth/discord/callback';
const DISCORD_STATE_COOKIE = 'zeno_discord_state';
const SESSION_COOKIE = 'zeno_session';
const SESSION_SECRET = process.env.JWT_SECRET || crypto.randomBytes(64).toString('hex');
const revokedAdminTokens = new Map();
const pendingAudioImports = new Map();
const VALID_PLANS = ['FREE', 'MONTHLY', 'LIFETIME'];
const PAID_QUOTA_PLANS = { STARTER: 25, PRO: 100 };
function jakartaDay(){ return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()); }
function hasUnlimitedPlan(user){ return user.plan==='LIFETIME' || (user.plan==='MONTHLY' && Number(user.planExpiresAt||0)>Date.now()); }
function resetDailyIfNeeded(user){ const today=jakartaDay(); if(user.dailyQuotaDate!==today){user.dailyQuotaDate=today;user.dailyUsed=0;} }
function dailyAllowance(user){ return 3 + (user.discordGuildMember===true?3:0); }
function quotaSnapshot(user){ resetDailyIfNeeded(user); const dailyLimit=dailyAllowance(user); const dailyRemaining=Math.max(0,dailyLimit-(Number(user.dailyUsed)||0)); const paidRemaining=Math.max(0,Number(user.paidQuota)||0); const unlimited=hasUnlimitedPlan(user); return {dailyLimit,dailyUsed:Number(user.dailyUsed)||0,dailyRemaining,paidRemaining,unlimited,limit:unlimited?'Unlimited':dailyLimit+paidRemaining,remaining:unlimited?'Unlimited':dailyRemaining+paidRemaining}; }
function canUseQuota(user,count=1){const q=quotaSnapshot(user);return q.unlimited||q.dailyRemaining+q.paidRemaining>=count;}
function consumeQuota(user,count){const q=quotaSnapshot(user);if(q.unlimited)return;if(count>q.dailyRemaining+q.paidRemaining)throw new Error('Kuota tidak mencukupi.');const fromDaily=Math.min(count,q.dailyRemaining);user.dailyUsed=(Number(user.dailyUsed)||0)+fromDaily;user.paidQuota=Math.max(0,(Number(user.paidQuota)||0)-(count-fromDaily));}
const VALID_USER_STATUSES = ['ACTIVE', 'SUSPENDED'];
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
fs.mkdirSync(IMPORT_DIR, { recursive: true });
fs.mkdirSync(ASSET_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });
for (const name of fs.readdirSync(IMPORT_DIR)) {
 if (/^import_[a-z0-9_-]+\.source$/i.test(name)) fs.unlinkSync(path.join(IMPORT_DIR, name));
}
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/api/', rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: true, legacyHeaders: false }));
app.use('/data', (req,res)=>res.sendStatus(404));
app.use('/data.json', (req,res)=>res.sendStatus(404));
app.use(express.static(ROOT, { index: false }));

function getDiscordAdminUrl(){ return process.env.DISCORD_ADMIN_URL || DEFAULT_DISCORD_ADMIN_URL; }
function getPaymentConfig(db){ return { discordAdminUrl:getDiscordAdminUrl() }; }
const freshData = () => ({ plans:{ monthly:{price:'Rp 125.000',originalPrice:'Rp 250.000',discount:'50%',period:'/bulan'}, lifetime:{price:'Rp 500.000',originalPrice:'Rp 1.500.000',discount:'67%',period:'sekali bayar'} }, paymentConfig:{discordAdminUrl:getDiscordAdminUrl()}, orders:[], users:[], history:[], reviews:[], notifications:[], webhookUrl:'', audioProcessed:0 });
function normalizeUser(user){
 const status=VALID_USER_STATUSES.includes(user.status)?user.status:(user.active===false?'SUSPENDED':'ACTIVE');
 const username=String(user.username||user.name||'Discord User');
 const globalName=String(user.globalName||user.name||username);
 return {...user,discordId:String(user.discordId||''),username,globalName,name:globalName,avatarUrl:String(user.avatarUrl||''),email:String(user.email||''),plan:VALID_PLANS.includes(user.plan)?user.plan:'FREE',status,active:status==='ACTIVE',badgePlan:String(user.badgePlan||''),audioProcessed:Number(user.audioProcessed)||0,paidQuota:Math.max(0,Number(user.paidQuota)||0),dailyUsed:Number(user.dailyUsed)||0,dailyQuotaDate:String(user.dailyQuotaDate||''),discordGuildMember:user.discordGuildMember===true,planExpiresAt:Number(user.planExpiresAt)||0};
}
function readDb(){
 const source=fs.existsSync(DATA_FILE)?DATA_FILE:(fs.existsSync(LEGACY_DATA_FILE)?LEGACY_DATA_FILE:null);
 const stored=source?JSON.parse(fs.readFileSync(source,'utf8')):freshData();
 const db={...freshData(),...stored};
 db.users=Array.isArray(db.users)?db.users.map(normalizeUser):[];
 if(source!==DATA_FILE)writeDb(db);
 return db;
}
function writeDb(db){ const tmp=DATA_FILE+'.tmp'; fs.writeFileSync(tmp, JSON.stringify(db,null,2)); fs.renameSync(tmp,DATA_FILE); }
function id(prefix='id'){ return `${prefix}_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`; }
function getCookie(req,name){
 const cookie=(req.headers.cookie||'').split(';').map((part)=>part.trim()).find((part)=>part.startsWith(`${name}=`));
 if(!cookie)return '';
 try{return decodeURIComponent(cookie.slice(name.length+1));}catch{return '';}
}
function setCookie(req,res,name,value,maxAge){
 const forwardedProto=String(req.headers['x-forwarded-proto']||'').split(',')[0].trim().toLowerCase();
 const isSecure=process.env.NODE_ENV==='production'||req.secure||forwardedProto==='https';
 res.cookie(name,value,{
  maxAge:maxAge*1000,
  httpOnly:true,
  sameSite:'lax',
  secure:isSecure,
  path:'/'
 });
}
function clearCookie(req,res,name){ res.clearCookie(name,{path:'/'}); }
function getSessionUser(req){
 let token=getCookie(req,SESSION_COOKIE);
 if(!token){
  const authHeader=req.get('Authorization');
  if(authHeader?.startsWith('Bearer ')) token=authHeader.slice(7);
 }
 if(!token)return null;
 let payload;
 try{payload=jwt.verify(token,SESSION_SECRET);}catch(error){
  if(error instanceof jwt.JsonWebTokenError||error instanceof jwt.NotBeforeError)return null;
  throw error;
 }
 if(payload.type!=='discord_user'||typeof payload.sub!=='string')return null;
 const user=readDb().users.find((item)=>item.discordId===payload.sub);
 return user||null;
}
function publicDiscordUser(user){
 const quota=quotaSnapshot(user);
 return {discordId:user.discordId,username:user.username,globalName:user.globalName,avatarUrl:user.avatarUrl,email:user.email,plan:hasUnlimitedPlan(user)?user.plan:(user.plan==='MONTHLY'?'FREE':user.plan),status:user.status,signedIn:true,discordGuildMember:user.discordGuildMember===true,badgePlan:user.badgePlan||'',quota:{...quota,display:quota.unlimited?'Unlimited':`${quota.remaining} remaining`}};
}
function requireUser(req,res,next){
 const user=getSessionUser(req);
 if(!user)return res.status(401).json({error:'Silakan login dengan Discord terlebih dahulu.'});
 if(user.status!=='ACTIVE')return res.status(403).json({error:'Akun Discord ini sedang ditangguhkan.'});
 req.user=user;
 next();
}
function asyncRoute(handler){ return (req,res,next)=>Promise.resolve(handler(req,res,next)).catch(next); }
function adminAuth(req,res,next){
 const token=req.get('x-admin-token');
 try{
  const payload=jwt.verify(token,process.env.JWT_SECRET||'unsafe-development-secret-change-me');
  const now=Date.now();
  for(const [revokedToken,expiresAt] of revokedAdminTokens){if(expiresAt<=now)revokedAdminTokens.delete(revokedToken);}
  if(payload.role!=='admin'||revokedAdminTokens.has(token))throw new Error('role');
  req.adminToken=token;
  req.adminTokenExpiresAt=Number(payload.exp)*1000;
  next();
 }catch{
  res.status(401).json({ok:false,error:'Sesi admin tidak valid. Silakan login kembali.'});
 }
}
function sendWebhook(message){ const db=readDb(); const url=process.env.DISCORD_WEBHOOK_URL || db.webhookUrl; if(!url) return Promise.resolve(false); return fetch(url,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({embeds:[{title:'ZENO Converter',description:String(message).slice(0,4000),color:0x84ff00,timestamp:new Date().toISOString()}]})}).then(r=>r.ok).catch(()=>false); }

app.get('/health',(req,res)=>res.json({ok:true,service:'ZENO Converter',time:new Date().toISOString()}));
app.get('/',(req,res)=>res.sendFile(path.join(ROOT,'index.html')));
app.get('/admin',(req,res)=>res.sendFile(path.join(ROOT,'index.html')));
app.get('/api/config',(req,res)=>res.json({discordAdminUrl:getDiscordAdminUrl()}));
app.get('/api/roblox/config',(req,res)=>{
 const creatorId=String(process.env.ROBLOX_CREATOR_USER_ID||'').trim();
 const apiKeyConfigured=Boolean(String(process.env.ROBLOX_OPEN_CLOUD_KEY||'').trim());
 const creatorIdConfigured=/^\d+$/.test(creatorId);
 res.json({apiKeyConfigured,creatorIdConfigured,configured:apiKeyConfigured&&creatorIdConfigured,creatorId:creatorIdConfigured?creatorId:'',creatorType:'User'});
});
app.get('/auth/discord',(req,res)=>{
 if(!process.env.DISCORD_CLIENT_ID||!process.env.DISCORD_CLIENT_SECRET)return res.status(503).send('Discord OAuth is not configured. Set DISCORD_CLIENT_ID and DISCORD_CLIENT_SECRET in .env.');
 const state=jwt.sign({type:'oauth_state'},SESSION_SECRET,{expiresIn:'10m'});
 setCookie(req,res,DISCORD_STATE_COOKIE,state,600);
 const authorizationUrl=new URL('https://discord.com/api/oauth2/authorize');
 authorizationUrl.search=new URLSearchParams({client_id:process.env.DISCORD_CLIENT_ID,redirect_uri:DISCORD_REDIRECT_URI,response_type:'code',scope:'identify email guilds',state}).toString();
 res.redirect(authorizationUrl.toString());
});
app.get('/auth/discord/callback',asyncRoute(async(req,res)=>{
 const state=getCookie(req,DISCORD_STATE_COOKIE);
 clearCookie(req,res,DISCORD_STATE_COOKIE);
 if(req.query.error)return res.redirect('/?discord_error=access_denied');
 if(!process.env.DISCORD_CLIENT_ID||!process.env.DISCORD_CLIENT_SECRET)return res.status(503).send('Discord OAuth is not configured.');
 if(!req.query.code||!req.query.state||!((()=>{try{return jwt.verify(String(req.query.state),SESSION_SECRET).type==='oauth_state'}catch{return false}})()))return res.status(400).send('Discord OAuth state validation failed.');

 let tokenResponse;
 try{
  tokenResponse=await fetch('https://discord.com/api/oauth2/token',{
   method:'POST',
   headers:{'content-type':'application/x-www-form-urlencoded'},
   body:new URLSearchParams({client_id:process.env.DISCORD_CLIENT_ID,client_secret:process.env.DISCORD_CLIENT_SECRET,grant_type:'authorization_code',code:String(req.query.code),redirect_uri:DISCORD_REDIRECT_URI}),
  });
 }catch{return res.status(502).send('Could not reach the Discord token service.');}
 let tokenData;
 try{tokenData=await tokenResponse.json();}catch{return res.status(502).send('Discord returned an invalid token response.');}
 if(!tokenResponse.ok||typeof tokenData.access_token!=='string')return res.status(502).send('Unable to exchange the Discord authorization code.');

 let profileResponse;
 try{profileResponse=await fetch('https://discord.com/api/users/@me',{headers:{authorization:`Bearer ${tokenData.access_token}`}});
 }catch{return res.status(502).send('Could not reach the Discord profile service.');}
 let profile;
 try{profile=await profileResponse.json();}catch{return res.status(502).send('Discord returned an invalid profile response.');}
 if(!profileResponse.ok||typeof profile.id!=='string'||!/^\d+$/.test(profile.id)||typeof profile.username!=='string')return res.status(502).send('Unable to retrieve the Discord profile.');

 let discordGuildMember=false;
 const guildId=String(process.env.DISCORD_GUILD_ID||'').trim();
 if(guildId){
  try{
   const guildResponse=await fetch('https://discord.com/api/users/@me/guilds',{headers:{authorization:`Bearer ${tokenData.access_token}`}});
   if(guildResponse.ok){const guilds=await guildResponse.json();discordGuildMember=Array.isArray(guilds)&&guilds.some(g=>String(g.id)===guildId);}
  }catch(error){console.error('Discord guild membership check failed:',error.message);}
 }

 const db=readDb();
 const email=typeof profile.email==='string'?profile.email:'';
 const userIndex=db.users.findIndex((user)=>user.discordId===profile.id||(profile.verified===true&&email&&user.email.toLowerCase()===email.toLowerCase()));
 const existing=userIndex>=0?db.users[userIndex]:null;
 const firstDiscordLogin=!existing?.discordId;
 const defaultAvatarIndex=profile.discriminator&&profile.discriminator!=='0'
  ?Number(profile.discriminator)%5
  :Number((BigInt(profile.id)>>22n)%6n);
 const avatarUrl=typeof profile.avatar==='string'
  ?`https://cdn.discordapp.com/avatars/${encodeURIComponent(profile.id)}/${encodeURIComponent(profile.avatar)}.${profile.avatar.startsWith('a_')?'gif':'png'}?size=128`
  :`https://cdn.discordapp.com/embed/avatars/${defaultAvatarIndex}.png`;
 const user=normalizeUser({
  ...existing,
  discordId:profile.id,
  username:profile.username,
  globalName:profile.global_name||profile.username,
  name:profile.global_name||profile.username,
  avatarUrl,
  email:email||existing?.email||'',
  discordGuildMember,
  plan:existing?.plan||'FREE',
  status:existing?.status||(existing?.active===false?'SUSPENDED':'ACTIVE'),
 });
 if(userIndex>=0)db.users[userIndex]=user;
 else db.users.unshift(user);
 writeDb(db);
 if(firstDiscordLogin)sendWebhook(`User baru login via Discord: ${user.globalName} (${user.discordId})`);
 const sessionToken=jwt.sign({sub:user.discordId,type:'discord_user'},SESSION_SECRET,{expiresIn:'7d'});
 setCookie(req,res,SESSION_COOKIE,sessionToken,7*24*60*60);
 res.redirect(user.status==='SUSPENDED'?'/?account_suspended=1':`/?logged_in=1&token=${encodeURIComponent(sessionToken)}`);
}));
app.get('/api/me',(req,res)=>{
 const user=getSessionUser(req);
 res.json({user:user?{...publicDiscordUser(user),audioProcessed:readDb().audioProcessed}:null});
});
app.post('/api/logout',(req,res)=>{
 clearCookie(req,res,SESSION_COOKIE);
 clearCookie(req,res,DISCORD_STATE_COOKIE);
 res.json({ok:true});
});
app.get('/api/bootstrap',(req,res)=>{
 const d=readDb();
 const user=getSessionUser(req);
 res.json({plans:d.plans,paymentConfig:getPaymentConfig(d),notifications:d.notifications,history:d.history,reviews:d.reviews,user:user?{...publicDiscordUser(user),audioProcessed:d.audioProcessed}:{signedIn:false,name:'Zeno Creator',email:'',plan:'FREE',audioProcessed:d.audioProcessed},audioProcessed:d.audioProcessed});
});
app.get('/api/history',(req,res)=>res.json({items:readDb().history}));
app.delete('/api/history',(req,res)=>{const d=readDb();d.history=[];writeDb(d);res.json({ok:true});});
app.get('/api/reviews',(req,res)=>res.json({items:readDb().reviews}));
app.post('/api/reviews',requireUser,(req,res)=>{
 const rating=Math.max(1,Math.min(5,Number(req.body.rating)||0));
 const comment=String(req.body.comment||'').trim().slice(0,500);
 if(!rating||!comment)return res.status(400).json({error:'Rating dan komentar wajib diisi.'});
 const db=readDb();
 const review={id:id('rev'),author:req.user.globalName,username:req.user.username,globalName:req.user.globalName,discordId:req.user.discordId,avatarUrl:req.user.avatarUrl,email:req.user.email,badge:(hasUnlimitedPlan(req.user)?req.user.plan:(req.user.badgePlan||'FREE')),rating,comment};
 db.reviews.unshift(review);
 writeDb(db);
 sendWebhook(`Ulasan baru (${rating}/5) dari ${req.user.globalName}`);
 res.json({ok:true,items:db.reviews});
});
app.post('/api/orders',requireUser,(req,res)=>{
 const plan=String(req.body.plan||'').toUpperCase();
 if(!['STARTER','PRO','MONTHLY','LIFETIME'].includes(plan))return res.status(400).json({error:'Paket tidak valid.'});
 const db=readDb();
 const prices={STARTER:'Rp 15.000',PRO:'Rp 45.000',MONTHLY:'Rp 125.000',LIFETIME:'Rp 500.000'};
 const order={orderId:id('ORD'),plan,method:'QRIS',status:'WAITING VALIDATION',amountIdr:prices[plan],amount:prices[plan],discordId:req.user.discordId,username:req.user.username,globalName:req.user.globalName,avatarUrl:req.user.avatarUrl,email:req.user.email,createdAt:new Date().toISOString()};
 db.orders.unshift(order);writeDb(db);sendWebhook(`Order baru ${order.orderId}: ${plan} via QRIS`);
 res.json({order,paymentConfig:getPaymentConfig(db)});
});
app.get('/api/payments/status/:orderId',(req,res)=>{const order=readDb().orders.find(o=>o.orderId===req.params.orderId);if(!order)return res.status(404).json({error:'Order tidak ditemukan'});res.json({order});});
const audioUpload=multer({dest:UPLOAD_DIR,limits:{fileSize:(Number(process.env.MAX_UPLOAD_MB)||50)*1024*1024},fileFilter:(req,file,cb)=>{const ext=path.extname(file.originalname).toLowerCase();cb(null,['.mp3','.wav','.m4a','.ogg','.aac','.flac','.webm'].includes(ext));}});
function extractRobloxAssetId(payload){
 const explicit=payload?.assetId??payload?.response?.assetId??payload?.response?.asset?.assetId;
 if(explicit!==undefined&&/^\d+$/.test(String(explicit)))return String(explicit);
 for(const candidate of [payload?.path,payload?.response?.path]){
  const match=typeof candidate==='string'?candidate.match(/(?:^|\/)assets\/(\d+)(?:$|\/)/):null;
  if(match)return match[1];
 }
 return '';
}
function robloxApiError(payload,status){
 const messages=Array.isArray(payload?.errors)?payload.errors.map((item)=>item?.message||item?.code).filter(Boolean):[];
 const nestedError=payload?.error&&typeof payload.error==='object'?payload.error.message:'';
 const message=messages.join('; ')||payload?.message||(typeof payload?.error==='string'?payload.error:'')||nestedError||`Roblox Open Cloud returned HTTP ${status}.`;
 return String(message).slice(0,600);
}
async function readRobloxResponse(response){
 const text=await response.text();
 try{return text?JSON.parse(text):{};}catch{return {message:text.slice(0,600)};}
}
async function uploadAudioToRoblox(outputPath,displayName,speed,gain,apiKey,creatorId,creatorType){
 if(!apiKey)return {error:'Roblox Open Cloud API key is missing. Add one in the connection dialog or configure ROBLOX_OPEN_CLOUD_KEY in .env.'};
 if(!creatorId)return {error:'Roblox creator ID is missing. Enter a User ID or Group ID in the connection dialog.'};
 if(!/^\d+$/.test(creatorId))return {error:'Roblox creator ID must contain digits only.'};
 const stat=await fs.promises.stat(outputPath);
 if(stat.size>20*1024*1024)return {error:'Roblox Open Cloud audio uploads are limited to 20 MB. The converted file is still available to download.'};

 const request={
  assetType:'Audio',
  displayName:displayName.slice(0,50),
  description:`Processed by ZENO Converter · PlaybackSpeed ${speed}x · ${gain}`,
  creationContext:{creator:creatorType==='Group'?{groupId:creatorId}:{userId:creatorId}},
 };
 const form=new FormData();
 form.set('request',JSON.stringify(request));
 form.set('fileContent',new Blob([await fs.promises.readFile(outputPath)],{type:'audio/ogg'}),`${displayName}.ogg`);
 const apiUrl='https://apis.roblox.com/assets/v1/assets';
 let response;
 let payload;
 try{
  response=await fetch(apiUrl,{method:'POST',headers:{'x-api-key':apiKey},body:form,signal:AbortSignal.timeout(30000)});
  payload=await readRobloxResponse(response);
 }catch(error){
  return {error:`Could not reach Roblox Open Cloud: ${error.message||'request failed'}. The converted file is still available to download.`};
 }
 if(!response.ok)return {error:`Roblox upload failed (${response.status}): ${robloxApiError(payload,response.status)}`};

 let assetId=extractRobloxAssetId(payload);
 if(assetId)return {assetId:`rbxassetid://${assetId}`};

 const operationPath=typeof payload?.path==='string'?payload.path:(typeof payload?.operation?.path==='string'?payload.operation.path:(payload?.operationId?`operations/${payload.operationId}`:''));
 if(/^operations\/[A-Za-z0-9._-]+$/.test(operationPath)){
  const deadline=Date.now()+120000;
  while(Date.now()<deadline){
   await new Promise((resolve)=>setTimeout(resolve,1500));
   try{
    response=await fetch(`https://apis.roblox.com/assets/v1/${operationPath}`,{headers:{'x-api-key':apiKey},signal:AbortSignal.timeout(20000)});
    payload=await readRobloxResponse(response);
   }catch(error){
    return {error:`Could not check Roblox upload status: ${error.message||'request failed'}. The converted file is still available to download.`};
   }
   if(!response.ok)return {error:`Roblox upload status failed (${response.status}): ${robloxApiError(payload,response.status)}`};
   if(payload?.done){
    if(payload.error)return {error:`Roblox upload failed: ${robloxApiError(payload.error,response.status)}`};
    assetId=extractRobloxAssetId(payload);
    if(assetId)return {assetId:`rbxassetid://${assetId}`};
    return {error:'Roblox finished processing but did not return an asset ID. The converted file is still available to download.'};
   }
  }
  return {error:'Roblox accepted the upload but processing did not finish within 2 minutes. The converted file is still available to download.'};
 }
 return {error:'Roblox did not return an asset ID. Check the API key permissions and creator settings. The converted file is still available to download.'};
}
async function removeTempFile(filePath){
 try{await fs.promises.unlink(filePath);}catch(error){if(error.code!=='ENOENT')console.error('Could not remove temporary audio file:',error);}
}
function importHttpError(statusCode,message){
 const error=new Error(message);
 error.statusCode=statusCode;
 return error;
}
function isHostOrSubdomain(host,domain){return host===domain||host.endsWith(`.${domain}`);}
function normalizeImportUrl(rawUrl){
 let url;
 try{url=new URL(String(rawUrl||'').trim());}catch{throw importHttpError(400,'Masukkan URL audio yang valid.');}
 if(url.protocol!=='https:')throw importHttpError(400,'Gunakan link HTTPS untuk mengimpor audio.');
 if(url.username||url.password)throw importHttpError(400,'URL dengan username atau password tidak didukung.');
 if(url.port&&url.port!=='443')throw importHttpError(400,'Port khusus tidak didukung untuk link audio.');
 const host=url.hostname.toLowerCase().replace(/\.$/,'');
 const blockedDomains=['youtube.com','youtube-nocookie.com','youtu.be','spotify.com','spotify.link','soundcloud.com','snd.sc'];
 if(blockedDomains.some((domain)=>isHostOrSubdomain(host,domain))){
  throw importHttpError(400,'Link YouTube, Spotify, dan SoundCloud tidak didukung. Gunakan file yang Anda miliki atau link audio berizin.');
 }

 let source='Direct audio link';
 if(isHostOrSubdomain(host,'drive.google.com')||isHostOrSubdomain(host,'docs.google.com')){
  const fileId=url.pathname.match(/\/file\/d\/([A-Za-z0-9_-]+)/)?.[1]||url.searchParams.get('id');
  if(!fileId||!/^[A-Za-z0-9_-]+$/.test(fileId))throw importHttpError(400,'Link Google Drive harus mengarah ke satu file audio yang dapat diakses.');
  url=new URL('https://drive.google.com/uc');
  url.searchParams.set('export','download');
  url.searchParams.set('id',fileId);
  source='Google Drive';
 }else if(isHostOrSubdomain(host,'googleusercontent.com')||isHostOrSubdomain(host,'drive.usercontent.google.com')){
  source='Google Drive';
 }else if(isHostOrSubdomain(host,'dropbox.com')||isHostOrSubdomain(host,'dropboxusercontent.com')){
  source='Dropbox';
  if(isHostOrSubdomain(host,'dropbox.com'))url.searchParams.set('dl','1');
 }
 url.hash='';
 return {url,source};
}
function ipv6AddressBytes(address){
 let value=address.toLowerCase().split('%')[0];
 const dotted=value.match(/(\d{1,3}(?:\.\d{1,3}){3})$/);
 if(dotted){
  const octets=dotted[1].split('.').map(Number);
  if(octets.some((octet)=>octet>255))return null;
  const first=((octets[0]<<8)|octets[1]).toString(16);
  const second=((octets[2]<<8)|octets[3]).toString(16);
  value=value.slice(0,-dotted[1].length)+`${first}:${second}`;
 }
 const halves=value.split('::');
 if(halves.length>2)return null;
 const left=halves[0]?halves[0].split(':'):[];
 const right=halves.length===2&&halves[1]?halves[1].split(':'):[];
 const missing=8-left.length-right.length;
 if((halves.length===1&&missing!==0)||(halves.length===2&&missing<1))return null;
 const groups=left.concat(new Array(missing).fill('0'),right);
 if(groups.length!==8)return null;
 const bytes=[];
 for(const group of groups){
  const number=Number.parseInt(group||'0',16);
  if(!Number.isFinite(number)||number<0||number>0xffff)return null;
  bytes.push(number>>8,number&0xff);
 }
 return bytes;
}
function isPublicAddress(address){
 const family=net.isIP(address);
 if(family===4){
  const [a,b,c]=address.split('.').map(Number);
  if(a===0||a===10||a===127||a>=224)return false;
  if(a===100&&b>=64&&b<=127)return false;
  if(a===169&&b===254)return false;
  if(a===172&&b>=16&&b<=31)return false;
  if(a===192&&(b===168||(b===0&&(c===0||c===2))||(b===88&&c===99)))return false;
  if(a===198&&(b===18||b===19||(b===51&&c===100)))return false;
  if(a===203&&b===0&&c===113)return false;
  return true;
 }
 if(family!==6||address.includes('%'))return false;
 const bytes=ipv6AddressBytes(address);
 if(!bytes)return false;
 if(bytes.slice(0,10).every((byte)=>byte===0)&&bytes[10]===0xff&&bytes[11]===0xff)return false;
 if((bytes[0]&0xfe)===0xfc)return false;
 if(bytes[0]===0xfe&&(bytes[1]&0xc0)===0x80)return false;
 if(bytes[0]===0xff||(bytes[0]&0xe0)!==0x20)return false;
 if(bytes[0]===0x20&&bytes[1]===0x01){
  if(bytes[2]===0x0d&&bytes[3]===0xb8)return false;
  if(bytes[2]===0x00&&(bytes[3]===0x00||bytes[3]===0x02||(bytes[3]&0xf0)===0x10||(bytes[3]&0xf0)===0x20))return false;
 }
 if(bytes[0]===0x20&&bytes[1]===0x02)return false;
 if(bytes[0]===0x3f&&bytes[1]===0xff&&(bytes[2]&0xf0)===0x00)return false;
 return true;
}
async function resolvePublicAddress(host){
 const normalizedHost=host.replace(/^\[|\]$/g,'');
 let records;
 try{
  records=net.isIP(normalizedHost)
   ?[{address:normalizedHost,family:net.isIP(normalizedHost)}]
   :await dns.lookup(normalizedHost,{all:true,verbatim:true});
 }catch{
  throw importHttpError(502,'Domain link audio tidak dapat ditemukan.');
 }
 if(!records.length||records.some((record)=>!isPublicAddress(record.address))){
  throw importHttpError(400,'Link audio mengarah ke alamat jaringan privat atau tidak aman.');
 }
 return records[0];
}
async function getImportResponse(url,redirectCount=0,deadline=Date.now()+90_000){
 if(Date.now()>deadline)throw importHttpError(504,'Waktu pengambilan audio habis. Coba lagi.');
 if(url.protocol!=='https:'||url.username||url.password||(url.port&&url.port!=='443')){
  throw importHttpError(400,'Pengalihan link audio tidak aman atau tidak didukung.');
 }
 const host=url.hostname.toLowerCase().replace(/\.$/,'');
 const blockedDomains=['youtube.com','youtube-nocookie.com','youtu.be','spotify.com','spotify.link','soundcloud.com','snd.sc'];
 if(blockedDomains.some((domain)=>isHostOrSubdomain(host,domain))){
  throw importHttpError(400,'Link dari layanan streaming tidak didukung untuk konversi.');
 }
 const pinnedAddress=await resolvePublicAddress(host);
 return new Promise((resolve,reject)=>{
  let redirecting=false;
  const request=https.request(url,{
   method:'GET',
   headers:{'user-agent':'ZENO Converter audio importer','accept':'audio/*,application/octet-stream;q=0.9,*/*;q=0.1'},
   lookup:(_hostname,options,callback)=>{
    if(options?.all)return callback(null,[{address:pinnedAddress.address,family:pinnedAddress.family}]);
    callback(null,pinnedAddress.address,pinnedAddress.family);
   },
  },(response)=>{
   const status=response.statusCode||0;
   if([301,302,303,307,308].includes(status)){
    redirecting=true;
    const location=response.headers.location;
    response.destroy();
    if(!location)return reject(importHttpError(502,'Sumber audio mengirim pengalihan yang tidak valid.'));
    if(redirectCount>=5)return reject(importHttpError(400,'Link audio memiliki terlalu banyak pengalihan.'));
    let nextUrl;
    try{nextUrl=new URL(location,url);}catch{return reject(importHttpError(502,'Sumber audio mengirim URL pengalihan yang tidak valid.'));}
    getImportResponse(nextUrl,redirectCount+1,deadline).then(resolve,reject);
    return;
   }
   response.setTimeout(30_000,()=>response.destroy(importHttpError(504,'Sumber audio terlalu lama mengirim data.')));
   resolve({response,url});
  });
  request.setTimeout(30_000,()=>request.destroy(importHttpError(504,'Koneksi ke sumber audio melewati batas waktu.')));
  request.once('error',(error)=>{if(!redirecting)reject(error);});
  request.end();
 });
}
function getImportFilename(disposition,url,mimeType){
 let filename='';
 const encoded=String(disposition||'').match(/filename\*\s*=\s*UTF-8''([^;]+)/i);
 if(encoded){
  try{filename=decodeURIComponent(encoded[1].trim().replace(/^"|"$/g,''));}catch{filename='';}
 }
 if(!filename){
  const plain=String(disposition||'').match(/filename\s*=\s*(?:"([^"]+)"|([^;]+))/i);
  if(plain)filename=(plain[1]||plain[2]||'').trim();
 }
 if(!filename){
  try{filename=decodeURIComponent(path.posix.basename(url.pathname));}catch{filename='';}
 }
 if(!filename||filename==='/'||filename==='.')filename='audio';
 filename=path.posix.basename(filename.replace(/\\/g,'/')).replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,180);
 if(!path.posix.extname(filename)){
  const extension={'audio/mpeg':'.mp3','audio/wav':'.wav','audio/x-wav':'.wav','audio/mp4':'.m4a','audio/aac':'.aac','audio/ogg':'.ogg','audio/flac':'.flac','audio/webm':'.webm'}[mimeType];
  if(extension)filename+=extension;
 }
 return filename||'audio';
}
const IMPORT_AUDIO_EXTENSIONS=new Set(['.mp3','.wav','.m4a','.ogg','.oga','.aac','.flac','.webm','.opus']);
async function downloadImportAudio(url,destination){
 const {response,url:finalUrl}=await getImportResponse(url);
 if(response.statusCode!==200){
  const status=response.statusCode||502;
  response.destroy();
  throw importHttpError(status===403?400:502,status===403?'File tidak dapat diakses. Pastikan izin link disetel ke siapa pun yang memiliki link.':`Sumber audio mengembalikan status HTTP ${status}.`);
 }
 const mimeType=String(response.headers['content-type']||'').split(';')[0].trim().toLowerCase();
 const filename=getImportFilename(response.headers['content-disposition'],finalUrl,mimeType);
 const extension=path.extname(filename).toLowerCase();
 if(mimeType==='text/html'||mimeType==='application/xhtml+xml'){
  response.destroy();
  throw importHttpError(400,'Link membuka halaman web, bukan file audio yang dapat diunduh.');
 }
 if(!mimeType.startsWith('audio/')&&!['application/octet-stream','binary/octet-stream','application/ogg'].includes(mimeType)&&!IMPORT_AUDIO_EXTENSIONS.has(extension)){
  response.destroy();
  throw importHttpError(400,'Sumber link bukan file audio yang didukung.');
 }
 if(!mimeType.startsWith('audio/')&&!IMPORT_AUDIO_EXTENSIONS.has(extension)){
  response.destroy();
  throw importHttpError(400,'File audio tidak memiliki tipe atau ekstensi yang dikenali.');
 }
 const contentLength=Number(response.headers['content-length']||0);
 if(contentLength>MAX_IMPORT_BYTES){
  response.destroy();
  throw importHttpError(413,'Ukuran audio melebihi batas 50 MB.');
 }
 let bytes=0;
 const sizeLimit=new Transform({
  transform(chunk,encoding,callback){
   bytes+=chunk.length;
   if(bytes>MAX_IMPORT_BYTES)callback(importHttpError(413,'Ukuran audio melebihi batas 50 MB.'));
   else callback(null,chunk);
  },
 });
 const downloadTimer=setTimeout(()=>response.destroy(importHttpError(504,'Pengunduhan audio melewati batas waktu.')),60_000);
 try{
  await pipeline(response,sizeLimit,fs.createWriteStream(destination,{flags:'wx'}));
 }catch(error){
  await removeTempFile(destination);
  if(error.statusCode)throw error;
  throw importHttpError(502,'Pengunduhan audio gagal. Periksa izin dan ketersediaan link.');
 }finally{
  clearTimeout(downloadTimer);
 }
 if(!bytes)throw importHttpError(400,'File audio kosong.');
 return {filename,mimeType,bytes};
}
function formatImportDuration(seconds){
 const total=Math.round(seconds);
 const hours=Math.floor(total/3600);
 const minutes=Math.floor((total%3600)/60);
 const remainder=total%60;
 return hours
  ?`${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(remainder).padStart(2,'0')}`
  :`${String(minutes).padStart(2,'0')}:${String(remainder).padStart(2,'0')}`;
}
function probeImportAudio(filePath){
 return new Promise((resolve,reject)=>{
  execFile(ffmpegPath,['-hide_banner','-i',filePath,'-map','0:a:0','-t','0','-f','null','-'],{timeout:30_000,maxBuffer:2*1024*1024},(error,stdout,stderr)=>{
   const output=`${stderr||''}\n${stdout||''}`;
   if(error?.code==='ENOENT')return reject(importHttpError(500,'FFmpeg tidak tersedia di server.'));
   if(error?.killed)return reject(importHttpError(504,'Pemeriksaan file audio melewati batas waktu.'));
   if(!/\bAudio:/i.test(output))return reject(importHttpError(400,'File yang ditautkan bukan audio valid atau tidak dapat dibaca.'));
   const match=output.match(/Duration:\s*(\d+):(\d{2}):(\d{2}(?:\.\d+)?)/i);
   if(!match)return reject(importHttpError(400,'Durasi audio tidak dapat dibaca. Pastikan file audio dapat diputar.'));
   const durationSeconds=Number(match[1])*3600+Number(match[2])*60+Number(match[3]);
   if(!Number.isFinite(durationSeconds)||durationSeconds<=0)return reject(importHttpError(400,'Durasi audio tidak valid.'));
   if(durationSeconds>MAX_IMPORT_DURATION_SECONDS)return reject(importHttpError(400,'Durasi audio melebihi batas 15 menit.'));
   const tag=(name)=>{
    const value=output.match(new RegExp(`^\\s*${name}\\s*:\\s*(.+)$`,'im'))?.[1];
    return String(value||'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,120);
   };
   resolve({durationSeconds,duration:formatImportDuration(durationSeconds),title:tag('title'),artist:tag('artist')});
  });
 });
}
async function cleanupExpiredAudioImports(){
 const now=Date.now();
 for(const [previewId,item] of pendingAudioImports){
  if(item.expiresAt<=now){
   pendingAudioImports.delete(previewId);
   await removeTempFile(item.filePath);
  }
 }
}
const importCleanupTimer=setInterval(()=>{
 cleanupExpiredAudioImports().catch((error)=>console.error('Could not clean expired audio previews:',error));
},60_000);
importCleanupTimer.unref();

app.post('/api/import-link',importPreviewRateLimit,requireUser,asyncRoute(async(req,res)=>{
 await cleanupExpiredAudioImports();
 const ownerId=String(req.user.discordId);
 if([...pendingAudioImports.values()].filter((item)=>item.ownerId===ownerId).length>=3)return res.status(429).json({error:'Selesaikan atau hapus pratinjau audio yang sudah ada terlebih dahulu.'});
 if(pendingAudioImports.size>=100)return res.status(503).json({error:'Layanan pratinjau sedang penuh. Coba lagi sebentar.'});
 const {url,source}=normalizeImportUrl(req.body.url);
 const previewId=id('import');
 const filePath=path.join(IMPORT_DIR,`${previewId}.source`);
 try{
  const downloaded=await downloadImportAudio(url,filePath);
  const metadata=await probeImportAudio(filePath);
  const rawTitle=metadata.title||metadata.artist||path.parse(downloaded.filename).name;
  const title=String(rawTitle||'Audio').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,120)||'Audio';
  const preview={
   previewId,
   url:url.toString(),
   title,
   artist:metadata.artist,
   source,
   fileName:downloaded.filename,
   mimeType:downloaded.mimeType,
   sizeBytes:downloaded.bytes,
   duration:metadata.duration,
   durationSeconds:metadata.durationSeconds,
   expiresAt:new Date(Date.now()+IMPORT_PREVIEW_TTL_MS).toISOString(),
  };
  pendingAudioImports.set(previewId,{ownerId,filePath,preview,expiresAt:Date.now()+IMPORT_PREVIEW_TTL_MS});
  res.json({ok:true,preview});
 }catch(error){
  await removeTempFile(filePath);
  throw error;
 }
}));
app.delete('/api/import-link/:previewId',requireUser,asyncRoute(async(req,res)=>{
 const item=pendingAudioImports.get(req.params.previewId);
 if(!item||item.ownerId!==String(req.user.discordId))return res.status(404).json({error:'Pratinjau audio tidak ditemukan atau sudah kedaluwarsa.'});
 pendingAudioImports.delete(req.params.previewId);
 await removeTempFile(item.filePath);
 res.json({ok:true});
}));
app.post('/api/process-import',importProcessRateLimit,requireUser,asyncRoute(async(req,res)=>{
 const previewId=String(req.body.previewId||'');
 const item=pendingAudioImports.get(previewId);
 if(!item||item.ownerId!==String(req.user.discordId))return res.status(404).json({error:'Pratinjau audio tidak ditemukan. Periksa ulang link audio.'});
 if(item.expiresAt<=Date.now()){
  pendingAudioImports.delete(previewId);
  await removeTempFile(item.filePath);
  return res.status(410).json({error:'Pratinjau audio kedaluwarsa. Periksa ulang link audio.'});
 }
 pendingAudioImports.delete(previewId);
 const stat=await fs.promises.stat(item.filePath).catch(()=>null);
 if(!stat?.isFile()){
  await removeTempFile(item.filePath);
  return res.status(410).json({error:'File pratinjau sudah tidak tersedia. Periksa ulang link audio.'});
 }
 res.status(200);
 res.setHeader('Content-Type',item.preview.mimeType||'application/octet-stream');
 res.setHeader('Content-Length',String(stat.size));
 res.setHeader('X-Import-Filename',encodeURIComponent(item.preview.fileName));
 res.setHeader('Cache-Control','no-store');
 try{
  await pipeline(fs.createReadStream(item.filePath),res);
 }catch(error){
  if(!res.headersSent)throw importHttpError(500,'File audio pratinjau tidak dapat dibaca.');
  console.error('Imported audio response failed:',error.message);
 }finally{
  await removeTempFile(item.filePath);
 }
}));
app.post('/api/process-audio',requireUser,audioUpload.array('audioFiles',50),asyncRoute(async(req,res)=>{
 const files=req.files||[];
 if(!files.length)return res.status(400).json({error:'Pilih file audio terlebih dahulu.'});
 const quotaDb=readDb();const quotaUser=quotaDb.users.find(u=>u.discordId===req.user.discordId)||req.user;
 if(!canUseQuota(quotaUser,files.length)){
  for(const file of files)await removeTempFile(file.path);
  const q=quotaSnapshot(quotaUser);
  return res.status(402).json({error:`Kuota tidak cukup. Sisa harian: ${q.dailyRemaining}, kuota permanen: ${q.paidRemaining}.`,quota:q});
 }
 const speedValue=Number(req.body.speed);
 const speed=Math.max(0.5,Math.min(4,Number.isFinite(speedValue)&&speedValue>0?speedValue:2.3));
 const gain=String(req.body.gain||'-4 dB');
 const autoUpload=req.body.autoUploadRoblox==='true'||req.body.autoUpload==='true';
 const apiKey=String(req.body.robloxApiKey||'').trim()||String(process.env.ROBLOX_OPEN_CLOUD_KEY||'').trim();
 const creatorType=req.body.robloxCreatorType==='Group'?'Group':'User';
 const submittedCreatorId=String(req.body.robloxCreatorId||'').trim();
 const creatorId=submittedCreatorId||(creatorType==='User'?String(process.env.ROBLOX_CREATOR_USER_ID||'').trim():'');
 const filters=[];
 if(speed!==1){
  let remaining=speed;
  while(remaining>2){filters.push('atempo=2');remaining/=2;}
  while(remaining<0.5){filters.push('atempo=0.5');remaining/=0.5;}
  if(Math.abs(remaining-1)>0.0001)filters.push(`atempo=${remaining}`);
 }
 const gainDb=Number.parseFloat(gain);
 if(Number.isFinite(gainDb))filters.push(`volume=${gainDb}dB`);

 const results=[];
 const conversionErrors=[];
 for(const file of files){
  const baseName=path.parse(file.originalname).name.replace(/[^a-z0-9_-]/gi,'_').slice(0,80)||'audio';
  const resultId=id('audio');
  const outputName=`${baseName}-${resultId}.ogg`;
  const output=path.join(UPLOAD_DIR,outputName);
  try{
   await new Promise((resolve,reject)=>{
    execFile(ffmpegPath,['-y','-i',file.path,...(filters.length?['-af',filters.join(',')]:[]),'-vn','-c:a','libvorbis','-q:a','5',output],{timeout:180000},(error)=>error?reject(error):resolve());
   });
  }catch(error){
   await removeTempFile(file.path);
   await removeTempFile(output);
   conversionErrors.push(`${file.originalname}: Gagal memproses audio. Pastikan file audio valid.`);
   console.error('Audio conversion failed:',error.message);
   continue;
  }
  await removeTempFile(file.path);
  const title=path.parse(file.originalname).name;
  const displayName=title.replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,50)||'Audio';
  const result={id:resultId,title,normalSpeed:String(speed),duration:'',speed:speed.toFixed(2),gainLabel:gain,uploadTo:autoUpload?'Upload failed':'Download Only',robloxStatus:autoUpload?'Upload failed':'Not requested',robloxAssetId:'',robloxError:'',date:new Date().toISOString().slice(0,16).replace('T',' '),downloadUrl:`/api/download/${outputName}`};
  if(autoUpload){
   const upload=await uploadAudioToRoblox(output,displayName,speed,gain,apiKey,creatorId,creatorType);
   if(upload.assetId){
    result.robloxAssetId=upload.assetId;
    result.uploadTo='Uploaded to Roblox';
    result.robloxStatus='Uploaded to Roblox';
    sendWebhook(`Roblox asset uploaded: ${title} (${upload.assetId})`).then((sent)=>{if(!sent)console.error('Roblox upload webhook notification failed.');});
   }else result.robloxError=upload.error;
  }else result.uploadTo='Download Only';
  results.push(result);
  sendWebhook(`Audio diproses: ${result.title}`);
 }
 if(!results.length)return res.status(500).json({error:conversionErrors.join(' ')||'Tidak ada audio yang berhasil diproses.'});
 const db=readDb();
 const quotaOwner=db.users.find(u=>u.discordId===req.user.discordId);
 if(!quotaOwner)return res.status(401).json({error:'Sesi Discord tidak ditemukan.'});
 consumeQuota(quotaOwner,results.length);
 db.audioProcessed+=results.length;
 db.history.unshift(...results);
 writeDb(db);
 res.json({ok:true,result:results[0],results,user:{audioProcessed:db.audioProcessed},files:results.length,conversionErrors});
}));
app.get('/api/download/:name',(req,res)=>{const name=path.basename(req.params.name);const file=path.join(UPLOAD_DIR,name);if(!fs.existsSync(file))return res.status(404).end();res.download(file);});

app.post('/api/admin/login',(req,res)=>{
 const u=typeof req.body.username==='string'?req.body.username:'';
 const p=typeof req.body.password==='string'?req.body.password:'';
 const expectedUsername=process.env.ADMIN_USERNAME;
 const expectedPassword=process.env.ADMIN_PASSWORD;
 if(!u.trim()||!p||!expectedUsername||!expectedPassword||u!==expectedUsername||p!==expectedPassword)return res.status(401).json({ok:false,error:'Username atau password salah'});
 const token=jwt.sign({role:'admin'},process.env.JWT_SECRET||'unsafe-development-secret-change-me',{expiresIn:'8h'});
 res.json({ok:true,token});
});
app.post('/api/admin/logout',adminAuth,(req,res)=>{
 if(Number.isFinite(req.adminTokenExpiresAt))revokedAdminTokens.set(req.adminToken,req.adminTokenExpiresAt);
 res.json({ok:true});
});
app.get('/api/admin/dashboard',adminAuth,(req,res)=>{const d=readDb();res.json({ok:true,stats:{orders:d.orders.length,users:d.users.length,reviews:d.reviews.length,audioProcessed:d.audioProcessed},orders:d.orders,users:d.users,plans:d.plans,notifications:d.notifications,reviews:d.reviews,webhookUrl:d.webhookUrl,paymentConfig:getPaymentConfig(d)});});
app.put('/api/admin/plans',adminAuth,(req,res)=>{const d=readDb();d.plans=req.body;writeDb(d);res.json({ok:true,plans:d.plans});});
app.put('/api/admin/webhook',adminAuth,(req,res)=>{const d=readDb();d.webhookUrl=String(req.body.webhookUrl||'');writeDb(d);res.json({ok:true});});
app.post('/api/admin/test-webhook',adminAuth,async(req,res)=>{const sent=await sendWebhook('Tes koneksi webhook berhasil.');res.json({sent,reason:sent?'':'Webhook belum dikonfigurasi atau gagal dihubungi.'});});
app.post('/api/admin/orders/:id/:action',adminAuth,(req,res)=>{
 const d=readDb();const o=d.orders.find(x=>x.orderId===req.params.id);
 if(!o)return res.status(404).json({error:'Order tidak ditemukan'});
 if(!['approve','reject'].includes(req.params.action))return res.status(400).json({error:'Aksi tidak valid'});
 if(req.params.action==='approve'&&o.status!=='APPROVED'){
  const user=d.users.find(x=>x.discordId===String(o.discordId));
  if(!user)return res.status(404).json({error:'Akun Discord pemesan tidak ditemukan.'});
  if(o.plan==='STARTER'||o.plan==='PRO'){user.paidQuota=(Number(user.paidQuota)||0)+PAID_QUOTA_PLANS[o.plan];user.badgePlan=o.plan;}
  if(o.plan==='MONTHLY'){user.plan='MONTHLY';user.planExpiresAt=Math.max(Date.now(),Number(user.planExpiresAt)||0)+30*24*60*60*1000;}
  if(o.plan==='LIFETIME'){user.plan='LIFETIME';user.planExpiresAt=0;}
  o.appliedAt=new Date().toISOString();
 }
 o.status=req.params.action==='approve'?'APPROVED':'REJECTED';writeDb(d);sendWebhook(`Order ${o.orderId}: ${o.status}`);
 res.json({ok:true,order:o,user:d.users.find(x=>x.discordId===String(o.discordId))});
});
app.post('/api/admin/notifications',adminAuth,(req,res)=>{const d=readDb();d.notifications.unshift({id:id('note'),title:String(req.body.title||'').slice(0,180)});writeDb(d);res.json({ok:true});});
app.delete('/api/admin/notifications/:id',adminAuth,(req,res)=>{const d=readDb();d.notifications=d.notifications.filter(x=>x.id!==req.params.id);writeDb(d);res.json({ok:true});});
app.delete('/api/admin/reviews/:id',adminAuth,(req,res)=>{const d=readDb();d.reviews=d.reviews.filter(x=>x.id!==req.params.id);writeDb(d);res.json({ok:true});});
app.post('/api/admin/users/:userId/toggle-status',adminAuth,(req,res)=>{
 const db=readDb();
 const user=db.users.find((item)=>item.discordId===req.params.userId||item.email===req.params.userId);
 if(!user)return res.status(404).json({error:'User tidak ditemukan'});
 user.status=user.status==='ACTIVE'?'SUSPENDED':'ACTIVE';
 user.active=user.status==='ACTIVE';
 writeDb(db);
 res.json({ok:true});
});
app.put('/api/admin/users/:userId/plan',adminAuth,(req,res)=>{
 const db=readDb();
 const user=db.users.find((item)=>item.discordId===req.params.userId||item.email===req.params.userId);
 if(!user)return res.status(404).json({error:'User tidak ditemukan'});
 const plan=String(req.body.plan||'');
 if(!VALID_PLANS.includes(plan))return res.status(400).json({error:'Paket tidak valid'});
 user.plan=plan;
 writeDb(db);
 res.json({ok:true});
});
const qrisUpload=multer({dest:UPLOAD_DIR,limits:{fileSize:5*1024*1024},fileFilter:(req,file,cb)=>cb(null,['image/png','image/jpeg','image/webp'].includes(file.mimetype))});
app.post('/api/admin/upload-qris',adminAuth,qrisUpload.single('qrisFile'),(req,res)=>{if(!req.file)return res.status(400).json({error:'File gambar tidak valid'});const ext=req.file.mimetype==='image/png'?'.png':req.file.mimetype==='image/webp'?'.webp':'.jpg';const dest=path.join(ASSET_DIR,'qris.png');fs.copyFileSync(req.file.path,dest);fs.unlinkSync(req.file.path);res.json({ok:true});});
app.use((err,req,res,next)=>{console.error(err);const status=Number.isInteger(err.statusCode)?err.statusCode:400;res.status(status).json({error:err.message||'Permintaan gagal'});});
app.listen(PORT,()=>console.log(`ZENO Converter berjalan di http://localhost:${PORT}`));
