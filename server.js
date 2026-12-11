'use strict';
require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const { execFile } = require('child_process');
const ffmpegPath = require('ffmpeg-static');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const DATA_FILE = path.join(DATA_DIR, 'database.json');
const LEGACY_DATA_FILE = path.join(ROOT, 'data.json');
const UPLOAD_DIR = path.join(ROOT, 'uploads');
const ASSET_DIR = path.join(ROOT, 'assets');
const DEFAULT_DISCORD_ADMIN_URL = 'https://discord.com/users/1565417358716043384';
const DISCORD_REDIRECT_URI = process.env.DISCORD_REDIRECT_URI || 'http://localhost:3000/auth/discord/callback';
const DISCORD_STATE_COOKIE = 'zeno_discord_state';
const SESSION_COOKIE = 'zeno_session';
const SESSION_SECRET = process.env.JWT_SECRET || crypto.randomBytes(64).toString('hex');
const revokedAdminTokens = new Map();
const VALID_PLANS = ['FREE', 'MONTHLY', 'LIFETIME'];
const VALID_USER_STATUSES = ['ACTIVE', 'SUSPENDED'];
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
fs.mkdirSync(ASSET_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/api/', rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: true, legacyHeaders: false }));
app.use('/data', (req,res)=>res.sendStatus(404));
app.use('/data.json', (req,res)=>res.sendStatus(404));
app.use(express.static(ROOT, { index: false }));

function getDiscordAdminUrl(){ return process.env.DISCORD_ADMIN_URL || DEFAULT_DISCORD_ADMIN_URL; }
function getPaymentConfig(db){ return { ...(db.paymentConfig || {}), discordAdminUrl:getDiscordAdminUrl() }; }
const freshData = () => ({ plans:{ monthly:{price:'Rp 125.000',originalPrice:'Rp 250.000',discount:'50%',period:'/bulan'}, lifetime:{price:'Rp 500.000',originalPrice:'Rp 1.500.000',discount:'67%',period:'sekali bayar'} }, paymentConfig:{paypalEmail:process.env.PAYPAL_EMAIL||'payments@example.com',discordAdminUrl:getDiscordAdminUrl()}, orders:[], users:[], history:[], reviews:[], notifications:[], webhookUrl:'', audioProcessed:0 });
function normalizeUser(user){
 const status=VALID_USER_STATUSES.includes(user.status)?user.status:(user.active===false?'SUSPENDED':'ACTIVE');
 const username=String(user.username||user.name||'Discord User');
 const globalName=String(user.globalName||user.name||username);
 return {...user,discordId:String(user.discordId||''),username,globalName,name:globalName,avatarUrl:String(user.avatarUrl||''),email:String(user.email||''),plan:VALID_PLANS.includes(user.plan)?user.plan:'FREE',status,active:status==='ACTIVE',audioProcessed:Number(user.audioProcessed)||0};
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
function setCookie(res,name,value,maxAge){
 const secure=process.env.NODE_ENV==='production'?'; Secure':'';
 res.append('Set-Cookie',`${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`);
}
function clearCookie(res,name){ setCookie(res,name,'',0); }
function getSessionUser(req){
 const token=getCookie(req,SESSION_COOKIE);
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
 return {discordId:user.discordId,username:user.username,globalName:user.globalName,avatarUrl:user.avatarUrl,email:user.email,plan:user.plan,status:user.status,signedIn:true};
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
 const state=crypto.randomBytes(32).toString('hex');
 setCookie(res,DISCORD_STATE_COOKIE,state,600);
 const authorizationUrl=new URL('https://discord.com/api/oauth2/authorize');
 authorizationUrl.search=new URLSearchParams({client_id:process.env.DISCORD_CLIENT_ID,redirect_uri:DISCORD_REDIRECT_URI,response_type:'code',scope:'identify email',state}).toString();
 res.redirect(authorizationUrl.toString());
});
app.get('/auth/discord/callback',asyncRoute(async(req,res)=>{
 const state=getCookie(req,DISCORD_STATE_COOKIE);
 clearCookie(res,DISCORD_STATE_COOKIE);
 if(req.query.error)return res.redirect('/?discord_error=access_denied');
 if(!process.env.DISCORD_CLIENT_ID||!process.env.DISCORD_CLIENT_SECRET)return res.status(503).send('Discord OAuth is not configured.');
 if(!req.query.code||!state||state!==req.query.state)return res.status(400).send('Discord OAuth state validation failed.');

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
  plan:existing?.plan||'FREE',
  status:existing?.status||(existing?.active===false?'SUSPENDED':'ACTIVE'),
 });
 if(userIndex>=0)db.users[userIndex]=user;
 else db.users.unshift(user);
 writeDb(db);
 if(firstDiscordLogin)sendWebhook(`User baru login via Discord: ${user.globalName} (${user.discordId})`);
 const sessionToken=jwt.sign({sub:user.discordId,type:'discord_user'},SESSION_SECRET,{expiresIn:'7d'});
 setCookie(res,SESSION_COOKIE,sessionToken,7*24*60*60);
 res.redirect(user.status==='SUSPENDED'?'/?account_suspended=1':'/?logged_in=1');
}));
app.get('/api/me',(req,res)=>{
 const user=getSessionUser(req);
 res.json({user:user?{...publicDiscordUser(user),audioProcessed:readDb().audioProcessed}:null});
});
app.post('/api/logout',(req,res)=>{
 clearCookie(res,SESSION_COOKIE);
 clearCookie(res,DISCORD_STATE_COOKIE);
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
 const review={id:id('rev'),author:req.user.globalName,username:req.user.username,globalName:req.user.globalName,discordId:req.user.discordId,avatarUrl:req.user.avatarUrl,email:req.user.email,badge:req.user.plan,rating,comment};
 db.reviews.unshift(review);
 writeDb(db);
 sendWebhook(`Ulasan baru (${rating}/5) dari ${req.user.globalName}`);
 res.json({ok:true,items:db.reviews});
});
app.post('/api/orders',requireUser,(req,res)=>{
 const plan=req.body.plan==='LIFETIME'?'LIFETIME':'MONTHLY';
 const method=req.body.method==='PAYPAL'?'PAYPAL':'QRIS';
 const db=readDb();
 const amountIdr=plan==='LIFETIME'?'Rp 500.000':'Rp 125.000';
 const amountUsd=plan==='LIFETIME'?'$32.00':'$8.00';
 const order={orderId:id('ORD'),plan,method,status:'WAITING VALIDATION',amountIdr,amountUsd,amount:method==='QRIS'?amountIdr:amountUsd,discordId:req.user.discordId,username:req.user.username,globalName:req.user.globalName,avatarUrl:req.user.avatarUrl,email:req.user.email,createdAt:new Date().toISOString()};
 db.orders.unshift(order);
 writeDb(db);
 sendWebhook(`Order baru ${order.orderId}: ${plan} via ${method}`);
 res.json({order,paymentConfig:getPaymentConfig(db)});
});
app.get('/api/payments/status/:orderId',(req,res)=>{const order=readDb().orders.find(o=>o.orderId===req.params.orderId);if(!order)return res.status(404).json({error:'Order tidak ditemukan'});res.json({order});});
app.post('/api/import-link',(req,res)=>{const url=String(req.body.url||'').trim();try{const u=new URL(url);if(!['http:','https:'].includes(u.protocol))throw new Error();res.json({ok:true,preview:{url,title:`Link audio: ${u.hostname}`}});}catch{res.status(400).json({error:'URL tidak valid'});}});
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
app.post('/api/process-audio',requireUser,audioUpload.array('audioFiles',50),asyncRoute(async(req,res)=>{
 const files=req.files||[];
 if(!files.length)return res.status(400).json({error:'Pilih file audio terlebih dahulu.'});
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
app.get('/api/admin/dashboard',adminAuth,(req,res)=>{const d=readDb();res.json({ok:true,stats:{orders:d.orders.length,users:d.users.length,reviews:d.reviews.length,audioProcessed:d.audioProcessed},orders:d.orders,users:d.users,plans:d.plans,notifications:d.notifications,reviews:d.reviews,webhookUrl:d.webhookUrl,paymentConfig:d.paymentConfig});});
app.put('/api/admin/plans',adminAuth,(req,res)=>{const d=readDb();d.plans=req.body;writeDb(d);res.json({ok:true,plans:d.plans});});
app.put('/api/admin/webhook',adminAuth,(req,res)=>{const d=readDb();d.webhookUrl=String(req.body.webhookUrl||'');writeDb(d);res.json({ok:true});});
app.post('/api/admin/test-webhook',adminAuth,async(req,res)=>{const sent=await sendWebhook('Tes koneksi webhook berhasil.');res.json({sent,reason:sent?'':'Webhook belum dikonfigurasi atau gagal dihubungi.'});});
app.post('/api/admin/orders/:id/:action',adminAuth,(req,res)=>{const d=readDb();const o=d.orders.find(x=>x.orderId===req.params.id);if(!o)return res.status(404).json({error:'Order tidak ditemukan'});if(!['approve','reject'].includes(req.params.action))return res.status(400).json({error:'Aksi tidak valid'});o.status=req.params.action==='approve'?'APPROVED':'REJECTED';writeDb(d);sendWebhook(`Order ${o.orderId}: ${o.status}`);res.json({ok:true,order:o});});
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
app.use((err,req,res,next)=>{console.error(err);res.status(400).json({error:err.message||'Permintaan gagal'});});
app.listen(PORT,()=>console.log(`ZENO Converter berjalan di http://localhost:${PORT}`));
