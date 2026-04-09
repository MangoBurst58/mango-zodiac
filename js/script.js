// ========== TRANSLATIONS ==========
const translations = {
    id: {
        appTitle: "mango zodiac",
        tagline: "Spill zodiac lu, cek vibes & jodoh",
        nameLabel: "Nama Lengkap",
        dobLabel: "Tanggal Lahir",
        checkBtn: "Cek Zodiac",
        greeting: "Halo",
        vibesTitle: "Vibes Kepribadian",
        elementTitle: "Kekuatan Elemen",
        dayVibeTitle: "Vibes Hari Ini",
        partnerTitle: "Pasangan Idaman",
        matchTitle: "Bestie / Jodoh Fix",
        luckyTitle: "Keberuntungan",
        quoteTitle: "Quote of the Day",
        compatTitle: "Cek Kecocokan Gebetan",
        compatBtn: "Hitung Kecocokan",
        shareBtn: "📱 Share ke WhatsApp",
        crushPlaceholder: "Nama doi / gebetan",
        emptyNameAlert: "Nama tidak boleh kosong! Isi nama lo dulu ya.",
        dayStatus: { excellent: "Super Gass!", good: "Cocok Buat Aksi", neutral: "Santai Dulu" },
        dayMsg: {
            excellent: "Energi lo lagi puncak! Saatnya gaspol ambil peluang besar.",
            good: "Vibes stabil, cocok buat mulai hal baru atau curhat ke doi.",
            neutral: "Me-time dulu aja, recharge biar besok lebih semangat."
        }
    },
    en: {
        appTitle: "mango zodiac",
        tagline: "Check your zodiac, vibes & soulmate",
        nameLabel: "Full Name",
        dobLabel: "Date of Birth",
        checkBtn: "Check Zodiac",
        greeting: "Hello",
        vibesTitle: "Personality Vibes",
        elementTitle: "Element Power",
        dayVibeTitle: "Today's Vibe",
        partnerTitle: "Dream Partner",
        matchTitle: "Bestie / Soulmate",
        luckyTitle: "Lucky Items",
        quoteTitle: "Quote of the Day",
        compatTitle: "Check Compatibility",
        compatBtn: "Calculate Match",
        shareBtn: "📱 Share to WhatsApp",
        crushPlaceholder: "Crush name",
        emptyNameAlert: "Name cannot be empty! Please fill your name.",
        dayStatus: { excellent: "Super Gass!", good: "Ready for Action", neutral: "Take it Easy" },
        dayMsg: {
            excellent: "Your energy is peaking! Time to seize big opportunities.",
            good: "Stable vibes, perfect for starting something new or opening up.",
            neutral: "Take some me-time, recharge for tomorrow."
        }
    }
};

// ========== ZODIAC DATA ==========
const zodiacData = {
    "Aries": { s: "♈", trait_id: "Ambisius parah, gila tantangan, dan gaspol terus. Lo adalah main character di tongkrongan.", trait_en: "Super ambitious, loves challenges, always full speed. You're the main character.", partner_id: "Yang nggak lembek, punya hobi seru, dan jujur no tipu-tipu.", partner_en: "Someone bold, fun hobbies, and brutally honest.", match: "Leo, Sagittarius, Gemini", el: "Fire", elIcon: "🔥", elStrength: 92, luckyNum: [1,9,19], luckyColor: "#FF4D4D", luckyColorName_id: "Merah", luckyColorName_en: "Red" },
    "Taurus": { s: "♉", trait_id: "Setia bgt, penyabar, tapi kalau udah marah ngeri. Vibes lo itu estetik dan chill.", trait_en: "Super loyal, patient, but fierce when angry. Aesthetic and chill vibes.", partner_id: "Yang romantis, mapan, dan pinter kasih perhatian kecil.", partner_en: "Romantic, stable, and good at showing affection.", match: "Virgo, Capricorn, Pisces", el: "Earth", elIcon: "🌍", elStrength: 88, luckyNum: [2,6,15], luckyColor: "#4CAF50", luckyColorName_id: "Hijau", luckyColorName_en: "Green" },
    "Gemini": { s: "♊", trait_id: "Si paling update, jago ngomong, dan moodnya suka rollercoaster. Social butterfly abis!", trait_en: "Always up to date, great talker, mood rollercoaster. Total social butterfly!", partner_id: "Yang nyambung diajak deep talk dan nggak ngebosenin.", partner_en: "Someone who matches your deep talk and never boring.", match: "Libra, Aquarius, Aries", el: "Air", elIcon: "💨", elStrength: 85, luckyNum: [5,14,23], luckyColor: "#FFD966", luckyColorName_id: "Kuning", luckyColorName_en: "Yellow" },
    "Cancer": { s: "♋", trait_id: "Overthinking dikit, peka bgt, dan family-oriented. Green flag berjalan!", trait_en: "Slight overthinker, super sensitive, family-oriented. Walking green flag!", partner_id: "Yang bisa kasih kepastian dan jago act of service.", partner_en: "Someone who gives certainty and excels at acts of service.", match: "Scorpio, Pisces, Taurus", el: "Water", elIcon: "💧", elStrength: 90, luckyNum: [2,7,16], luckyColor: "#87CEEB", luckyColorName_id: "Biru Langit", luckyColorName_en: "Sky Blue" },
    "Leo": { s: "♌", trait_id: "Percaya diri tinggi, royal, dan suka bgt jadi pusat perhatian. Aura lo mahal!", trait_en: "Highly confident, generous, loves the spotlight. Your aura is expensive!", partner_id: "Yang bangga pamerin lo di story dan selalu support lo.", partner_en: "Someone proud to show you off and always supportive.", match: "Aries, Sagittarius, Libra", el: "Fire", elIcon: "🔥", elStrength: 95, luckyNum: [1,10,19], luckyColor: "#FFA500", luckyColorName_id: "Orange", luckyColorName_en: "Orange" },
    "Virgo": { s: "♍", trait_id: "Perfectionist, pinter, dan agak picky. Lo adalah kamus berjalan buat temen lo.", trait_en: "Perfectionist, smart, a bit picky. You're a walking encyclopedia.", partner_id: "Yang rapi, pinter, dan nggak bikin hidup lo makin berantakan.", partner_en: "Neat, smart, and doesn't add chaos to your life.", match: "Taurus, Capricorn, Cancer", el: "Earth", elIcon: "🌍", elStrength: 86, luckyNum: [5,14,23], luckyColor: "#8B4513", luckyColorName_id: "Coklat", luckyColorName_en: "Brown" },
    "Libra": { s: "♎", trait_id: "Si paling netral, estetik, dan susah milih (plin-plan). Tapi lo idaman banyak orang!", trait_en: "Neutral, aesthetic, indecisive. But everyone's dream partner!", partner_id: "Yang modis, asik diajak diskusi, dan nggak suka drama.", partner_en: "Stylish, great conversationalist, drama-free.", match: "Gemini, Aquarius, Leo", el: "Air", elIcon: "💨", elStrength: 82, luckyNum: [6,15,24], luckyColor: "#FFB6C1", luckyColorName_id: "Pink", luckyColorName_en: "Pink" },
    "Scorpio": { s: "♏", trait_id: "Misterius, intens, dan punya insting tajam. Sekali sayang, loyalnya nggak ada lawan.", trait_en: "Mysterious, intense, sharp instincts. Once committed, unmatched loyalty.", partner_id: "Yang jujur, setia, dan siap dengerin rahasia lo.", partner_en: "Honest, loyal, ready to hear your secrets.", match: "Cancer, Pisces, Virgo", el: "Water", elIcon: "💧", elStrength: 94, luckyNum: [8,13,18], luckyColor: "#800080", luckyColorName_id: "Ungu", luckyColorName_en: "Purple" },
    "Sagittarius": { s: "♐", trait_id: "Hobi healing, jiwanya bebas, dan nggak suka dikekang. Vibes petualang abis!", trait_en: "Healing enthusiast, free spirit, hates being tied down. Adventurous vibes!", partner_id: "Yang seru, nggak posesif, dan mau diajak keliling dunia.", partner_en: "Fun, not possessive, ready to travel the world.", match: "Aries, Leo, Aquarius", el: "Fire", elIcon: "🔥", elStrength: 89, luckyNum: [3,12,21], luckyColor: "#FF69B4", luckyColorName_id: "Hot Pink", luckyColorName_en: "Hot Pink" },
    "Capricorn": { s: "♑", trait_id: "Workaholic, disiplin, dan realistis bgt. Masa depan lo udah terencana rapi.", trait_en: "Workaholic, disciplined, super realistic. Your future is well planned.", partner_id: "Yang sefrekuensi soal karir dan punya mindset dewasa.", partner_en: "Someone with similar career drive and mature mindset.", match: "Taurus, Virgo, Scorpio", el: "Earth", elIcon: "🌍", elStrength: 91, luckyNum: [4,8,17], luckyColor: "#2F4F4F", luckyColorName_id: "Dark Slate", luckyColorName_en: "Dark Slate" },
    "Aquarius": { s: "♒", trait_id: "Unik, beda dari yang lain, dan sering punya pemikiran luar angkasa. Out of the box!", trait_en: "Unique, different, often has out-of-this-world ideas. Truly out of the box!", partner_id: "Yang open-minded dan bisa jadi bestie sekaligus partner.", partner_en: "Open-minded, can be both bestie and partner.", match: "Gemini, Libra, Sagittarius", el: "Air", elIcon: "💨", elStrength: 84, luckyNum: [7,16,25], luckyColor: "#00CED1", luckyColorName_id: "Turquoise", luckyColorName_en: "Turquoise" },
    "Pisces": { s: "♓", trait_id: "Pujangga bgt, penuh imajinasi, dan empati tinggi. Jiwa seni lo kenceng.", trait_en: "Poetic soul, full of imagination, high empathy. Strong artistic spirit.", partner_id: "Yang peka, romantis, dan bisa hargai sisi emosional lo.", partner_en: "Sensitive, romantic, appreciates your emotional side.", match: "Scorpio, Cancer, Taurus", el: "Water", elIcon: "💧", elStrength: 93, luckyNum: [3,9,18], luckyColor: "#9370DB", luckyColorName_id: "Lavender", luckyColorName_en: "Lavender" }
};

const shios = ["Monyet","Ayam","Anjing","Babi","Tikus","Kerbau","Macan","Kelinci","Naga","Ular","Kuda","Kambing"];
const quotes_id = [ "Jadi diri sendiri adalah bentuk pemberontakan paling keren.", "Jangan takut gagal, takutlah untuk tidak mencoba sama sekali.", "Istirahat bukan berarti lemah, itu bagian dari strategi menang.", "Keberuntungan datang untuk mereka yang siap menyambutnya.", "Hari ini pilih ketenangan, besok urusan dunia.", "Energi lo lagi tinggi, saatnya ambil tindakan!", "Percaya sama proses, semua akan indah pada waktunya.", "Kesempatan kedua itu ada, tapi lo yang harus ciptakan." ];
const quotes_en = [ "Being yourself is the coolest form of rebellion.", "Don't fear failure, fear never trying at all.", "Rest isn't weakness, it's part of winning strategy.", "Luck comes to those ready to receive it.", "Choose peace today, deal with the world tomorrow.", "Your energy is high, time to take action!", "Trust the process, everything will be beautiful in time.", "Second chances exist, but you have to create them." ];

let currentLang = "id";
let currentUserZod = "";
let currentUserYear = 0;

function getRandomQuote() { return (currentLang==="id"?quotes_id:quotes_en)[Math.floor(Math.random()*8)]; }
function getDayStatus(el) {
    let score = (new Date().getDate()%3) + (el==="Fire"?1:el==="Water"?0:el==="Earth"?1:2);
    const t = translations[currentLang];
    if(score>=4) return { status:"excellent", label:t.dayStatus.excellent, msg:t.dayMsg.excellent };
    if(score>=2) return { status:"good", label:t.dayStatus.good, msg:t.dayMsg.good };
    return { status:"neutral", label:t.dayStatus.neutral, msg:t.dayMsg.neutral };
}
function getZodiac(d,m) {
    if((m==1 && d>=20)||(m==2 && d<=18)) return "Aquarius";
    if((m==2 && d>=19)||(m==3 && d<=20)) return "Pisces";
    if((m==3 && d>=21)||(m==4 && d<=19)) return "Aries";
    if((m==4 && d>=20)||(m==5 && d<=20)) return "Taurus";
    if((m==5 && d>=21)||(m==6 && d<=20)) return "Gemini";
    if((m==6 && d>=21)||(m==7 && d<=22)) return "Cancer";
    if((m==7 && d>=23)||(m==8 && d<=22)) return "Leo";
    if((m==8 && d>=23)||(m==9 && d<=22)) return "Virgo";
    if((m==9 && d>=23)||(m==10 && d<=22)) return "Libra";
    if((m==10 && d>=23)||(m==11 && d<=21)) return "Scorpio";
    if((m==11 && d>=22)||(m==12 && d<=21)) return "Sagittarius";
    return "Capricorn";
}
function getShio(y) { return shios[y%12]; }

function fillOptions() {
    let y = new Date().getFullYear();
    for(let id of ['day','crushDay']){
        let s=document.getElementById(id); s.innerHTML='';
        for(let i=1;i<=31;i++){ let o=document.createElement('option'); o.value=i; o.text=i; s.appendChild(o); }
    }
    for(let id of ['year','crushYear']){
        let s=document.getElementById(id); s.innerHTML='';
        for(let i=y;i>=1950;i--){ let o=document.createElement('option'); o.value=i; o.text=i; s.appendChild(o); }
    }
    document.getElementById('day').value=15; document.getElementById('year').value=2000;
    document.getElementById('crushDay').value=15; document.getElementById('crushYear').value=2000;
}

function updateUILanguage() {
    const t = translations[currentLang];
    document.getElementById("appTitle").innerText = t.appTitle;
    document.getElementById("tagline").innerText = t.tagline;
    document.getElementById("nameLabel").innerText = t.nameLabel;
    document.getElementById("dobLabel").innerText = t.dobLabel;
    document.getElementById("checkBtn").innerText = t.checkBtn;
    document.getElementById("greetingText").childNodes[0].nodeValue = t.greeting + ", ";
    document.getElementById("vibesTitle").innerText = t.vibesTitle;
    document.getElementById("elementTitle").innerText = t.elementTitle;
    document.getElementById("dayVibeTitle").innerText = t.dayVibeTitle;
    document.getElementById("partnerTitle").innerText = t.partnerTitle;
    document.getElementById("matchTitle").innerText = t.matchTitle;
    document.getElementById("luckyTitle").innerText = t.luckyTitle;
    document.getElementById("quoteTitle").innerText = t.quoteTitle;
    document.getElementById("compatTitle").innerText = t.compatTitle;
    document.getElementById("compatBtn").innerText = t.compatBtn;
    document.getElementById("shareBtn").innerHTML = t.shareBtn;
    document.getElementById("crushName").placeholder = t.crushPlaceholder;
    document.getElementById("langToggle").innerHTML = currentLang==="id" ? "🇬🇧 EN" : "🇮🇩 ID";
    if(currentUserZod) { updateDayIndicator(); updateZodiacContent(); }
}

function updateDayIndicator() {
    if(!currentUserZod) return;
    let ds = getDayStatus(zodiacData[currentUserZod].el);
    document.getElementById('dayIndicator').innerHTML = `<div class="day-badge ${ds.status}">${ds.label}</div><div class="info-content">${ds.msg}</div>`;
}

function updateZodiacContent() {
    let d = zodiacData[currentUserZod];
    let trait = currentLang==="id"?d.trait_id:d.trait_en;
    let partner = currentLang==="id"?d.partner_id:d.partner_en;
    let colName = currentLang==="id"?d.luckyColorName_id:d.luckyColorName_en;
    document.getElementById('vibesText').innerHTML = trait;
    document.getElementById('partnerText').innerHTML = partner;
    document.getElementById('luckyInfo').innerHTML = `<div class="lucky-items"><div class="lucky-chip">🔢 ${d.luckyNum.join(', ')}</div><div class="lucky-chip"><span class="color-chip" style="background:${d.luckyColor}"></span> ${colName}</div></div>`;
    document.getElementById('quoteText').innerHTML = getRandomQuote();
}

function calculateZodiac() {
    const name = document.getElementById('userName').value.trim();
    // Validasi nama kosong
    if (!name) {
        alert(translations[currentLang].emptyNameAlert);
        return;
    }
    const day = parseInt(document.getElementById('day').value);
    const month = parseInt(document.getElementById('month').value);
    const year = parseInt(document.getElementById('year').value);
    if (isNaN(day) || isNaN(month) || isNaN(year)) return;
    
    currentUserYear = year;
    currentUserZod = getZodiac(day, month);
    let d = zodiacData[currentUserZod];
    document.getElementById('displayName').innerHTML = name;
    document.getElementById('zodiacSymbol').innerHTML = d.s;
    document.getElementById('zodiacName').innerHTML = currentUserZod;
    document.getElementById('vibesText').innerHTML = currentLang==="id"?d.trait_id:d.trait_en;
    document.getElementById('partnerText').innerHTML = currentLang==="id"?d.partner_id:d.partner_en;
    document.getElementById('matchText').innerHTML = d.match;
    document.getElementById('shioInfo').innerHTML = `Shio: ${getShio(year)} · ${currentLang==="id"?"Tahun":"Year"} ${year}`;
    let elClass = d.el.toLowerCase();
    document.getElementById('elementMeter').innerHTML = `<div class="element-row"><span class="element-icon">${d.elIcon}</span><div class="meter-track"><div class="meter-fill ${elClass}" style="width:${d.elStrength}%"></div></div><span class="meter-value">${d.elStrength}%</span></div>`;
    let ds = getDayStatus(d.el);
    document.getElementById('dayIndicator').innerHTML = `<div class="day-badge ${ds.status}">${ds.label}</div><div class="info-content">${ds.msg}</div>`;
    let colName = currentLang==="id"?d.luckyColorName_id:d.luckyColorName_en;
    document.getElementById('luckyInfo').innerHTML = `<div class="lucky-items"><div class="lucky-chip">🔢 ${d.luckyNum.join(', ')}</div><div class="lucky-chip"><span class="color-chip" style="background:${d.luckyColor}"></span> ${colName}</div></div>`;
    document.getElementById('quoteText').innerHTML = getRandomQuote();
    document.getElementById('compatResult').style.display = 'none';
    document.getElementById('resultSection').style.display = 'block';
    document.getElementById('resultSection').scrollIntoView({ behavior:'smooth' });
}

function checkCompatibility() {
    if(!currentUserZod) return alert(currentLang==="id"?"Cek zodiac lo dulu ya!":"Check your zodiac first!");
    let crush = document.getElementById('crushName').value.trim();
    if(!crush) return alert(currentLang==="id"?"Isi nama doi dulu!":"Enter your crush's name!");
    let cd = parseInt(document.getElementById('crushDay').value);
    let cm = parseInt(document.getElementById('crushMonth').value);
    let cy = parseInt(document.getElementById('crushYear').value);
    let cz = getZodiac(cd,cm);
    document.getElementById('crushZodDisplay').innerHTML = cz;
    document.getElementById('crushShioDisplay').innerHTML = getShio(cy);
    let uEl = zodiacData[currentUserZod].el;
    let cEl = zodiacData[cz].el;
    let base=70, reason="";
    if(currentLang==="id") {
        if(uEl===cEl) { base=90; reason="Elemen sama! Kalian sefrekuensi, saling paham tanpa banyak kata."; }
        else if((uEl==="Fire"&&cEl==="Air")||(uEl==="Air"&&cEl==="Fire")) { base=87; reason="Api & Udara combo keren! Banyak energi positif dan ide seru."; }
        else if((uEl==="Earth"&&cEl==="Water")||(uEl==="Water"&&cEl==="Earth")) { base=85; reason="Tanah & Air saling melengkapi, hubungan yang stabil dan dalam."; }
        else { base=68; reason="Karakter kalian beda, tapi justru itu yang bikin hubungan nggak monoton."; }
    } else {
        if(uEl===cEl) { base=90; reason="Same element! You're on the same frequency, understand each other effortlessly."; }
        else if((uEl==="Fire"&&cEl==="Air")||(uEl==="Air"&&cEl==="Fire")) { base=87; reason="Fire & Air combo is awesome! Lots of positive energy and fun ideas."; }
        else if((uEl==="Earth"&&cEl==="Water")||(uEl==="Water"&&cEl==="Earth")) { base=85; reason="Earth & Water complement each other, stable and deep connection."; }
        else { base=68; reason="Your characters are different, but that keeps the relationship exciting!"; }
    }
    let diff = Math.abs(currentUserYear-cy);
    if(diff<=3) base+=5;
    let final = Math.min(base+(crush.length%6),99);
    document.getElementById('scorePercent').innerHTML = final+"%";
    let title = final>=85 ? (currentLang==="id"?"Sefrekuensi parah!":"Perfect match!") : (final>=70 ? (currentLang==="id"?"Ada potensi besar!":"Great potential!") : (currentLang==="id"?"Butuh perjuangan ekstra":"Needs extra effort"));
    document.getElementById('matchAnalysis').innerHTML = `<strong>${title}</strong><br>${reason}`;
    document.getElementById('compatResult').style.display = 'block';
}

function shareResult() {
    let name = document.getElementById('displayName').innerHTML;
    let zodiac = document.getElementById('zodiacName').innerHTML;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(`🥭 Mango Zodiac\nYo! ${name} is a ${zodiac}. Check yours at: ${window.location.href}`)}`,'_blank');
}

function toggleLanguage() {
    currentLang = currentLang==="id"?"en":"id";
    localStorage.setItem("mangoLang",currentLang);
    updateUILanguage();
}

function toggleTheme() {
    document.body.classList.toggle('light');
    let isLight = document.body.classList.contains('light');
    localStorage.setItem("mangoTheme", isLight ? "light" : "dark");
    document.getElementById("themeToggle").innerHTML = isLight ? "☀️" : "🌙";
}

function loadPreferences() {
    let savedLang = localStorage.getItem("mangoLang");
    if(savedLang==="en") { currentLang="en"; updateUILanguage(); }
    let savedTheme = localStorage.getItem("mangoTheme");
    if(savedTheme==="light") { document.body.classList.add("light"); document.getElementById("themeToggle").innerHTML="☀️"; }
    else { document.getElementById("themeToggle").innerHTML="🌙"; }
}

// Stars animation
const canvas = document.getElementById('star-canvas');
const ctx = canvas.getContext('2d');
let stars = [];
function initStars() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = [];
    for(let i=0;i<100;i++) stars.push({ x:Math.random()*canvas.width, y:Math.random()*canvas.height, size:Math.random()*1.5+0.5, speed:Math.random()*0.2+0.05 });
}
function drawStars() {
    if(!ctx) return;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "rgba(255,245,210,0.6)";
    stars.forEach(s=>{ ctx.beginPath(); ctx.arc(s.x,s.y,s.size,0,Math.PI*2); ctx.fill(); s.y-=s.speed; if(s.y<-5) s.y=canvas.height+5; });
    requestAnimationFrame(drawStars);
}
window.addEventListener('resize',()=>initStars());
fillOptions();
initStars();
drawStars();
loadPreferences();