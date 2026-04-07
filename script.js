/* ─── Music Toggle ─── */
let musicPlaying = false;
const audio = document.getElementById('bgMusic');
const iconOn = document.getElementById('musicIconOn');
const iconOff = document.getElementById('musicIconOff');

function toggleMusic() {
  if (musicPlaying) {
    audio.pause();
    iconOn.style.display = 'none';
    iconOff.style.display = 'block';
  } else {
    audio.play().catch(() => { });
    iconOn.style.display = 'block';
    iconOff.style.display = 'none';
  }
  musicPlaying = !musicPlaying;
}
// ═══════════════════════════════════════════════════════════
// GATEWAY OVERLAY LOGIC
// ═══════════════════════════════════════════════════════════
function openInvitation() {
  const overlay = document.getElementById('welcomeOverlay');
  if (overlay) {
    overlay.classList.add('hidden');
    // Start music since user interacted
    if (!musicPlaying) {
      audio.play().then(() => {
        musicPlaying = true;
        iconOn.style.display = 'block';
        iconOff.style.display = 'none';
      }).catch(() => { });
    }
  }
}

/* ─── Countdown Timer ─── */
const weddingDate = new Date('2026-11-27T10:30:00+05:30').getTime();

function updateCountdown() {
  const diff = weddingDate - Date.now();
  if (diff <= 0) {
    ['countDays', 'countHours', 'countMinutes', 'countSeconds'].forEach(id => {
      document.getElementById(id).textContent = '00';
    });
    return;
  }
  document.getElementById('countDays').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
  document.getElementById('countHours').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
  document.getElementById('countMinutes').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  document.getElementById('countSeconds').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ─── Video Placeholder ─── */
function loadVideo() {
  window.open('https://www.youtube.com/results?search_query=SAKHI+RAHUL+SIPLIGUNJ+HARINYA+VENGI+SUDHAKAR', '_blank');
}

/* ─── RSVP Form ─── */
function submitRSVP(e) {
  e.preventDefault();
  const name = document.getElementById('guestName').value.trim();
  const attendance = document.querySelector('input[name="attendance"]:checked');
  if (!name) { alert('Please enter your name!'); return; }
  if (!attendance) { alert('Please indicate attendance!'); return; }
  const btn = document.getElementById('confirmAttendanceBtn');
  btn.textContent = '✓ RESPONSE SUBMITTED';
  btn.style.background = '#4caf50';
  btn.disabled = true;
}

/* ─── Share ─── */
function shareWhatsApp() {
  const text = encodeURIComponent(
    "You're invited to the wedding of Rahul & Harinya! 💍\n27 November 2026 | Hyderabad\n" + window.location.href
  );
  window.open('https://wa.me/?text=' + text, '_blank');
}
function addToCalendar() {
  const title = encodeURIComponent('Wedding of Rahul & Harinya');
  const loc = encodeURIComponent('Balaji Nagar, Hyderabad');
  window.open(`https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20261127T053000Z/20261127T123000Z&location=${loc}`, '_blank');
}
function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(() => {
    const btn = document.getElementById('copyLinkBtn');
    const orig = btn.innerHTML;
    btn.textContent = '✓ Copied!';
    setTimeout(() => { btn.innerHTML = orig; }, 2000);
  }).catch(() => prompt('Copy this link:', window.location.href));
}

/* ─── Scroll Reveal (fade-only, no movement) ─── */
const fadeEls = document.querySelectorAll(
  '.person-card, .event-card, .countdown-block, .gallery-item, .venue-wrap, .rsvp-form, .share-btns'
);
fadeEls.forEach(el => el.classList.add('fade-in'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => revealObserver.observe(el));

/* ═══════════════════════════════════════════════════════════
   ANIMATED SPARKLE PARTICLES
   — Positioned absolute on body, distributed across full page
   — Rise strictly from BOTTOM to TOP
   — 10% faster than baseline
═══════════════════════════════════════════════════════════ */
(function initSparkles() {
  const FLOAT_COUNT = 108;   // rising particles (increased 20%)
  const TWINKLE_COUNT = 80;   // static pulsing dots (increased 20%)

  // Darkened the gold/amber colors
  const colors = [
    'rgba(160,110,30,{a})',
    'rgba(180,140,55,{a})',
    'rgba(140,95,25,{a})',
    'rgba(200,150,45,{a})',
  ];

  function randColor(alpha) {
    return colors[Math.floor(Math.random() * colors.length)].replace('{a}', alpha.toFixed(2));
  }

  // Inject keyframes into <head>
  const style = document.createElement('style');
  style.textContent = `
    @keyframes riseUp {
      0%   { transform: translateY(0) scale(1); opacity: 0; }
      8%   { opacity: 1; }
      88%  { opacity: 0.75; }
      100% { transform: translateY(var(--rise)) scale(0.35); opacity: 0; }
    }
    @keyframes twinkle {
      0%, 100% { opacity: 0.12; transform: scale(0.7); }
      50%       { opacity: 0.85; transform: scale(1.35); }
    }
  `;
  document.head.appendChild(style);

  // Wait until page is fully rendered so we know document height
  function spawnAll() {
    const pageH = document.body.scrollHeight;
    const pageW = document.body.scrollWidth || window.innerWidth;

    // — FLOATING (rise bottom→top) —
    for (let i = 0; i < FLOAT_COUNT; i++) {
      const el = document.createElement('div');
      const size = Math.random() * 5 + 2;                  // 2–7 px
      const col = randColor(Math.random() * 0.5 + 0.4);

      // Start in the BOTTOM 40% of the page, spread randomly
      const startTop = pageH * (0.6 + Math.random() * 0.4);  // 60–100% of page
      const startLeft = Math.random() * pageW;

      // Rise distance: 300–700px upward (strictly negative)
      const rise = -(Math.random() * 400 + 300);

      // Duration 3.2–7.2s (baseline ÷ 1.1 ≈ 10% faster), random delay
      const dur = (Math.random() * 4 + 3.2).toFixed(2);
      const del = (Math.random() * 10).toFixed(2);

      el.style.cssText = `
        position: absolute;
        top:  ${startTop}px;
        left: ${startLeft}px;
        width:  ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: ${col};
        box-shadow: 0 0 ${size * 2.5}px ${col};
        pointer-events: none;
        z-index: 1;
        --rise: ${rise}px;
        animation: riseUp ${dur}s ease-in ${del}s infinite;
      `;
      document.body.appendChild(el);
    }

    // — STATIC TWINKLING dots (scattered all over) —
    for (let i = 0; i < TWINKLE_COUNT; i++) {
      const el = document.createElement('div');
      const size = Math.random() * 3 + 1.5;
      const col = randColor(0.6);
      const dur = (Math.random() * 2.5 + 1.8).toFixed(2);
      const del = (Math.random() * 5).toFixed(2);

      el.style.cssText = `
        position: absolute;
        top:  ${Math.random() * pageH}px;
        left: ${Math.random() * pageW}px;
        width:  ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: ${col};
        box-shadow: 0 0 ${size * 3}px ${col};
        pointer-events: none;
        z-index: 1;
        animation: twinkle ${dur}s ease-in-out ${del}s infinite;
      `;
      document.body.appendChild(el);
    }
  }

  // Defer until DOM + images settle
  if (document.readyState === 'complete') {
    spawnAll();
  } else {
    window.addEventListener('load', spawnAll);
  }
})();

/* ═══════════════════════════════════════════════════════════
   JS PARALLAX HERO
   — Moves gopuram slower to create depth
═══════════════════════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const gopuram = document.querySelector('.gopuram-img-sticky');

  if (gopuram) {
    // Parallax factor: 0.25 (moves at 25% scroll speed)
    // This keeps the temple visible while text scrolls away
    gopuram.style.transform = `translateY(${scrolled * 0.25}px) translateZ(0)`;
  }
});
