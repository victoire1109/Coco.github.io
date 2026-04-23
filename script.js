let current = 1;
let i = 0;
let animating = false;
let startTime = null;

// =========================
// MUSIQUE
// =========================
const music = new Audio("Kè Mwen.MP3");
music.loop = true;
music.volume = 0.5;

let started = false;

function startMusicOnce() {
  if (!started) {
    music.play().catch(() => {});
    started = true;
  }
}

document.addEventListener("click", startMusicOnce);
document.addEventListener("touchstart", startMusicOnce);

// =========================
// NAVIGATION
// =========================
function nextPage() {
  const currentPage = document.getElementById("page" + current);
  if (currentPage) currentPage.classList.remove("active");

  current++;

  const nextPageEl = document.getElementById("page" + current);
  if (nextPageEl) nextPageEl.classList.add("active");

  startMusicOnce();

  if (current === 4) typeWriter();

  if (current === 5) {
    resizeCanvas();
    startHeartAnimation();
  }
}

// =========================
// BOUTON NON QUI FUIT
// =========================
const noBtn = document.getElementById("noBtn");

if (noBtn) {
  noBtn.style.transition = "0.2s ease";

  const texts = ["Non 😅", "T'es sûre ? 😏", "Réfléchis bien 😌", "Impossible 😂"];

  function moveBtn() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    noBtn.innerText = texts[Math.floor(Math.random() * texts.length)];
  }

  noBtn.addEventListener("mouseenter", moveBtn);
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveBtn();
  });
}

// =========================
// TYPEWRITER
// =========================
const message = `Depuis que tu es entrée dans ma vie… 💫
quelque chose en moi a changé.
Comme si mon cœur avait appris une nouvelle façon de battre. ❤️

Avec toi… tout est différent.
Plus doux. Plus vrai. ✨

Et sans même m'en rendre compte…
tu es devenue une évidence. 💛`;

function typeWriter() {
  const el = document.getElementById("text");
  if (!el) return;

  if (i === 0) el.innerHTML = "";

  if (i < message.length) {
    el.innerHTML += message.charAt(i);
    i++;
    setTimeout(typeWriter, 35);
  }
}

// =========================
// CANVAS
// =========================
const canvas = document.getElementById("canvas");
const ctx = canvas ? canvas.getContext("2d") : null;

let particles = [];
let heartPoints = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  buildHeart();
}

window.addEventListener("resize", () => {
  if (current === 5) resizeCanvas();
});

// =========================
// COEUR
// =========================
function heart(t) {
  return {
    x: 16 * Math.pow(Math.sin(t), 3),
    y:
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
  };
}

function getScale() {
  return Math.min(window.innerWidth, window.innerHeight) / 80;
}

function buildHeart() {
  heartPoints = [];
  particles = [];

  const scale = getScale();

  for (let j = 0; j < 300; j++) {
    const t = Math.random() * Math.PI * 2;
    const p = heart(t);

    heartPoints.push({
      x: canvas.width / 2 + p.x * scale,
      y: canvas.height / 2 - p.y * scale
    });
  }

  for (let j = 0; j < 300; j++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      targetX: heartPoints[j].x,
      targetY: heartPoints[j].y
    });
  }
}

// =========================
// ANIMATION
// =========================
function startHeartAnimation() {
  if (!ctx) return;

  animating = true;
  startTime = null;
  animateHeart();
}

function animateHeart() {
  if (!animating || !ctx) return;

  if (!startTime) startTime = Date.now();

  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += (p.targetX - p.x) * 0.05;
    p.y += (p.targetY - p.y) * 0.05;

    ctx.shadowBlur = 15;
    ctx.shadowColor = "#FFD86B";

    ctx.fillStyle = "#FFD86B";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();
  });

  // =========================
  // TEXTE FINAL
  // =========================
  if (Date.now() - startTime > 5000) {
    const fontSize = Math.max(16, Math.min(28, window.innerWidth / 28));
    const cx = canvas.width / 2;
    const baseY = canvas.height / 2 + 240;

    ctx.textAlign = "center";
    ctx.fillStyle = "#FFD86B";
    ctx.shadowBlur = 25;
    ctx.shadowColor = "#FFD86B";
    ctx.font = "bold " + fontSize + "px Arial";

    ctx.fillText("Joyeux anniversaire", cx, baseY - fontSize * 2);
    ctx.fillText("Mon Ke mwen \u2764\uFE0F", cx, baseY - fontSize * 0.5);
    ctx.fillText("Je t'aime plus que tu ne le pense", cx, baseY + fontSize * 1.2);
  }

  requestAnimationFrame(animateHeart);
}