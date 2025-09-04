// ====== Floating petals (decor) ======
const petalEmoji = ["❀","✿","❁","✾"];
function spawnPetal(){ ... }

// ====== Countdown ======
const targetDate = new Date('2025-10-12T10:00:00+07:00');
function updateCountdown(){ ... }

// ====== Gallery Lightbox ======
function initLightbox(){ ... }

// ====== Copy helper ======
async function copyText(text){ ... }

// ====== RSVP ======
function initRSVP(){ ... }

// ====== Buku Tamu ======
function renderWishes(){ ... }
function initGuestbook(){ ... }

// ====== Music ======
function initMusic(){ ... }

// ====== INIT ======
function init(){
  setInterval(spawnPetal,600);
  updateCountdown();
  setInterval(updateCountdown,1000);
  initLightbox();
  initRSVP();
  initGuestbook();
  initMusic();
}
document.addEventListener('DOMContentLoaded', init);
