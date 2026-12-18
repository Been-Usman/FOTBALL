/* ============================================================
   MARACANA ARENA — EGYPT
   Vanilla JS · localStorage · Bilingual EN/AR
   ============================================================ */

const STORE = {
  customers: 'gpf_customers_v1',
  currentCid: 'gpf_current_cid_v1',
  lang: 'gpf_lang_v1',
  bookings: 'gpf_bookings_v1',
  notifs: 'gpf_notifs_v1',
  settings: 'gpf_settings_v1',
  prices: 'gpf_pitch_prices_v1',
  seeded: 'gpf_seeded_v1',
  adminAuth: 'gpf_admin_auth_v1',
  session: 'gpf_session_v1'
};

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'manu123';

const DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const DAYS_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const DAYS_AR = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const DAYS_AR_SHORT = ['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MONTHS_AR = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONTHS_AR_SHORT = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

const TURFS = [
  {
    id:'t1',
    name:'MARACANA Pitch 1', nameAr:'ماراكانا ١',
    tag:'(Football / Cricket)', tagAr:'(كرة قدم / كريكيت)',
    rating:4.9, reviews:124, dist:'3.2 km', price:220,
    categories:['7-a-side','Football','Top Rated'],
    amenities:[
      { icon:'light', label:'LED Floodlights', labelAr:'إضاءة ليد' },
      { icon:'car', label:'Free Parking', labelAr:'موقف مجاني' },
      { icon:'drop', label:'Showers', labelAr:'دش' },
      { icon:'pitch', label:'FIFA Turf', labelAr:'نجيل صناعي' }
    ],
    img:'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=900&q=75'
  },
  {
    id:'t2',
    name:'Vembley Turf', nameAr:'فيمبلي تيرف',
    tag:'(Football)', tagAr:'(كرة قدم)',
    rating:4.9, reviews:124, dist:'3.2 km', price:180,
    categories:['5-a-side','Football','Top Rated'],
    amenities:[
      { icon:'light', label:'LED Floodlights', labelAr:'إضاءة ليد' },
      { icon:'pitch', label:'Small-Sided Football Pitch', labelAr:'ملعب خماسي' },
      { icon:'car', label:'Parking', labelAr:'موقف' }
    ],
    img:'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=900&q=75'
  },
  {
    id:'t3',
    name:'Champions Pitch', nameAr:'ملعب الأبطال',
    tag:'(Football / Futsal)', tagAr:'(كرة قدم / خماسي)',
    rating:4.7, reviews:86, dist:'1.8 km', price:200,
    categories:['5-a-side','Futsal','Football'],
    amenities:[
      { icon:'light', label:'Night Play', labelAr:'لعب ليلي' },
      { icon:'drop', label:'Showers', labelAr:'دش' },
      { icon:'pitch', label:'Indoor Futsal', labelAr:'صالة خماسي' }
    ],
    img:'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=900&q=75'
  }
];

const FILTERS = [
  { id:'all', en:'All', ar:'الكل' },
  { id:'5-a-side', en:'Small-Sided Football Pitch', ar:'ملعب خماسي' },
  { id:'7-a-side', en:'7-a-side', ar:'سباعي' },
  { id:'Football', en:'Football', ar:'كرة قدم' },
  { id:'Futsal', en:'Futsal', ar:'فوتسال' },
  { id:'Top Rated', en:'Top Rated', ar:'الأعلى تقييماً' }
];

const AMENITY_ICONS = {
  light:'<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/><circle cx="12" cy="12" r="4"/>',
  car:'<path d="M5 17h14M6 12l2-5h8l2 5"/><rect x="3" y="12" width="18" height="5" rx="2"/><circle cx="7" cy="17" r="1.5"/><circle cx="17" cy="17" r="1.5"/>',
  drop:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
  pitch:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M12 5v14"/><circle cx="12" cy="12" r="3"/>'
};

const T = {
  en: {
    splashTitle:'MARACANA <em>ARENA</em>', splashSub:'EGYPT', splashFoot:'Loading your pitch…',
    brandName:'MARACANA <em>ARENA</em>',
    greetingKicker:'Instant Pitch Booking',
    readyToPlay:'Ready to play',
    promoTag:'MARACANA ARENA', promoTitle:'Book your time now', promoSub:'Premium football pitches. Choose your pitch and reserve your time.',
    searchPlaceholder:'Search pitch, area...', location:'Egypt',
    nearby:'Nearby Turfs', venues:'venues', all:'All', permanent:'Permanent', onetime:'One-Time', pending:'Pending',
    bookingsTitle:'My <span>Bookings</span>', notifTitle:'Notifi<span>cations</span>', clearAll:'Clear all',
    navHome:'Home', navBookings:'Bookings', navNotifs:'Notifications', navProfile:'Profile',
    menuBookings:'My Bookings', menuNotifs:'Notifications', menuEdit:'Edit Profile', menuLanguage:'Language', menuAdmin:'Admin Panel', menuLogout:'Logout',
    statTotalLabel:'Bookings', statPermLabel:'Permanent', statActiveLabel:'Active',
    bookNow:'Book Now', bookTurf:'Book Turf', selectOptions:'Select options',
    openNow:'OPEN NOW',
    langTitle:'Choose Your Language', langSub:'Select your preferred language',
    registerTitle:'Create Your Profile', registerSub:'Enter your details to start booking',
    continueBtn:'Continue',
    profileSaved:'Profile saved', loggedOut:'Logged out', welcomeBack:'Welcome back',
    editProfile:'Edit Profile', saveChanges:'Save Changes', removePhoto:'Remove Photo',
    bookingSent:'Booking request sent! Awaiting admin approval.',
    enterName:'Please enter your full name', enterPhone:'Please enter a valid phone number',
    notificationsCleared:'Notifications cleared', settingsSaved:'Settings saved',
    deleted:'Deleted', approved:'Approved', rejected:'Rejected',
    welcomeAdmin:'Welcome, Admin', invalidCred:'Invalid credentials',
    adminLogin:'Admin Access', adminSub:'Sign in to manage bookings, prices, and schedules.',
    username:'Username', password:'Password', signIn:'Sign In', backToApp:'Back to App',
    demoLogin:'DEMO LOGIN',
    fullName:'Full Name', phoneNumber:'Phone Number'
  },
  ar: {
    splashTitle:'ماراكانا <em>أرينا</em>', splashSub:'مصر', splashFoot:'جاري تحميل الملعب…',
    brandName:'ماراكانا <em>أرينا</em>',
    greetingKicker:'حجز فوري للملاعب',
    readyToPlay:'جاهز للعب يا',
    promoTag:'ماراكانا أرينا', promoTitle:'احجز وقتك الآن', promoSub:'ملاعب كرة قدم مميزة. اختر ملعبك واحجز موعدك بسهولة.',
    searchPlaceholder:'ابحث عن ملعب، منطقة...', location:'مصر',
    nearby:'الملاعب القريبة', venues:'ملاعب', all:'الكل', permanent:'دائم', onetime:'مرة واحدة', pending:'قيد الانتظار',
    bookingsTitle:'<span>حجوزاتي</span>', notifTitle:'<span>الإشعارات</span>', clearAll:'مسح الكل',
    navHome:'الرئيسية', navBookings:'الحجوزات', navNotifs:'الإشعارات', navProfile:'الملف',
    menuBookings:'حجوزاتي', menuNotifs:'الإشعارات', menuEdit:'تعديل الملف', menuLanguage:'اللغة', menuAdmin:'لوحة الإدارة', menuLogout:'تسجيل الخروج',
    statTotalLabel:'الحجوزات', statPermLabel:'دائم', statActiveLabel:'نشط',
    bookNow:'احجز الآن', bookTurf:'احجز الملعب', selectOptions:'اختر الخيارات',
    openNow:'مفتوح الآن',
    langTitle:'اختر لغتك', langSub:'اختر اللغة المفضلة',
    registerTitle:'أنشئ ملفك', registerSub:'أدخل بياناتك لبدء الحجز',
    continueBtn:'متابعة',
    profileSaved:'تم حفظ الملف', loggedOut:'تم تسجيل الخروج', welcomeBack:'مرحباً بعودتك',
    editProfile:'تعديل الملف', saveChanges:'حفظ التغييرات', removePhoto:'إزالة الصورة',
    bookingSent:'تم إرسال طلب الحجز! في انتظار موافقة الإدارة.',
    enterName:'يرجى إدخال الاسم الكامل', enterPhone:'يرجى إدخال رقم هاتف صحيح',
    notificationsCleared:'تم مسح الإشعارات', settingsSaved:'تم حفظ الإعدادات',
    deleted:'تم الحذف', approved:'تمت الموافقة', rejected:'تم الرفض',
    welcomeAdmin:'مرحباً أيها المدير', invalidCred:'بيانات دخول غير صحيحة',
    adminLogin:'دخول الإدارة', adminSub:'سجل الدخول لإدارة الحجوزات والأسعار والجداول.',
    username:'اسم المستخدم', password:'كلمة المرور', signIn:'تسجيل الدخول', backToApp:'العودة للتطبيق',
    demoLogin:'دخول تجريبي',
    fullName:'الاسم الكامل', phoneNumber:'رقم الهاتف'
  }
};

let LANG = 'en';
function t(key){ return (T[LANG] && T[LANG][key]) || T.en[key] || key; }
function isAr(){ return LANG === 'ar'; }
function dayName(i){ return isAr() ? DAYS_AR[i] : DAYS[i]; }
function dayShort(i){ return isAr() ? DAYS_AR_SHORT[i] : DAYS_SHORT[i]; }
function monthName(i){ return isAr() ? MONTHS_AR[i] : MONTHS[i]; }
function monthShort(i){ return isAr() ? MONTHS_AR_SHORT[i] : MONTHS_SHORT[i]; }
function escapeHTML(v){ return String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function load(key, fallback){
  try{ const raw = localStorage.getItem(key); return raw === null ? fallback : JSON.parse(raw); }
  catch(e){ return fallback; }
}
function save(key, val){ try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){} }

const state = {
  view:'home',
  selectedDate:null,
  selectedTurfId:'t1',
  duration:1,
  selectedTime:null,
  bookingType:null,
  bookingsTab:'all',
  search:'',
  activeFilter:'all',
  favorites:new Set(),
  bookingPageStep:'select',
  pageTurfId:'t1',
  adminPage:'overview'
};

function getSettings(){ return load(STORE.settings, { open:8, close:22, adminPhone:'+20 100 000 0000' }); }
function saveSettings(s){ save(STORE.settings, s); }
function getPitchPrice(turf){ const prices = load(STORE.prices, {}); return Number(prices[turf.id] ?? turf.price); }

function pad(n){ return String(n).padStart(2,'0'); }
function fmtISO(d){ return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function parseISO(s){ const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); }
function addDays(d, n){ const x = new Date(d); x.setDate(x.getDate()+n); return x; }
function dayOfWeekISO(s){ return parseISO(s).getDay(); }
function dateLabel(s){ const d = parseISO(s); return `${dayName(d.getDay())}, ${d.getDate()} ${monthName(d.getMonth())} ${d.getFullYear()}`; }
function timeLabel(hhmm){
  const [h,m] = hhmm.split(':').map(Number);
  const ampm = h >= 12 ? (isAr()?'م':'PM') : (isAr()?'ص':'AM');
  let hr = h % 12; if(hr === 0) hr = 12;
  return `${hr}:${pad(m)} ${ampm}`;
}
function toMin(hhmm){ const [h,m] = hhmm.split(':').map(Number); return h*60+m; }
function fromMin(min){ return `${pad(Math.floor(min/60))}:${pad(min%60)}`; }
function overlaps(aStart, aEnd, bStart, bEnd){ return toMin(aStart) < toMin(bEnd) && toMin(bStart) < toMin(aEnd); }
function makeRef(){ const s='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let out='MA-'; for(let i=0;i<6;i++) out+=s[Math.floor(Math.random()*s.length)]; return out; }

function getCustomers(){ return load(STORE.customers, []); }
function setCustomers(c){ save(STORE.customers, c); }
function getCurrentCid(){ return load(STORE.currentCid, null); }
function setCurrentCid(id){ save(STORE.currentCid, id); }
function getCurrentCustomer(){
  const cid = getCurrentCid(); if(!cid) return null;
  return getCustomers().find(c => c.id === cid) || null;
}
function saveCustomer(cust){
  const list = getCustomers();
  const i = list.findIndex(c => c.id === cust.id);
  if(i >= 0) list[i] = cust; else list.push(cust);
  setCustomers(list);
}
function createCustomer(name, phone, photo){
  const cust = { id:'c_'+Date.now()+'_'+Math.floor(Math.random()*9999), name, phone, photo: photo || null, createdAt: Date.now() };
  saveCustomer(cust); setCurrentCid(cust.id); return cust;
}
function findCustomerByPhone(phone){
  return getCustomers().find(c => c.phone.replace(/\s/g,'') === phone.replace(/\s/g,''));
}

/* SESSION — remember user */
function hasSession(){ return !!getCurrentCustomer() && load(STORE.session, false) === true; }
function setSession(on){ save(STORE.session, !!on); }
function clearSession(){ setCurrentCid(null); setSession(false); }

function getBookings(){ return load(STORE.bookings, []); }
function setBookings(b){ save(STORE.bookings, b); }
function myBookings(){ const c = getCurrentCustomer(); if(!c) return []; return getBookings().filter(b => b.customerId === c.id); }
function getNotifs(){ return load(STORE.notifs, []); }
function setNotifs(n){ save(STORE.notifs, n); }
function myNotifs(){ const c = getCurrentCustomer(); if(!c) return []; return getNotifs().filter(n => n.customerId === c.id); }

function pushNotif(customerId, title, body){
  const list = getNotifs();
  list.unshift({ id:'n_'+Date.now()+'_'+Math.floor(Math.random()*9999), customerId, title, body, time:Date.now(), read:false });
  setNotifs(list); renderBadges();
}
function unreadCount(){
  const c = getCurrentCustomer(); if(!c) return 0;
  return myNotifs().filter(n => !n.read).length;
}

function seedData(){
  if(localStorage.getItem(STORE.seeded)) return;
  const today = new Date();
  const nextSunday = (() => { const d = new Date(today); const diff = (7 - d.getDay()) % 7 || 7; d.setDate(d.getDate()+diff); return fmtISO(d); })();
  const nextMonday = fmtISO(addDays(parseISO(nextSunday), 1));
  setBookings([
    { id:'b_demo1', ref:'MA-DEMO01', customerId:'c_demo', turfId:'t1', turfName:'MARACANA Pitch 1 (Football / Cricket)', customer:'Alex Morgan', phone:'+20 100 111 2222', date:nextSunday, day:'Sunday', start:'12:00', end:'13:00', duration:1, type:'permanent', recurringDay:0, status:'ACTIVE PERMANENT', createdAt:Date.now()-86400000*2, price:220 },
    { id:'b_demo2', ref:'MA-DEMO02', customerId:'c_demo', turfId:'t2', turfName:'Vembley Turf (Football)', customer:'Sam Rivera', phone:'+20 100 333 4444', date:nextMonday, day:'Monday', start:'18:00', end:'20:00', duration:2, type:'onetime', recurringDay:null, status:'PENDING', createdAt:Date.now()-3600000, price:360 },
    { id:'b_demo3', ref:'MA-DEMO03', customerId:'c_demo', turfId:'t3', turfName:'Champions Pitch (Football / Futsal)', customer:'Jamie Lee', phone:'+20 100 555 6666', date:fmtISO(addDays(today,3)), day:DAYS[addDays(today,3).getDay()], start:'19:00', end:'21:00', duration:2, type:'onetime', recurringDay:null, status:'BOOKED', createdAt:Date.now()-86400000, price:400 }
  ]);
  setNotifs([ { id:'n_1', customerId:'c_demo', title:'Permanent Booking Approved', body:'Your permanent booking for every Sunday 12:00 PM – 1:00 PM is now ACTIVE.', time:Date.now()-86400000, read:false } ]);
  saveSettings({ open:8, close:22, adminPhone:'+20 100 000 0000' });
  localStorage.setItem(STORE.seeded, '1');
}

/* TOAST */
let toastTimer = null;
function toast(msg, isErr){
  const el = document.getElementById('toast');
  const p = document.getElementById('toastMsg');
  if(!el) return;
  p.textContent = msg;
  el.classList.toggle('err', !!isErr);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* AVAILABILITY */
function isSlotBlocked(dateISO, start, end, turfIdOverride){
  const dow = dayOfWeekISO(dateISO);
  const bookings = getBookings();
  const turfId = turfIdOverride || state.pageTurfId || state.selectedTurfId || 't1';
  for(const b of bookings){
    if(b.turfId !== turfId) continue;
    if(b.type === 'onetime' && ['BOOKED','PENDING'].includes(b.status) && b.date === dateISO && overlaps(start,end,b.start,b.end)) return { blocked:true, reason:'Booked ('+b.ref+')' };
    if(b.type === 'permanent' && ['ACTIVE PERMANENT','PENDING'].includes(b.status) && b.recurringDay === dow && overlaps(start,end,b.start,b.end)) return { blocked:true, reason:'Permanent ('+b.ref+')' };
  }
  return { blocked:false };
}
function availableSlots(dateISO, duration){
  const s = getSettings();
  const openMin = s.open*60, closeMin = s.close*60, durMin = duration*60;
  const list = [];
  for(let tm = openMin; tm + durMin <= closeMin; tm += 60){
    const start = fromMin(tm), end = fromMin(tm+durMin);
    const chk = isSlotBlocked(dateISO, start, end);
    list.push({ start, end, blocked: chk.blocked, reason: chk.reason || '' });
  }
  return list;
}

/* ONBOARDING */
function openOnboard(mode){
  const el = document.getElementById('onboard');
  el.classList.add('open');
  if(mode === 'language') renderLanguageChoice(el);
  else renderRegister(el);
}
function closeOnboard(){ document.getElementById('onboard').classList.remove('open'); }

function renderLanguageChoice(el){
  el.innerHTML = `
    <div class="ob-card">
      <div class="ob-head">
        <div class="splash-logo"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#1a0f08" stroke-width="1.7"/><path d="m12 6.5 3.4 2.5-1.3 4h-4.2l-1.3-4L12 6.5Z" fill="#1a0f08"/></svg></div>
        <h2>Choose Your Language</h2>
        <p>Select your preferred language</p>
      </div>
      <div class="lang-grid">
        <button class="lang-btn" data-lang="en">
          <svg class="egypt-flag uk-flag" viewBox="0 0 60 36"><rect width="60" height="36" fill="#012169"/><path d="M0 0 60 36M60 0 0 36" stroke="#fff" stroke-width="8"/><path d="M0 0 60 36M60 0 0 36" stroke="#C8102E" stroke-width="3.5"/><path d="M30 0v36M0 18h60" stroke="#fff" stroke-width="12"/><path d="M30 0v36M0 18h60" stroke="#C8102E" stroke-width="6"/></svg>
          <div class="lang-name">English</div>
        </button>
        <button class="lang-btn" data-lang="ar">
          <svg class="egypt-flag" viewBox="0 0 36 24"><rect width="36" height="8" fill="#CE1126"/><rect y="8" width="36" height="8" fill="#fff"/><rect y="16" width="36" height="8" fill="#000"/><circle cx="18" cy="12" r="2.2" fill="#C09300"/></svg>
          <div class="lang-name">العربية</div>
        </button>
      </div>
    </div>
  `;
  el.querySelectorAll('[data-lang]').forEach(b => {
    b.onclick = () => {
      LANG = b.dataset.lang;
      save(STORE.lang, LANG);
      applyLanguage();
      renderRegister(el);
    };
  });
}

function renderRegister(el){
  const existing = getCurrentCustomer();
  const tk = (key) => isAr() ? `<span class="ar-text" style="display:inline-block;">${t(key)}</span>` : t(key);
  el.innerHTML = `
    <div class="ob-card">
      <div class="ob-head">
        <div class="splash-logo"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#1a0f08" stroke-width="1.7"/><path d="m12 6.5 3.4 2.5-1.3 4h-4.2l-1.3-4L12 6.5Z" fill="#1a0f08"/></svg></div>
        <h2>${tk('registerTitle')}</h2>
        <p>${tk('registerSub')}</p>
      </div>
      <div class="field">
        <label>${tk('fullName')}</label>
        <input type="text" id="regName" placeholder="${isAr()?'مثال: أحمد محمد':'e.g. Ahmed Mohamed'}" value="${existing ? escapeHTML(existing.name) : ''}" />
      </div>
      <div class="field">
        <label>${tk('phoneNumber')}</label>
        <input type="tel" id="regPhone" placeholder="${isAr()?'مثال: +20 100 000 0000':'e.g. +20 100 000 0000'}" value="${existing ? escapeHTML(existing.phone) : ''}" />
      </div>
      <button class="btn btn-primary btn-block" id="regContinue">${tk('continueBtn')}</button>
      <button class="btn btn-ghost btn-block mt-8" id="regLangChange">${isAr()?'تغيير اللغة':'Change Language'}</button>
    </div>
  `;
  el.querySelector('#regLangChange').onclick = () => renderLanguageChoice(el);
  el.querySelector('#regContinue').onclick = () => {
    const name = el.querySelector('#regName').value.trim();
    const phone = el.querySelector('#regPhone').value.trim();
    if(name.length < 2){ toast(t('enterName'), true); return; }
    if(phone.length < 6){ toast(t('enterPhone'), true); return; }
    const found = findCustomerByPhone(phone);
    if(found){
      saveCustomer({ ...found, name, phone });
      setCurrentCid(found.id);
      toast(t('welcomeBack'));
    } else {
      createCustomer(name, phone);
      toast(t('profileSaved'));
    }
    renderProfileSetup(el);
  };
}

function renderProfileSetup(el){
  const c = getCurrentCustomer();
  el.innerHTML = `
    <div class="ob-card">
      <div class="ob-head">
        <div class="splash-logo"><i class="fa-solid fa-user-plus" style="font-size:26px;color:#fff"></i></div>
        <h2>${isAr()?'أضف صورة ملفك الشخصي':'Upload your profile photo'}</h2>
        <p>${isAr()?'يمكنك إضافة صورة الآن أو تخطي هذه الخطوة.':'Add a photo so your profile is easy to recognise. You can skip this for now.'}</p>
      </div>
      <label class="profile-upload-preview" for="setupPhoto">
        <i class="fa-solid fa-camera"></i>
        <span>${isAr()?'اختر صورة':'Choose photo'}</span>
      </label>
      <input type="file" id="setupPhoto" accept="image/png,image/jpeg,image/jpg,image/webp" class="hide">
      <button class="btn btn-primary btn-block" id="setupContinue">${t('continueBtn')}</button>
      <button class="btn btn-ghost btn-block mt-8" id="setupSkip">${isAr()?'تخطي الآن':'Skip for now'}</button>
    </div>
  `;
  const file = el.querySelector('#setupPhoto'), preview = el.querySelector('.profile-upload-preview');
  file.onchange = () => {
    const f = file.files && file.files[0]; if(!f) return;
    const r = new FileReader();
    r.onload = e => {
      preview.style.backgroundImage = `url(${e.target.result})`;
      preview.classList.add('has-photo');
      preview.innerHTML = '';
      preview.dataset.photo = e.target.result;
    };
    r.readAsDataURL(f);
  };
  const finish = () => {
    if(c && preview.dataset.photo){ c.photo = preview.dataset.photo; saveCustomer(c); }
    setSession(true);
    closeOnboard(); bootApp();
  };
  el.querySelector('#setupContinue').onclick = finish;
  el.querySelector('#setupSkip').onclick = finish;
}

/* LANGUAGE / GREETING */
function updateGreeting(){
  const c = getCurrentCustomer();
  const firstName = c && c.name ? c.name.trim().split(/\s+/)[0] : (isAr()?'كابتن':'Player');
  document.getElementById('greetingKicker').textContent = t('greetingKicker');
  document.getElementById('homeTitle').innerHTML = `${t('readyToPlay')}, <span>${escapeHTML(firstName)}</span>?`;
  const av = document.getElementById('homeAvatarBtn');
  if(c && c.photo) av.innerHTML = `<img src="${c.photo}" alt="avatar" />`;
  else av.textContent = firstName.charAt(0).toUpperCase();
  // top avatar
  const top = document.getElementById('topProfileBtn');
  if(top){
    if(c && c.photo) top.innerHTML = `<img src="${c.photo}" alt="avatar" />`;
    else top.textContent = firstName.charAt(0).toUpperCase();
  }
  // dropdown header
  const pdA = document.getElementById('pdAvatar');
  if(pdA){
    if(c && c.photo) pdA.innerHTML = `<img src="${c.photo}" alt="avatar" />`;
    else pdA.textContent = firstName.charAt(0).toUpperCase();
  }
  const pdN = document.getElementById('pdName'); if(pdN) pdN.textContent = c ? c.name : 'Guest Player';
  const pdP = document.getElementById('pdPhone'); if(pdP) pdP.textContent = c ? c.phone : '+20 100 000 0000';
  const pn = document.getElementById('profileName'); if(pn && c) pn.textContent = c.name;
  const pp = document.getElementById('profilePhone'); if(pp && c) pp.textContent = c.phone;
  const pav = document.getElementById('profileAvatar');
  if(pav && c){
    if(c.photo) pav.innerHTML = `<img src="${c.photo}" alt="avatar" /><div class="avatar-edit" id="avatarEditBtn"><svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"/></svg></div>`;
    else pav.innerHTML = `${c.name.charAt(0).toUpperCase()}<div class="avatar-edit" id="avatarEditBtn"><svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"/></svg></div>`;
  }
}

function applyLanguage(){
  document.documentElement.lang = isAr() ? 'ar' : 'en';
  document.body.style.fontFamily = isAr() ? "var(--font-ar), var(--font)" : "var(--font)";
  const set = (id, prop, val) => { const el = document.getElementById(id); if(el) el[prop] = val; };
  set('splashTitle', 'innerHTML', t('splashTitle'));
  document.querySelector('.splash-sub') && (document.querySelector('.splash-sub').textContent = t('splashSub'));
  document.querySelector('.splash-foot') && (document.querySelector('.splash-foot').textContent = t('splashFoot'));
  set('brandName', 'innerHTML', t('brandName'));
  set('promoTag', 'textContent', t('promoTag'));
  set('promoTitle', 'textContent', t('promoTitle'));
  set('promoSub', 'textContent', t('promoSub'));
  const si = document.getElementById('searchInput'); if(si) si.placeholder = t('searchPlaceholder');
  set('locText', 'textContent', t('location'));
  set('nearbyTitle', 'textContent', t('nearby'));
  set('bookingsTitle', 'innerHTML', t('bookingsTitle'));
  document.querySelectorAll('[data-bt]').forEach(b => b.textContent = t(b.dataset.bt));
  set('notifTitle', 'innerHTML', t('notifTitle'));
  set('clearNotifs', 'textContent', t('clearAll'));
  set('statTotalLabel', 'textContent', t('statTotalLabel'));
  set('statPermLabel', 'textContent', t('statPermLabel'));
  set('statActiveLabel', 'textContent', t('statActiveLabel'));
  set('menuBookings', 'textContent', t('menuBookings'));
  set('menuNotifs', 'textContent', t('menuNotifs'));
  set('menuEdit', 'textContent', t('menuEdit'));
  set('menuLanguage', 'textContent', t('menuLanguage'));
  set('menuLangValue', 'textContent', isAr() ? 'العربية' : 'EN');
  set('menuAdmin', 'textContent', t('menuAdmin'));
  set('menuLogout', 'textContent', t('menuLogout'));
  set('navHome', 'textContent', t('navHome'));
  set('navBookings', 'textContent', t('navBookings'));
  set('navNotifs', 'textContent', t('navNotifs'));
  set('navProfile', 'textContent', t('navProfile'));
  set('bpTitle', 'textContent', t('bookTurf'));
  set('bpSub', 'textContent', t('selectOptions'));
  renderFilters(); updateGreeting();
}

/* HOME */
function renderFilters(){
  const strip = document.getElementById('filterStrip'); if(!strip) return;
  strip.innerHTML = FILTERS.map(f => `<button class="filter-pill ${state.activeFilter===f.id?'on':''}" data-filter="${f.id}">${isAr()?f.ar:f.en}</button>`).join('');
  strip.querySelectorAll('[data-filter]').forEach(btn => {
    btn.onclick = () => { state.activeFilter = btn.dataset.filter; renderFilters(); renderTurfs(); };
  });
}

function renderDateStrip(){
  const strip = document.getElementById('dateStrip'); if(!strip) return;
  const today = new Date(); today.setHours(0,0,0,0);
  strip.innerHTML = '';
  for(let i=0;i<15;i++){
    const d = addDays(today, i);
    const iso = fmtISO(d);
    const chip = document.createElement('button');
    chip.className = 'date-chip' + (iso === state.selectedDate ? ' selected' : '') + (i === 0 ? ' today' : '');
    chip.innerHTML = `<div class="dow">${dayShort(d.getDay())}</div><div class="dom">${d.getDate()}</div><div class="mon">${monthShort(d.getMonth())}</div>`;
    chip.onclick = () => {
      state.selectedDate = iso; state.selectedTime = null; state.bookingType = null;
      renderDateStrip(); renderTurfs();
    };
    strip.appendChild(chip);
  }
  const sel = parseISO(state.selectedDate);
  const ml = document.getElementById('monthLabel'); if(ml) ml.textContent = `${monthName(sel.getMonth())} ${sel.getFullYear()}`;
  const dl = document.getElementById('dayCountLabel'); if(dl) dl.textContent = dateLabel(state.selectedDate);
}

function renderTurfs(){
  const wrap = document.getElementById('turfList'); if(!wrap) return;
  const q = state.search.toLowerCase().trim();
  const list = TURFS.filter(tf => {
    const catLabels = tf.categories.map(c => { const f = FILTERS.find(x => x.id === c); return f ? (isAr()?f.ar:f.en) : c; }).join(' ');
    const nm = (isAr()?tf.nameAr:tf.name) + ' ' + (isAr()?tf.tagAr:tf.tag) + ' ' + catLabels;
    return (!q || nm.toLowerCase().includes(q)) && (state.activeFilter === 'all' || tf.categories.includes(state.activeFilter));
  });
  document.getElementById('turfCount').textContent = `${list.length} ${t('venues')}`;
  if(!list.length){ wrap.innerHTML = `<div class="empty-note">${isAr()?'لا توجد ملاعب مطابقة.':'No turfs match your search.'}</div>`; return; }

  wrap.innerHTML = list.map(tf => {
    const name = isAr() ? tf.nameAr : tf.name;
    const tag = isAr() ? tf.tagAr : tf.tag;
    const price = getPitchPrice(tf);
    const amenitiesHtml = tf.amenities.map(a => `
      <span class="amenity-chip"><svg viewBox="0 0 24 24">${AMENITY_ICONS[a.icon]||AMENITY_ICONS.pitch}</svg>${isAr()?a.labelAr:a.label}</span>
    `).join('');
    return `
      <div class="turf-card ${tf.id===state.selectedTurfId?'selected':''}">
        <div class="turf-media" style="background-image:url('${tf.img}')">
          <div class="live-tag"><span class="live-dot"></span>${t('openNow')}</div>
          <button class="fav ${state.favorites.has(tf.id)?'on':''}" data-fav="${tf.id}">
            <svg viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>
          </button>
          <div class="rating-float">
            <svg viewBox="0 0 24 24"><path d="m12 2 3 7 7 .6-5.3 4.7 1.6 7.2L12 17.8 5.7 21.5l1.6-7.2L2 9.6 9 9l3-7Z"/></svg>
            ${tf.rating} <small>(${tf.reviews})</small>
          </div>
          <div class="price-tag"><b>${price}</b> EGP/hr</div>
        </div>
        <div class="turf-body">
          <div class="turf-head-row">
            <div class="turf-name">${name}<small>${tag}</small></div>
            <div class="turf-dist-pill"><svg viewBox="0 0 24 24"><path d="M12 2 4 9c0 6 8 13 8 13s8-7 8-13l-8-7Z"/></svg>${tf.dist}</div>
          </div>
          <div class="amenity-row">${amenitiesHtml}</div>
          <button class="btn btn-primary" data-book="${tf.id}">${t('bookNow')}</button>
        </div>
      </div>
    `;
  }).join('');

  wrap.querySelectorAll('[data-fav]').forEach(b => {
    b.onclick = e => {
      e.stopPropagation();
      const id = b.dataset.fav;
      if(state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
      renderTurfs();
    };
  });
  wrap.querySelectorAll('[data-book]').forEach(b => {
    b.onclick = () => openBookingPage(b.dataset.book);
  });
}

/* BOOKING PAGE */
function openBookingPage(turfId){
  state.pageTurfId = turfId;
  state.bookingPageStep = 'select';
  document.getElementById('bookingPage').classList.add('open');
  renderBookingBody();
}
function closeBookingPage(){
  document.getElementById('bookingPage').classList.remove('open');
}
function renderBookingBody(){
  const tf = TURFS.find(x => x.id === state.pageTurfId) || TURFS[0];
  const body = document.getElementById('bpBody');
  body.innerHTML = `
    <div class="bp-sticky">
      <div class="bp-summary-cards">
        <div class="bp-mini"><div class="k">Turf</div><div class="v">${isAr()?tf.nameAr:tf.name}</div></div>
        <div class="bp-mini"><div class="k">Date</div><div class="v">${dateLabel(state.selectedDate)}</div></div>
        <div class="bp-mini"><div class="k">Time</div><div class="v">${state.selectedTime || '—'}</div></div>
        <div class="bp-mini price-mini"><div class="k">Total</div><div class="v">${getPitchPrice(tf) * state.duration} EGP</div></div>
      </div>
    </div>
    <div class="step">
      <div class="step-label"><span class="step-num">1</span> Select Duration</div>
      <div class="grid-2x2">
        ${[1,2,3,4].map(h => `<button class="opt-chip ${state.duration===h?'on':''}" data-dur="${h}">${h} ${h===1?'Hour':'Hours'}</button>`).join('')}
      </div>
    </div>
    <div class="step">
      <div class="step-label"><span class="step-num">2</span> Select Available Time</div>
      <div class="time-grid">
        ${availableSlots(state.selectedDate, state.duration).map(s => `
          <button class="time-card ${s.blocked?'off':''} ${state.selectedTime===s.start?'on':''}" ${s.blocked?'disabled':''} data-slot="${s.start}">
            <span class="t-start">${timeLabel(s.start)}</span>
            <span class="t-line"></span>
            <span class="t-end">${timeLabel(s.end)}</span>
            <span class="t-state">${s.blocked ? 'Booked' : 'Available'}</span>
          </button>
        `).join('')}
      </div>
    </div>
    <button class="btn btn-primary btn-block mt-16" id="bpContinue">Continue to Details</button>
  `;
  body.querySelectorAll('[data-dur]').forEach(b => {
    b.onclick = () => { state.duration = Number(b.dataset.dur); renderBookingBody(); };
  });
  body.querySelectorAll('[data-slot]').forEach(b => {
    b.onclick = () => { state.selectedTime = b.dataset.slot; renderBookingBody(); };
  });
  const cont = body.querySelector('#bpContinue');
  if(cont) cont.onclick = () => {
    if(!state.selectedTime){ toast('Select a time slot first', true); return; }
    const c = getCurrentCustomer();
    if(!c){ closeBookingPage(); openOnboard('language'); return; }
    const tfx = TURFS.find(x => x.id === state.pageTurfId) || TURFS[0];
    const dur = state.duration;
    const [h,m] = state.selectedTime.split(':').map(Number);
    const end = fromMin(h*60 + m + dur*60);
    const price = getPitchPrice(tfx) * dur;
    const booking = {
      id:'b_'+Date.now()+'_'+Math.floor(Math.random()*9999),
      ref: makeRef(),
      customerId: c.id,
      turfId: tfx.id,
      turfName: (isAr()?tfx.nameAr:tfx.name) + ' ' + (isAr()?tfx.tagAr:tfx.tag),
      customer: c.name,
      phone: c.phone,
      date: state.selectedDate,
      day: dayName(dayOfWeekISO(state.selectedDate)),
      start: state.selectedTime,
      end,
      duration: dur,
      type:'onetime',
      recurringDay:null,
      status:'PENDING',
      createdAt: Date.now(),
      price
    };
    const list = getBookings(); list.unshift(booking); setBookings(list);
    pushNotif(c.id, 'Booking request sent', `Your booking ${booking.ref} for ${booking.date} ${booking.start}–${booking.end} is pending approval.`);
    closeBookingPage();
    App.nav('bookings');
    toast(t('bookingSent'));
  };
}

/* MY BOOKINGS + NOTIFS (user side) */
function renderMyBookings(){
  const el = document.getElementById('bookingsList'); if(!el) return;
  let list = myBookings();
  if(state.bookingsTab === 'permanent') list = list.filter(b => b.type === 'permanent');
  else if(state.bookingsTab === 'onetime') list = list.filter(b => b.type === 'onetime');
  else if(state.bookingsTab === 'pending') list = list.filter(b => b.status === 'PENDING');
  if(!list.length){ el.innerHTML = `<div class="empty-note">${isAr()?'لا توجد حجوزات بعد.':'No bookings yet.'}</div>`; return; }
  el.innerHTML = list.map(b => `
    <div class="booking-card">
      <div class="booking-top">
        <div>
          <div class="booking-title">${escapeHTML(b.turfName)}</div>
          <div class="booking-ref">${b.ref}</div>
        </div>
        <span class="pill ${b.status === 'PENDING' ? 'pending' : b.status === 'ACTIVE PERMANENT' ? 'active' : b.status === 'REJECTED' ? 'rejected' : 'booked'}">${b.status}</span>
      </div>
      <div class="ticket-divider"></div>
      <div class="booking-lines">
        <div class="bline"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg><b>${b.date}</b> · ${b.start}–${b.end}</div>
        <div class="bline"><svg viewBox="0 0 24 24"><path d="M12 2 4 9c0 6 8 13 8 13s8-7 8-13l-8-7Z"/></svg>${escapeHTML(b.turfName)}</div>
        <div class="bline"><svg viewBox="0 0 24 24"><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18"/></svg>${b.duration} ${b.duration===1?'hour':'hours'} · <b>${b.price} EGP</b></div>
      </div>
      ${b.type === 'permanent' ? `<div class="recurring-tag">Every ${b.day}</div>` : ''}
    </div>
  `).join('');
}

function renderMyNotifs(){
  const el = document.getElementById('notifList'); if(!el) return;
  const list = myNotifs();
  if(!list.length){ el.innerHTML = `<div class="empty-note">${isAr()?'لا توجد إشعارات.':'No notifications.'}</div>`; return; }
  el.innerHTML = list.map(n => `
    <div class="notif ${n.read ? '' : 'unread'}">
      <div style="flex:1; min-width:0;">
        <div style="font-weight:800; font-size:13.5px;">${escapeHTML(n.title)}</div>
        <div style="font-size:12.5px; color:var(--txt-2); margin-top:4px; line-height:1.5;">${escapeHTML(n.body)}</div>
        <div style="font-size:10.5px; color:var(--txt-3); margin-top:6px;">${new Date(n.time).toLocaleString()}</div>
      </div>
    </div>
  `).join('');
  const all = getNotifs(); let changed = false;
  const c = getCurrentCustomer();
  all.forEach(n => { if(!n.read && c && n.customerId === c.id){ n.read = true; changed = true; } });
  if(changed){ setNotifs(all); renderBadges(); }
}

/* ADMIN — router + pages */
const ADMIN_PAGES = {
  overview: 'at-overview',
  pending: 'at-pending',
  permanent: 'at-permanent',
  onetime: 'at-onetime',
  customers: 'at-customers',
  notifications: 'at-notifications',
  prices: 'at-prices',
  walkin: 'at-walkin',
  settings: 'at-settings'
};

function adminNav(page){
  if(!ADMIN_PAGES[page]) page = 'overview';
  state.adminPage = page;
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('admin-visible'));
  document.querySelectorAll('.admin-side-link').forEach(l => l.classList.remove('active'));
  const target = document.getElementById(ADMIN_PAGES[page]);
  if(target) target.classList.add('admin-visible');
  const link = document.querySelector(`.admin-side-link[data-admin-page="${page}"]`);
  if(link) link.classList.add('active');
  const stats = document.getElementById('adminStatsRow');
  if(stats) stats.style.display = (page === 'overview') ? '' : 'none';
  renderAdminPage(page);
  closeAdminSidebar();
}

function closeAdminSidebar(){
  const sb = document.getElementById('adminSidebar');
  if(sb) sb.classList.remove('menu-open');
  const ov = document.getElementById('adminSideOverlay');
  if(ov) ov.classList.remove('open');
}

function renderAdminPage(page){
  switch(page){
    case 'overview': renderAdminOverview(); break;
    case 'pending': renderAdminBookings('PENDING'); break;
    case 'permanent': renderAdminBookings('permanent'); break;
    case 'onetime': renderAdminBookings('onetime'); break;
    case 'customers': renderAdminCustomers(); break;
    case 'notifications': renderAdminNotifications(); break;
    case 'prices': renderAdminPrices(); break;
    case 'walkin': renderAdminWalkIn(); break;
    case 'settings': renderAdminSettings(); break;
  }
}

function renderAdminOverview(){
  const bookings = getBookings();
  const customers = getCustomers();
  const el = document.getElementById('at-overview'); if(!el) return;
  el.innerHTML = `
    <div class="admin-card">
      <div class="sec-title">Recent activity</div>
      ${bookings.length ? bookings.slice(0,8).map(b => `
        <div class="bline" style="padding:6px 0;">
          <b>${b.ref}</b> — ${escapeHTML(b.customer || '—')} · ${b.date} ${b.start}–${b.end}
          <span class="pill ${b.status === 'PENDING' ? 'pending' : b.status === 'ACTIVE PERMANENT' ? 'active' : b.status === 'REJECTED' ? 'rejected' : 'booked'}" style="margin-left:auto;">${b.status}</span>
        </div>
      `).join('') : '<div class="empty-note">No activity yet.</div>'}
    </div>
    <div class="admin-card">
      <div class="sec-title">Quick stats</div>
      <div class="ov-grid">
        <div class="ov-card amber"><div><div class="k">Customers</div><div class="v">${customers.length}</div></div></div>
        <div class="ov-card sky"><div><div class="k">Total bookings</div><div class="v">${bookings.length}</div></div></div>
      </div>
    </div>
  `;
}

function renderAdminBookings(mode){
  let list = getBookings();
  let title = '';
  let id = '';
  if(mode === 'PENDING'){ list = list.filter(b => b.status === 'PENDING'); title = 'Pending bookings'; id = 'at-pending'; }
  else if(mode === 'permanent'){ list = list.filter(b => b.type === 'permanent'); title = 'Permanent bookings'; id = 'at-permanent'; }
  else if(mode === 'onetime'){ list = list.filter(b => b.type === 'onetime'); title = 'One-time bookings'; id = 'at-onetime'; }
  const el = document.getElementById(id); if(!el) return;
  el.innerHTML = `
    <div class="admin-card">
      <div class="sec-title">${title}</div>
      ${list.length ? list.map(b => `
        <div class="booking-card" style="margin-bottom:12px;">
          <div class="booking-top">
            <div>
              <div class="booking-title">${escapeHTML(b.turfName || b.turfId)}</div>
              <div class="booking-ref">${b.ref} · ${escapeHTML(b.customer||'')} · ${escapeHTML(b.phone||'')}</div>
            </div>
            <span class="pill ${b.status === 'PENDING' ? 'pending' : b.status === 'ACTIVE PERMANENT' ? 'active' : b.status === 'REJECTED' ? 'rejected' : 'booked'}">${b.status}</span>
          </div>
          <div class="ticket-divider"></div>
          <div class="booking-lines">
            <div class="bline"><b>${b.date}</b> · ${b.start}–${b.end}</div>
            <div class="bline">${b.duration} ${b.duration===1?'hour':'hours'} · <b>${b.price} EGP</b></div>
          </div>
          ${b.status === 'PENDING' ? `
            <div class="booking-actions">
              <button class="btn btn-primary btn-sm" onclick="adminApprove('${b.id}')"><i class="fa-solid fa-check"></i> Approve</button>
              <button class="btn btn-red btn-sm" onclick="adminReject('${b.id}')"><i class="fa-solid fa-xmark"></i> Reject</button>
            </div>` : `
            <div class="booking-actions">
              <button class="btn btn-red btn-sm" onclick="adminCancel('${b.id}')">Cancel</button>
            </div>`}
        </div>
      `).join('') : '<div class="empty-note">No bookings in this category.</div>'}
    </div>
  `;
}

function adminApprove(id){
  const list = getBookings(); const b = list.find(x => x.id === id); if(!b) return;
  b.status = b.type === 'permanent' ? 'ACTIVE PERMANENT' : 'BOOKED';
  setBookings(list);
  if(b.customerId) pushNotif(b.customerId, 'Booking approved', `Your booking ${b.ref} has been approved.`);
  renderAdminPage(state.adminPage); renderAdmin();
  toast(t('approved'));
}
function adminReject(id){
  const list = getBookings(); const b = list.find(x => x.id === id); if(!b) return;
  b.status = 'REJECTED';
  setBookings(list);
  if(b.customerId) pushNotif(b.customerId, 'Booking rejected', `Your booking ${b.ref} was rejected.`);
  renderAdminPage(state.adminPage); renderAdmin();
  toast(t('rejected'));
}
function adminCancel(id){
  const list = getBookings(); const b = list.find(x => x.id === id); if(!b) return;
  b.status = 'CANCELLED';
  setBookings(list);
  renderAdminPage(state.adminPage); renderAdmin();
  toast('Cancelled');
}

function renderAdminCustomers(){
  const el = document.getElementById('at-customers'); if(!el) return;
  const customers = getCustomers();
  const bookings = getBookings();
  el.innerHTML = `
    <div class="admin-card">
      <div class="sec-title">Registered customers</div>
      ${customers.length ? `
        <table class="admin-table">
          <thead><tr><th>Name</th><th>Phone</th><th>Bookings</th><th>Joined</th></tr></thead>
          <tbody>
            ${customers.map(c => {
              const count = bookings.filter(b => b.customerId === c.id).length;
              return `<tr><td><b>${escapeHTML(c.name)}</b></td><td>${escapeHTML(c.phone)}</td><td>${count}</td><td>${new Date(c.createdAt).toLocaleDateString()}</td></tr>`;
            }).join('')}
          </tbody>
        </table>` : '<div class="empty-note">No customers yet.</div>'}
    </div>
  `;
}

function renderAdminNotifications(){
  const el = document.getElementById('at-notifications'); if(!el) return;
  const list = getNotifs();
  el.innerHTML = `
    <div class="admin-card">
      <div class="sec-title">All notifications</div>
      ${list.length ? list.map(n => `
        <div class="notif ${n.read ? '' : 'unread'}" style="margin-bottom:10px;">
          <div style="flex:1; min-width:0;">
            <div style="font-weight:800; font-size:13.5px;">${escapeHTML(n.title)}</div>
            <div style="font-size:12.5px; color:var(--txt-2); margin-top:4px;">${escapeHTML(n.body)}</div>
            <div style="font-size:10.5px; color:var(--txt-3); margin-top:6px;">${new Date(n.time).toLocaleString()}</div>
          </div>
          ${n.read ? '' : `<button class="btn btn-ghost btn-sm" onclick="markNotifRead('${n.id}')">Mark read</button>`}
        </div>
      `).join('') : '<div class="empty-note">No notifications.</div>'}
    </div>
  `;
}
function markNotifRead(id){
  const list = getNotifs(); const n = list.find(x => x.id === id); if(!n) return;
  n.read = true; setNotifs(list); renderAdminPage('notifications'); renderBadges();
}

function renderAdminPrices(){
  const el = document.getElementById('at-prices'); if(!el) return;
  const prices = load(STORE.prices, {});
  el.innerHTML = `
    <div class="admin-card">
      <div class="sec-title">Pitch prices (EGP/hr)</div>
      ${TURFS.map(tf => `
        <div class="setting-box">
          <label>${tf.name} — ${tf.nameAr}</label>
          <input type="number" min="0" value="${prices[tf.id] ?? tf.price}" data-price="${tf.id}" />
        </div>
      `).join('')}
      <button class="btn btn-primary btn-block" id="savePricesBtn">Save Prices</button>
    </div>
  `;
  const btn = document.getElementById('savePricesBtn');
  btn.onclick = () => {
    const p = load(STORE.prices, {});
    el.querySelectorAll('[data-price]').forEach(inp => { p[inp.dataset.price] = Number(inp.value); });
    save(STORE.prices, p);
    toast(t('settingsSaved'));
    renderTurfs();
  };
}

function renderAdminWalkIn(){
  const el = document.getElementById('at-walkin'); if(!el) return;
  el.innerHTML = `
    <div class="admin-card">
      <div class="sec-title">Walk-in booking</div>
      <div class="field"><label>Customer name</label><input type="text" id="wiName" placeholder="e.g. Ahmed Mohamed" /></div>
      <div class="field"><label>Phone</label><input type="tel" id="wiPhone" placeholder="+20 100 000 0000" /></div>
      <div class="field"><label>Pitch</label>
        <select id="wiTurf">
          ${TURFS.map(tf => `<option value="${tf.id}">${tf.name}</option>`).join('')}
        </select>
      </div>
      <div class="field"><label>Date</label><input type="date" id="wiDate" value="${state.selectedDate || fmtISO(new Date())}" /></div>
      <div class="settings-grid">
        <div class="field"><label>Start</label><input type="time" id="wiStart" value="18:00" /></div>
        <div class="field"><label>Hours</label><input type="number" id="wiDur" min="1" max="4" value="1" /></div>
      </div>
      <button class="btn btn-primary btn-block mt-8" id="wiSubmit">Create booking</button>
    </div>
  `;
  document.getElementById('wiSubmit').onclick = () => {
    const name = document.getElementById('wiName').value.trim();
    const phone = document.getElementById('wiPhone').value.trim();
    if(name.length < 2 || phone.length < 6){ toast('Name and phone required', true); return; }
    const turfId = document.getElementById('wiTurf').value;
    const date = document.getElementById('wiDate').value;
    const start = document.getElementById('wiStart').value;
    const dur = Math.max(1, Number(document.getElementById('wiDur').value) || 1);
    const [h,m] = start.split(':').map(Number);
    const end = fromMin(h*60 + m + dur*60);
    const tf = TURFS.find(x => x.id === turfId) || TURFS[0];
    const price = getPitchPrice(tf) * dur;
    const booking = {
      id:'b_'+Date.now()+'_'+Math.floor(Math.random()*9999),
      ref: makeRef(),
      customerId: null,
      turfId: tf.id,
      turfName: tf.name,
      customer: name,
      phone,
      date,
      day: dayName(dayOfWeekISO(date)),
      start,
      end,
      duration: dur,
      type:'onetime',
      recurringDay:null,
      status:'BOOKED',
      createdAt: Date.now(),
      price
    };
    const list = getBookings(); list.unshift(booking); setBookings(list);
    renderAdmin(); renderAdminPage('walkin');
    toast('Walk-in booking created');
  };
}

function renderAdminSettings(){
  const el = document.getElementById('at-settings'); if(!el) return;
  const s = getSettings();
  const hours = Array.from({length:24}, (_,i) => i);
  el.innerHTML = `
    <div class="admin-card">
      <div class="sec-title">Operating hours</div>
      <div class="settings-grid">
        <div class="setting-box">
          <label>Opening</label>
          <select id="setOpen">${hours.map(h => `<option value="${h}" ${h===s.open?'selected':''}>${pad(h)}:00</option>`).join('')}</select>
        </div>
        <div class="setting-box">
          <label>Closing</label>
          <select id="setClose">${hours.map(h => `<option value="${h}" ${h===s.close?'selected':''}>${pad(h)}:00</option>`).join('')}</select>
        </div>
      </div>
      <div class="setting-box">
        <label>Admin phone</label>
        <input type="tel" id="setPhone" value="${escapeHTML(s.adminPhone || '')}" />
      </div>
      <button class="btn btn-primary btn-block mt-16" id="saveSettingsBtn">Save Settings</button>
    </div>
  `;
  document.getElementById('saveSettingsBtn').onclick = () => {
    const next = {
      open: Number(document.getElementById('setOpen').value),
      close: Number(document.getElementById('setClose').value),
      adminPhone: document.getElementById('setPhone').value.trim()
    };
    saveSettings(next);
    toast(t('settingsSaved'));
  };
}

/* ADMIN GATE */
function openAdminGate(){
  document.getElementById('adminGate').classList.add('open');
  const u = document.getElementById('gateUser'); if(u) u.value = '';
  const p = document.getElementById('gatePass'); if(p) p.value = '';
}
function closeAdminGate(){ document.getElementById('adminGate').classList.remove('open'); }

function tryAdminLogin(){
  const u = document.getElementById('gateUser').value.trim();
  const p = document.getElementById('gatePass').value;
  if(u === ADMIN_USER && p === ADMIN_PASS){
    save(STORE.adminAuth, { ok:true, time:Date.now() });
    closeAdminGate();
    enterAdminMode();
    toast(t('welcomeAdmin'));
  } else {
    toast(t('invalidCred'), true);
  }
}
function enterAdminMode(){
  document.body.classList.add('admin-mode');
  App.nav('admin');
}
function exitAdminMode(){
  document.body.classList.remove('admin-mode');
  localStorage.removeItem(STORE.adminAuth);
  App.nav('home');
}

/* PROFILE DROPDOWN */
function openProfileDropdown(){
  const dd = document.getElementById('profileDropdown');
  if(!dd) return;
  dd.classList.add('open');
  dd.setAttribute('aria-hidden','false');
}
function closeProfileDropdown(){
  const dd = document.getElementById('profileDropdown');
  if(!dd) return;
  dd.classList.remove('open');
  dd.setAttribute('aria-hidden','true');
}
function toggleProfileDropdown(){
  const dd = document.getElementById('profileDropdown');
  if(!dd) return;
  dd.classList.contains('open') ? closeProfileDropdown() : openProfileDropdown();
}

function handleProfilePhoto(file){
  if(!file) return;
  const allowed = ['image/png','image/jpeg','image/jpg','image/webp'];
  if(!allowed.includes(file.type)){ toast('Unsupported image type', true); return; }
  const r = new FileReader();
  r.onload = e => {
    const c = getCurrentCustomer();
    if(!c){ toast('Please register first', true); return; }
    c.photo = e.target.result;
    saveCustomer(c);
    updateGreeting();
    toast('Photo updated');
  };
  r.readAsDataURL(file);
}

/* NAV */
const App = {
  nav(view){
    state.view = view;
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const map = {
      home:'view-home', bookings:'view-bookings', notifications:'view-notifications',
      profile:'view-profile', admin:'view-admin'
    };
    const el = document.getElementById(map[view]); if(el) el.classList.add('active');
    // bottom nav
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.nav === view));
    // side nav
    document.querySelectorAll('.side-nav-item').forEach(n => n.classList.toggle('active', n.dataset.nav === view));
    if(view === 'admin'){ renderAdmin(); adminNav(state.adminPage || 'overview'); }
    if(view === 'bookings') renderMyBookings();
    if(view === 'notifications') renderMyNotifs();
    closeProfileDropdown();
    window.scrollTo({top:0, behavior:'smooth'});
  }
};

function renderAdmin(){
  const bookings = getBookings();
  const set = (id, v) => { const el = document.getElementById(id); if(el) el.textContent = v; };
  set('ovPending', bookings.filter(b => b.status === 'PENDING').length);
  set('ovBooked', bookings.filter(b => b.status === 'BOOKED').length);
  set('ovPerm', bookings.filter(b => b.type === 'permanent' && b.status === 'ACTIVE PERMANENT').length);
  set('ovRejected', bookings.filter(b => b.status === 'REJECTED').length);
}

/* BADGES */
function renderBadges(){
  const n = unreadCount();
  const bell = document.getElementById('bellBadge');
  const nav = document.getElementById('navBadge');
  const side = document.getElementById('sideBadge');
  if(bell){ bell.textContent = n; bell.classList.toggle('hide', n === 0); }
  if(nav){ nav.textContent = n; nav.classList.toggle('hide', n === 0); }
  if(side){ side.textContent = n; side.classList.toggle('hide', n === 0); }
}

/* BOOT */
function bootApp(){
  const sel = state.selectedDate || fmtISO(new Date());
  state.selectedDate = sel;
  renderDateStrip();
  renderFilters();
  renderTurfs();
  renderBadges();
  updateGreeting();
  const c = getCurrentCustomer();
  if(c){
    const bks = myBookings();
    const set = (id, v) => { const el = document.getElementById(id); if(el) el.textContent = v; };
    set('statTotal', bks.length);
    set('statPerm', bks.filter(b => b.type === 'permanent').length);
    set('statActive', bks.filter(b => b.status === 'ACTIVE PERMANENT' || b.status === 'BOOKED').length);
  }
  const auth = load(STORE.adminAuth, null);
  if(auth && auth.ok) document.body.classList.add('admin-mode');
  renderAdmin();
}

/* CONFIRM MODAL */
function openConfirm(){
  const m = document.getElementById('confirmModal');
  if(!m) return;
  m.classList.add('open');
  m.setAttribute('aria-hidden','false');
}
function closeConfirm(){
  const m = document.getElementById('confirmModal');
  if(!m) return;
  m.classList.remove('open');
  m.setAttribute('aria-hidden','true');
}

function doLogout(){
  clearSession();
  closeConfirm();
  closeProfileDropdown();
  // Re-render onboarding
  const onb = document.getElementById('onboard');
  if(onb){ onb.classList.add('open'); renderLanguageChoice(onb); }
  toast(t('loggedOut'));
}

/* WIRE UP */
document.addEventListener('DOMContentLoaded', () => {
  seedData();
  LANG = load(STORE.lang, 'en') || 'en';
  applyLanguage();

  // inject mobile overlay for sidebar
  const sb = document.getElementById('adminSidebar');
  if(sb){
    const ov = document.createElement('div');
    ov.className = 'admin-sidebar-overlay';
    ov.id = 'adminSideOverlay';
    document.body.appendChild(ov);
    ov.onclick = closeAdminSidebar;
  }

  // splash + remember user
  setTimeout(() => {
    const sp = document.getElementById('splash'); if(sp) sp.classList.add('hide');
    if(hasSession()){
      bootApp();
    } else {
      const c = getCurrentCustomer();
      if(c){ setSession(true); bootApp(); }
      else openOnboard('language');
    }
  }, 1600);

  // Bottom nav
  document.querySelectorAll('.nav-item').forEach(n => {
    n.onclick = () => App.nav(n.dataset.nav);
  });
  // Side nav (desktop)
  document.querySelectorAll('.side-nav-item').forEach(n => {
    n.onclick = () => App.nav(n.dataset.nav);
  });

  // tabs on bookings
  document.querySelectorAll('[data-bt]').forEach(b => {
    b.onclick = () => {
      document.querySelectorAll('[data-bt]').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      state.bookingsTab = b.dataset.bt;
      renderMyBookings();
    };
  });

  // search
  const si = document.getElementById('searchInput');
  if(si) si.oninput = () => { state.search = si.value; renderTurfs(); };

  // profile: top avatar opens dropdown
  const topBtn = document.getElementById('topProfileBtn');
  if(topBtn) topBtn.onclick = (e) => { e.stopPropagation(); toggleProfileDropdown(); };
  // home greeting avatar → nav to profile view
  const ha = document.getElementById('homeAvatarBtn');
  if(ha) ha.onclick = () => App.nav('profile');

  // dropdown photo button
  const pdPhoto = document.getElementById('pdPhotoBtn');
  const pdInput = document.getElementById('pdPhotoInput');
  if(pdPhoto && pdInput){
    pdPhoto.onclick = () => pdInput.click();
    pdInput.onchange = () => { handleProfilePhoto(pdInput.files && pdInput.files[0]); pdInput.value = ''; };
  }
  // dropdown actions
  const pdMy = document.getElementById('pdMyProfile');
  if(pdMy) pdMy.onclick = () => { closeProfileDropdown(); App.nav('profile'); };
  const pdEdit = document.getElementById('pdEditProfile');
  if(pdEdit) pdEdit.onclick = () => { closeProfileDropdown(); App.nav('profile'); setTimeout(() => { const e = document.getElementById('menuEditProfile'); if(e) e.click(); }, 80); };
  const pdLogout = document.getElementById('pdLogout');
  if(pdLogout) pdLogout.onclick = () => { closeProfileDropdown(); openConfirm(); };

  // profile view avatar edit
  const avEdit = document.getElementById('avatarEditBtn');
  const avInput = document.getElementById('avatarInput');
  if(avEdit && avInput){
    avEdit.onclick = () => avInput.click();
    avInput.onchange = () => { handleProfilePhoto(avInput.files && avInput.files[0]); avInput.value = ''; };
  }
  // profile view logout
  const profileLogout = document.getElementById('profileLogoutBtn');
  if(profileLogout) profileLogout.onclick = () => openConfirm();
  // profile view edit profile (inline rename)
  const mep = document.getElementById('menuEditProfile');
  if(mep) mep.onclick = () => {
    const c = getCurrentCustomer(); if(!c){ openOnboard('language'); return; }
    const n = prompt('Full name', c.name); if(n === null) return;
    const p = prompt('Phone', c.phone); if(p === null) return;
    if(n.trim().length < 2 || p.trim().length < 6){ toast('Invalid name or phone', true); return; }
    c.name = n.trim(); c.phone = p.trim(); saveCustomer(c);
    updateGreeting(); toast(t('profileSaved'));
  };
  // profile language
  const ml = document.getElementById('menuLang');
  if(ml) ml.onclick = () => {
    LANG = LANG === 'ar' ? 'en' : 'ar';
    save(STORE.lang, LANG);
    applyLanguage();
  };

  // confirm modal buttons
  const cc = document.getElementById('confirmCancel'); if(cc) cc.onclick = closeConfirm;
  const co = document.getElementById('confirmOk'); if(co) co.onclick = doLogout;
  const cm = document.getElementById('confirmModal');
  if(cm) cm.onclick = (e) => { if(e.target === cm) closeConfirm(); };

  // admin open from top + profile
  const aq = document.getElementById('adminQuick');
  if(aq) aq.onclick = openAdminGate;
  const pb = document.getElementById('profileAdminBtn');
  if(pb) pb.onclick = openAdminGate;
  // admin gate
  const gl = document.getElementById('gateLogin'); if(gl) gl.onclick = tryAdminLogin;
  const gc = document.getElementById('gateCancel'); if(gc) gc.onclick = closeAdminGate;
  const al = document.getElementById('adminLogout'); if(al) al.onclick = exitAdminMode;
  const asl = document.getElementById('adminSideLogout'); if(asl) asl.onclick = exitAdminMode;

  // booking page back
  const bp = document.getElementById('bpBack'); if(bp) bp.onclick = closeBookingPage;

  // ADMIN SIDEBAR LINK WIRING
  document.querySelectorAll('.admin-side-link[data-admin-page]').forEach(link => {
    link.onclick = () => adminNav(link.dataset.adminPage);
  });

  // HAMBURGER (mobile)
  const h = document.getElementById('headerAdminMenuToggle');
  if(h) h.onclick = (e) => {
    e.stopPropagation();
    const sb = document.getElementById('adminSidebar');
    const ov = document.getElementById('adminSideOverlay');
    if(sb) sb.classList.add('menu-open');
    if(ov) ov.classList.add('open');
  };

  // X close button
  const xc = document.getElementById('adminSideClose');
  if(xc) xc.onclick = closeAdminSidebar;

  // Click outside sidebar (mobile) to close
  document.addEventListener('click', (e) => {
    const sb = document.getElementById('adminSidebar');
    const toggle = document.getElementById('headerAdminMenuToggle');
    if(!sb || !sb.classList.contains('menu-open')) return;
    if(sb.contains(e.target)) return;
    if(toggle && toggle.contains(e.target)) return;
    closeAdminSidebar();
  });

  // Click outside profile dropdown to close
  document.addEventListener('click', (e) => {
    const dd = document.getElementById('profileDropdown');
    const btn = document.getElementById('topProfileBtn');
    if(!dd || !dd.classList.contains('open')) return;
    if(dd.contains(e.target)) return;
    if(btn && btn.contains(e.target)) return;
    closeProfileDropdown();
  });
});