// Mengurus buka/tutup panel navigasi mobile (tombol hamburger).

function initMobileMenu(){
  const menuBtn = document.getElementById("menu-btn");
  const panel = document.getElementById("mobile-panel");

  menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("open");
    panel.classList.toggle("show");
  });

  // Tutup panel otomatis saat salah satu link diklik
  panel.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menuBtn.classList.remove("open");
      panel.classList.remove("show");
    });
  });
}
