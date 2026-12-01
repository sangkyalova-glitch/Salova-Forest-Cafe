/**
 * SALOVA FOREST CAFE — MAIN JAVASCRIPT
 * Handles Navigation, Ambience Audio Synthesizer, Toast Notifications, & Global Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAnnouncementBar();
  initForestAmbience();
  initNewsletter();
  updateLiveWeather();
});

/* ==========================================================================
   1. NAVIGATION & MOBILE DRAWER
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.site-header');
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const closeBtn = document.querySelector('.drawer-close');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // Open mobile drawer
  function openDrawer() {
    drawer?.classList.add('open');
    backdrop?.classList.add('open');
    toggleBtn?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  // Close mobile drawer
  function closeDrawer() {
    drawer?.classList.remove('open');
    backdrop?.classList.remove('open');
    toggleBtn?.classList.remove('open');
    document.body.style.overflow = '';
  }

  toggleBtn?.addEventListener('click', () => {
    if (drawer?.classList.contains('open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  // Mark active link in navbar and drawer
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link, .drawer-nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ==========================================================================
   2. ANNOUNCEMENT BAR
   ========================================================================== */
function initAnnouncementBar() {
  const bar = document.querySelector('.announcement-bar');
  const closeBtn = document.querySelector('.announcement-close');

  if (sessionStorage.getItem('salova_announcement_dismissed') === 'true') {
    if (bar) bar.style.display = 'none';
    return;
  }

  closeBtn?.addEventListener('click', () => {
    if (bar) {
      bar.style.transition = 'margin-top 0.3s ease, opacity 0.3s ease';
      bar.style.marginTop = `-${bar.offsetHeight}px`;
      bar.style.opacity = '0';
      setTimeout(() => {
        bar.style.display = 'none';
        sessionStorage.setItem('salova_announcement_dismissed', 'true');
      }, 300);
    }
  });
}

/* ==========================================================================
   3. FOREST AMBIENCE AUDIO SYNTHESIZER (Web Audio API)
   Generates a soothing organic forest wind and gentle chime in real-time
   ========================================================================== */
let audioCtx = null;
let isAmbiencePlaying = false;
let windNoiseNode = null;
let windGain = null;
let chimeInterval = null;

function initForestAmbience() {
  const ambienceBtn = document.querySelector('.btn-ambience');
  if (!ambienceBtn) return;

  ambienceBtn.addEventListener('click', () => {
    if (!isAmbiencePlaying) {
      startForestAudio();
      ambienceBtn.classList.add('playing');
      const textSpan = ambienceBtn.querySelector('.ambience-status-text');
      if (textSpan) textSpan.textContent = 'Suara Hutan Aktif';
      showToast('🍃 Memutar suara angin hutan pinus & ketenangan alam...', 'success');
    } else {
      stopForestAudio();
      ambienceBtn.classList.remove('playing');
      const textSpan = ambienceBtn.querySelector('.ambience-status-text');
      if (textSpan) textSpan.textContent = 'Suara Alam Hutan';
      showToast('Suara alam dijeda.');
    }
  });
}

function startForestAudio() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Generate Pink/Brown Noise for Forest Wind Breeze
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    windNoiseNode = audioCtx.createBufferSource();
    windNoiseNode.buffer = noiseBuffer;
    windNoiseNode.loop = true;

    // Filter to simulate soft leaves and gentle mountain breeze
    const lowpass = audioCtx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(320, audioCtx.currentTime);

    // Subtle LFO for gusting wind
    const lfo = audioCtx.createOscillator();
    lfo.frequency.setValueAtTime(0.18, audioCtx.currentTime);
    const lfoGain = audioCtx.createGain();
    lfoGain.gain.setValueAtTime(140, audioCtx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);
    lfo.start();

    windGain = audioCtx.createGain();
    windGain.gain.setValueAtTime(0.01, audioCtx.currentTime);
    windGain.gain.exponentialRampToValueAtTime(0.22, audioCtx.currentTime + 1.5);

    windNoiseNode.connect(lowpass);
    lowpass.connect(windGain);
    windGain.connect(audioCtx.destination);
    windNoiseNode.start();

    // Occasional subtle harmonic forest bell / bird chime tone
    chimeInterval = setInterval(() => {
      if (!isAmbiencePlaying || !audioCtx) return;
      playHarmonicChime();
    }, 6000 + Math.random() * 4000);

    isAmbiencePlaying = true;
  } catch (err) {
    console.error('Audio initialization error:', err);
  }
}

function playHarmonicChime() {
  if (!audioCtx) return;
  const frequencies = [880, 1046.5, 1318.5, 1567.98, 1760]; // Pentatonic calm bells
  const freq = frequencies[Math.floor(Math.random() * frequencies.length)];

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.5);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 2.6);
}

function stopForestAudio() {
  if (windGain && audioCtx) {
    windGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);
    setTimeout(() => {
      try {
        windNoiseNode?.stop();
        windNoiseNode?.disconnect();
      } catch (e) {}
    }, 900);
  }
  if (chimeInterval) {
    clearInterval(chimeInterval);
    chimeInterval = null;
  }
  isAmbiencePlaying = false;
}

/* ==========================================================================
   4. TOAST NOTIFICATION SYSTEM
   ========================================================================== */
function showToast(message, type = 'normal') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '🌲' : '☕'}</span>
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

/* ==========================================================================
   5. WEATHER UPDATER (Realistic Cikole Lembang Pine Weather)
   ========================================================================== */
function updateLiveWeather() {
  const weatherEl = document.querySelector('.live-temp-text');
  if (!weatherEl) return;

  const currentHour = new Date().getHours();
  let temp = '19°C';
  let desc = 'Sejuk Berkabut';

  if (currentHour >= 6 && currentHour < 11) {
    temp = '17°C';
    desc = 'Pagi Sejuk Berkabut';
  } else if (currentHour >= 11 && currentHour < 15) {
    temp = '22°C';
    desc = 'Teduh Berangin Pinus';
  } else if (currentHour >= 15 && currentHour < 18) {
    temp = '20°C';
    desc = 'Golden Hour Syahdu';
  } else {
    temp = '16°C';
    desc = 'Malam Dingin Hangat Api Unggun';
  }

  weatherEl.textContent = `${temp} • ${desc}`;
}

/* ==========================================================================
   6. NEWSLETTER
   ========================================================================== */
function initNewsletter() {
  const forms = document.querySelectorAll('.newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      const email = input?.value.trim();
      if (email && email.includes('@')) {
        showToast(`Terima kasih! Cerita & promo Salova telah dikirim ke ${email}`, 'success');
        if (input) input.value = '';
      } else {
        showToast('Mohon masukkan alamat email yang valid.');
      }
    });
  });
}
