setInterval(function(){if(localStorage.getItem("zeno_token")){document.querySelectorAll("button,a,span,div").forEach(function(b){if(b.children.length===0&&b.textContent.trim()==="Maybe later"&&b.offsetParent!==null)b.click();});}},150);
(function(){try{const p=new URLSearchParams(location.search),t=p.get("token");if(t)localStorage.setItem("zeno_token",t);if(t||p.has("logged_in")||p.has("account_suspended")||p.has("discord_error"))history.replaceState({},"",location.pathname+location.hash);}catch(e){console.error(e);}})();
const _p=new URLSearchParams(location.search);if(_p.get('token')){localStorage.setItem('zeno_token',_p.get('token'));localStorage.setItem('zeno_seen_intro','1');history.replaceState({},'',location.pathname);}
(() => {
  'use strict';

  const I18N = {
    en: {
      splashTitle: 'New plans, no tokens',
      playExplainer: 'Play the explainer',
      maybeLater: 'Maybe later',
      navTutorial: 'Tutorial',
      notifTitle: 'Notifications',
      markAllRead: 'Mark all read',
      notif1: 'New plans are live — unlimited audio with no tokens!',
      notif2: 'Preset 2.3x (-4 dB) updated for latest Roblox bypass.',
      signIn: 'Sign in',
      planStatusPill: 'Current Plan: Free',
      pickYourPlan: 'Pick your plan',
      pickYourPlanSub: 'Unlimited Roblox audio processing without daily token limits.',
      perMonth: '/month',
      oneTime: 'one-time',
      bestValueBadge: 'MOST POPULAR · SAVE 67%',
      mFeat1: 'Unlimited audio for 30 days',
      mFeat2: 'Unlimited uploads to Roblox',
      mFeat3: '50 files per batch',
      mFeat4: 'Smart Process: strips links from titles',
      mFeat5: 'Extend anytime +30 days',
      mFeat6: 'Monthly badge in comments',
      lFeat1: 'Unlimited audio forever',
      lFeat2: 'All Monthly features included',
      lFeat3: 'Huge savings vs 12 months Monthly',
      lFeat4: 'Priority support when issues arise',
      lFeat5: 'Lifetime badge in comments',
      noTokenNote: 'No more tokens: while your plan is active, every audio is processed without counting.',
      whyReplacedLead: 'Why were Pro & Max replaced?',
      watchExplainer: 'Watch the explainer',
      goToConverter: 'Go to Converter →',
      backToPlans: '← Back / Pick your plan',
      convSub: 'Upload your audio — the system speeds it up and applies preset gain, then download a properly edited .ogg file.',
      step1: 'Upload audio',
      step2: 'Encoder process',
      step3: 'Download OGG',
      converterHeading: 'Converter',
      audioProcessed: 'Audio Processed',
      uploadAudioTitle: 'Upload Audio File',
      uploadAudioDesc: 'Drag & drop or click (.mp3, .wav, .m4a, .ogg)',
      uploadTxtTitle: 'Upload YouTube Link TXT',
      uploadTxtDesc: 'Drag & drop a .txt file with YouTube links',
      formatGuide: 'Format guide',
      importLinkTitle: 'Import from Link',
      processBtn: '▶ Process',
      removeBtn: 'Remove',
      importHint: 'Paste a song link — we check it first, you review the result, then process it.',
      importPlaceholder: 'Paste a Google Drive, Dropbox, or direct audio file link.',
      autoUploadTitle: 'Auto Upload to Roblox',
      autoUploadDesc: 'Processed audio is sent to Roblox automatically',
      processAudioBtn: 'Process Audio',
      copyBtn: 'Copy',
      downloadOgg: 'Download Audio (.ogg)',
      connectRoblox: 'Connect Roblox',
      configureRoblox: 'Configure Roblox API',
      robloxNotConnected: 'Not Connected',
      robloxConnected: 'Connected',
      robloxConnectTitle: 'Connect Roblox Account',
      robloxApiKeyLabel: 'Roblox Open Cloud API Key',
      robloxCreatorType: 'Creator Type',
      robloxUserId: 'User ID',
      robloxGroupId: 'Group ID',
      robloxApiKeyHint: 'The key is kept in memory for this tab and sent only to this server for Roblox uploads.',
      robloxPermissionsHint: 'Create an Open Cloud API key at',
      saveConnectRoblox: 'Save & Connect Roblox',
      historyHeading: 'Conversion History',
      createPlaylist: 'Create Playlist',
      selectAll: 'Select All',
      exportTxt: 'Export TXT',
      copyData: 'Copy Data',
      clearAll: 'Clear All',
      colTitle: 'Title',
      colSpeed: 'Normal Speed',
      colUpload: 'Upload to',
      colDate: 'Date',
      reviewsHeading: 'Reviews & Comments',
      selectRating: 'Select rating (1–5)',
      postReview: 'Post Review',
      explainerTitle: 'Why were Pro & Max replaced?',
      explainerVideoDesc: 'No more counting tokens! Monthly and Lifetime plans unlock unlimited audio processing and batch uploads.',
      gotItBtn: 'Got it',
      riskText: 'Warning: Using the 1x preset skips audio bypass and can get your Roblox account flagged or banned. Source audio is limited to 7 minutes. Click Agree to accept the risk.',
      cancelBtn: 'Cancel',
      agreeBtn: 'Agree',
      payInstr: 'Copy the order form below and send it to Admin Discord DM with your payment receipt.',
      copyOrderBtn: 'Copy Order Form',
      checkStatusBtn: 'Check Payment Status',
      guideTitle: 'Format Guide — YouTube Links TXT',
      guideDesc: 'One .txt file can hold up to 500 YouTube links (max 512 KB), separated by new lines or commas.',
    },
    id: {
      splashTitle: 'Paket baru, tanpa token',
      playExplainer: 'Putar penjelasan',
      maybeLater: 'Nanti saja',
      navTutorial: 'Tutorial',
      notifTitle: 'Notifikasi',
      markAllRead: 'Tandai dibaca',
      notif1: 'Paket baru aktif — audio tanpa batas tanpa token!',
      notif2: 'Preset 2.3x (-4 dB) diperbarui untuk bypass Roblox terbaru.',
      signIn: 'Masuk',
      planStatusPill: 'Paket Saat Ini: Gratis',
      pickYourPlan: 'Pilih paketmu',
      pickYourPlanSub: 'Proses audio Roblox tanpa batas tanpa kuota token harian.',
      perMonth: '/bulan',
      oneTime: 'sekali bayar',
      bestValueBadge: 'PALING HEMAT · DISKON 67%',
      mFeat1: 'Audio tanpa batas 30 hari',
      mFeat2: 'Upload ke Roblox tanpa batas',
      mFeat3: '50 file sekali proses',
      mFeat4: 'Smart Proses: link di judul dibuang',
      mFeat5: 'Perpanjang kapan saja +30 hari',
      mFeat6: 'Badge Monthly di komentar',
      lFeat1: 'Audio tanpa batas selamanya',
      lFeat2: 'Semua fitur Monthly termasuk',
      lFeat3: 'Hemat besar dibanding 12 bulan Monthly',
      lFeat4: 'Bantuan prioritas saat ada kendala',
      lFeat5: 'Badge Lifetime di komentar',
      noTokenNote: 'Tidak ada token lagi: selama paketmu aktif, setiap audio diproses tanpa dihitung.',
      whyReplacedLead: 'Kenapa Pro & Max diganti?',
      watchExplainer: 'Tonton penjelasannya',
      goToConverter: 'Masuk ke Converter →',
      backToPlans: '← Kembali / Pilih Paket',
      convSub: 'Unggah audio — sistem mempercepat dan mengatur gain otomatis, lalu unduh file .ogg siap pakai.',
      step1: 'Upload audio',
      step2: 'Encoder process',
      step3: 'Download OGG',
      converterHeading: 'Converter',
      audioProcessed: 'Audio Diproses',
      uploadAudioTitle: 'Upload Audio File',
      uploadAudioDesc: 'Tarik atau klik file (.mp3, .wav, .m4a, .ogg)',
      uploadTxtTitle: 'Upload YouTube Link TXT',
      uploadTxtDesc: 'Tarik atau klik file .txt berisi link YouTube',
      formatGuide: 'Panduan format',
      importLinkTitle: 'Impor dari Link',
      processBtn: '▶ Proses',
      removeBtn: 'Hapus',
      importHint: 'Tempel link lagu — kami cek dulu, kamu lihat hasilnya, baru diproses.',
      importPlaceholder: 'Tempel link Google Drive, Dropbox, atau file audio langsung.',
      autoUploadTitle: 'Auto Upload to Roblox',
      autoUploadDesc: 'Audio hasil proses otomatis dikirim ke Roblox',
      processAudioBtn: 'Process Audio',
      copyBtn: 'Salin',
      downloadOgg: 'Download Audio (.ogg)',
      connectRoblox: 'Hubungkan Roblox',
      configureRoblox: 'Atur Roblox API',
      robloxNotConnected: 'Belum Terhubung',
      robloxConnected: 'Terhubung',
      robloxConnectTitle: 'Hubungkan Akun Roblox',
      robloxApiKeyLabel: 'Roblox Open Cloud API Key',
      robloxCreatorType: 'Jenis Creator',
      robloxUserId: 'User ID',
      robloxGroupId: 'Group ID',
      robloxApiKeyHint: 'API key hanya disimpan di memori tab ini dan dikirim ke server ini untuk upload Roblox.',
      robloxPermissionsHint: 'Buat API key Open Cloud di',
      saveConnectRoblox: 'Simpan & Hubungkan Roblox',
      historyHeading: 'Riwayat Konversi',
      createPlaylist: 'Buat Playlist',
      selectAll: 'Pilih Semua',
      exportTxt: 'Ekspor TXT',
      copyData: 'Salin Data',
      clearAll: 'Hapus Semua',
      colTitle: 'Judul',
      colSpeed: 'Normal Speed',
      colUpload: 'Upload ke',
      colDate: 'Tanggal',
      reviewsHeading: 'Ulasan & Komentar',
      selectRating: 'Pilih rating (1–5)',
      postReview: 'Kirim Ulasan',
      explainerTitle: 'Kenapa Pro & Max diganti?',
      explainerVideoDesc: 'Tidak ada lagi hitung token! Paket Monthly dan Lifetime membuka proses audio dan batch upload tanpa batas.',
      gotItBtn: 'Mengerti',
      riskText: 'Peringatan: Preset 1x melewati proses bypass dan dapat membuat akun Roblox terkena flag atau ban. Durasi maksimal 7 menit. Klik Agree untuk menerima risiko.',
      cancelBtn: 'Batal',
      agreeBtn: 'Setuju',
      payInstr: 'Salin form order di bawah dan kirim ke DM Discord admin beserta bukti transfer.',
      copyOrderBtn: 'Salin Form Order',
      checkStatusBtn: 'Cek Status Pembayaran',
      guideTitle: 'Panduan Format — YouTube Links TXT',
      guideDesc: 'Satu file .txt menampung hingga 500 link YouTube (maks 512 KB), dipisah baris baru atau koma.',
    },
  };

  const state = {
    view: 0,
    lang: 'en',
    explainerOpenedFromSplash: false,
    preset: '2.3x',
    speed: 2.3,
    gain: '-4 dB',
    audioFiles: [],
    txtLinks: [],
    importedLink: null,
    selectedIds: new Set(),
    selectedRating: 0,
    audioProcessed: 1428,
    signedIn: false,
    userName: '',
    discordId: '',
    avatarUrl: '',
    userEmail: '',
    userPlan: 'FREE',
    userQuotaDisplay: '',
    userStatus: 'ACTIVE',
    robloxApiKey: '',
    robloxCreatorId: '',
    robloxCreatorType: 'User',
    robloxServerApiKeyConfigured: false,
    robloxServerCreatorId: '',
    pendingRobloxAutoEnable: false,
    pendingAudioProcess: false,
    history: [
      { id: 'h1', title: 'Night Drive Phonk (Bypass)', normalSpeed: '2.3', uploadTo: 'Roblox Audio', date: '2026-12-10 13:45' },
      { id: 'h2', title: 'Midnight City Synthwave', normalSpeed: '2.5', uploadTo: 'Download Only', date: '2026-12-10 12:10' },
    ],
    reviews: [
      { id: 'r1', author: 'RakaDev', badge: 'LIFETIME', rating: 5, comment: 'Batch YouTube TXT super cepat dan langsung masuk ke Roblox!' },
      { id: 'r2', author: 'KiraStudio', badge: 'MONTHLY', rating: 5, comment: 'Preset 2.3x -4 dB paling aman buat BGM game obby.' },
      { id: 'r3', author: 'NaufalRBX', badge: 'LIFETIME', rating: 5, comment: 'Sistem tanpa token jauh lebih hemat untuk puluhan lagu.' },
      { id: 'r4', author: 'ZaynAudio', badge: 'MONTHLY', rating: 4, comment: 'Ekspor TXT playlist sangat membantu untuk ZENO Music System.' },
      { id: 'r5', author: 'DikaZeno', badge: 'LIFETIME', rating: 5, comment: '100% works! Auto upload ke Roblox jalan mulus.' },
    ],
  };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  async function api(url, options = {}) {
    try {
      const token = localStorage.getItem('zeno_token');
      const headers = { ...options.headers };
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch(url, { ...options, headers, credentials: 'include' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } catch {
      return null;
    }
  }

  function getRobloxCreatorId() {
    return state.robloxCreatorId || (state.robloxCreatorType === 'User' ? state.robloxServerCreatorId : '');
  }

  function isRobloxConnected() {
    const hasKey = Boolean(state.robloxApiKey || state.robloxServerApiKeyConfigured);
    return hasKey && /^\d+$/.test(getRobloxCreatorId());
  }

  function updateRobloxConnectionUI() {
    const status = $('#robloxConnectionStatus');
    const creatorId = getRobloxCreatorId();
    const connected = isRobloxConnected();
    const dict = I18N[state.lang] || I18N.en;
    if (status) {
      status.textContent = connected
        ? `${dict.robloxConnected}: ${state.robloxCreatorType === 'Group' ? dict.robloxGroupId : dict.robloxUserId} ${creatorId}`
        : dict.robloxNotConnected;
      status.classList.toggle('connected', connected);
    }
  }

  function updateRobloxCreatorLabel() {
    const dict = I18N[state.lang] || I18N.en;
    const isGroup = $('#robloxCreatorType').value === 'Group';
    $('#robloxCreatorIdLabel').textContent = isGroup ? dict.robloxGroupId : dict.robloxUserId;
    $('#robloxCreatorId').placeholder = isGroup ? `${dict.robloxGroupId} (Roblox)` : `${dict.robloxUserId} (Roblox)`;
  }

  function showRobloxConnectModal(enableAfterConnect = false) {
    state.pendingRobloxAutoEnable = enableAfterConnect;
    $('#robloxApiKey').value = state.robloxApiKey;
    $('#robloxCreatorType').value = state.robloxCreatorType;
    $('#robloxCreatorId').value = state.robloxCreatorId || state.robloxServerCreatorId;
    $('#robloxConnectError').textContent = '';
    $('#robloxConnectError').classList.add('hidden');
    updateRobloxCreatorLabel();
    openModal('connectRobloxModal');
  }

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 2400);
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[char]);
  }

  function safeDiscordAvatarUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol === 'https:' && url.hostname === 'cdn.discordapp.com' && (/^\/avatars\/\d+\/[a-zA-Z0-9_]+\.(png|gif)$/.test(url.pathname) || /^\/embed\/avatars\/[0-5]\.png$/.test(url.pathname))) {
        return url.href;
      }
    } catch {}
    return '';
  }

  function renderAuthUI() {
    const signedIn = state.signedIn && Boolean(state.discordId);
    const avatarUrl = safeDiscordAvatarUrl(state.avatarUrl);
    $$('.auth-login-link').forEach((link) => link.classList.toggle('hidden', signedIn));
    $$('.account-menu').forEach((menu) => {
      menu.classList.toggle('hidden', !signedIn);
      const avatar = menu.querySelector('.account-avatar');
      const fallback = menu.querySelector('.account-avatar-fallback');
      const name = menu.querySelector('.account-display-name');
      const plan = menu.querySelector('.account-plan-badge');
      if (avatar) {
        avatar.classList.toggle('hidden', !avatarUrl);
        if (avatarUrl) avatar.src = avatarUrl;
        else avatar.removeAttribute('src');
      }
      if (fallback) {
        fallback.classList.toggle('hidden', Boolean(avatarUrl));
        fallback.textContent = (state.userName || 'D').charAt(0).toUpperCase();
      }
      if (name) name.textContent = state.userName;
      if (plan) plan.textContent = state.userQuotaDisplay || state.userPlan;
    });

    const profileAvatar = $('#discordProfileAvatar');
    if (profileAvatar) {
      profileAvatar.classList.toggle('hidden', !avatarUrl);
      if (avatarUrl) profileAvatar.src = avatarUrl;
      else profileAvatar.removeAttribute('src');
    }
    if ($('#discordProfileName')) $('#discordProfileName').textContent = state.userName;
    if ($('#discordProfileId')) $('#discordProfileId').textContent = state.discordId;
    if ($('#discordProfileEmail')) $('#discordProfileEmail').textContent = state.userEmail || 'Not provided by Discord';
    if ($('#discordProfilePlan')) $('#discordProfilePlan').textContent = state.userQuotaDisplay || state.userPlan;
    if ($('#planStatusPill')) $('#planStatusPill').textContent = `Current Plan: ${state.userPlan} (${state.userQuotaDisplay || ''})`;
  }

  function showDiscordLoginModal(context = 'converter', suspended = false) {
    const title = $('#discordLoginTitle');
    const message = $('#discordLoginMessage');
    const loginAction = $('#discordLoginAction');
    if (suspended) {
      title.textContent = 'Account Suspended';
      message.textContent = 'Akun Discord Anda ditangguhkan oleh admin. Akses ke ZENO CONVERTER diblokir.';
      loginAction.classList.add('hidden');
    } else {
      title.textContent = 'Sign in required';
      message.textContent = context === 'converter'
        ? 'Sign in with Discord required to access ZENO CONVERTER.'
        : 'Sign in with Discord is required to continue.';
      loginAction.classList.remove('hidden');
    }
    openModal('discordLoginModal');
  }

  // --- View Switching (0: Splash, 1: Plans, 2: Converter, 'admin': Admin Panel) ---
  function setView(num) {
    if (num === 'admin' || (state.view === 'admin' && num !== 'admin')) clearAdminSession(num === 'admin');
    state.view = num;
    $('#view0').classList.toggle('hidden', num !== 0);
    $('#view1').classList.toggle('hidden', num !== 1);
    $('#view2').classList.toggle('hidden', num !== 2);
    if ($('#view-admin')) {
      $('#view-admin').hidden = num !== 'admin';
      $('#view-admin').classList.toggle('hidden', num !== 'admin');
    }
    if ($('#siteFooter')) $('#siteFooter').classList.toggle('hidden', num !== 1 && num !== 2);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function showConverterView() {
    if (state.userStatus === 'SUSPENDED') {
      setView(1);
      showDiscordLoginModal('converter', true);
      return false;
    }
    if (!state.signedIn || !state.discordId) {
      setView(1);
      showDiscordLoginModal('converter');
      return false;
    }
    setView(2);
    return true;
  }

  function showView(num) {
    if (num === 2) return showConverterView();
    setView(num);
    return true;
  }

  const EXPLAINER_BOUNDARIES = [0, 9, 17, 31, 40, 53];
  const EXPLAINER_SUBTITLES = {
    en: [
      'Hello! We have news at ZENO Converter. Pro and Max plans that used tokens are now replaced with Monthly and Lifetime.',
      'No more tokens are counted. While your plan is active, process as much audio as you want, with no daily limit.',
      'Monthly is Rp200,000 for 30 days. Lifetime is Rp999,000, a one-time payment for life. Pay with QRIS or PayPal.',
      'For example, if you process 30 audios every day, here is what you save each month compared with the old Max plan.',
      'Still have Pro or Max tokens? Don’t worry, you can use them until they run out. After that, simply choose Monthly or Lifetime. Thank you for using ZENO Converter.',
    ],
    id: [
      'Halo! Ada kabar baru di ZENO Converter. Paket Pro dan Max yang memakai token, sekarang diganti dengan Monthly dan Lifetime.',
      'Tidak ada lagi token yang dihitung. Selama paketmu aktif, proses audio sepuasnya, tanpa batas harian.',
      'Monthly Rp200.000 untuk 30 hari. Lifetime Rp999.000, sekali bayar untuk selamanya. Bayarnya bisa lewat QRIS atau PayPal.',
      'Contohnya, kalau kamu memproses 30 audio setiap hari, ini yang kamu hemat tiap bulan dibanding paket Max yang lama.',
      'Masih punya token Pro atau Max? Tenang, tokenmu tetap bisa dipakai sampai habis. Setelah itu, tinggal pilih Monthly atau Lifetime. Terima kasih sudah memakai ZENO Converter.',
    ],
  };
  let explainerMode = 'stopped';
  let explainerFrame = 0;
  let explainerFallbackStartedAt = 0;
  let explainerFallbackElapsed = 0;
  let explainerFallbackAvailable = false;
  let explainerActiveSlide = -1;
  let explainerSubtitleWords = [];

  function renderExplainerSubtitle(slideIndex) {
    const subtitle = $('#explainerSubtitle');
    const sentence = EXPLAINER_SUBTITLES[state.lang === 'id' ? 'id' : 'en'][slideIndex];
    subtitle.replaceChildren();
    subtitle.setAttribute('aria-label', sentence);
    explainerSubtitleWords = [];
    sentence.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        subtitle.appendChild(document.createTextNode(part));
        return;
      }
      const word = document.createElement('span');
      word.className = 'explainer-word';
      word.textContent = part;
      word.setAttribute('aria-hidden', 'true');
      subtitle.appendChild(word);
      explainerSubtitleWords.push(word);
    });
  }

  function updateExplainerLanguage() {
    const language = state.lang === 'id' ? 'id' : 'en';
    $$('[data-copy-en][data-copy-id]').forEach((element) => {
      element.textContent = element.dataset[language === 'id' ? 'copyId' : 'copyEn'];
    });
    const muteButton = $('#explainerMuteBtn');
    if (muteButton) {
      muteButton.setAttribute('aria-label', explainerAudio().muted
        ? (language === 'id' ? 'Nyalakan narasi' : 'Unmute narration')
        : (language === 'id' ? 'Bisukan narasi' : 'Mute narration'));
    }
    const closeButton = $('#explainerCloseBtn');
    if (closeButton) {
      const closeLabel = language === 'id' ? 'Tutup penjelasan' : 'Close explainer';
      closeButton.setAttribute('aria-label', closeLabel);
      closeButton.title = closeLabel;
    }
    $$('.explainer-progress-button').forEach((button, index) => {
      button.setAttribute('aria-label', language === 'id' ? `Ke slide ${index + 1}` : `Go to slide ${index + 1}`);
    });
    if (explainerActiveSlide >= 0) {
      renderExplainerSubtitle(explainerActiveSlide);
      updateExplainerFrame(getExplainerTime());
    }
  }

  function explainerAudio() {
    return $('#explainer-audio');
  }

  function getExplainerTime() {
    if (explainerMode === 'fallback') {
      return Math.min(53, (performance.now() - explainerFallbackStartedAt) / 1000);
    }
    if (explainerMode === 'audio' || explainerMode === 'loading') {
      return Math.min(53, Number(explainerAudio().currentTime) || 0);
    }
    return explainerMode === 'ended' ? 53 : 0;
  }

  function updateExplainerFrame(time) {
    const boundedTime = Math.max(0, Math.min(53, time));
    explainerFallbackElapsed = boundedTime;
    let slideIndex = EXPLAINER_BOUNDARIES.length - 2;
    for (let index = 0; index < EXPLAINER_BOUNDARIES.length - 1; index += 1) {
      if (boundedTime < EXPLAINER_BOUNDARIES[index + 1]) {
        slideIndex = index;
        break;
      }
    }
    if (slideIndex !== explainerActiveSlide) {
      explainerActiveSlide = slideIndex;
      $$('.explainer-slide').forEach((slide, index) => {
        const active = index === slideIndex;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      renderExplainerSubtitle(slideIndex);
    }

    const slideStart = EXPLAINER_BOUNDARIES[slideIndex];
    const slideEnd = EXPLAINER_BOUNDARIES[slideIndex + 1];
    const progress = Math.max(0, Math.min(1, (boundedTime - slideStart) / (slideEnd - slideStart)));
    const activeWord = Math.min(explainerSubtitleWords.length - 1, Math.floor(progress * explainerSubtitleWords.length));
    explainerSubtitleWords.forEach((word, index) => {
      word.classList.toggle('is-spoken', index < activeWord);
      word.classList.toggle('is-current', index === activeWord);
    });
    $$('.explainer-progress-fill').forEach((fill, index) => {
      let fillProgress = 0;
      if (index < slideIndex) fillProgress = 1;
      else if (index === slideIndex) fillProgress = progress;
      fill.style.width = `${fillProgress * 100}%`;
    });
    const savingValue = $('#explainerSavingValue');
    if (savingValue) savingValue.textContent = `${Math.round(progress * 71)}%`;
  }

  function scheduleExplainerFrame() {
    if (explainerFrame || !explainerModalIsOpen()) return;
    explainerFrame = requestAnimationFrame(() => {
      explainerFrame = 0;
      if (!explainerModalIsOpen()) return;
      const time = getExplainerTime();
      updateExplainerFrame(time);
      if (time >= 53) {
        explainerMode = 'ended';
        explainerAudio().pause();
        return;
      }
      if (explainerMode === 'audio' || explainerMode === 'fallback') scheduleExplainerFrame();
    });
  }

  function explainerModalIsOpen() {
    return !$('#explainerModal').classList.contains('hidden');
  }

  function startExplainerFallback() {
    if (!explainerModalIsOpen() || explainerMode === 'fallback' || explainerMode === 'ended' || explainerMode === 'stopped') return;
    explainerAudio().pause();
    explainerMode = 'fallback';
    explainerFallbackAvailable = true;
    explainerFallbackStartedAt = performance.now() - explainerFallbackElapsed * 1000;
    scheduleExplainerFrame();
  }

  function startExplainerPlayback() {
    const audio = explainerAudio();
    if (!audio) return;
    if (explainerFrame) cancelAnimationFrame(explainerFrame);
    explainerFrame = 0;
    explainerMode = 'loading';
    explainerFallbackElapsed = 0;
    explainerFallbackAvailable = false;
    explainerActiveSlide = -1;
    audio.pause();
    audio.muted = false;
    audio.volume = 1;
    audio.currentTime = 0;
    audio.load();
    $('#explainerMuteBtn').classList.remove('is-muted');
    updateExplainerLanguage();
    updateExplainerFrame(0);
    try {
      const playRequest = audio.play();
      if (playRequest && typeof playRequest.then === 'function') {
        playRequest.then(() => {
          if (explainerMode === 'loading') explainerMode = 'audio';
          scheduleExplainerFrame();
        }).catch(startExplainerFallback);
      } else {
        explainerMode = 'audio';
        scheduleExplainerFrame();
      }
    } catch {
      startExplainerFallback();
    }
  }

  function seekExplainerToSlide(slideIndex) {
    const targetTime = EXPLAINER_BOUNDARIES[slideIndex];
    explainerFallbackElapsed = targetTime;
    if (explainerFallbackAvailable) {
      explainerFallbackStartedAt = performance.now() - targetTime * 1000;
      explainerMode = targetTime >= 53 ? 'ended' : 'fallback';
      updateExplainerFrame(targetTime);
      scheduleExplainerFrame();
      return;
    }

    const audio = explainerAudio();
    audio.currentTime = targetTime;
    if (explainerMode === 'loading') return;
    explainerMode = 'loading';
    try {
      const playRequest = audio.play();
      if (playRequest && typeof playRequest.then === 'function') {
        playRequest.then(() => {
          if (explainerMode === 'loading') explainerMode = 'audio';
          scheduleExplainerFrame();
        }).catch(startExplainerFallback);
      } else {
        explainerMode = 'audio';
        scheduleExplainerFrame();
      }
    } catch {
      startExplainerFallback();
    }
  }

  function stopExplainerPlayback() {
    if (explainerFrame) cancelAnimationFrame(explainerFrame);
    explainerFrame = 0;
    const audio = explainerAudio();
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.muted = false;
    }
    explainerMode = 'stopped';
    explainerFallbackElapsed = 0;
    explainerFallbackAvailable = false;
    explainerActiveSlide = -1;
    updateExplainerFrame(0);
    const muteButton = $('#explainerMuteBtn');
    if (muteButton) muteButton.classList.remove('is-muted');
  }

  $('#maybeLaterBtn').addEventListener('click', () => showView(1));
  $('#playExplainerSplashBtn').addEventListener('click', () => {
    state.explainerOpenedFromSplash = true;
    openModal('explainerModal');
  });
  $('#whyReplacedBtn').addEventListener('click', () => {
    state.explainerOpenedFromSplash = false;
    openModal('explainerModal');
  });
  $('#explainer-audio').addEventListener('error', startExplainerFallback);
  $('#explainer-audio').addEventListener('ended', () => {
    explainerMode = 'ended';
    updateExplainerFrame(53);
  });
  $('#explainerMuteBtn').addEventListener('click', () => {
    const audio = explainerAudio();
    audio.muted = !audio.muted;
    $('#explainerMuteBtn').classList.toggle('is-muted', audio.muted);
    updateExplainerLanguage();
  });
  $$('.explainer-progress-button').forEach((button) => {
    button.addEventListener('click', () => seekExplainerToSlide(Number(button.dataset.slideTarget)));
  });
  $('#explainerContinueBtn').addEventListener('click', closeAllModals);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && explainerModalIsOpen()) closeAllModals();
  });

  $('#goToConverterBtn').addEventListener('click', () => showConverterView());
  $('#backToPlansBtn').addEventListener('click', () => showView(1));
  if ($('#openAdminViewLink')) {
    $('#openAdminViewLink').addEventListener('click', (e) => {
      e.preventDefault();
      showView('admin');
      if (window.location.protocol.startsWith('http')) {
        window.history.pushState({}, '', '/admin');
      }
    });
  }

  // --- Language Switch ---
  function setLanguage(lang) {
    state.lang = lang;
    $$('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
    const dict = I18N[lang] || I18N.en;
    $$('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (dict[k]) el.setAttribute('placeholder', dict[k]);
    });
    updateExplainerLanguage();
    updateRobloxConnectionUI();
    updateRobloxCreatorLabel();
    renderAudioQueue();
  }
  $$('.lang-btn').forEach((btn) => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));

  // --- Notifications & Sign In ---
  $$('.notif-trigger').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const dd = btn.parentElement.querySelector('.notif-dropdown');
      dd.classList.toggle('hidden');
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.notif-wrap')) $$('.notif-dropdown').forEach((d) => d.classList.add('hidden'));
    if (!e.target.closest('.account-menu')) {
      $$('.account-dropdown').forEach((menu) => menu.classList.add('hidden'));
      $$('.account-menu-toggle').forEach((button) => button.setAttribute('aria-expanded', 'false'));
    }
  });
  $$('.mark-read-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.notif-item').forEach((i) => i.classList.remove('unread'));
      $$('.notif-badge').forEach((b) => b.classList.add('hidden'));
    });
  });
  $$('.account-menu-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const menu = button.parentElement.querySelector('.account-dropdown');
      const willOpen = menu.classList.contains('hidden');
      $$('.account-dropdown').forEach((dropdown) => dropdown.classList.add('hidden'));
      $$('.account-menu-toggle').forEach((toggle) => toggle.setAttribute('aria-expanded', 'false'));
      menu.classList.toggle('hidden', !willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
    });
  });
  $$('.account-profile-trigger').forEach((button) => {
    button.addEventListener('click', () => {
      button.closest('.account-menu').querySelector('.account-dropdown').classList.add('hidden');
      openModal('discordProfileModal');
    });
  });
  $$('.account-logout-trigger').forEach((button) => {
    button.addEventListener('click', async () => {
      const res = await api('/api/logout', { method: 'POST' });
      if (!res?.ok) return showToast('Could not log out. Please try again.');
      localStorage.removeItem('zeno_token');
      state.signedIn = false;
      state.userName = '';
      state.discordId = '';
      state.avatarUrl = '';
      state.userEmail = '';
      state.userPlan = 'FREE';
      state.userQuotaDisplay = '';
      state.userStatus = 'ACTIVE';
      renderAuthUI();
      showToast('Signed out.');
    });
  });

  // --- Modals ---
  function openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('hidden');
    if (id === 'explainerModal' && typeof pauseBgmForContext === 'function') {
      pauseBgmForContext('explainer');
      startExplainerPlayback();
      $('#explainerCloseBtn').focus();
    }
  }
  function closeAllModals() {
    const returnToPlans = state.explainerOpenedFromSplash && explainerModalIsOpen();
    state.pendingAudioProcess = false;
    stopExplainerPlayback();
    $$('.modal-backdrop').forEach((m) => m.classList.add('hidden'));
    if (typeof resumeBgmFromContext === 'function') {
      resumeBgmFromContext('explainer');
    }
    if (returnToPlans) {
      state.explainerOpenedFromSplash = false;
      showView(1);
    }
  }
  $$('[data-modal-open]').forEach((btn) => btn.addEventListener('click', () => openModal(btn.dataset.modalOpen)));
  $$('[data-modal-close]').forEach((btn) => btn.addEventListener('click', closeAllModals));
  $$('.modal-backdrop').forEach((m) => m.addEventListener('click', (e) => {
    if (e.target === m && m.id !== 'importProgressModal') closeAllModals();
  }));
  function requireDiscordLogin(context) {
    if (state.userStatus === 'SUSPENDED') {
      showDiscordLoginModal(context, true);
      return false;
    }
    if (state.signedIn && state.discordId) return true;
    showDiscordLoginModal(context);
    return false;
  }

  // --- Payment Modal (Self-Contained QRIS / PayPal) ---
  let payInterval = null;
  let currentOrderId = null;
  $$('.pay-trigger').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!requireDiscordLogin('order')) return;
      const plan = btn.dataset.plan;
      const method = btn.dataset.method;
      const res = await api('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, method }),
      });
      if (!res?.order) return showToast('Could not create order. Please sign in with Discord and try again.');

      const orderId = res.order.orderId;
      currentOrderId = orderId;
      const amount = method === 'QRIS' ? res.order.amountIdr : res.order.amountUsd;

      const paypalEmail = res?.paymentConfig?.paypalEmail || state.paymentConfig?.paypalEmail || 'payments@wrexdev.example';
      const discordUrl = res?.paymentConfig?.discordAdminUrl || state.paymentConfig?.discordAdminUrl || 'https://discord.com/users/1565417358716043384';

      $('#payPlanLabel').textContent = plan;
      $('#payMethodLabel').textContent = method;
      $('#payOrderCode').textContent = `Order #${orderId}`;
      $('#payAmountText').textContent = amount;
      $('#payStatusBadge').textContent = res.order.status;
      $('#payStatusBadge').style.color = '#facc15';

      $('#qrisSection').classList.toggle('hidden', method !== 'QRIS');
      $('#paypalSection').classList.toggle('hidden', method !== 'PAYPAL');
      const qrisBust = `/assets/qris.png?v=2&t=${Date.now()}`;
      if ($('#qrisImage')) $('#qrisImage').src = qrisBust;
      if ($('#downloadQrisBtn')) $('#downloadQrisBtn').href = qrisBust;
      $('#paypalEmailText').textContent = paypalEmail;
      $('#openDiscordDmBtn').href = discordUrl;

      $('#orderFormText').value = `Order ID: ${orderId} | Username: ${state.userName} | Discord ID: ${state.discordId} | Paket: ${plan} | Metode: ${method} | Email: ${state.userEmail}`;

      clearInterval(payInterval);
      let secs = 1800;
      $('#payTimer').textContent = '30:00';
      $('#payTimerPaypal').textContent = '30:00';
      payInterval = setInterval(() => {
        secs = Math.max(0, secs - 1);
        const formatted = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
        $('#payTimer').textContent = formatted;
        $('#payTimerPaypal').textContent = formatted;
      }, 1000);
      openModal('paymentModal');
    });
  });

  $('#copyPaypalEmailBtn').addEventListener('click', () => {
    navigator.clipboard?.writeText($('#paypalEmailText').textContent);
    showToast('PayPal email copied!');
  });
  $('#copyOrderBtn').addEventListener('click', () => {
    navigator.clipboard?.writeText($('#orderFormText').value);
    showToast('Order form copied!');
  });
  $('#openDiscordDmBtn').addEventListener('click', () => {
    if (!navigator.clipboard?.writeText) {
      showToast('Clipboard tidak tersedia. Salin format order secara manual.');
      return;
    }
    navigator.clipboard.writeText($('#orderFormText').value)
      .then(() => showToast('Format order disalin! Membuka DM Discord Admin...'))
      .catch(() => showToast('Gagal menyalin format order. Silakan salin secara manual.'));
  });
  $('#confirmPayBtn').addEventListener('click', async () => {
    if (!currentOrderId) return;
    const res = await api(`/api/payments/status/${currentOrderId}`);
    const status = res?.order?.status || 'WAITING VALIDATION';
    const badge = $('#payStatusBadge');
    badge.textContent = status;
    if (status === 'APPROVED') {
      badge.style.color = 'var(--neon)';
      $('#planStatusPill').textContent = `Current Plan: ${res.order.plan}`;
      showToast(`Order ${currentOrderId} APPROVED! Plan ${res.order.plan} active.`);
      setTimeout(closeAllModals, 900);
    } else if (status === 'REJECTED') {
      badge.style.color = '#fca5a5';
      showToast(`Order ${currentOrderId} was rejected. Contact Admin.`);
    } else {
      badge.style.color = '#facc15';
      showToast(`Status: ${status}. Approve via /admin or wait for admin.`);
    }
  });

  // --- Presets & 1x Risk Modal ---
  function selectPreset(preset, speed, gain) {
    state.preset = preset;
    state.speed = Number(speed);
    state.gain = gain;
    $$('.preset-card').forEach((c) => c.classList.toggle('active', c.dataset.preset === preset));
    $('#presetStatusText').textContent = `Active Preset — Speed ${preset} · Amplify ${gain}`;
  }
  $$('.preset-card').forEach((card) => {
    card.addEventListener('click', () => {
      if (card.dataset.preset === '1x') {
        openModal('riskModal');
        return;
      }
      selectPreset(card.dataset.preset, card.dataset.speed, card.dataset.gain);
    });
  });
  $('#agree1xBtn').addEventListener('click', () => {
    selectPreset('1x', '1', 'No bypass');
    closeAllModals();
  });

  // --- Dropzones & Import Link ---
  function setupDrop(zone, input, onFiles) {
    zone.addEventListener('click', (e) => { if (!e.target.closest('.btn-format-guide')) input.click(); });
    input.addEventListener('change', () => { if (input.files.length) onFiles(input.files); input.value = ''; });
    zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('dragover'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
    zone.addEventListener('drop', (e) => { e.preventDefault(); zone.classList.remove('dragover'); if (e.dataTransfer.files.length) onFiles(e.dataTransfer.files); });
  }
  function renderAudioQueue() {
    const queue = $('#audioQueueTags');
    queue.replaceChildren();
    const count = document.createElement('span');
    count.className = 'queue-count';
    count.textContent = state.lang === 'id'
      ? `${state.audioFiles.length} file di daftar`
      : `${state.audioFiles.length} ${state.audioFiles.length === 1 ? 'file' : 'files'} in queue`;
    queue.append(count);
    state.audioFiles.forEach((file) => {
      const tag = document.createElement('span');
      tag.className = 'tag-item';
      tag.textContent = file.name;
      queue.append(tag);
    });
  }
  setupDrop($('#audioDropzone'), $('#audioFileInput'), (files) => {
    state.audioFiles = Array.from(files);
    renderAudioQueue();
  });
  setupDrop($('#txtDropzone'), $('#txtFileInput'), async (files) => {
    const text = await files[0].text();
    const links = text.split(/[\r\n,;\s]+/).filter((t) => /(?:youtu\.be|youtube\.com)/i.test(t) && !/playlist\?list=/i.test(t));
    state.txtLinks = links;
    $('#txtQueueTags').innerHTML = `<span class="tag-item">${files[0].name} (${links.length} links)</span>`;
  });

  let linkCheckInProgress = false;
  let importedLinkProcessInProgress = false;
  function setImportStatus(message, kind = '') {
    const status = $('#linkStatusMsg');
    status.textContent = message;
    status.classList.toggle('error', kind === 'error');
    status.classList.toggle('success', kind === 'success');
    status.classList.toggle('loading', kind === 'loading');
  }
  async function releaseImportedPreview(previewId) {
    if (!previewId) return;
    const response = await fetch(`/api/import-link/${encodeURIComponent(previewId)}`, { method: 'DELETE' });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || `Could not remove preview (${response.status}).`);
  }
  function clearImportedPreview(clearInput) {
    state.importedLink = null;
    $('#linkPreviewCard').classList.add('hidden');
    $('#linkPreviewTitle').textContent = '';
    $('#linkPreviewMeta').textContent = '';
    $('#linkPreviewPlatform').textContent = '';
    if (clearInput) {
      $('#linkInput').value = '';
    }
  }
  function formatImportSize(sizeBytes) {
    if (!Number.isFinite(sizeBytes) || sizeBytes <= 0) return '';
    return sizeBytes < 1024 * 1024
      ? `${Math.max(1, Math.round(sizeBytes / 1024))} KB`
      : `${(sizeBytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  async function checkImportedLink() {
    const url = $('#linkInput').value.trim();
    if (!url) {
      setImportStatus(state.lang === 'id' ? 'Tempel link audio terlebih dahulu.' : 'Paste an audio link first.', 'error');
      return;
    }
    if (linkCheckInProgress) return;

    linkCheckInProgress = true;
    const previousPreviewId = state.importedLink?.previewId;
    clearImportedPreview(false);
    $('#linkInput').disabled = true;
    $('#clearLinkInputBtn').disabled = true;
    setImportStatus(state.lang === 'id' ? 'Membaca link…' : 'Reading link…', 'loading');
    try {
      if (previousPreviewId) {
        try {
          await releaseImportedPreview(previousPreviewId);
        } catch (error) {
          showToast(error.message || 'Could not release the previous audio preview.');
        }
      }
      const response = await fetch('/api/import-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.preview?.previewId) {
        throw new Error(result.error || `Link preview failed (${response.status}).`);
      }
      state.importedLink = result.preview;
      $('#linkPreviewPlatform').textContent = result.preview.source || 'Audio';
      $('#linkPreviewTitle').textContent = result.preview.title || result.preview.fileName || 'Audio';
      $('#linkPreviewMeta').textContent = [
        result.preview.artist,
        result.preview.source,
        result.preview.duration,
        formatImportSize(result.preview.sizeBytes),
      ].filter(Boolean).join(' · ');
      $('#linkPreviewCard').classList.remove('hidden');
      setImportStatus(
        state.lang === 'id'
          ? 'Pratinjau siap. Klik Proses untuk menambahkan audio ke antrean.'
          : 'Preview ready. Click Process to add the audio to your queue.',
        'success',
      );
    } catch (error) {
      state.importedLink = null;
      setImportStatus(
        error instanceof Error
          ? error.message
          : (state.lang === 'id' ? 'Gagal memeriksa link audio.' : 'Could not check the audio link.'),
        'error',
      );
    } finally {
      linkCheckInProgress = false;
      $('#linkInput').disabled = false;
      $('#clearLinkInputBtn').disabled = false;
    }
  }
  $('#linkInput').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      checkImportedLink();
    }
  });
  $('#linkInput').addEventListener('paste', () => {
    window.setTimeout(() => {
      if ($('#linkInput').value.trim()) checkImportedLink();
    }, 0);
  });
  $('#clearLinkInputBtn').addEventListener('click', () => {
    $('#removeLinkBtn').click();
    $('#linkInput').focus();
  });
  $('#removeLinkBtn').addEventListener('click', async () => {
    const previewId = state.importedLink?.previewId;
    clearImportedPreview(true);
    setImportStatus('');
    if (!previewId) return;
    try {
      await releaseImportedPreview(previewId);
    } catch (error) {
      showToast(error.message || 'Could not remove the audio preview.');
    }
  });

  $('#autoUploadToggle').addEventListener('change', () => {
    const toggle = $('#autoUploadToggle');
    if (toggle.checked && !isRobloxConnected()) {
      toggle.checked = false;
      localStorage.setItem('zeno_auto_upload_roblox', 'false');
      showRobloxConnectModal(true);
      return;
    }
    localStorage.setItem('zeno_auto_upload_roblox', String(toggle.checked));
  });
  $('#configureRobloxBtn').addEventListener('click', () => showRobloxConnectModal());
  $('#connectRobloxBtn').addEventListener('click', () => showRobloxConnectModal());
  $('#robloxCreatorType').addEventListener('change', updateRobloxCreatorLabel);
  $('#robloxConnectForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const apiKey = $('#robloxApiKey').value.trim();
    const creatorId = $('#robloxCreatorId').value.trim();
    const creatorType = $('#robloxCreatorType').value === 'Group' ? 'Group' : 'User';
    const error = $('#robloxConnectError');
    if (!apiKey && !state.robloxServerApiKeyConfigured) {
      error.textContent = 'Enter a Roblox Open Cloud API key or configure ROBLOX_OPEN_CLOUD_KEY in .env.';
      error.classList.remove('hidden');
      return;
    }
    if (!/^\d+$/.test(creatorId)) {
      error.textContent = `${creatorType} ID must contain digits only.`;
      error.classList.remove('hidden');
      return;
    }
    state.robloxApiKey = apiKey;
    state.robloxCreatorId = creatorId;
    state.robloxCreatorType = creatorType;
    if (!isRobloxConnected()) {
      error.textContent = 'Roblox connection is incomplete. Check your API key and creator ID.';
      error.classList.remove('hidden');
      return;
    }
    const toggle = $('#autoUploadToggle');
    if (state.pendingRobloxAutoEnable) toggle.checked = true;
    state.pendingRobloxAutoEnable = false;
    localStorage.setItem('zeno_auto_upload_roblox', String(toggle.checked));
    updateRobloxConnectionUI();
    const resumeAudioProcess = state.pendingAudioProcess;
    closeAllModals();
    showToast('Roblox account connected.');
    if (resumeAudioProcess) processAudioQueue();
  });

  // --- Process Audio ---
  function renderProcessedResults(res, autoUpload) {
    const results = Array.isArray(res.results) ? res.results : (res.result ? [res.result] : []);
    if (!results.length) throw new Error('The server did not return any processed audio.');

    state.audioProcessed = res.user?.audioProcessed ?? (state.audioProcessed + results.length);
    if ($('#audioProcessedCount')) if ($('#audioProcessedCount')) $('#audioProcessedCount').textContent = state.audioProcessed.toLocaleString();
    const result = results[0];
    const speed = result.speed || state.speed.toFixed(2);
    const gain = result.gainLabel || state.gain;
    $('#resTitle').textContent = result.title || 'Processed audio';
    $('#resMeta').textContent = [
      result.duration ? `Duration: ${result.duration}` : '',
      'Format: OGG',
      `Speed: ${speed}x`,
      `Gain: ${gain}`,
    ].filter(Boolean).join(' · ');
    $('#playbackCode').textContent = `PlaybackSpeed = ${result.normalSpeed || state.speed}`;
    $('#robloxResultList').innerHTML = results.map((item) => {
      const status = item.robloxAssetId
        ? '<span class="roblox-result-success">✓ Sent to Roblox Automatically</span>'
        : item.robloxError
          ? `<span class="roblox-result-error">${escapeHtml(item.robloxError)}</span>`
          : '';
      const asset = item.robloxAssetId
        ? `<code class="roblox-asset-value">${escapeHtml(item.robloxAssetId)}</code><button type="button" class="btn-dark-xs" data-copy-asset-id="${escapeHtml(item.robloxAssetId)}">Copy Asset ID</button>`
        : '';
      const download = item.downloadUrl
        ? `<a class="btn-dark-xs" href="${escapeHtml(item.downloadUrl)}" download>Download OGG</a>`
        : '';
      return `<div class="roblox-result-row"><div><strong>${escapeHtml(item.title || 'Processed audio')}</strong><div>${status}</div>${asset ? `<div class="au-status-line">${asset}</div>` : ''}</div><div class="au-status-line">${download}</div></div>`;
    }).join('');
    $('#robloxResultList').classList.toggle('hidden', !(autoUpload || results.length > 1));
    $('#resultArea').classList.remove('hidden');
    state.history.unshift(...results);
    renderHistory();
    if (res.conversionErrors?.length) showToast(res.conversionErrors[0]);
  }

  $('#processImportedLinkBtn').addEventListener('click', async () => {
    if (!state.importedLink?.previewId) {
      setImportStatus(state.lang === 'id' ? 'Pratinjau audio tidak tersedia. Periksa ulang link.' : 'Audio preview is no longer available. Preview the link again.', 'error');
      return;
    }
    if (importedLinkProcessInProgress) return;
    if (state.audioFiles.length >= 50) {
      setImportStatus(state.lang === 'id' ? 'Antrean penuh. Maksimal 50 file per proses.' : 'The queue is full. A maximum of 50 files can be processed at once.', 'error');
      return;
    }

    importedLinkProcessInProgress = true;
    const processButton = $('#processImportedLinkBtn');
    const removeButton = $('#removeLinkBtn');
    processButton.disabled = true;
    removeButton.disabled = true;
    const progressModal = $('#importProgressModal');
    const progressBar = $('#importProgressBar');
    const progressTrack = progressBar.parentElement;
    const startedAt = Date.now();
    progressModal.classList.remove('hidden');
    progressBar.style.width = '0%';
    $('#importProgressPct').textContent = '0%';
    progressTrack.setAttribute('aria-valuenow', '0');
    $('#importElapsedTime').textContent = '00:00';
    const timer = setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
      $('#importElapsedTime').textContent = `${String(Math.floor(elapsedSeconds / 60)).padStart(2, '0')}:${String(elapsedSeconds % 60).padStart(2, '0')}`;
    }, 250);

    try {
      const response = await fetch('/api/process-import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ previewId: state.importedLink.previewId }),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        const error = new Error(result.error || `Audio processing failed (${response.status}).`);
        error.statusCode = response.status;
        throw error;
      }

      const totalBytes = Number(response.headers.get('content-length')) || 0;
      const chunks = [];
      let receivedBytes = 0;
      if (response.body?.getReader) {
        const reader = response.body.getReader();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          receivedBytes += value.byteLength;
          const percent = totalBytes ? Math.min(100, Math.floor((receivedBytes / totalBytes) * 100)) : 0;
          progressBar.style.width = `${percent}%`;
          $('#importProgressPct').textContent = `${percent}%`;
          progressTrack.setAttribute('aria-valuenow', String(percent));
        }
      } else {
        chunks.push(await response.blob());
        receivedBytes = chunks[0].size;
        progressBar.style.width = '100%';
        $('#importProgressPct').textContent = '100%';
        progressTrack.setAttribute('aria-valuenow', '100');
      }
      const mimeType = response.headers.get('content-type') || 'application/octet-stream';
      const blob = new Blob(chunks, { type: mimeType });
      if (!blob.size) throw new Error(state.lang === 'id' ? 'File audio yang diambil kosong.' : 'The fetched audio file is empty.');
      let fileName = response.headers.get('x-import-filename') || state.importedLink.fileName || 'imported-audio';
      try {
        fileName = decodeURIComponent(fileName);
      } catch {
        fileName = state.importedLink.fileName || 'imported-audio';
      }
      state.audioFiles = [...state.audioFiles, new File([blob], fileName, { type: mimeType })];
      renderAudioQueue();
      progressBar.style.width = '100%';
      $('#importProgressPct').textContent = '100%';
      progressTrack.setAttribute('aria-valuenow', '100');
      clearImportedPreview(true);
      setImportStatus(state.lang === 'id' ? 'Audio masuk ke antrean. Tekan Process Audio untuk melanjutkan.' : 'Audio added to the queue. Press Process Audio to continue.', 'success');
    } catch (error) {
      setImportStatus(
        error instanceof Error ? error.message : (state.lang === 'id' ? 'Gagal memproses audio.' : 'Audio processing failed.'),
        'error',
      );
      showToast(error.message || 'Gagal memproses audio.');
      if (error.statusCode === 404 || error.statusCode === 410) clearImportedPreview(false);
    } finally {
      clearInterval(timer);
      progressModal.classList.add('hidden');
      processButton.disabled = false;
      removeButton.disabled = false;
      importedLinkProcessInProgress = false;
    }
  });

  async function processAudioQueue() {
    const autoUpload = $('#autoUploadToggle').checked;
    if (autoUpload && !isRobloxConnected()) {
      state.pendingAudioProcess = true;
      showRobloxConnectModal(true);
      return;
    }
    if (!state.audioFiles.length) {
      showToast('Pilih file audio terlebih dahulu.');
      return;
    }

    const processButton = $('#processAudioBtn');
    processButton.disabled = true;
    $('#progressArea').classList.remove('hidden');
    $('#resultArea').classList.add('hidden');
    $('#progressPct').textContent = '0%';
    $('#progressBar').style.width = '0%';
    let pct = 0;
    const progressTimer = setInterval(() => {
      pct = Math.min(95, pct + 5);
      $('#progressPct').textContent = `${pct}%`;
      $('#progressBar').style.width = `${pct}%`;
    }, 500);

    try {
      const formData = new FormData();
      state.audioFiles.forEach((file) => formData.append('audioFiles', file));
      formData.append('speed', String(state.speed));
      formData.append('gain', state.gain);
      formData.append('autoUploadRoblox', String(autoUpload));
      formData.append('preset', state.preset);
      if (autoUpload) {
        if (state.robloxApiKey) formData.append('robloxApiKey', state.robloxApiKey);
        formData.append('robloxCreatorType', state.robloxCreatorType);
        formData.append('robloxCreatorId', getRobloxCreatorId());
      }

      const response = await fetch('/api/process-audio', { method: 'POST', body: formData });
      const res = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(res.error || `Audio processing failed (${response.status}).`);
      renderProcessedResults(res, autoUpload);
    } catch (error) {
      showToast(error.message || 'Gagal memproses audio.');
    } finally {
      clearInterval(progressTimer);
      $('#progressPct').textContent = '100%';
      $('#progressBar').style.width = '100%';
      $('#progressArea').classList.add('hidden');
      processButton.disabled = false;
    }
  }
  $('#processAudioBtn').addEventListener('click', processAudioQueue);

  $('#copySpeedBtn').addEventListener('click', () => {
    const text = $('#playbackCode').textContent;
    if (!navigator.clipboard?.writeText) return showToast('Clipboard tidak tersedia.');
    navigator.clipboard.writeText(text).then(() => showToast('PlaybackSpeed copied!')).catch(() => showToast('Gagal menyalin PlaybackSpeed.'));
  });
  $('#robloxResultList').addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-copy-asset-id]');
    if (!button) return;
    if (!navigator.clipboard?.writeText) return showToast('Clipboard tidak tersedia.');
    try {
      await navigator.clipboard.writeText(button.dataset.copyAssetId);
      showToast('Roblox Asset ID copied!');
    } catch {
      showToast('Gagal menyalin Roblox Asset ID.');
    }
  });
  $('#playPreviewBtn').addEventListener('click', () => {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 240 * state.speed;
      gain.gain.value = 0.05;
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch {}
    showToast('Playing OGG preview...');
  });
  $('#downloadOggBtn').addEventListener('click', () => {
    const latest = state.history[0];
    if (latest?.downloadUrl) { window.location.href = latest.downloadUrl; return; }
    showToast('Belum ada file hasil proses untuk diunduh.');
  });
  // --- History ---
  function renderHistory() {
    const tbody = $('#historyTbody');
    if (!state.history.length) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--muted);">No conversion history yet.</td></tr>';
      return;
    }
    tbody.innerHTML = state.history.map((h, i) => `
      <tr data-id="${escapeHtml(h.id)}" class="${state.selectedIds.has(h.id) ? 'selected' : ''}">
        <td>${i + 1}</td>
        <td><strong>${escapeHtml(h.title)}</strong></td>
        <td><code>${escapeHtml(h.normalSpeed)}</code></td>
        <td>${escapeHtml(h.uploadTo)}</td>
        <td>${h.robloxAssetId ? `<code>${escapeHtml(h.robloxAssetId)}</code>` : '—'}</td>
        <td>${escapeHtml(h.date)}</td>
      </tr>`).join('');
  }
  $('#historyTbody').addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-id]');
    if (!row) return;
    const id = row.dataset.id;
    if (state.selectedIds.has(id)) state.selectedIds.delete(id);
    else state.selectedIds.add(id);
    renderHistory();
  });
  $('#createPlaylistBtn').addEventListener('click', () => $('#playlistBar').classList.toggle('hidden'));
  $('#selectAllBtn').addEventListener('click', () => {
    if (state.selectedIds.size === state.history.length) state.selectedIds.clear();
    else state.history.forEach((h) => state.selectedIds.add(h.id));
    renderHistory();
  });
  function exportTxtFile(name, text) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    a.download = name;
    a.click();
  }
  $('#savePlaylistBtn').addEventListener('click', () => {
    const name = $('#playlistNameInput').value.trim() || 'ZENO_Playlist';
    const items = state.history.filter((h) => state.selectedIds.has(h.id));
    const list = items.length ? items : state.history;
    exportTxtFile(`${name}.txt`, list.map((h, i) => `${i + 1}. ${h.title} | PlaybackSpeed=${h.normalSpeed}`).join('\n'));
    showToast('Playlist TXT exported!');
  });
  $('#exportTxtBtn').addEventListener('click', () => {
    exportTxtFile('zeno-history.txt', state.history.map((h, i) => `${i + 1}. ${h.title} | ${h.normalSpeed} | ${h.date}`).join('\n'));
  });
  $('#copyDataBtn').addEventListener('click', () => {
    navigator.clipboard?.writeText(state.history.map((h) => `${h.title}\tPlaybackSpeed=${h.normalSpeed}`).join('\n'));
    showToast('History copied!');
  });
  $('#clearAllBtn').addEventListener('click', async () => {
    await api('/api/history', { method: 'DELETE' });
    state.history = [];
    state.selectedIds.clear();
    renderHistory();
  });

  // --- Reviews (5-Column Grid) ---
  function renderReviews() {
    const count = state.reviews.length;
    const avg = count ? (state.reviews.reduce((s, r) => s + r.rating, 0) / count).toFixed(1) : '0.0';
    $('#reviewsSummary').textContent = `${avg} / 5 (${count} reviews)`;
    $('#reviewsGrid5').innerHTML = state.reviews.slice(0, 5).map((r) => {
      const author = String(r.globalName || r.author || r.username || 'Discord User');
      const avatar = safeDiscordAvatarUrl(r.avatarUrl);
      const avatarMarkup = avatar
        ? `<img src="${escapeHtml(avatar)}" alt="" loading="lazy">`
        : escapeHtml(author.charAt(0).toUpperCase());
      return `
        <article class="rev-card">
          <div class="rev-head">
            <span class="rev-avatar">${avatarMarkup}</span>
            <span class="rev-name">${escapeHtml(author)}</span>
          </div>
          <div class="rev-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
          <span class="rev-badge">${escapeHtml(r.badge || 'FREE')}</span>
          <p class="rev-comment">${escapeHtml(r.comment)}</p>
        </article>`;
    }).join('');
  }
  $$('.star-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedRating = Number(btn.dataset.star);
      $$('.star-btn').forEach((s) => s.classList.toggle('active', Number(s.dataset.star) <= state.selectedRating));
      $('#starHint').textContent = `${state.selectedRating} / 5`;
    });
  });
  $('#reviewTextarea').addEventListener('input', () => {
    $('#reviewCharCount').textContent = `${$('#reviewTextarea').value.length} / 500`;
  });
  $('#reviewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!requireDiscordLogin('review')) return;
    const comment = $('#reviewTextarea').value.trim();
    if (!state.selectedRating || !comment) return showToast('Select rating and write a review');

    const res = await api('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating: state.selectedRating, comment }),
    });

    if (!res?.items) return showToast('Could not post review. Please sign in with Discord and try again.');
    state.reviews = res.items;
    $('#reviewTextarea').value = '';
    $('#reviewCharCount').textContent = '0 / 500';
    state.selectedRating = 0;
    $$('.star-btn').forEach((s) => s.classList.remove('active'));
    renderReviews();
    showToast('Review posted!');
  });

  // Boot & Direct Backend Hydration
  function applyPlansFromDb(plans) {
    if (!plans) return;
    if (plans.monthly) {
      const mPrice = $('#monthlyPriceText');
      const mPeriod = $('#monthlyPeriodText');
      const mBadge = $('#monthlyDiscBadge');
      if (mPrice && plans.monthly.price) mPrice.textContent = plans.monthly.price;
      if (mPeriod && plans.monthly.period) mPeriod.textContent = plans.monthly.period;
      if (mBadge) {
        if (plans.monthly.discount) {
          mBadge.textContent = `SAVE ${plans.monthly.discount.replace('-', '')}`;
          mBadge.classList.remove('hidden');
        } else {
          mBadge.classList.add('hidden');
        }
      }
    }
    if (plans.lifetime) {
      const lPrice = $('#lifetimePriceText');
      const lPeriod = $('#lifetimePeriodText');
      const lBadge = $('#lifetimeDiscBadge');
      if (lPrice && plans.lifetime.price) lPrice.textContent = plans.lifetime.price;
      if (lPeriod && plans.lifetime.period) lPeriod.textContent = plans.lifetime.period;
      if (lBadge && plans.lifetime.discount) {
        lBadge.textContent = `MOST POPULAR · SAVE ${plans.lifetime.discount.replace('-', '')}`;
      }
    }
  }

  function applyNotificationsFromDb(notifications) {
    if (!Array.isArray(notifications) || !notifications.length) return;
    $$('.notif-badge').forEach((b) => { b.textContent = String(notifications.length); });
    $$('.notif-dropdown').forEach((dd) => {
      const head = dd.querySelector('.notif-head');
      const headHtml = head ? head.outerHTML : '';
      const itemsHtml = notifications.map((n) => `<div class="notif-item unread">${n.title || n.message}</div>`).join('');
      dd.innerHTML = headHtml + itemsHtml;
    });
  }

  function applyDiscordUser(user) {
    if (user?.signedIn) {
      state.signedIn = true;
      state.userName = user.globalName || user.username || '';
      state.discordId = user.discordId || '';
      state.avatarUrl = user.avatarUrl || '';
      state.userEmail = user.email || '';
      state.userPlan = user.plan || 'FREE';
      state.userQuotaDisplay = user.quota?.display || '';
      state.userStatus = user.status || 'ACTIVE';
      state.audioProcessed = user.audioProcessed ?? state.audioProcessed;
      $('#audioProcessedCount').textContent = state.audioProcessed.toLocaleString();
    } else {
      state.signedIn = false;
      state.userName = '';
      state.discordId = '';
      state.avatarUrl = '';
      state.userEmail = '';
      state.userPlan = 'FREE';
      state.userStatus = 'ACTIVE';
    }
    renderAuthUI();
  }

  async function initApp() {
    setLanguage('en');
    const initialPath = window.location.pathname;
    const initialHash = window.location.hash;
    if (initialPath === '/admin' || initialHash === '#admin') showView('admin');
    else if (initialHash === '#plans' || initialHash === '#converter') showView(1);
    else showView(0);

    const meRequest = api('/api/me').then((response) => {
      if (response) applyDiscordUser(response.user);
      return response;
    });
    const [boot, config, me, robloxConfig] = await Promise.all([api('/api/bootstrap'), api('/api/config'), meRequest, api('/api/roblox/config')]);
    if (boot) {
      if (boot.paymentConfig) state.paymentConfig = boot.paymentConfig;
      if (boot.user) {
        state.audioProcessed = boot.audioProcessed ?? boot.user.audioProcessed ?? state.audioProcessed;
        $('#audioProcessedCount').textContent = state.audioProcessed.toLocaleString();
      }
      if (boot.plans) applyPlansFromDb(boot.plans);
      if (boot.notifications) applyNotificationsFromDb(boot.notifications);
      if (boot.history) state.history = boot.history;
      if (boot.reviews) state.reviews = boot.reviews;
    } else {
      const [hist, rev] = await Promise.all([api('/api/history'), api('/api/reviews')]);
      if (hist?.items) state.history = hist.items;
      if (rev?.items) state.reviews = rev.items;
    }
    if (!me && boot?.user?.signedIn) applyDiscordUser(boot.user);
    if (config?.discordAdminUrl) {
      state.paymentConfig = { ...state.paymentConfig, discordAdminUrl: config.discordAdminUrl };
      if ($('#footerContactLink')) $('#footerContactLink').href = config.discordAdminUrl;
    }
    if (robloxConfig) {
      state.robloxServerApiKeyConfigured = Boolean(robloxConfig.apiKeyConfigured);
      state.robloxServerCreatorId = String(robloxConfig.creatorId || '');
      if (!state.robloxCreatorId && state.robloxServerCreatorId) state.robloxCreatorId = state.robloxServerCreatorId;
    }
    const autoUploadPreference = localStorage.getItem('zeno_auto_upload_roblox') === 'true';
    const autoUploadToggle = $('#autoUploadToggle');
    if (autoUploadToggle) {
      autoUploadToggle.checked = autoUploadPreference && isRobloxConnected();
      if (autoUploadPreference && !autoUploadToggle.checked) localStorage.setItem('zeno_auto_upload_roblox', 'false');
    }

    renderAuthUI();
    updateRobloxConnectionUI();
    renderHistory();
    renderReviews();
    const authParams = new URLSearchParams(window.location.search);
    const urlToken = authParams.get('token');
    if (urlToken) localStorage.setItem('zeno_token', urlToken);
    const loggedInFromDiscord = authParams.get('logged_in') === '1';
    const suspendedFromDiscord = authParams.get('account_suspended') === '1';
    const discordLoginError = authParams.has('discord_error');
    if (urlToken || loggedInFromDiscord || suspendedFromDiscord || discordLoginError) {
      window.history.replaceState({}, '', window.location.pathname + window.location.hash);
    }

    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path === '/admin' || hash === '#admin') showView('admin');
    else if (suspendedFromDiscord) {
      showView(1);
      showDiscordLoginModal('converter', true);
    } else if (loggedInFromDiscord) showView(1);
    else if (hash === '#converter') showView(2);
    else if (hash === '#plans') showView(1);
    else showView(0);
    if (discordLoginError) showToast('Discord login was canceled or could not be completed.');
  }

  // --- Embedded Admin Panel Controller (Terpadu di 1 Aplikasi) ---
  let adminToken = '';
  sessionStorage.removeItem('wx_admin_token');

  function setAdminLoginError(message) {
    const error = $('#adminLoginError');
    if (!error) return;
    error.textContent = message;
    error.classList.toggle('hidden', !message);
  }

  function clearAdminSession(showLogin = true) {
    adminToken = '';
    localStorage.removeItem('adminToken');
    sessionStorage.removeItem('adminToken');
    localStorage.removeItem('wx_admin_token');
    sessionStorage.removeItem('wx_admin_token');
    const dashboard = $('#adminDashboard');
    const loginGate = $('#adminLoginGate');
    if (dashboard) {
      dashboard.hidden = true;
      dashboard.classList.add('hidden');
    }
    if (loginGate) {
      loginGate.hidden = !showLogin;
      loginGate.classList.toggle('hidden', !showLogin);
    }
    if ($('#adminUser')) $('#adminUser').value = '';
    if ($('#adminPass')) $('#adminPass').value = '';
    setAdminLoginError('');
  }

  async function adminApi(url, options = {}) {
    try {
      const res = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken,
          ...(options.headers || {}),
        },
      });
      const data = await res.json();
      if (res.status === 401 && url !== '/api/admin/login') {
        clearAdminSession();
        setAdminLoginError(data.error || 'Sesi admin tidak valid. Silakan login kembali.');
      }
      return data;
    } catch (error) {
      return { ok: false, error: 'Tidak dapat terhubung ke server admin.' };
    }
  }

  function renderAdminDashboard(db) {
    const orders = db.orders || [];
    const users = db.users || [];
    $('#kpiPending').textContent = orders.filter((o) => o.status === 'WAITING VALIDATION').length;
    $('#kpiApproved').textContent = orders.filter((o) => o.status === 'APPROVED').length;
    $('#kpiUsers').textContent = users.length;
    $('#kpiAudio').textContent = (db.stats?.audioProcessed || 1428).toLocaleString();

    $('#mPrice').value = db.plans.monthly.price;
    $('#mOrig').value = db.plans.monthly.originalPrice;
    $('#mDisc').value = db.plans.monthly.discount;
    $('#mPeriod').value = db.plans.monthly.period;
    $('#lPrice').value = db.plans.lifetime.price;
    $('#lOrig').value = db.plans.lifetime.originalPrice;
    $('#lDisc').value = db.plans.lifetime.discount;
    $('#lPeriod').value = db.plans.lifetime.period;

    $('#ordersTbody').innerHTML = orders.map((o) => {
      const cls = o.status === 'APPROVED' ? 'st-ok' : o.status === 'REJECTED' ? 'st-bad' : 'st-wait';
      const avatar = safeDiscordAvatarUrl(o.avatarUrl);
      const user = escapeHtml(o.globalName || o.username || '-');
      return `
        <tr>
          <td><code>${escapeHtml(o.orderId)}</code></td>
          <td><div style="display:flex;align-items:center;gap:7px;">${avatar ? `<img src="${escapeHtml(avatar)}" alt="" style="width:28px;height:28px;border-radius:50%;object-fit:cover;">` : ''}<strong>${user}</strong></div></td>
          <td>${escapeHtml(o.discordId || '-')}</td>
          <td>${escapeHtml(o.email || '-')}</td>
          <td><strong>${escapeHtml(o.plan)}</strong></td>
          <td>${escapeHtml(o.method)}</td>
          <td>${escapeHtml(o.amount || o.amountIdr || '-')}</td>
          <td><span class="status-pill-sm ${cls}">${escapeHtml(o.status)}</span></td>
          <td style="display:flex;gap:6px;">
            <button type="button" class="btn-neon-xs" data-approve="${escapeHtml(o.orderId)}">Approve</button>
            <button type="button" class="btn-danger-xs" data-reject="${escapeHtml(o.orderId)}">Reject</button>
          </td>
        </tr>`;
    }).join('');

    $('#usersTbody').innerHTML = users.map((u) => {
      const status = u.status || (u.active === false ? 'SUSPENDED' : 'ACTIVE');
      const cls = status === 'ACTIVE' ? 'st-ok' : 'st-bad';
      const userId = u.discordId || u.email;
      const avatar = safeDiscordAvatarUrl(u.avatarUrl);
      return `
        <tr>
          <td><div style="display:flex;align-items:center;gap:7px;">${avatar ? `<img src="${escapeHtml(avatar)}" alt="" style="width:28px;height:28px;border-radius:50%;object-fit:cover;">` : ''}<strong>${escapeHtml(u.globalName || u.username || u.name || '-')}</strong></div></td>
          <td>${escapeHtml(u.discordId || '-')}</td>
          <td>${escapeHtml(u.email || '-')}</td>
          <td>
            <select class="select-sm" data-user-plan="${escapeHtml(userId)}">
              <option value="FREE" ${u.plan === 'FREE' ? 'selected' : ''}>FREE</option>
              <option value="MONTHLY" ${u.plan === 'MONTHLY' ? 'selected' : ''}>MONTHLY</option>
              <option value="LIFETIME" ${u.plan === 'LIFETIME' ? 'selected' : ''}>LIFETIME</option>
            </select>
          </td>
          <td><span class="status-pill-sm ${cls}">${escapeHtml(status)}</span></td>
          <td>${Number(u.audioProcessed) || 0}</td>
          <td>
            <button type="button" class="btn-dark-xs" data-toggle-user="${escapeHtml(userId)}">
              ${status === 'ACTIVE' ? 'Suspend' : 'Activate'}
            </button>
          </td>
        </tr>`;
    }).join('');

    $('#adminNotifList').innerHTML = (db.notifications || []).map((n) => `
      <div class="notif-admin-row">
        <span><strong>[${n.date}]</strong> ${n.title}</span>
        <button type="button" class="btn-danger-xs" data-del-notif="${n.id}">Delete</button>
      </div>`).join('');

    $('#adminReviewsList').innerHTML = (db.reviews || []).map((r) => {
      const avatar = safeDiscordAvatarUrl(r.avatarUrl);
      return `
        <div class="notif-admin-row">
          <span>${avatar ? `<img src="${escapeHtml(avatar)}" alt="" style="width:24px;height:24px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:6px;">` : ''}<strong>${escapeHtml(r.globalName || r.username || r.author || 'Discord User')}</strong> (${escapeHtml(r.badge || 'FREE')} · ${'★'.repeat(r.rating)}) — ${escapeHtml(r.comment)}</span>
          <button type="button" class="btn-danger-xs" data-del-rev="${escapeHtml(r.id)}">Delete</button>
        </div>`;
    }).join('');
  }

  async function loadAdminDashboard() {
    const res = await adminApi('/api/admin/dashboard');
    if (res?.ok) {
      $('#adminLoginGate').classList.add('hidden');
      $('#adminDashboard').hidden = false;
      $('#adminDashboard').classList.remove('hidden');
      renderAdminDashboard(res);
      if ($('#webhookUrlInput')) $('#webhookUrlInput').value = res.webhookUrl || '';
      const badge = $('#webhookStatusBadge');
      if (badge) {
        badge.textContent = res.webhookConfigured ? 'Connected — WEB LOGS' : 'Not Configured';
        badge.className = `status-pill-sm ${res.webhookConfigured ? 'st-ok' : 'st-wait'}`;
      }
      if ($('#adminQrisPreview')) $('#adminQrisPreview').src = `/assets/qris.png?v=2&t=${Date.now()}`;
      return true;
    }
    if (res?.error) setAdminLoginError(res.error);
    return false;
  }

  function exitAdminToWebsite() {
    clearAdminSession(false);
    if ($('#adminDashboard')) {
      $('#adminDashboard').hidden = true;
      $('#adminDashboard').classList.add('hidden');
    }
    if ($('#adminLoginGate')) {
      $('#adminLoginGate').hidden = true;
      $('#adminLoginGate').classList.add('hidden');
    }
    setView(1);
    const intro = $('#intro-logo-screen');
    if (intro) intro.remove();
    window.history.replaceState({}, '', '/');
  }

  if ($('#backToSiteFromLoginBtn')) $('#backToSiteFromLoginBtn').addEventListener('click', exitAdminToWebsite);
  if ($('#backToSiteFromAdminBtn')) $('#backToSiteFromAdminBtn').addEventListener('click', exitAdminToWebsite);
  if ($('#adminBrandHome')) $('#adminBrandHome').addEventListener('click', (e) => { e.preventDefault(); exitAdminToWebsite(); });

  if ($('#adminLoginForm')) {
    $('#adminLoginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      setAdminLoginError('');
      const username = $('#adminUser').value;
      const password = $('#adminPass').value;
      const res = await adminApi('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      if (res?.ok && res.token) {
        adminToken = res.token;
        if (await loadAdminDashboard()) showToast('Logged in to Admin Panel');
      } else {
        setAdminLoginError(res?.error || 'Username atau password salah');
      }
    });

    $('#adminLogoutBtn').addEventListener('click', () => {
      const token = adminToken;
      if (token) {
        fetch('/api/admin/logout', {
          method: 'POST',
          headers: { 'x-admin-token': token },
          keepalive: true,
        }).then((res) => {
          if (!res.ok) throw new Error(`Admin logout request failed with status ${res.status}`);
        }).catch((error) => {
          console.error(error);
          showToast('Sesi lokal dihapus, tetapi server tidak mengonfirmasi logout.');
        });
      }
      exitAdminToWebsite();
    });

    $('#refreshAdminBtn').addEventListener('click', loadAdminDashboard);

    async function triggerAdminTestWebhook() {
      const res = await adminApi('/api/admin/test-webhook', { method: 'POST' });
      if (res?.sent) showToast('Log test berhasil dikirim ke Discord WEB LOGS!');
      else showToast(res?.reason || 'Set DISCORD_WEBHOOK_URL di .env untuk mengirim ke Discord');
    }
    $('#testWebhookBtn').addEventListener('click', triggerAdminTestWebhook);
    $('#testWebhookPanelBtn').addEventListener('click', triggerAdminTestWebhook);

    $('#saveWebhookBtn').addEventListener('click', async () => {
      const webhookUrl = $('#webhookUrlInput').value.trim();
      const res = await adminApi('/api/admin/webhook', {
        method: 'PUT',
        body: JSON.stringify({ webhookUrl }),
      });
      if (res?.ok) {
        await loadAdminDashboard();
        showToast('Discord Webhook URL disimpan!');
      }
    });

    $('#uploadQrisBtn').addEventListener('click', async () => {
      const fileInput = $('#qrisFileInput');
      const file = fileInput?.files?.[0];
      if (!file) return showToast('Pilih file gambar QRIS terlebih dahulu');
      const fd = new FormData();
      fd.append('qrisFile', file);
      try {
        const resp = await fetch('/api/admin/upload-qris', {
          method: 'POST',
          headers: { 'x-admin-token': adminToken },
          body: fd,
        });
        const res = await resp.json();
        if (res?.ok) {
          $('#adminQrisPreview').src = `/assets/qris.png?v=2&t=${Date.now()}`;
          fileInput.value = '';
          showToast('Gambar QRIS berhasil diperbarui!');
        } else {
          showToast(res?.error || 'Gagal mengunggah QRIS');
        }
      } catch {
        showToast('Gagal mengunggah QRIS');
      }
    });

    $('#savePlansBtn').addEventListener('click', async () => {
      const res = await adminApi('/api/admin/plans', {
        method: 'PUT',
        body: JSON.stringify({
          monthly: { price: $('#mPrice').value, originalPrice: $('#mOrig').value, discount: $('#mDisc').value, period: $('#mPeriod').value },
          lifetime: { price: $('#lPrice').value, originalPrice: $('#lOrig').value, discount: $('#lDisc').value, period: $('#lPeriod').value },
        }),
      });
      if (res?.ok) {
        applyPlansFromDb(res.plans);
        showToast('Plans saved permanently to database.json!');
      }
    });

    $('#ordersTbody').addEventListener('click', async (e) => {
      const appId = e.target.dataset.approve;
      const rejId = e.target.dataset.reject;
      if (appId) {
        await adminApi(`/api/admin/orders/${appId}/approve`, { method: 'POST' });
        await loadAdminDashboard();
        showToast(`Order ${appId} approved!`);
      } else if (rejId) {
        await adminApi(`/api/admin/orders/${rejId}/reject`, { method: 'POST' });
        await loadAdminDashboard();
        showToast(`Order ${rejId} rejected`);
      }
    });

    $('#usersTbody').addEventListener('click', async (e) => {
      const userId = e.target.dataset.toggleUser;
      if (userId) {
        await adminApi(`/api/admin/users/${encodeURIComponent(userId)}/toggle-status`, { method: 'POST' });
        await loadAdminDashboard();
        showToast('User status updated');
      }
    });

    $('#usersTbody').addEventListener('change', async (e) => {
      const userId = e.target.dataset.userPlan;
      if (userId) {
        await adminApi(`/api/admin/users/${encodeURIComponent(userId)}/plan`, {
          method: 'PUT',
          body: JSON.stringify({ plan: e.target.value }),
        });
        showToast(`Updated ${email} plan to ${e.target.value}`);
      }
    });

    $('#addNotifBtn').addEventListener('click', async () => {
      const title = $('#newNotifInput').value.trim();
      if (!title) return;
      await adminApi('/api/admin/notifications', { method: 'POST', body: JSON.stringify({ title }) });
      $('#newNotifInput').value = '';
      await loadAdminDashboard();
      showToast('Notification published!');
    });

    $('#adminNotifList').addEventListener('click', async (e) => {
      const id = e.target.dataset.delNotif;
      if (id) {
        await adminApi(`/api/admin/notifications/${id}`, { method: 'DELETE' });
        await loadAdminDashboard();
      }
    });

    $('#adminReviewsList').addEventListener('click', async (e) => {
      const id = e.target.dataset.delRev;
      if (id) {
        await adminApi(`/api/admin/reviews/${id}`, { method: 'DELETE' });
        await loadAdminDashboard();
      }
    });

  }

  function runIntroLogoSplash() {
    const intro = $('#intro-logo-screen');
    if (!intro) return;
    let dismissed = false;
    const hideIntro = () => {
      if (dismissed) return;
      dismissed = true;
      intro.classList.add('fade-out');
      setTimeout(() => intro.remove(), 200);
    };
    const authReturn = new URLSearchParams(window.location.search);
    if (authReturn.has('logged_in') || authReturn.has('account_suspended')) {
      hideIntro();
      return;
    }
    intro.addEventListener('click', hideIntro);
    if (document.readyState === 'loading') {
      const fallbackTimer = setTimeout(hideIntro, 300);
      document.addEventListener('DOMContentLoaded', () => {
        clearTimeout(fallbackTimer);
        hideIntro();
      }, { once: true });
    } else {
      hideIntro();
    }
  }

  // --- Background Music (YouTube IFrame API: DZVDriQKxP8 — Terbelah Jadi Dua) ---
  const BGM_VIDEO_ID = 'DZVDriQKxP8';
  let ytPlayer = null;
  let bgmReady = false;
  let bgmUserPaused = false;
  let bgmUserInteracted = false;
  let bgmError = null;
  let bgmAutoPausedBy = new Set();

  function updateBgmToggleUI() {
    const btn = $('#bgmToggleBtn');
    const label = $('#bgmStatusText');
    if (!btn || !label) return;
    let isPlaying = false;
    try {
      if (ytPlayer && bgmReady && typeof ytPlayer.getPlayerState === 'function') {
        const st = ytPlayer.getPlayerState();
        const muted = typeof ytPlayer.isMuted === 'function' ? ytPlayer.isMuted() : false;
        isPlaying = st === window.YT?.PlayerState?.PLAYING && !muted;
      }
    } catch {
      isPlaying = false;
    }
    btn.classList.toggle('is-playing', isPlaying);
    btn.classList.toggle('is-muted', !isPlaying);
    label.textContent = isPlaying ? 'Terbelah Jadi Dua' : 'Terbelah Jadi Dua · Off';
  }

  function startBgmWithSound() {
    if (!ytPlayer || !bgmReady || bgmUserPaused || bgmAutoPausedBy.size > 0) return;
    try {
      if (typeof ytPlayer.unMute === 'function') ytPlayer.unMute();
      if (typeof ytPlayer.setVolume === 'function') ytPlayer.setVolume(100);
      if (typeof ytPlayer.playVideo === 'function') ytPlayer.playVideo();
      setTimeout(updateBgmToggleUI, 180);
    } catch {
      // Ignore browser autoplay restrictions until next user gesture
    }
  }

  function pauseBgmForContext(ctx) {
    bgmAutoPausedBy.add(ctx);
    if (!ytPlayer || !bgmReady) return;
    try {
      if (typeof ytPlayer.pauseVideo === 'function') ytPlayer.pauseVideo();
      setTimeout(updateBgmToggleUI, 100);
    } catch {
      // ignore
    }
  }

  function resumeBgmFromContext(ctx) {
    if (!bgmAutoPausedBy.has(ctx)) return;
    bgmAutoPausedBy.delete(ctx);
    if (bgmAutoPausedBy.size === 0 && !bgmUserPaused && bgmUserInteracted) {
      startBgmWithSound();
    }
  }

  function createBgmPlayer() {
    if (ytPlayer || !window.YT || !window.YT.Player || !$('#yt-bgm-player')) return;
    const playerVars = {
      autoplay: 1,
      loop: 1,
      playlist: BGM_VIDEO_ID,
      controls: 0,
      disablekb: 1,
      playsinline: 1,
      enablejsapi: 1,
    };
    if (window.location.protocol.startsWith('http')) {
      playerVars.origin = window.location.origin;
    }

    ytPlayer = new window.YT.Player('yt-bgm-player', {
      height: '1',
      width: '1',
      videoId: BGM_VIDEO_ID,
      playerVars,
      events: {
        onReady: (event) => {
          bgmReady = true;
          bgmError = null;
          try {
            event.target.unMute();
            event.target.setVolume(100);
            event.target.playVideo();
          } catch {
            // Browser blocked unmuted autoplay
          }
          // Fallback: if browser blocks unmuted autoplay, play muted in background until interaction
          setTimeout(() => {
            try {
              const st = event.target.getPlayerState();
              if (st !== window.YT?.PlayerState?.PLAYING && !bgmUserPaused && bgmAutoPausedBy.size === 0) {
                event.target.mute();
                event.target.setVolume(100);
                event.target.playVideo();
              }
            } catch {
              // ignore
            }
            updateBgmToggleUI();
          }, 450);
          updateBgmToggleUI();
        },
        onStateChange: (event) => {
          if (window.YT && event.data === window.YT.PlayerState.ENDED && !bgmUserPaused && bgmAutoPausedBy.size === 0) {
            event.target.playVideo();
          }
          updateBgmToggleUI();
        },
        onError: (event) => {
          bgmError = event?.data || 'unknown';
          updateBgmToggleUI();
        },
      },
    });
  }

  const prevYtReady = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => {
    if (typeof prevYtReady === 'function') prevYtReady();
    createBgmPlayer();
  };
  if (window.YT && window.YT.Player) {
    createBgmPlayer();
  }

  // Unblock autoplay on first user interaction (pointerdown, click, touchstart, keydown)
  const unlockBgmOnInteraction = (e) => {
    bgmUserInteracted = true;
    if (e.target && e.target.closest && e.target.closest('#bgmToggleBtn')) return;
    if (!bgmReady) {
      createBgmPlayer();
      return;
    }
    if (!bgmUserPaused && bgmAutoPausedBy.size === 0) {
      startBgmWithSound();
      try {
        const st = ytPlayer.getPlayerState();
        const muted = ytPlayer.isMuted();
        if (st === window.YT?.PlayerState?.PLAYING && !muted) {
          ['pointerdown', 'click', 'touchstart', 'keydown'].forEach((evt) => {
            window.removeEventListener(evt, unlockBgmOnInteraction, true);
          });
        }
      } catch {
        // keep listener until playing unmuted
      }
    }
  };
  ['pointerdown', 'click', 'touchstart', 'keydown'].forEach((evt) => {
    window.addEventListener(evt, unlockBgmOnInteraction, true);
  });
  if ($('#intro-logo-screen')) {
    $('#intro-logo-screen').addEventListener('click', () => {
      bgmUserInteracted = true;
      startBgmWithSound();
    }, { once: true });
  }
  if ($('#maybeLaterBtn')) {
    $('#maybeLaterBtn').addEventListener('click', () => {
      bgmUserInteracted = true;
      startBgmWithSound();
    }, { once: true });
  }

  // Floating Music Toggle Button (always sets volume to 100 when unmuting/playing)
  if ($('#bgmToggleBtn')) {
    $('#bgmToggleBtn').addEventListener('click', () => {
      bgmUserInteracted = true;
      if (bgmError) {
        showToast('Audio YouTube diblokir di preview/iframe ini. Buka langsung di browser (localhost:3000).');
        return;
      }
      if (!ytPlayer || !bgmReady) {
        bgmUserPaused = false;
        createBgmPlayer();
        showToast('Memuat lagu Terbelah Jadi Dua...');
        return;
      }
      try {
        const st = ytPlayer.getPlayerState();
        const muted = ytPlayer.isMuted();
        if (st === window.YT?.PlayerState?.PLAYING && !muted) {
          bgmUserPaused = true;
          ytPlayer.pauseVideo();
        } else {
          bgmUserPaused = false;
          bgmAutoPausedBy.clear();
          ytPlayer.unMute();
          ytPlayer.setVolume(100);
          ytPlayer.playVideo();
        }
        setTimeout(updateBgmToggleUI, 150);
      } catch {
        // ignore
      }
    });
  }

  window.addEventListener('popstate', () => {
    if (state.view === 'admin' && window.location.pathname !== '/admin' && window.location.hash !== '#admin') {
      clearAdminSession();
    }
    initApp();
  });

  // Auto-pause BGM if any <audio> or <video> plays in ZENO Converter
  document.addEventListener('play', (e) => {
    if (e.target && (e.target.tagName === 'AUDIO' || e.target.tagName === 'VIDEO')) {
      pauseBgmForContext('converter-media');
    }
  }, true);
  document.addEventListener('pause', (e) => {
    if (e.target && (e.target.tagName === 'AUDIO' || e.target.tagName === 'VIDEO')) {
      resumeBgmFromContext('converter-media');
    }
  }, true);
  document.addEventListener('ended', (e) => {
    if (e.target && (e.target.tagName === 'AUDIO' || e.target.tagName === 'VIDEO')) {
      resumeBgmFromContext('converter-media');
    }
  }, true);

  runIntroLogoSplash();
  initApp();
})();
