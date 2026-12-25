// ==================== SNOWFALL CANVAS ====================
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');
let flakes = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initSnow() {
  flakes = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1,
    speedY: Math.random() * 1.1 + 0.4,
    speedX: Math.random() * 0.6 - 0.3,
    opacity: Math.random() * 0.65 + 0.25,
  }));
}

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const f of flakes) {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
    ctx.fill();

    f.y += f.speedY;
    f.x += f.speedX;
    if (f.y > canvas.height) {
      f.y = -5;
      f.x = Math.random() * canvas.width;
    }
    if (f.x > canvas.width) f.x = 0;
    if (f.x < 0) f.x = canvas.width;
  }
  requestAnimationFrame(drawSnow);
}

resizeCanvas();
initSnow();
drawSnow();
window.addEventListener('resize', resizeCanvas);

// ==================== PAGE NAVIGATION ====================
const pages = document.querySelectorAll('.page');
const navDots = document.querySelectorAll('.nav-dot');
const videoEl = document.getElementById('christmas-video');

function goToPage(pageNum) {
  pages.forEach((p) => p.classList.remove('active'));
  navDots.forEach((d) => d.classList.remove('active'));

  const targetPage = document.getElementById(`page-${pageNum}`);
  const targetDot = document.querySelector(`.nav-dot[data-page="${pageNum}"]`);
  if (targetPage) targetPage.classList.add('active');
  if (targetDot) targetDot.classList.add('active');

  // Autoplay video when entering Page 2, pause when leaving
  if (videoEl) {
    if (Number(pageNum) === 2) {
      videoEl.play().catch(() => {
        // Fallback if browser blocks unmuted autoplay
        videoEl.muted = true;
        videoEl.play().catch(() => {});
      });
    } else if (!videoEl.paused) {
      videoEl.pause();
    }
  }
}

document.querySelectorAll('[data-goto]').forEach((btn) => {
  btn.addEventListener('click', () => goToPage(btn.dataset.goto));
});

navDots.forEach((dot) => {
  dot.addEventListener('click', () => goToPage(dot.dataset.page));
});

// ==================== SPARKLE BURST HELPER ====================
function burstSparkles(x, y, count = 16) {
  const icons = ['✨', '❄️', '🎄', '⭐', '❤️', '🎁'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'sparkle-particle';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 60 + Math.random() * 90;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    el.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
}

// ==================== PAGE 1: GIFT UNWRAP ====================
const giftBox = document.getElementById('gift-box');
const giftHint = document.getElementById('gift-hint');
const unwrappedPanel = document.getElementById('unwrapped-panel');

giftBox.addEventListener('click', (e) => {
  giftBox.classList.add('opened');
  giftHint.classList.add('hidden');
  unwrappedPanel.classList.remove('hidden');
  const rect = giftBox.getBoundingClientRect();
  burstSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
});

// ==================== PAGE 2: VIDEO HANDLING ====================
const videoPlaceholder = document.getElementById('video-placeholder');

// Show helpful placeholder if video.mp4 is missing
videoEl.addEventListener('error', () => {
  videoPlaceholder.classList.remove('hidden');
});

const sourceEl = videoEl.querySelector('source');
if (sourceEl) {
  sourceEl.addEventListener('error', () => {
    videoPlaceholder.classList.remove('hidden');
  });
}

videoEl.addEventListener('loadeddata', () => {
  videoPlaceholder.classList.add('hidden');
});

// ==================== PAGE 3: SPARKLE BUTTON ====================
const sparkleBtn = document.getElementById('sparkle-btn');
const sparkleCount = document.getElementById('sparkle-count');
let hugs = 0;

sparkleBtn.addEventListener('click', (e) => {
  hugs += 1;
  sparkleCount.textContent = `Sent ${hugs} Christmas sparkle${hugs > 1 ? 's' : ''} ✨`;
  burstSparkles(e.clientX, e.clientY, 18);
});
