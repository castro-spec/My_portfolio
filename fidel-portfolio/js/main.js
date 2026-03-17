/* ============================================================
   Fidel Castro Ochieng' — Portfolio Scripts
   File: js/main.js
   ============================================================ */

/* ================================================================
   1. PARTICLE CANVAS
   ================================================================ */
const canvas = document.getElementById('particles-canvas');
const ctx    = canvas.getContext('2d');
let W, H, pts = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const PARTICLE_COLORS = [
  'rgba(242, 101,  34, ',
  'rgba(201,  78,  16, ',
  'rgba(249, 168, 122, ',
  'rgba(  0,   0,   0, ',
];

class Particle {
  constructor() { this.reset(); }

  reset() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.r  = Math.random() * 1.4 + 0.3;
    this.vx = (Math.random() - 0.5) * 0.28;
    this.vy = (Math.random() - 0.5) * 0.28;
    this.a  = Math.random() * 0.45 + 0.1;
    this.c  = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.c + this.a + ')';
    ctx.fill();
  }
}

for (let i = 0; i < 85; i++) pts.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, W, H);

  // Draw particles
  pts.forEach(p => { p.update(); p.draw(); });

  // Draw connecting lines between close particles
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx   = pts[i].x - pts[j].x;
      const dy   = pts[i].y - pts[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 95) {
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.strokeStyle = `rgba(242,101,34,${0.06 * (1 - dist / 95)})`;
        ctx.lineWidth   = 0.5;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(animateParticles);
}
animateParticles();


/* ================================================================
   2. SCROLL REVEAL
   ================================================================ */
function revealOnScroll() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger');
  targets.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.88) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // run once on load


/* ================================================================
   3. SKILL BAR ANIMATIONS
   ================================================================ */
let skillsAnimated = false;
const skillsSection = document.getElementById('skills');

const skillData = [
  { bar: 'bar-r',     pct: 'pct-r',     chart: 'cl-r',     value: 35 },
  { bar: 'bar-py',    pct: 'pct-py',    chart: 'cl-py',    value: 30 },
  { bar: 'bar-sql',   pct: 'pct-sql',   chart: 'cl-sql',   value: 20 },
  { bar: 'bar-shiny', pct: 'pct-shiny', chart: 'cl-shiny', value: 15 },
];

function animateCount(elementId, targetValue, duration = 1200) {
  let current  = 0;
  const step   = targetValue / (duration / 20);
  const timer  = setInterval(() => {
    current = Math.min(current + step, targetValue);
    document.getElementById(elementId).textContent = Math.round(current) + '%';
    if (current >= targetValue) clearInterval(timer);
  }, 20);
}

function animateSkillBars() {
  if (skillsAnimated) return;
  skillsAnimated = true;

  // Horizontal progress bars
  skillData.forEach((skill, index) => {
    setTimeout(() => {
      document.getElementById(skill.bar).style.width = skill.value + '%';
      animateCount(skill.pct, skill.value);
    }, index * 180);
  });

  // Vertical bar chart
  const chartBars = document.querySelectorAll('#barChart .chart-bar');
  chartBars.forEach((bar, index) => {
    setTimeout(() => {
      bar.style.height = skillData[index].value + '%';
      animateCount(skillData[index].chart, skillData[index].value);
    }, index * 200 + 300);
  });
}

new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) animateSkillBars();
}, { threshold: 0.2 }).observe(skillsSection);


/* ================================================================
   4. HERO COUNTERS
   ================================================================ */
document.querySelectorAll('.hstat-num').forEach(el => {
  const target = parseInt(el.dataset.count, 10);
  let current  = 0;
  const step   = target / 50;

  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.round(current);
    if (current >= target) clearInterval(timer);
  }, 30);
});



/* ================================================================
   6. ACTIVE NAV HIGHLIGHT
   ================================================================ */
const allSections = document.querySelectorAll('section[id], div[id]');
const navLinks    = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let currentSection = '';

  allSections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(link => {
    const linkTarget = link.getAttribute('href').replace('#', '');
    const isActive   = linkTarget === currentSection && !link.classList.contains('nav-cta');
    link.style.color = isActive ? 'var(--accent)' : '';
  });
});


/* ================================================================
   7. CONTACT FORM SEND BUTTON FEEDBACK
   ================================================================ */
const sendBtn = document.getElementById('send-btn');

if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const original = sendBtn.innerHTML;
    sendBtn.textContent = '✓ Message Sent!';
    sendBtn.style.background = 'linear-gradient(135deg, #1a6b45, #2db87a)';

    setTimeout(() => {
      sendBtn.innerHTML    = original;
      sendBtn.style.background = '';
    }, 2800);
  });
}
