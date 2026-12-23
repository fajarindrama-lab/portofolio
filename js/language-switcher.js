// Mengurus perpindahan bahasa: menerapkan teks & mengatur dropdown pemilih bahasa.
// Membutuhkan objek `translations` dari translations.js

let currentLang = "id";

// Ambil nama dari HTML (elemen #logo-name di navbar) sekali di awal.
// Jadi kalau mau ganti nama, kamu cukup edit teks di index.html —
// otomatis kepakai untuk hero title di semua bahasa, tanpa edit file JS ini.
const SITE_NAME = "Rafael Onil Mulya Putra";

const langLabels = {
  id:"ID", en:"EN", ja:"JA", zh:"ZH", ko:"KO", es:"ES", fr:"FR", de:"DE",
  ar:"AR", pt:"PT", ru:"RU", hi:"HI", it:"IT", nl:"NL", tr:"TR", th:"TH",
  vi:"VI", pl:"PL", sv:"SV", ms:"MS"
};

// Kode negara (dipakai untuk ambil gambar bendera dari flagcdn.com)
const langFlagCodes = {
  id:"id", en:"gb", ja:"jp", zh:"cn", ko:"kr", es:"es", fr:"fr", de:"de",
  ar:"sa", pt:"pt", ru:"ru", hi:"in", it:"it", nl:"nl", tr:"tr", th:"th",
  vi:"vn", pl:"pl", sv:"se", ms:"my"
};

const rtlLangs = ["ar"];

function flagUrl(cc, size){
  return `https://flagcdn.com/${size}/${cc}.png`;
}

function applyTranslations(lang){
  document.documentElement.lang = lang;
  document.documentElement.dir = rtlLangs.includes(lang) ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    let value = translations[lang][key];
    if(value !== undefined){
      value = value.replaceAll("{{NAME}}", SITE_NAME);
      el.innerHTML = value;
    }
  });

  document.getElementById("lang-current-label").textContent = langLabels[lang];

  const flagImg = document.getElementById("lang-current-flag");
  const cc = langFlagCodes[lang];
  flagImg.src = flagUrl(cc, "24x18");
  flagImg.srcset = `${flagUrl(cc, "48x36")} 2x`;
  flagImg.alt = langLabels[lang];

  document.querySelectorAll(".lang-item").forEach(item => {
    item.classList.toggle("active", item.getAttribute("data-lang") === lang);
  });
}

function setLang(lang){
  if(lang === currentLang) return;
  currentLang = lang;
  applyTranslations(lang);
  if(typeof startTyping === "function"){ startTyping(); }
}

function initLanguageSwitcher(){
  const dropdown = document.getElementById("lang-dropdown");
  const currentBtn = document.getElementById("lang-current");

  currentBtn.addEventListener("click", () => {
    dropdown.classList.toggle("open");
    currentBtn.setAttribute("aria-expanded", dropdown.classList.contains("open"));
  });

  document.querySelectorAll(".lang-item").forEach(item => {
    item.addEventListener("click", () => {
      setLang(item.getAttribute("data-lang"));
      dropdown.classList.remove("open");
      currentBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Tutup dropdown kalau klik di luar area dropdown
  document.addEventListener("click", (e) => {
    if(!dropdown.contains(e.target)){
      dropdown.classList.remove("open");
      currentBtn.setAttribute("aria-expanded", "false");
    }
  });

  applyTranslations(currentLang);
}