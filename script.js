// ===== بيانات الموقع الأساسية =====
const baseApps = [
  {os:"Android", name:"الأذكار Athkar", cat:"إسلاميات", icon:"☪", desc:"أذكارك اليومية في مكان واحد", size:"0.7", url:"https://github.com/Eyadhegazi70/Tahmella-website/releases/download/v1.0/Athkar-release.apk", color:"#7ee0a8"},
  {os:"Android", name:"PDF Tools", cat:"أدوات", icon:"PDF", desc:"أدوات للتعامل مع ملفات PDF", size:"17.7", url:"https://github.com/Eyadhegazi70/Tahmella-website/releases/download/v1.0/PDF_tools-release.apk", color:"#ff9ec4"},
  {os:"macOS", name:"الأذكار Athkar", cat:"إسلاميات", icon:"☪", desc:"أذكارك اليومية على الماك", size:"6.5", url:"https://github.com/Eyadhegazi70/Tahmella-website/releases/download/v1.0/Adhkar.v7.dmg", img:"icon-athkar-mac.jpg", color:"#7ee0a8"},
  {os:"macOS", name:"PDF Tools", cat:"أدوات", icon:"PDF", desc:"أدوات PDF على الماك", size:"3.9", url:"https://github.com/Eyadhegazi70/Tahmella-website/releases/download/v1.0/Pdf.tools.v2.dmg", img:"icon-pdf-mac.jpg", color:"#ff9ec4"}
];

const D = {"athApk": ["Adhkar-v1.apk"], "pdfApk": ["app-debug_v3.apk", "app-debug_v4.apk", "app-debug_v5.apk", "app-debug_v5_1.apk", "app-debug_v6.apk", "app-debug_v7.apk", "app-debug_v7_2.apk", "app-debug_v8.apk"], "athProj": ["Adhkar-v1-project.zip"], "athIos": ["AdhkarIOS.zip", "Adhkar-v2.zip", "Adhkar-v2_5.zip", "Adhkar-v2_5_2.zip", "Adhkar-v3_0.zip", "Adhkar-v3_6.zip", "Adhkar-v3_7.zip", "Adhkar-v4_0.zip", "Adhkar-v4_5.zip"], "athWeb": ["adhkar-web/index.html", "adhkar-web/style.css", "adhkar-web/script.js"], "kt": ["App-v0_3_0.kt", "App-v0_4_0.kt", "App-v0_5_0.kt", "App-v0_5_1.kt", "App-v6_0.kt", "App-v7_0.kt", "App-v7_2.kt", "App-v8_0.kt", "App-v9_0.kt"], "pdfProj": ["PdfToolkit-Android-v0_3_0.zip", "PdfToolkit-Android-v0_4_0.zip", "PdfToolkit-Android-v0_5_0.zip", "PdfToolkit-Android-v0_5_1.zip", "PdfToolkit-Android-Modern-UI_v2.zip", "PdfToolkit-Android-v6_0.zip", "PdfToolkit-Android-v7_0.zip", "PdfToolkit-Android-v7_2.zip", "PdfToolkit-Android-v8_0.zip", "PdfToolkit-Android-v9_0.zip"], "pdfSrc": ["PdfToolkit-Kotlin-Sources-v0_3_0.zip", "PdfToolkit-Kotlin-Sources-v0_4_0.zip", "PdfToolkit-Kotlin-Sources-v0_5_0.zip", "PdfToolkit-Kotlin-Sources-v0_5_1.zip", "PdfToolkit-Kotlin-Sources-v6_0.zip", "PdfToolkit-Kotlin-Sources-v7_0.zip", "PdfToolkit-Kotlin-Sources-v7_2.zip", "PdfToolkit-Kotlin-Sources-v8_0.zip", "PdfToolkit-Kotlin-Sources-v9_0.zip"], "pdfIos": ["PDFToolkit-iOS-v2.zip", "Pdf_ios_Swift_6.zip"], "athMacApp": ["Adhkar.v7.dmg"], "athMac": ["Adhkar-Mac.zip", "Adhkar-Mac.2.zip", "Adhkar-Mac.3.zip", "Adhkar-Mac.4.zip", "Adhkar-Mac.5.zip", "Adhkar-Mac.6.zip", "Adhkar-Mac.7.zip"], "pdfMacApp": ["Pdf.tools.v2.dmg"], "pdfMac": ["Pdf.tools.zip", "Pdf.tools.v2.zip"], "athIpa": ["Athkar.ipa"]};
const RELEASE = "https://github.com/Eyadhegazi70/Tahmella-website/releases/download/v1.0/";
const GH_REPO = "Eyadhegazi70/Tahmella-website";
const DEV_EMAIL = "eyadhegazi70@gmail.com";

const $ = id => document.getElementById(id);
let current = "Android", timer;
let extras = { apps: [], archive: [] };

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));

function renderArchive(){
  const rows = arr => arr.map(n => `<div class="file"><b dir="ltr">${esc(n.split("/").pop())}</b><a class="btn" href="${RELEASE}${encodeURIComponent(n.split("/").pop().replace(/ /g,"."))}" target="_blank" rel="noopener">تحميل</a></div>`).join("");
  const extraRows = (group, os) => (extras.archive || [])
    .filter(item => item.group === group && item.os === os)
    .map(item => `<div class="file"><b dir="ltr">${esc(item.name)}</b><a class="btn" href="${esc(item.url)}" target="_blank" rel="noopener">تحميل</a></div>`).join("");
  const platform = (t, body) => `<details><summary>${t}</summary>${body || "<p>لسه مفيش ملفات.</p>"}</details>`;
  const appBox = (t, parts) => `<details class="card glass"><summary>${t}</summary>${parts}</details>`;

  let html = appBox("Athkar",
      platform("Android", rows([...D.athApk, ...D.athProj]) + extraRows("Athkar", "Android"))
    + platform("iOS", "<h3>IPA (للتثبيت)</h3>" + rows(D.athIpa) + "<h3>ملفات المشروع</h3>" + rows(D.athIos) + extraRows("Athkar", "iOS"))
    + platform("macOS", "<h3>DMG (للتثبيت)</h3>" + rows(D.athMacApp) + "<h3>ملفات المشروع</h3>" + rows(D.athMac) + extraRows("Athkar", "macOS"))
    + platform("Web", rows(D.athWeb) + extraRows("Athkar", "Web"))
  ) + appBox("PDF Tools",
      platform("Android", "<h3>APK</h3>" + rows(D.pdfApk) + "<h3>ملفات App.kt</h3>" + rows(D.kt) + "<h3>ملفات المشروع</h3>" + rows(D.pdfProj) + "<h3>أكواد Kotlin</h3>" + rows(D.pdfSrc) + extraRows("PDF Tools", "Android"))
    + platform("iOS", rows(D.pdfIos) + extraRows("PDF Tools", "iOS"))
    + platform("macOS", "<h3>DMG (للتثبيت)</h3>" + rows(D.pdfMacApp) + "<h3>ملفات المشروع</h3>" + rows(D.pdfMac) + extraRows("PDF Tools", "macOS"))
    + (extraRows("PDF Tools", "Web") ? platform("Web", extraRows("PDF Tools", "Web")) : "")
  );

  const otherItems = (extras.archive || []).filter(item => item.group === "أخرى");
  if (otherItems.length) {
    const byOs = ["Android", "iOS", "macOS", "Web"]
      .map(os => {
        const list = otherItems.filter(x => x.os === os).map(item => `<div class="file"><b dir="ltr">${esc(item.name)}</b><a class="btn" href="${esc(item.url)}" target="_blank" rel="noopener">تحميل</a></div>`).join("");
        return list ? platform(os, list) : "";
      }).join("");
    html += appBox("تطبيقات أخرى", byOs);
  }

  $("files").innerHTML = html;
}

// البحث بيتجاهل الهمزات والتاء المربوطة والتشكيل
const norm = t => t.toLowerCase().replace(/[\u064B-\u0652]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim();
function render(){
  const allApps = [...baseApps, ...(extras.apps || [])];
  const q = norm($("search").value);
  $("list").innerHTML = allApps.filter(a => a.os === current && norm(a.name + " " + (a.cat || "")).includes(q))
    .map(a => `<article class="card glass app ${a.os === "macOS" ? "mac" : ""}" style="--app:${esc(a.color || "#ffd23f")}">
      ${a.os === "macOS" ? '<div class="lights" aria-hidden="true"><i></i><i></i><i></i></div>' : ""}
      <span class="badge">✨ آخر تحديث</span>
      ${a.img ? `<img class="big" src="${esc(a.img)}" alt="">` : `<div class="big">${esc(a.icon || "APP")}</div>`}
      <h3>${esc(a.name)}</h3><p>${esc(a.desc || "")}</p>
      <small>${esc(a.cat || "تطبيق")} · ${esc(a.os)}${a.size ? ` · <bdi>${esc(a.size)} MB</bdi>` : ""}</small>
      <a class="btn dl" href="${esc(a.url)}" target="_blank" rel="noopener">⬇ تحميل ${a.os === "macOS" ? "DMG" : "APK"}</a>
    </article>`).join("") || `<p>مفيش تطبيق بالاسم ده. جرّب كلمة تانية.</p>`;
}

["Android", "macOS"].forEach(c => {
  const b = document.createElement("button");
  b.className = c === current ? "btn" : "btn ghost";
  b.textContent = c;
  b.onclick = () => {
    current = c;
    [...$("tabs").children].forEach(x => x.className = x === b ? "btn" : "btn ghost");
    render();
  };
  $("tabs").append(b);
});

function route(){
  const h = location.hash.slice(1);
  // الموقع بيبدأ بصفحة التحميل
  const page = ["home","archive","about","account"].includes(h) ? h : "apps";
  document.querySelectorAll(".page").forEach(s => s.classList.toggle("on", s.id === "p-" + page));
  document.querySelectorAll("nav a").forEach(a => a.hash === "#" + page ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
  scrollTo(0,0);
}
document.addEventListener("click", e => {
  const name = e.target.dataset.soon;
  if (!name) return;
  $("toast").textContent = `رابط ${name} لسه هيتضاف`;
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").textContent = "", 2500);
});
addEventListener("hashchange", route);
$("search").oninput = () => render();

// فتح الإعدادات مباشرة لما المستخدم يدوس زرار الإعدادات من صفحة حسابي
$("acc-go-settings").onclick = () => {
  setTimeout(() => {
    const box = $("settings-box");
    if (box) {
      box.open = true;
      box.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 60);
};

let prefs = {};
try { prefs = JSON.parse(localStorage.getItem("prefs")) || {}; } catch {}
function apply(){
  const r = document.documentElement;
  if (prefs.theme) r.dataset.theme = prefs.theme;
  if (prefs.accent) r.style.setProperty("--accent", prefs.accent);
  if (prefs.fs) r.style.setProperty("--fs", prefs.fs);
  if (prefs.r) r.style.setProperty("--r", prefs.r);
  if (prefs.font) r.style.setProperty("--font", prefs.font);
  if (prefs.view) r.dataset.view = prefs.view;
  document.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", prefs[b.dataset.k] === b.dataset.v));
}
const firstTheme = document.documentElement.dataset.theme;
$("reset").onclick = () => {
  const r = document.documentElement;
  prefs = {};
  ["--accent","--fs","--r","--font"].forEach(v => r.style.removeProperty(v));
  delete r.dataset.view;
  if (firstTheme) r.dataset.theme = firstTheme; else delete r.dataset.theme;
  try { localStorage.removeItem("prefs"); } catch {}
  apply();
};
document.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
  prefs[b.dataset.k] = b.dataset.v;
  apply();
  try { localStorage.setItem("prefs", JSON.stringify(prefs)); } catch {}
});

async function loadExtras(){
  try {
    const res = await fetch("extras.json?t=" + Date.now(), { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      extras = {
        apps: Array.isArray(data.apps) ? data.apps : [],
        archive: Array.isArray(data.archive) ? data.archive : []
      };
    }
  } catch {}
  renderArchive();
  render();
}

apply();
renderArchive();
render();
route();
loadExtras();

// ===== صفحة حسابي + Firebase Authentication =====
const firebaseConfig = {
  apiKey: "AIzaSyCzHH8hcZqNdS55dzZB6BytK-k8cVZL5dQ",
  authDomain: "tahmella-website.firebaseapp.com",
  projectId: "tahmella-website",
  storageBucket: "tahmella-website.firebasestorage.app",
  messagingSenderId: "24318583714",
  appId: "1:24318583714:web:27493ff8467c5a801dc8fb",
  measurementId: "G-VC70Q1JRQJ"
};
const SDK = "https://www.gstatic.com/firebasejs/13.5.0/";
const errors = {
  "auth/invalid-credential": "الإيميل أو كلمة السر غلط",
  "auth/invalid-email": "اكتب إيميل صحيح",
  "auth/email-already-in-use": "الإيميل ده متسجل قبل كده",
  "auth/weak-password": "كلمة السر لازم تبقى 6 حروف على الأقل",
  "auth/popup-closed-by-user": "نافذة جوجل اتقفلت",
  "auth/unauthorized-domain": "الدومين ده مش مضاف في Firebase",
  "auth/too-many-requests": "حاولت كتير، استنى شوية وجرّب تاني"
};
let fb, auth, authMode = "in", currentUser = null;
let isGuest = false;
try { isGuest = localStorage.getItem("guest") === "1"; } catch {}

const isDevUser = () => !!(currentUser && currentUser.email && currentUser.email.toLowerCase() === DEV_EMAIL);

const sayAuth = (t, type = "") => {
  const m = $("amsg");
  m.textContent = t;
  if (type) m.dataset.type = type; else delete m.dataset.type;
};

function setGuestFlag(val){
  isGuest = val;
  try {
    if (val) localStorage.setItem("guest", "1");
    else localStorage.removeItem("guest");
  } catch {}
}

function setAuthMode(mode){
  authMode = mode;
  const isIn = mode === "in";
  const isForgot = mode === "forgot";
  $("atabs").hidden = isForgot || !!currentUser || isGuest;
  $("aform").hidden = isForgot || !!currentUser || isGuest;
  $("aforgot").hidden = !isForgot || !!currentUser || isGuest;
  if (!isForgot) {
    $("tab-in").setAttribute("aria-selected", String(isIn));
    $("tab-up").setAttribute("aria-selected", String(!isIn));
    $("asubmit").textContent = isIn ? "دخول" : "إنشاء حساب";
    $("areset").hidden = !isIn;
    $("apass-confirm-wrap").hidden = isIn;
    $("apass2").required = !isIn;
    if (isIn) $("apass2").value = "";
    $("apass").autocomplete = isIn ? "current-password" : "new-password";
  }
  if (!currentUser && !isGuest) {
    if (isForgot) {
      $("acc-title").textContent = "استعادة كلمة السر 🔑";
      $("acc-sub").textContent = "اكتب إيميلك وهنبعتلك رابط التغيير";
    } else if (isIn) {
      $("acc-title").textContent = "أهلاً بيك 👋";
      $("acc-sub").textContent = "سجّل دخولك أو كمّل كضيف";
    } else {
      $("acc-title").textContent = "حساب جديد ✨";
      $("acc-sub").textContent = "اعمل حساب جديد في ثواني";
    }
  }
  sayAuth("");
}

function updateDevUI(){
  const dev = isDevUser();
  $("dev-panel").hidden = !dev;
  $("dev-account-badge").hidden = !dev;
}

function renderAccount(){
  const signedIn = !!currentUser;
  const showProfile = signedIn || isGuest;
  const pill = $("acc-status-pill");

  $("auser").hidden = !showProfile;
  $("aguest-auth").hidden = !isGuest || signedIn;

  if (signedIn) {
    $("atabs").hidden = true;
    $("aform").hidden = true;
    $("aforgot").hidden = true;
    const display = currentUser.displayName || (currentUser.email ? currentUser.email.split("@")[0] : "مستخدم");
    const dev = isDevUser();
    pill.textContent = dev ? "● مطوّر معتمد 👨‍💻" : "● متصل بالحساب";
    pill.dataset.state = dev ? "dev" : "ok";
    $("acc-side-title").textContent = dev ? "أهلاً بالمطوّر!" : `أهلاً، ${display}`;
    $("acc-side-desc").textContent = dev ? "صلاحيات رفع ونشر الملفات على GitHub Release مفعّلة في الإعدادات." : "حسابك متسجّل وتقدر تتصفح وتحمّل كل التطبيقات بسهولة.";
    $("acc-title").textContent = dev ? "حساب المطوّر 👨‍💻" : "أنت مسجّل دخول ✅";
    $("acc-sub").textContent = dev ? "صلاحيات الإدارة مفعّلة في الإعدادات" : "مرحباً بيك في حمّلها";
    $("adisp").textContent = display;
    $("aname").textContent = currentUser.email || "";
    $("aname").dir = "ltr";
    $("alogout").textContent = "تسجيل الخروج";
    const av = $("aavatar");
    if (currentUser.photoURL) {
      av.innerHTML = `<img src="${esc(currentUser.photoURL)}" alt="" referrerpolicy="no-referrer">`;
    } else {
      av.textContent = display.trim().charAt(0).toUpperCase() || "؟";
    }
  } else if (isGuest) {
    $("atabs").hidden = true;
    $("aform").hidden = true;
    $("aforgot").hidden = true;
    pill.textContent = "● وضع الضيف";
    pill.dataset.state = "guest";
    $("acc-side-title").textContent = "بتتصفح كضيف";
    $("acc-side-desc").textContent = "تقدر تحمّل كل التطبيقات والأرشيف بحرية، وتسجّل بحسابك في أي وقت.";
    $("acc-title").textContent = "وضع الضيف 👤";
    $("acc-sub").textContent = "كل التطبيقات متاحة للتحميل";
    $("adisp").textContent = "ضيف";
    $("aname").textContent = "حساب مؤقت على الجهاز";
    $("aname").dir = "rtl";
    $("alogout").textContent = "الخروج من وضع الضيف";
    $("aavatar").textContent = "👤";
  } else {
    pill.textContent = "● غير مسجّل";
    delete pill.dataset.state;
    $("acc-side-title").textContent = "حسابك في حمّلها";
    $("acc-side-desc").textContent = "سجّل دخولك بسرعة بحساب Google أو بالإيميل، أو كمّل تصفح وتحميل كضيف بدون أي قيود.";
    setAuthMode(authMode === "forgot" ? "in" : authMode);
    $("aform").reset();
    $("aforgot").reset();
    $("apass").type = "password";
    $("apass2").type = "password";
    $("apw-toggle").textContent = "إظهار";
    $("apw2-toggle").textContent = "إظهار";
  }

  updateDevUI();
}

function bindPwToggle(btnId, inputId){
  $(btnId).onclick = () => {
    const inp = $(inputId);
    const show = inp.type === "password";
    inp.type = show ? "text" : "password";
    $(btnId).textContent = show ? "إخفاء" : "إظهار";
  };
}
bindPwToggle("apw-toggle", "apass");
bindPwToggle("apw2-toggle", "apass2");

$("tab-in").onclick = () => setAuthMode("in");
$("tab-up").onclick = () => setAuthMode("up");
$("areset").onclick = () => {
  $("femail").value = $("aemail").value.trim();
  setAuthMode("forgot");
};
$("fback").onclick = () => setAuthMode("in");

const run = async (job, done = "") => {
  if (!auth) return sayAuth("تسجيل الدخول مش متاح دلوقتي", "err");
  sayAuth("لحظة...");
  try { await job(); sayAuth(done, done ? "ok" : ""); }
  catch (e) { sayAuth(errors[e.code] || "حصلت مشكلة، حاول تاني", "err"); }
};
const creds = () => [auth, $("aemail").value.trim(), $("apass").value];

$("aform").onsubmit = e => {
  e.preventDefault();
  if (authMode === "up") {
    if ($("apass").value !== $("apass2").value) {
      return sayAuth("كلمتين السر مش زي بعض", "err");
    }
    setGuestFlag(false);
    run(() => fb.createUserWithEmailAndPassword(...creds()), "تم إنشاء حسابك بنجاح");
  } else {
    setGuestFlag(false);
    run(() => fb.signInWithEmailAndPassword(...creds()));
  }
};

$("aforgot").onsubmit = e => {
  e.preventDefault();
  const email = $("femail").value.trim();
  if (!email) return sayAuth("اكتب بريدك الإلكتروني أولاً", "err");
  run(() => fb.sendPasswordResetEmail(auth, email), "تم إرسال رابط تغيير كلمة السر لو الإيميل متسجل");
};

$("agoogle").onclick = () => {
  setGuestFlag(false);
  run(() => fb.signInWithPopup(auth, new fb.GoogleAuthProvider()));
};

$("aguest").onclick = () => {
  setGuestFlag(true);
  renderAccount();
  sayAuth("دخلت كضيف بنجاح", "ok");
};

$("aguest-auth").onclick = () => {
  setGuestFlag(false);
  renderAccount();
  sayAuth("");
};

$("alogout").onclick = () => {
  if (currentUser) run(() => fb.signOut(auth));
  else {
    setGuestFlag(false);
    renderAccount();
    sayAuth("");
  }
};

// ===== لوحة المطوّر: اختيار أكتر من مكان + رفع تلقائي على GitHub Release =====
const sayDev = (t, type = "") => {
  const m = $("dev-msg");
  m.textContent = t;
  if (type) m.dataset.type = type; else delete m.dataset.type;
};

function syncDevPlaceFields(){
  $("dev-apps-fields").hidden = !$("dev-place-apps").checked;
  $("dev-archive-fields").hidden = !$("dev-place-archive").checked;
}
$("dev-place-apps").onchange = syncDevPlaceFields;
$("dev-place-archive").onchange = syncDevPlaceFields;
syncDevPlaceFields();

try {
  const savedTok = localStorage.getItem("gh_token");
  const savedTag = localStorage.getItem("gh_release_tag");
  if (savedTok) $("dev-gh-token").value = savedTok;
  if (savedTag) $("dev-release-tag").value = savedTag;
} catch {}

const getGhToken = () => $("dev-gh-token").value.trim() || (() => { try { return localStorage.getItem("gh_token") || ""; } catch { return ""; } })();
const getReleaseTag = () => ($("dev-release-tag").value.trim() || (() => { try { return localStorage.getItem("gh_release_tag") || "v1.0"; } catch { return "v1.0"; } })());

$("dev-save-token").onclick = () => {
  const tok = $("dev-gh-token").value.trim();
  const tag = $("dev-release-tag").value.trim() || "v1.0";
  try {
    if (tok) {
      localStorage.setItem("gh_token", tok);
      localStorage.setItem("gh_release_tag", tag);
      sayDev(`اتحفظ التوكن واسم الـ Release (${tag}) على جهازك بنجاح`, "ok");
    } else {
      localStorage.removeItem("gh_token");
      localStorage.setItem("gh_release_tag", tag);
      sayDev("تم مسح التوكن من جهازك", "ok");
    }
  } catch {
    sayDev("مقدرناش نحفظ الإعدادات في المتصفح", "err");
  }
};

async function ghGetFile(path, token){
  const res = await fetch(`https://api.github.com/repos/${GH_REPO}/contents/${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("فشل الاتصال بـ GitHub (تأكد من صحة التوكن وصلاحياته)");
  return res.json();
}

async function ghPutFile(path, base64Content, message, token, sha){
  const body = { message, content: base64Content };
  if (sha) body.sha = sha;
  const res = await fetch(`https://api.github.com/repos/${GH_REPO}/contents/${path}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "فشل تحديث extras.json على GitHub");
  }
  return res.json();
}

async function ghGetOrCreateRelease(tag, token){
  let res = await fetch(`https://api.github.com/repos/${GH_REPO}/releases/tags/${encodeURIComponent(tag)}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" }
  });
  if (res.ok) return res.json();
  if (res.status === 404) {
    res = await fetch(`https://api.github.com/repos/${GH_REPO}/releases`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ tag_name: tag, name: tag, draft: false, prerelease: false })
    });
    if (res.ok) return res.json();
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `مقدرناش ننشئ Release باسم ${tag}`);
  }
  throw new Error("فشل الوصول لـ GitHub Releases (تأكد من التوكن وصلاحية Contents: Read and write)");
}

async function ghUploadReleaseAsset(file, tag, token){
  const release = await ghGetOrCreateRelease(tag, token);
  const uploadBase = release.upload_url.split("{")[0];
  let assetName = file.name.replace(/\s+/g, ".");

  const existingNames = new Set((release.assets || []).map(a => a.name));
  if (existingNames.has(assetName)) {
    const dot = assetName.lastIndexOf(".");
    const stamp = Math.floor(Date.now() / 1000);
    assetName = dot > 0 ? `${assetName.slice(0, dot)}-${stamp}${assetName.slice(dot)}` : `${assetName}-${stamp}`;
  }

  const res = await fetch(`${uploadBase}?name=${encodeURIComponent(assetName)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": file.type || "application/octet-stream"
    },
    body: file
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "فشل رفع الملف على GitHub Release");
  }
  const asset = await res.json();
  return { url: asset.browser_download_url, name: asset.name };
}

$("dev-test-token").onclick = async () => {
  const token = getGhToken();
  const tag = getReleaseTag();
  if (!token) return sayDev("اكتب GitHub Token أولاً", "err");
  try {
    sayDev("جاري اختبار الاتصال بـ GitHub...");
    const rel = await ghGetOrCreateRelease(tag, token);
    sayDev(`متصل بنجاح بالريبو والـ Release «${rel.tag_name}» (${(rel.assets || []).length} ملف) ✅`, "ok");
  } catch (err) {
    sayDev(err.message || "فشل الاتصال بـ GitHub", "err");
  }
};

function buildNextExtras(overrideUrl, overrideName, fileSizeMB = ""){
  const toApps = $("dev-place-apps").checked;
  const toArchive = $("dev-place-archive").checked;
  if (!toApps && !toArchive) throw new Error("اختار مكان واحد على الأقل (صفحة التحميل أو الأرشيف)");

  const url = overrideUrl || $("dev-url").value.trim();
  if (!url) throw new Error("أرفق ملف أو حط رابط تحميل مباشر أولاً");

  const next = {
    apps: [...(extras.apps || [])],
    archive: [...(extras.archive || [])]
  };
  const addedLabels = [];

  if (toApps) {
    const name = $("dev-app-name").value.trim() || overrideName;
    if (!name) throw new Error("اكتب اسم التطبيق لصفحة التحميل");
    const os = $("dev-app-os").value;
    next.apps.push({
      os,
      name,
      cat: $("dev-app-cat").value.trim() || "أدوات",
      icon: name.slice(0, 3).toUpperCase(),
      desc: $("dev-app-desc").value.trim() || "تطبيق جديد",
      size: $("dev-app-size").value.trim() || fileSizeMB,
      url,
      color: os === "macOS" ? "#7ee0a8" : "#ffd23f"
    });
    addedLabels.push("صفحة التحميل");
  }

  if (toArchive) {
    const name = $("dev-file-label").value.trim() || overrideName || url.split("/").pop();
    if (!name) throw new Error("اكتب اسم الملف للأرشيف");
    next.archive.push({
      group: $("dev-app-group").value,
      os: $("dev-arch-os").value,
      name,
      url
    });
    addedLabels.push("الأرشيف");
  }

  return { next, addedLabels };
}

$("dev-copy-json").onclick = async () => {
  try {
    const { next } = buildNextExtras();
    await navigator.clipboard.writeText(JSON.stringify(next, null, 2));
    sayDev("تم نسخ محتوى extras.json — الصقه في GitHub", "ok");
  } catch (e) {
    sayDev(e.message || "تأكد من ملء البيانات أولاً", "err");
  }
};

$("dev-add-form").onsubmit = async e => {
  e.preventDefault();
  if (!isDevUser()) return sayDev("الخاصية دي للمطوّر فقط", "err");

  const toApps = $("dev-place-apps").checked;
  const toArchive = $("dev-place-archive").checked;
  if (!toApps && !toArchive) {
    return sayDev("اختار مكان واحد على الأقل (صفحة التحميل أو الأرشيف)", "err");
  }

  const file = $("dev-file-input").files[0];
  let url = $("dev-url").value.trim();
  let uploadedName = "";
  let fileSizeMB = "";
  const token = getGhToken();
  const tag = getReleaseTag();

  try {
    if (file && !token) {
      $("dev-gh-settings").open = true;
      return sayDev("عشان يترفع تلقائياً على Release، الصق GitHub Token جوه «ربط حساب GitHub» واضغط حفظ", "err");
    }

    if (file && token) {
      fileSizeMB = (file.size / (1024 * 1024)).toFixed(1);
      sayDev(`جاري رفع ${file.name} (${fileSizeMB} MB) على GitHub Release (${tag})...`);
      const uploaded = await ghUploadReleaseAsset(file, tag, token);
      url = uploaded.url;
      uploadedName = uploaded.name;
    } else {
      sayDev("جاري الحفظ...");
    }

    const { next, addedLabels } = buildNextExtras(url, uploadedName || (file ? file.name : ""), fileSizeMB);
    extras = next;

    renderArchive();
    render();

    const placesText = addedLabels.join(" + ");
    if (token) {
      sayDev("جاري تحديث الموقع (extras.json) على GitHub...");
      const existing = await ghGetFile("extras.json", token);
      const jsonStr = JSON.stringify(extras, null, 2);
      const jsonB64 = btoa(unescape(encodeURIComponent(jsonStr)));
      await ghPutFile("extras.json", jsonB64, `Add to ${placesText}`, token, existing ? existing.sha : undefined);
      sayDev(`تم الرفع على Release (${tag}) والنشر في (${placesText}) بنجاح 🎉`, "ok");
    } else {
      sayDev(`اتضاف للمعاينة في (${placesText}). عشان يظهر لكل المستخدمين اربط GitHub Token أو دوس «نسخ JSON» وارفعه في extras.json`, "ok");
    }

    $("dev-add-form").reset();
    $("dev-place-archive").checked = true;
    syncDevPlaceFields();
  } catch (err) {
    sayDev(err.message || "حصلت مشكلة أثناء الرفع والنشر", "err");
  }
};

renderAccount();

if (firebaseConfig.apiKey) {
  try {
    const [app, a] = await Promise.all([import(SDK + "firebase-app.js"), import(SDK + "firebase-auth.js")]);
    fb = a;
    auth = fb.getAuth(app.initializeApp(firebaseConfig));
    fb.onAuthStateChanged(auth, user => {
      currentUser = user;
      if (user) setGuestFlag(false);
      renderAccount();
    });
  } catch { sayAuth("مقدرناش نتصل بـ Firebase", "err"); }
}
