// Efek mengetik bergantian untuk daftar peran (role) di bagian hero.
// Membutuhkan `translations` (translations.js) dan `currentLang` (language-switcher.js)

let typeTimer = null;

function startTyping(){
  if(typeTimer) clearTimeout(typeTimer);
  const target = document.getElementById("typed-role");
  const roles = translations[currentLang].roles;
  let roleIndex = 0, charIndex = 0, deleting = false;

  function tick(){
    const word = roles[roleIndex];
    if(!deleting){
      charIndex++;
      target.textContent = word.slice(0, charIndex);
      if(charIndex === word.length){
        deleting = true;
        typeTimer = setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      target.textContent = word.slice(0, charIndex);
      if(charIndex === 0){
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    typeTimer = setTimeout(tick, deleting ? 45 : 90);
  }
  tick();
}
