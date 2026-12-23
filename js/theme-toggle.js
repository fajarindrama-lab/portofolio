// theme-toggle.js
// Mengurus perpindahan dark mode / light mode, dan menyimpan pilihan user
// di localStorage biar pilihannya diingat setiap kali buka web ini lagi.

function getCurrentTheme(){
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function setTheme(theme){
  if(theme === "dark"){
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  localStorage.setItem("theme", theme);

  const toggleBtn = document.getElementById("theme-toggle");
  if(toggleBtn){
    toggleBtn.setAttribute("aria-pressed", theme === "dark");
  }
}

function initThemeToggle(){
  const toggleBtn = document.getElementById("theme-toggle");
  if(!toggleBtn) return;

  toggleBtn.setAttribute("aria-pressed", getCurrentTheme() === "dark");

  toggleBtn.addEventListener("click", () => {
    const next = getCurrentTheme() === "dark" ? "light" : "dark";
    setTheme(next);
  });
}