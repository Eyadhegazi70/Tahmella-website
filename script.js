// أحدث إصدار من كل تطبيق
const apps = [
  {os:"Android", name:"الأذكار Athkar", cat:"إسلاميات", icon:"☪", desc:"أذكارك اليومية في مكان واحد", size:"0.7", url:"https://github.com/Eyadhegazi70/Tahmella-website/releases/download/v1.0/Athkar-release.apk", color:"#7ee0a8"},
  {os:"Android", name:"PDF Tools", cat:"أدوات", icon:"PDF", desc:"أدوات للتعامل مع ملفات PDF", size:"17.7", url:"https://github.com/Eyadhegazi70/Tahmella-website/releases/download/v1.0/PDF_tools-release.apk", color:"#ff9ec4"},
  {os:"macOS", name:"الأذكار Athkar", cat:"إسلاميات", icon:"☪", desc:"أذكارك اليومية على الماك", size:"6.5", url:"https://github.com/Eyadhegazi70/Tahmella-website/releases/download/v1.0/Adhkar.v7.dmg", img:"icon-athkar-mac.jpg", color:"#7ee0a8"},
  {os:"macOS", name:"PDF Tools", cat:"أدوات", icon:"PDF", desc:"أدوات PDF على الماك", size:"3.9", url:"https://github.com/Eyadhegazi70/Tahmella-website/releases/download/v1.0/Pdf.tools.v2.dmg", img:"icon-pdf-mac.jpg", color:"#ff9ec4"}
];
const $ = id => document.getElementById(id);
let current = "Android", timer;

// ملفات الأرشيف
const D = {"athApk": ["Adhkar-v1.apk"], "pdfApk": ["app-debug_v3.apk", "app-debug_v4.apk", "app-debug_v5.apk", "app-debug_v5_1.apk", "app-debug_v6.apk", "app-debug_v7.apk", "app-debug_v7_2.apk", "app-debug_v8.apk"], "athProj": ["Adhkar-v1-project.zip"], "athIos": ["AdhkarIOS.zip", "Adhkar-v2.zip", "Adhkar-v2_5.zip", "Adhkar-v2_5_2.zip", "Adhkar-v3_0.zip", "Adhkar-v3_6.zip", "Adhkar-v3_7.zip", "Adhkar-v4_0.zip", "Adhkar-v4_5.zip"], "athWeb": ["adhkar-web/index.html", "adhkar-web/style.css", "adhkar-web/script.js"], "kt": ["App-v0_3_0.kt", "App-v0_4_0.kt", "App-v0_5_0.kt", "App-v0_5_1.kt", "App-v6_0.kt", "App-v7_0.kt", "App-v7_2.kt", "App-v8_0.kt", "App-v9_0.kt"], "pdfProj": ["PdfToolkit-Android-v0_3_0.zip", "PdfToolkit-Android-v0_4_0.zip", "PdfToolkit-Android-v0_5_0.zip", "PdfToolkit-Android-v0_5_1.zip", "PdfToolkit-Android-Modern-UI_v2.zip", "PdfToolkit-Android-v6_0.zip", "PdfToolkit-Android-v7_0.zip", "PdfToolkit-Android-v7_2.zip", "PdfToolkit-Android-v8_0.zip", "PdfToolkit-Android-v9_0.zip"], "pdfSrc": ["PdfToolkit-Kotlin-Sources-v0_3_0.zip", "PdfToolkit-Kotlin-Sources-v0_4_0.zip", "PdfToolkit-Kotlin-Sources-v0_5_0.zip", "PdfToolkit-Kotlin-Sources-v0_5_1.zip", "PdfToolkit-Kotlin-Sources-v6_0.zip", "PdfToolkit-Kotlin-Sources-v7_0.zip", "PdfToolkit-Kotlin-Sources-v7_2.zip", "PdfToolkit-Kotlin-Sources-v8_0.zip", "PdfToolkit-Kotlin-Sources-v9_0.zip"], "pdfIos": ["PDFToolkit-iOS-v2.zip", "Pdf_ios_Swift_6.zip"], "athMacApp": ["Adhkar.v7.dmg"], "athMac": ["Adhkar-Mac.zip", "Adhkar-Mac.2.zip", "Adhkar-Mac.3.zip", "Adhkar-Mac.4.zip", "Adhkar-Mac.5.zip", "Adhkar-Mac.6.zip", "Adhkar-Mac.7.zip"], "pdfMacApp": ["Pdf.tools.v2.dmg"], "pdfMac": ["Pdf.tools.zip", "Pdf.tools.v2.zip"], "athIpa": ["Athkar.ipa"]};
const RELEASE = "https://github.com/Eyadhegazi70/Tahmella-website/releases/download/v1.0/";
const rows = arr => arr.map(n => `<div class="file"><b dir="ltr">${n.split("/").pop()}</b><a class="btn" href="${RELEASE}${n.split("/").pop().replace(/ /g,".")}" target="_blank" rel="noopener">تحميل</a></div>`).join("");
const platform = (t, body) => `<details><summary>${t}</summary>${body || "<p>لسه مفيش ملفات.</p>"}</details>`;
const appBox = (t, parts) => `<details class="card glass"><summary>${t}</summary>${parts}</details>`;
$("files").innerHTML = appBox("Athkar", platform("Android", rows([...D.athApk, ...D.athProj])) + platform("iOS", "<h3>IPA (للتثبيت)</h3>" + rows(D.athIpa) + "<h3>ملفات المشروع</h3>" + rows(D.athIos)) + platform("macOS", "<h3>DMG (للتثبيت)</h3>" + rows(D.athMacApp) + "<h3>ملفات المشروع</h3>" + rows(D.athMac)) + platform("Web", rows(D.athWeb)))
  + appBox("PDF Tools", platform("Android", "<h3>APK</h3>" + rows(D.pdfApk) + "<h3>ملفات App.kt</h3>" + rows(D.kt) + "<h3>ملفات المشروع</h3>" + rows(D.pdfProj) + "<h3>أكواد Kotlin</h3>" + rows(D.pdfSrc)) + platform("iOS", rows(D.pdfIos)) + platform("macOS", "<h3>DMG (للتثبيت)</h3>" + rows(D.pdfMacApp) + "<h3>ملفات المشروع</h3>" + rows(D.pdfMac)));

// البحث بيتجاهل الهمزات والتاء المربوطة والتشكيل
const norm = t => t.toLowerCase().replace(/[\u064B-\u0652]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim();
function render(){
  const q = norm($("search").value);
  $("list").innerHTML = apps.filter(a => a.os === current && norm(a.name + " " + a.cat).includes(q))
    .map(a => `<article class="card glass app ${a.os === "macOS" ? "mac" : ""}" style="--app:${a.color}">
      ${a.os === "macOS" ? '<div class="lights" aria-hidden="true"><i></i><i></i><i></i></div>' : ""}
      <span class="badge">✨ آخر تحديث</span>
      ${a.img ? `<img class="big" src="${a.img}" alt="">` : `<div class="big">${a.icon}</div>`}
      <h3>${a.name}</h3><p>${a.desc}</p>
      <small>${a.cat} · ${a.os} · <bdi>${a.size} MB</bdi></small>
      <a class="btn dl" href="${a.url}" target="_blank" rel="noopener">⬇ تحميل ${a.os === "macOS" ? "DMG" : "APK"}</a>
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
  const page = ["apps","archive","about"].includes(h) ? h : "home";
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
$("search").oninput = () => {
  render();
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
apply();
render();
route();

// خزنة المطوّر
const vhash = t => [...t].reduce((x,c) => Math.imul(x ^ c.codePointAt(0), 16777619) >>> 0, 2166136261);
let saved = 1044000237;
try { saved = Number(localStorage.getItem("vault")) || saved; } catch {}
const say = t => $("vmsg").textContent = t;
function lock(){
  $("login").reset(); $("change").reset();
  $("login").hidden = false; $("inside").hidden = true; say("");
}
$("dev").onclick = () => { lock(); $("vault").showModal(); };
$("vclose").onclick = () => $("vault").close();
$("vault").onclose = lock;
$("login").onsubmit = e => {
  e.preventDefault();
  if (vhash($("pw").value) !== saved) return say("كلمة السر غلط");
  $("login").hidden = true; $("inside").hidden = false; say("");
};
$("change").onsubmit = e => {
  e.preventDefault();
  if (vhash($("old").value) !== saved) return say("كلمة السر الحالية غلط");
  if ($("new1").value !== $("new2").value) return say("الكلمتين الجداد مش زي بعض");
  saved = vhash($("new1").value);
  $("change").reset();
  try { localStorage.setItem("vault", saved); say("اتغيرت كلمة السر على الجهاز ده"); }
  catch { say("اتغيرت لحد ما تقفل الصفحة بس"); }
};
