/**
 * SALOVA FOREST CAFE — MAIN JAVASCRIPT
 * Handles Navigation, Ambience Audio Synthesizer, Toast Notifications, & Global Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAnnouncementBar();
  initForestAmbience();
  initNewsletter();
  initHeroVideo();
  initPillarVideos();
  initVideoSync();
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
    updateMusicFloaterPosition();
    return;
  }

  closeBtn?.addEventListener('click', () => {
    if (bar) {
      bar.style.transition = 'margin-top 0.3s ease, opacity 0.3s ease';
      bar.style.marginTop = `-${bar.offsetHeight}px`;
      bar.style.opacity = '0';
      const syncDuringClose = () => updateMusicFloaterPosition();
      requestAnimationFrame(syncDuringClose);
      setTimeout(() => {
        bar.style.display = 'none';
        sessionStorage.setItem('salova_announcement_dismissed', 'true');
        updateMusicFloaterPosition();
      }, 310);
    }
  });
}

/* ==========================================================================
   3. BACKGROUND MUSIC PLAYER & CROSS-PAGE / VIDEO SYNCHRONIZATION
   Controls <audio id="bg-music-player"> ("Secure — Khamir Music"),
   persists playback state across pages in localStorage, and syncs
   automatically with all <video> elements on the page.
   ========================================================================== */
const SALOVA_MUSIC_STORAGE_KEY = 'salova_bg_music_state';

const salovaMusicState = {
  audio: null,
  shouldPlay: true,
  manualPaused: false,
  pausedByVideo: false,
  pendingSeekTime: 0,
  lastSaveTs: 0
};

function updateMusicFloaterPosition() {
  const floater = document.querySelector('.forest-ambience-floater');
  const header = document.querySelector('.site-header');
  if (!floater || !header) return;

  const headerRect = header.getBoundingClientRect();
  const topOffset = Math.max(8, Math.round(headerRect.bottom) + 8);
  floater.style.top = `${topOffset}px`;

  const navContainer = header.querySelector('.navbar');
  if (navContainer) {
    const navStyle = window.getComputedStyle(navContainer);
    const navRect = navContainer.getBoundingClientRect();
    const padRight = parseFloat(navStyle.paddingRight) || 0;
    const rightOffset = Math.max(12, Math.round(window.innerWidth - (navRect.right - padRight)));
    floater.style.right = `${rightOffset}px`;
  }
}

function getBgAudioElement() {
  if (!salovaMusicState.audio) {
    salovaMusicState.audio = document.getElementById('bg-music-player');
  }
  return salovaMusicState.audio;
}

function isBgMusicActive() {
  const audio = getBgAudioElement();
  return Boolean(audio && salovaMusicState.shouldPlay && !salovaMusicState.manualPaused && !audio.muted);
}

function hasAudibleVideoPlaying(excludeVideo = null) {
  const videos = document.querySelectorAll('video');
  return Array.from(videos).some(v => v !== excludeVideo && !v.paused && !v.muted);
}

function saveMusicState(force = false) {
  const audio = getBgAudioElement();
  if (!audio) return;

  const now = Date.now();
  if (!force && now - salovaMusicState.lastSaveTs < 450) return;
  salovaMusicState.lastSaveTs = now;

  try {
    const timeToSave = (salovaMusicState.pendingSeekTime > 0 && audio.currentTime === 0)
      ? salovaMusicState.pendingSeekTime
      : (Number.isFinite(audio.currentTime) ? audio.currentTime : 0);

    localStorage.setItem(SALOVA_MUSIC_STORAGE_KEY, JSON.stringify({
      isPlaying: Boolean(salovaMusicState.shouldPlay),
      manualPaused: Boolean(salovaMusicState.manualPaused),
      isMuted: Boolean(audio.muted),
      currentTime: timeToSave
    }));
  } catch (e) {}
}

function syncMusicWidgetUI() {
  const audio = getBgAudioElement();
  const playBtn = document.querySelector('.btn-ambience');
  const muteBtn = document.querySelector('.btn-ambience-mute');
  if (!audio || !playBtn) return;

  const isPlaying = !audio.paused;
  const isMuted = audio.muted;

  playBtn.classList.toggle('playing', isPlaying);
  playBtn.classList.toggle('muted', isMuted);
  playBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
  playBtn.setAttribute(
    'aria-label',
    isPlaying ? 'Jeda musik Secure — Khamir Music' : 'Putar musik Secure — Khamir Music'
  );

  if (muteBtn) {
    muteBtn.classList.toggle('is-muted', isMuted);
    muteBtn.setAttribute('aria-pressed', isMuted ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', isMuted ? 'Aktifkan suara musik' : 'Bisukan suara musik');
    muteBtn.setAttribute('title', isMuted ? 'Aktifkan Suara Musik' : 'Bisukan / Berhenti Suara');
  }
}

function pauseBgMusicForVideo() {
  const audio = getBgAudioElement();
  if (!audio) return;
  if (!audio.paused) {
    salovaMusicState.pausedByVideo = true;
    audio.pause();
    syncMusicWidgetUI();
  }
}

function resumeBgMusicAfterVideo() {
  const audio = getBgAudioElement();
  if (!audio) return;
  if (
    salovaMusicState.pausedByVideo &&
    salovaMusicState.shouldPlay &&
    !salovaMusicState.manualPaused &&
    !audio.muted &&
    !hasAudibleVideoPlaying()
  ) {
    salovaMusicState.pausedByVideo = false;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => syncMusicWidgetUI()).catch(() => syncMusicWidgetUI());
    } else {
      syncMusicWidgetUI();
    }
  }
}

function initForestAmbience() {
  updateMusicFloaterPosition();

  let floaterRaf = null;
  const scheduleFloaterSync = () => {
    if (floaterRaf) return;
    floaterRaf = requestAnimationFrame(() => {
      floaterRaf = null;
      updateMusicFloaterPosition();
    });
  };

  window.addEventListener('scroll', scheduleFloaterSync, { passive: true });
  window.addEventListener('resize', scheduleFloaterSync, { passive: true });
  window.addEventListener('load', updateMusicFloaterPosition);

  const header = document.querySelector('.site-header');
  const announcementBar = document.querySelector('.announcement-bar');
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(scheduleFloaterSync);
    if (header) ro.observe(header);
    if (announcementBar) ro.observe(announcementBar);
  }

  const audio = getBgAudioElement();
  const playBtn = document.querySelector('.btn-ambience');
  const muteBtn = document.querySelector('.btn-ambience-mute');
  if (!audio || !playBtn || playBtn.dataset.salovaBound === 'true') return;
  playBtn.dataset.salovaBound = 'true';

  // Pastikan path sumber audio sesuai struktur proyek
  if (!audio.getAttribute('src')) {
    audio.setAttribute('src', 'assets/audio/secure-khamirmusic.mp3');
  }

  let savedState = null;
  try {
    const raw = localStorage.getItem(SALOVA_MUSIC_STORAGE_KEY);
    if (raw) savedState = JSON.parse(raw);
  } catch (e) {}

  if (savedState && typeof savedState === 'object') {
    audio.muted = Boolean(savedState.isMuted);
    const hasManualPauseFlag = Object.prototype.hasOwnProperty.call(savedState, 'manualPaused');
    salovaMusicState.manualPaused = hasManualPauseFlag ? Boolean(savedState.manualPaused) : false;
    salovaMusicState.shouldPlay = !salovaMusicState.manualPaused;

    const targetTime = Number(savedState.currentTime) || 0;
    salovaMusicState.pendingSeekTime = targetTime;
    const applySavedTime = () => {
      if (targetTime > 0 && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(targetTime, Math.max(0, audio.duration - 0.25));
      }
      salovaMusicState.pendingSeekTime = 0;
    };
    if (audio.readyState >= 1) {
      applySavedTime();
    } else {
      audio.addEventListener('loadedmetadata', applySavedTime, { once: true });
    }
  } else {
    salovaMusicState.manualPaused = false;
    salovaMusicState.shouldPlay = true;
  }

  syncMusicWidgetUI();

  const GESTURE_EVENTS = ['pointerdown', 'click', 'keydown', 'touchstart'];
  let gestureListenersAttached = false;

  function removeGestureListeners() {
    if (!gestureListenersAttached) return;
    gestureListenersAttached = false;
    GESTURE_EVENTS.forEach(evt =>
      document.removeEventListener(evt, resumeOnFirstGesture, { capture: true })
    );
  }

  function resumeOnFirstGesture(e) {
    if (salovaMusicState.manualPaused || !salovaMusicState.shouldPlay) {
      removeGestureListeners();
      return;
    }
    if (e.target && typeof e.target.closest === 'function') {
      if (e.target.closest('.forest-ambience-floater')) return;
      if (e.target.closest('.pillar-video-wrapper') || e.target.closest('.pillar-lightbox-modal')) return;
    }
    if (hasAudibleVideoPlaying()) return;

    if (audio.paused) {
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          removeGestureListeners();
          syncMusicWidgetUI();
          saveMusicState(true);
        }).catch(() => {});
      } else {
        removeGestureListeners();
        syncMusicWidgetUI();
        saveMusicState(true);
      }
    } else {
      removeGestureListeners();
    }
  }

  function attachGestureListeners() {
    if (gestureListenersAttached || salovaMusicState.manualPaused || !salovaMusicState.shouldPlay) return;
    gestureListenersAttached = true;
    GESTURE_EVENTS.forEach(evt =>
      document.addEventListener(evt, resumeOnFirstGesture, { capture: true, passive: true })
    );
  }

  function tryAutoPlayBgMusic() {
    if (!salovaMusicState.shouldPlay || salovaMusicState.manualPaused || hasAudibleVideoPlaying()) {
      return;
    }
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          removeGestureListeners();
          syncMusicWidgetUI();
        })
        .catch(() => {
          syncMusicWidgetUI();
          attachGestureListeners();
        });
    }
  }

  // Jalankan auto-play saat halaman dimuat
  tryAutoPlayBgMusic();

  // Toggle play/pause on main widget click (single listener)
  playBtn.addEventListener('click', () => {
    if (audio.paused) {
      salovaMusicState.shouldPlay = true;
      salovaMusicState.manualPaused = false;
      salovaMusicState.pausedByVideo = false;
      removeGestureListeners();

      // Pause any audible non-hero video so audio does not overlap
      const heroVideo = document.getElementById('heroVideo');
      document.querySelectorAll('video').forEach(v => {
        if (v !== heroVideo && !v.paused) v.pause();
      });

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          syncMusicWidgetUI();
          saveMusicState(true);
        }).catch(() => syncMusicWidgetUI());
      } else {
        syncMusicWidgetUI();
        saveMusicState(true);
      }

      if (!audio.muted) {
        showToast('🎵 Memutar musik: Secure — Khamir Music', 'success');
      } else {
        showToast('🎵 Musik berjalan (mode bisu).');
      }
    } else {
      salovaMusicState.shouldPlay = false;
      salovaMusicState.manualPaused = true;
      salovaMusicState.pausedByVideo = false;
      removeGestureListeners();
      audio.pause();
      syncMusicWidgetUI();
      saveMusicState(true);
      showToast('Musik latar dijeda.');
    }
  });

  // Toggle mute / stop sound on speaker button click
  muteBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    audio.muted = !audio.muted;

    if (!audio.muted && salovaMusicState.shouldPlay && !salovaMusicState.manualPaused && audio.paused && !hasAudibleVideoPlaying()) {
      audio.play().then(() => removeGestureListeners()).catch(() => {});
    }

    syncMusicWidgetUI();
    saveMusicState(true);
    showToast(audio.muted ? '🔇 Suara musik dibisukan.' : '🔊 Suara musik aktif.', audio.muted ? 'normal' : 'success');
  });

  audio.addEventListener('play', () => {
    syncMusicWidgetUI();
    saveMusicState(true);
  });

  audio.addEventListener('pause', () => {
    syncMusicWidgetUI();
    saveMusicState(true);
  });

  audio.addEventListener('volumechange', () => {
    syncMusicWidgetUI();
    saveMusicState(true);
  });

  audio.addEventListener('timeupdate', () => saveMusicState(false));

  // Save accurate timestamp right before navigating away
  window.addEventListener('pagehide', () => saveMusicState(true));
  window.addEventListener('beforeunload', () => saveMusicState(true));
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (link) saveMusicState(true);
  }, { capture: true });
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

/* ==========================================================================
   7. HERO BACKGROUND VIDEO CONTROLLER
   Silently autoplays in loop without sound so background music widget and
   text readability remain undisturbed across all browsers.
   ========================================================================== */
function initHeroVideo() {
  const video = document.getElementById('heroVideo');
  if (!video) return;

  video.defaultMuted = true;
  video.muted = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');

  const ensureSilentAutoplay = () => {
    video.muted = true;
    if (video.paused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  };

  ensureSilentAutoplay();
  video.addEventListener('canplay', ensureSilentAutoplay, { once: true });
  video.addEventListener('volumechange', () => {
    if (!video.muted) {
      video.muted = true;
    }
  });
}

/* ==========================================================================
   8. PILLAR VIDEO PLAYER (Click-to-Play / Pause with Audio, Single Active)
   ========================================================================== */
function initPillarVideos() {
  const wrappers = document.querySelectorAll('.pillar-video-wrapper');
  if (!wrappers.length) return;

  const lightbox = document.getElementById('pillarVideoLightbox');
  const lightboxVideo = document.getElementById('pillarLightboxVideo');
  const lightboxTitle = document.getElementById('pillarLightboxTitle');
  const lightboxClose = lightbox?.querySelector('.pillar-lightbox-close');

  function syncWrapperState(wrapper, button, playing) {
    wrapper.classList.toggle('is-playing', playing);
    if (button) {
      button.setAttribute('aria-label', playing ? 'Jeda video' : 'Putar video');
      button.setAttribute('aria-pressed', playing ? 'true' : 'false');
    }
  }

  function pauseOtherPillarVideos(exceptVideo) {
    wrappers.forEach(otherWrapper => {
      const otherVideo = otherWrapper.querySelector('.pillar-video');
      const otherBtn = otherWrapper.querySelector('.pillar-video-toggle');
      if (otherVideo && otherVideo !== exceptVideo && !otherVideo.paused) {
        otherVideo.pause();
        syncWrapperState(otherWrapper, otherBtn, false);
      }
    });
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute('src');
      lightboxVideo.load();
    }
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openLightbox(sourceVideo, titleText) {
    if (!lightbox || !lightboxVideo) return;
    const src = sourceVideo.currentSrc || sourceVideo.getAttribute('src');
    if (!src) return;

    const resumeTime = Number.isFinite(sourceVideo.currentTime) ? sourceVideo.currentTime : 0;

    pauseOtherPillarVideos(null);
    lightboxVideo.src = src;
    lightboxVideo.muted = false;

    const restoreTime = () => {
      if (resumeTime > 0 && Number.isFinite(lightboxVideo.duration) && resumeTime < lightboxVideo.duration) {
        lightboxVideo.currentTime = resumeTime;
      }
    };
    lightboxVideo.addEventListener('loadedmetadata', restoreTime, { once: true });

    if (lightboxTitle) {
      lightboxTitle.textContent = titleText || '';
    }

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    pauseBgMusicForVideo();
    lightboxVideo.play().catch(() => {});
  }

  wrappers.forEach(wrapper => {
    const video = wrapper.querySelector('.pillar-video');
    const button = wrapper.querySelector('.pillar-video-toggle');
    const expandBtn = wrapper.querySelector('.pillar-video-expand');
    const cardTitle = wrapper.closest('.pillar-card')?.querySelector('.pillar-title')?.textContent?.trim() || '';
    if (!video) return;

    const handleToggle = (e) => {
      e.stopPropagation();

      if (video.paused) {
        pauseOtherPillarVideos(video);
        video.muted = false;
        pauseBgMusicForVideo();

        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => syncWrapperState(wrapper, button, true))
            .catch(() => syncWrapperState(wrapper, button, !video.paused));
        } else {
          syncWrapperState(wrapper, button, true);
        }
      } else {
        video.pause();
        syncWrapperState(wrapper, button, false);
      }
    };

    wrapper.addEventListener('click', handleToggle);
    video.addEventListener('play', () => syncWrapperState(wrapper, button, true));
    video.addEventListener('pause', () => syncWrapperState(wrapper, button, false));

    expandBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(video, cardTitle);
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox?.classList.contains('open')) {
      closeLightbox();
    }
  });
}

/* ==========================================================================
   9. GLOBAL VIDEO-AUDIO SYNCHRONIZATION
   Ensures only one video plays at a time and pauses/resumes background music
   automatically whenever any audible <video> starts, pauses, or ends.
   ========================================================================== */
function initVideoSync() {
  const allVideos = Array.from(document.querySelectorAll('video'));
  if (!allVideos.length) return;

  function onAudibleVideoStart(activeVideo) {
    allVideos.forEach(other => {
      if (other !== activeVideo && !other.paused) {
        other.pause();
      }
    });
    pauseBgMusicForVideo();
  }

  function scheduleMusicResumeCheck() {
    queueMicrotask(() => {
      if (!hasAudibleVideoPlaying()) {
        resumeBgMusicAfterVideo();
      }
    });
  }

  allVideos.forEach(video => {
    video.addEventListener('play', () => {
      if (!video.muted) {
        onAudibleVideoStart(video);
      }
    });

    video.addEventListener('volumechange', () => {
      if (!video.paused && !video.muted) {
        onAudibleVideoStart(video);
      } else if (video.muted) {
        scheduleMusicResumeCheck();
      }
    });

    video.addEventListener('pause', scheduleMusicResumeCheck);
    video.addEventListener('ended', scheduleMusicResumeCheck);
  });
}
