/**
 * Cosmic Aurora Portfolio - Interaction Scripts
 * - Video transition handling with animations/transition.mp4
 * - Header visibility toggle (hidden on full-screen #home, visible on scroll)
 * - Navigation active link tracking with white glow effect (#ffffff)
 */

// Preserve Home position across page refreshes when refreshing on Home
const wasOnHomeBeforeUnload = (() => {
  try {
    return sessionStorage.getItem('fili_on_home') !== '0';
  } catch (_) {
    return true;
  }
})();

if ('scrollRestoration' in history && (wasOnHomeBeforeUnload || !window.location.hash || window.location.hash === '#home')) {
  history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
}

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header.cosmic-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const homeSection = document.getElementById('home');
  const exploreBtn = document.getElementById('explore-btn');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mainNav = document.getElementById('main-nav');
  const viewer = document.getElementById('work-viewer');

  let isInitialLoadGuard = true;
  if (wasOnHomeBeforeUnload || !window.location.hash || window.location.hash === '#home') {
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.style.scrollBehavior = '';
    if (window.location.hash === '#home') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }
  window.addEventListener('load', () => {
    if ((wasOnHomeBeforeUnload || (!window.location.hash && window.scrollY < (homeSection ? homeSection.offsetHeight * 0.5 : window.innerHeight * 0.5))) && !isTransitioning && !isSmoothScrolling && window.scrollY < (homeSection ? homeSection.offsetHeight * 0.5 : window.innerHeight * 0.5)) {
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.style.scrollBehavior = '';
    }
    isInitialLoadGuard = false;
  });
  setTimeout(() => {
    isInitialLoadGuard = false;
  }, 150);

  window.addEventListener('beforeunload', () => {
    try {
      const onHomeNow = homeSection ? window.scrollY < homeSection.offsetHeight * 0.5 : window.scrollY < window.innerHeight * 0.5;
      sessionStorage.setItem('fili_on_home', onHomeNow ? '1' : '0');
    } catch (_) {}
  });

  // Auto-close project popup modal viewer
  function closeProjectGallery() {
    if (!viewer) return;
    if (!viewer.classList.contains('is-open') && !viewer.hasAttribute('open')) return;
    const cardEl = document.getElementById('viewer-card');
    if (cardEl) {
      cardEl.style.scrollBehavior = 'auto';
      cardEl.scrollTop = 0;
      cardEl.style.scrollBehavior = '';
    }
    viewer.classList.remove('is-open');
    if (typeof viewer.close === 'function') {
      try {
        viewer.close();
      } catch (err) {
        viewer.removeAttribute('open');
      }
    } else {
      viewer.removeAttribute('open');
    }
    document.body.classList.remove('viewer-open');
    handleHeaderVisibility();
  }

  let isTransitioning = false;

  // ==========================================================================
  // COSMIC AUDIO SYNTHESIZER (Pure Web Audio API - Sci-Fi Technology Soundscapes)
  // ==========================================================================
  let audioCtx = null;

  function getAudioContext() {
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtx = new AudioContextClass();
        }
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  // 1. Sleek Futuristic Holographic Click (High-tech interface tap)
  function playCosmicClick() {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // A. Tactical Sub-Punch (gives realistic physical high-tech feedback)
    const oscPunch = ctx.createOscillator();
    const gainPunch = ctx.createGain();
    oscPunch.type = 'sine';
    oscPunch.frequency.setValueAtTime(180, now);
    oscPunch.frequency.exponentialRampToValueAtTime(50, now + 0.035);

    gainPunch.gain.setValueAtTime(0.16, now);
    gainPunch.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    oscPunch.connect(gainPunch);
    gainPunch.connect(ctx.destination);
    oscPunch.start(now);
    oscPunch.stop(now + 0.04);

    // B. Holographic Laser Resonance (Cosmic sci-fi chirp)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1350, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.05);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1050, now);
    filter.Q.setValueAtTime(3.2, now);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.055);

    // C. Ethereal Overtone Shimmer
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(2600, now);
    osc2.frequency.exponentialRampToValueAtTime(780, now + 0.03);

    gain2.gain.setValueAtTime(0.06, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc2.start(now);
    osc2.stop(now + 0.035);
  }

  // 2. Cosmic Camera Shutter Sound (Mechanical-Crystal Energy Pulse)
  function playCosmicShutter() {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Sub kick punch
    const oscPunch = ctx.createOscillator();
    const gainPunch = ctx.createGain();
    oscPunch.type = 'triangle';
    oscPunch.frequency.setValueAtTime(150, now);
    oscPunch.frequency.exponentialRampToValueAtTime(40, now + 0.08);

    gainPunch.gain.setValueAtTime(0.18, now);
    gainPunch.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    oscPunch.connect(gainPunch);
    gainPunch.connect(ctx.destination);
    oscPunch.start(now);
    oscPunch.stop(now + 0.09);

    // High energy crystal snap
    const oscSnap = ctx.createOscillator();
    const gainSnap = ctx.createGain();
    oscSnap.type = 'sine';
    oscSnap.frequency.setValueAtTime(1750, now);
    oscSnap.frequency.exponentialRampToValueAtTime(380, now + 0.075);

    gainSnap.gain.setValueAtTime(0.16, now);
    gainSnap.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

    oscSnap.connect(gainSnap);
    gainSnap.connect(ctx.destination);
    oscSnap.start(now);
    oscSnap.stop(now + 0.08);

    // Holographic crystal release at 0.06s
    const oscRelease = ctx.createOscillator();
    const gainRelease = ctx.createGain();
    oscRelease.type = 'sine';
    oscRelease.frequency.setValueAtTime(850, now + 0.06);
    oscRelease.frequency.exponentialRampToValueAtTime(260, now + 0.13);

    gainRelease.gain.setValueAtTime(0.1, now + 0.06);
    gainRelease.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    oscRelease.connect(gainRelease);
    gainRelease.connect(ctx.destination);
    oscRelease.start(now + 0.06);
    oscRelease.stop(now + 0.14);
  }

  // 3. Cosmic Toggle Sound (Rising/Falling Resonance Chime)
  function playCosmicToggle(isOn) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const freq1 = isOn ? 523.25 : 783.99; // C5 or G5
    const freq2 = isOn ? 783.99 : 523.25; // G5 or C5

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq1, now);
    gain1.gain.setValueAtTime(0.09, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.11);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq2, now + 0.06);
    gain2.gain.setValueAtTime(0.11, now + 0.06);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.06);
    osc2.stop(now + 0.21);
  }

  // 4. Cosmic Download Sound (Ascending Warp Chime)
  function playCosmicDownload() {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const notes = [587.33, 783.99, 1046.50]; // D5, G5, C6
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.05, t + 0.14);

      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.16);
    });
  }

  // 5. Cosmic Countdown Beep (3-2-1)
  function playCosmicCountdownBeep(count) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const freq = count === 1 ? 880 : 587.33; // Higher tone on 1
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  // Global Cosmic Audio Dispatcher
  // Strictly restricted to ONLY:
  // 1. Explore button (#explore-btn, .hero-cta)
  // 2. Photo Booth controls (#snap-btn, #filter-toggle-btn, #download-strip-btn, .booth-btn)
  // 3. Works Cards (.work-card, .viewer-arrow)
  // 4. Contact Flip Card (flipping the email card)
  let lastCosmicClickTime = 0;
  function triggerCosmicClickSound(e) {
    const target = e.target;
    if (!target) return;

    // Do NOT play sound when typing/clicking inside text inputs or textarea
    if (target.closest('input, textarea')) return;

    // Do NOT play sound if clicking the native mailto link directly without flipping
    if (target.closest('#contact-direct-email')) return;

    // 1. Explore / Home Hero Click
    const isExplore = !!target.closest('#home, #explore-btn, .hero-cta') && !target.closest('header, #hamburger-btn, #main-nav');

    // 2. Photo Booth
    const isPhotoBooth = !!target.closest('.booth-btn, #filter-toggle-btn, #snap-btn, #download-strip-btn, .filmstrip-emoji-btn');

    // 3. Works Cards
    const isWorksCards = !!target.closest('.work-card, .viewer-arrow');

    // 4. Contact Email Flip Card
    let isEmailFlip = false;
    const contactFlipper = document.getElementById('contact-flipper');
    if (contactFlipper) {
      const isFront = !!target.closest('#contact-front-card');
      const isBackFlipTrigger = !!target.closest('.contact-back') && !target.closest('.retro-message-box');
      if (isFront || isBackFlipTrigger) {
        isEmailFlip = true;
      }
    }

    if (!isExplore && !isPhotoBooth && !isWorksCards && !isEmailFlip) {
      return; // All other buttons, nav links, chevrons, etc. remain completely silent
    }

    // Debounce to prevent duplicate triggers from pointerdown + click on the same physical interaction
    const now = performance.now();
    if (now - lastCosmicClickTime < 35) return;
    lastCosmicClickTime = now;

    playCosmicClick();
  }

  // Use capture: true so that elements inside allowed areas reliably trigger sound
  document.addEventListener('pointerdown', triggerCosmicClickSound, { capture: true, passive: true });
  document.addEventListener('click', triggerCosmicClickSound, { capture: true, passive: true });

  // Dynamic Starry Night animation system for Home hero
  function buildStarField(section) {
    if (!section) return;

    // Use existing star-field or create inside starry-night-container
    let field = section.querySelector('.star-field');
    if (!field) {
      field = document.createElement('div');
      field.className = 'star-field';
      field.id = 'home-star-field';
      field.setAttribute('aria-hidden', 'true');
      const container = section.querySelector('.starry-night-container');
      if (container) {
        container.appendChild(field);
      } else {
        section.appendChild(field);
      }
    }
    field.innerHTML = '';

    const crossSvg = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 0 Q12 12 24 12 Q12 12 12 24 Q12 12 0 12 Q12 12 12 0 Z" fill="currentColor"/></svg>';

    // 1. Precise artwork stars (Aligns and animates the prominent 4-point stars from the background)
    const keyArtworkStars = [
      { x: 9.1,  y: 8.2,  size: 24, dur: 4.2, delay: 0,   anim: 'twinkle-sparkle' },
      { x: 44.2, y: 45.8, size: 26, dur: 3.8, delay: 1.2, anim: 'twinkle-pulse' },
      { x: 5.2,  y: 57.9, size: 22, dur: 4.6, delay: 2.1, anim: 'twinkle-sparkle' },
      { x: 56.4, y: 79.2, size: 24, dur: 4.0, delay: 0.8, anim: 'twinkle-pulse' },
      { x: 69.8, y: 57.4, size: 18, dur: 3.5, delay: 1.7, anim: 'twinkle-flicker' },
      { x: 87.2, y: 74.5, size: 26, dur: 4.4, delay: 2.8, anim: 'twinkle-sparkle' },
      { x: 61.5, y: 7.2,  size: 18, dur: 3.2, delay: 0.5, anim: 'twinkle-pulse' },
      { x: 91.5, y: 3.2,  size: 20, dur: 3.9, delay: 1.9, anim: 'twinkle-flicker' },
      { x: 94.2, y: 27.1, size: 18, dur: 4.5, delay: 3.0, anim: 'twinkle-slow' }
    ];

    keyArtworkStars.forEach(s => {
      const star = document.createElement('span');
      star.className = `star star-cross artwork-star ${s.anim}`;
      star.style.left = `${s.x}%`;
      star.style.top = `${s.y}%`;
      star.style.width = `${s.size}px`;
      star.style.height = `${s.size}px`;
      star.style.setProperty('--dur', `${s.dur}s`);
      star.style.setProperty('--delay', `${s.delay}s`);
      star.innerHTML = crossSvg;
      field.appendChild(star);
    });

    // 2. Dynamic twinkling stars across the night sky (lightweight count for mobile)
    const animTypes = ['twinkle-pulse', 'twinkle-flicker', 'twinkle-slow', 'twinkle-sparkle'];
    const tintClasses = ['', '', 'cyan-tint', 'violet-tint', 'gold-tint'];

    const isMobile = window.innerWidth <= 768;
    const totalStars = isMobile ? 22 : 75;
    for (let i = 0; i < totalStars; i++) {
      const star = document.createElement('span');
      const isCross = Math.random() < 0.22;
      const anim = animTypes[Math.floor(Math.random() * animTypes.length)];
      const tint = tintClasses[Math.floor(Math.random() * tintClasses.length)];

      if (isCross) {
        const size = Math.floor(10 + Math.random() * 12);
        star.className = `star star-cross ${anim} ${tint}`.trim();
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.innerHTML = crossSvg;
      } else {
        const size = (1.8 + Math.random() * 3.2).toFixed(1);
        star.className = `star star-dot ${anim} ${tint}`.trim();
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
      }

      const posX = (Math.random() * 99).toFixed(1);
      const posY = (Math.random() * 88).toFixed(1);
      const dur = (2.2 + Math.random() * 4.5).toFixed(1);
      const delay = (-Math.random() * 8).toFixed(1);

      star.style.left = `${posX}%`;
      star.style.top = `${posY}%`;
      star.style.setProperty('--dur', `${dur}s`);
      star.style.setProperty('--delay', `${delay}s`);

      field.appendChild(star);
    }

    // 3. Subtle celestial parallax on cursor move
    const container = section.querySelector('.starry-night-container');
    if (container && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let rafId = null;
      let targetX = 0, targetY = 0;
      let currentX = 0, currentY = 0;

      section.addEventListener('mousemove', (e) => {
        const rect = section.getBoundingClientRect();
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;
        targetX = normX * 14;
        targetY = normY * 14;

        if (!rafId) {
          rafId = requestAnimationFrame(function updateParallax() {
            currentX += (targetX - currentX) * 0.08;
            currentY += (targetY - currentY) * 0.08;
            container.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
            if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
              rafId = requestAnimationFrame(updateParallax);
            } else {
              rafId = null;
            }
          });
        }
      }, { passive: true });

      section.addEventListener('mouseleave', () => {
        targetX = 0;
        targetY = 0;
      }, { passive: true });
    }
  }
  buildStarField(homeSection);

  // Typewriting effect for Home section text
  let homeTypewriterTimeout = null;
  let homeTypewriterFinished = false;

  function getHomeTitleText() {
    return window.innerWidth <= 768
      ? "Portfolio\nDesain Grafis\nFili"
      : "Portfolio Desain Grafis\nFili";
  }

  function runHomeTypewriter() {
    const titleEl = document.getElementById('typewriter-title');
    const subtitleEl = document.getElementById('typewriter-subtitle');
    const titleCursor = document.querySelector('.title-cursor');
    const subtitleCursor = document.querySelector('.subtitle-cursor');
    const heroAction = document.querySelector('.hero-action');

    if (!titleEl || !subtitleEl) return;

    const fullSubtitle = 'SELAMAT DATANG DI';
    const fullTitle = getHomeTitleText();
    homeTypewriterFinished = false;

    // Clear any active typing timer
    if (homeTypewriterTimeout) {
      clearTimeout(homeTypewriterTimeout);
      homeTypewriterTimeout = null;
    }

    // Accessibility check: Skip animation if reduced motion preferred
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      subtitleEl.textContent = fullSubtitle;
      titleEl.textContent = fullTitle;
      homeTypewriterFinished = true;
      if (titleCursor) titleCursor.classList.add('hidden');
      if (subtitleCursor) subtitleCursor.classList.add('hidden');
      if (heroAction) heroAction.classList.add('visible');
      return;
    }

    // Reset text & cursors and hide button until typing completes
    titleEl.textContent = '';
    subtitleEl.textContent = '';
    if (heroAction) heroAction.classList.remove('visible');
    if (subtitleCursor) subtitleCursor.classList.remove('hidden');
    if (titleCursor) titleCursor.classList.add('hidden');

    let subtitleIndex = 0;
    let titleIndex = 0;
    // Total ~2s typing animation (start 100ms + subtitle ~510ms + pause 120ms + title ~980ms + button reveal 150ms)
    const startDelay = 100;
    const subDelay = Math.max(20, Math.round(510 / Math.max(1, fullSubtitle.length)));
    const midPause = 120;
    const titleDelay = Math.max(20, Math.round(980 / Math.max(1, fullTitle.length)));
    const revealDelay = 150;

    function typeSubtitle() {
      if (subtitleIndex < fullSubtitle.length) {
        subtitleEl.textContent += fullSubtitle.charAt(subtitleIndex);
        subtitleIndex++;
        homeTypewriterTimeout = setTimeout(typeSubtitle, subDelay);
      } else {
        // Pause briefly before title begins
        homeTypewriterTimeout = setTimeout(() => {
          if (subtitleCursor) subtitleCursor.classList.add('hidden');
          if (titleCursor) titleCursor.classList.remove('hidden');
          typeTitle();
        }, midPause);
      }
    }

    function typeTitle() {
      if (titleIndex < fullTitle.length) {
        titleEl.textContent += fullTitle.charAt(titleIndex);
        titleIndex++;
        homeTypewriterTimeout = setTimeout(typeTitle, titleDelay);
      } else {
        homeTypewriterFinished = true;
        if (typeof window.__wrapElementForAreaGlow === 'function') {
          window.__wrapElementForAreaGlow(subtitleEl);
          window.__wrapElementForAreaGlow(titleEl);
        }
        // All text has finished typing: reveal Explore button smoothly
        homeTypewriterTimeout = setTimeout(() => {
          if (heroAction) {
            heroAction.classList.add('visible');
          }
        }, revealDelay);
      }
    }

    // Start typing after initial load/transition
    homeTypewriterTimeout = setTimeout(typeSubtitle, startDelay);
  }

  runHomeTypewriter();

  window.addEventListener('resize', () => {
    if (!homeTypewriterFinished) return;
    const titleEl = document.getElementById('typewriter-title');
    if (titleEl) {
      const targetText = getHomeTitleText();
      if (titleEl.textContent !== targetText) {
        titleEl.textContent = targetText;
      }
    }
  }, { passive: true });

  // Glow bloom overlay (bursts light from click coordinates to full screen)
  const glowOverlay = document.createElement('div');
  glowOverlay.className = 'glow-transition';
  glowOverlay.setAttribute('aria-hidden', 'true');
  glowOverlay.innerHTML =
    '<div class="gt-radial-wave"></div><div class="gt-radial-burst"></div><div class="gt-white"></div>';
  document.body.appendChild(glowOverlay);

  const BLOOM_MS = 380;    // radial burst expands and covers the screen in pure white
  const HOLD_MS = 60;      // brief pause on pure white
  const DIM_MS = 850;      // white dims away, About appears

  let hasLeftHome = !wasOnHomeBeforeUnload;

  // 1. Home -> click-burst glow -> white -> dim -> target page
  function playTransition(targetId = '#about', clickEvent = null) {
    closeProjectGallery();
    if (isTransitioning) return;
    isInitialLoadGuard = false;
    isTransitioning = true;
    hasLeftHome = true;
    try { sessionStorage.setItem('fili_on_home', '0'); } catch (_) {}

    // Ambil koordinat tepat dari titik layar yang diklik
    let originX = window.innerWidth / 2;
    let originY = window.innerHeight / 2;

    if (clickEvent && typeof clickEvent.clientX === 'number') {
      originX = clickEvent.clientX;
      originY = clickEvent.clientY;
    }

    glowOverlay.style.setProperty('--click-x', `${originX}px`);
    glowOverlay.style.setProperty('--click-y', `${originY}px`);

    document.body.classList.add('charging');
    glowOverlay.dataset.state = 'in';

    setTimeout(() => {
      const target = document.querySelector(targetId);
      if (target) {
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo({ top: target.offsetTop, behavior: 'instant' });
        document.documentElement.style.scrollBehavior = '';
        if (targetId === '#about') {
          updateAboutStep(0);
        }
      }
      handleHeaderVisibility();
      handleScrollSpy();

      setTimeout(() => {
        glowOverlay.dataset.state = 'out';
        document.body.classList.remove('charging');

        setTimeout(() => {
          glowOverlay.dataset.state = '';
          isTransitioning = false;
        }, DIM_MS);
      }, HOLD_MS);
    }, BLOOM_MS);
  }

  let isSmoothScrolling = false;
  // Helper for smooth scrolling between sections
  function scrollToSection(targetId) {
    closeProjectGallery();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      isSmoothScrolling = true;
      window.scrollTo({
        top: targetElement.offsetTop,
        behavior: 'smooth'
      });
      setTimeout(() => {
        isSmoothScrolling = false;
        handleHeaderVisibility();
        handleScrollSpy();
      }, 700);
    }
  }

  // Click anywhere on the Home page to play the transition from that click point
  if (homeSection) {
    homeSection.style.cursor = 'pointer';
    homeSection.addEventListener('click', (e) => {
      // Do not trigger transition if clicked on header, hamburger button, or navigation
      if (e.target.closest('header, button, a, #hamburger-btn, #main-nav')) return;
      e.preventDefault();
      playTransition('#about', e);
    });
  }

  // Trigger transition from explore button
  if (exploreBtn) {
    exploreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      playTransition('#about', e);
    });
  }


  // 2. Header Visibility: hidden on fullscreen #home, visible on all other sections (About, Works, Playground, Contact)
  let logoTypewriterTimeout = null;
  let wasHeaderVisible = false;

  function runLogoTypewriter() {
    const logoEl = document.getElementById('logo-typewriter');
    if (!logoEl) return;
    const fullLogo = 'Fili';

    if (logoTypewriterTimeout) {
      clearTimeout(logoTypewriterTimeout);
      logoTypewriterTimeout = null;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      logoEl.textContent = fullLogo;
      return;
    }

    logoEl.textContent = '';
    let idx = 0;

    function typeChar() {
      if (idx < fullLogo.length) {
        logoEl.textContent += fullLogo.charAt(idx);
        idx++;
        logoTypewriterTimeout = setTimeout(typeChar, 110);
      } else if (typeof window.__wrapElementForAreaGlow === 'function') {
        window.__wrapElementForAreaGlow(logoEl);
      }
    }

    logoTypewriterTimeout = setTimeout(typeChar, 120);
  }

  const headerLogoEl = document.querySelector('.header-logo');
  if (headerLogoEl) {
    headerLogoEl.addEventListener('mouseenter', () => {
      runLogoTypewriter();
    });
  }

  function handleHeaderVisibility() {
    if (!header || !homeSection) return;

    // Scroll progress (0–1) drives the filled track in the side navigation
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    document.documentElement.style.setProperty('--nav-progress', progress.toFixed(3));

    // Only show header, hamburger button, & floating CV star button when away from Home
    const floatingCvBtnEl = document.getElementById('floating-cv-btn');
    if (window.scrollY < homeSection.offsetHeight * 0.5) {
      header.classList.remove('visible-header');
      header.classList.add('hidden-header');
      wasHeaderVisible = false;
      if (floatingCvBtnEl) {
        floatingCvBtnEl.classList.remove('visible-cv-btn');
        floatingCvBtnEl.classList.add('hidden-cv-btn');
      }
    } else {
      header.classList.remove('hidden-header');
      header.classList.add('visible-header');
      if (floatingCvBtnEl) {
        floatingCvBtnEl.classList.remove('hidden-cv-btn');
        floatingCvBtnEl.classList.add('visible-cv-btn');
      }
      if (!wasHeaderVisible) {
        wasHeaderVisible = true;
        runLogoTypewriter();
      }
    }
  }

  // 3. Active Nav Link Tracking (ScrollSpy)
  function handleScrollSpy() {
    let currentSectionId = '';

    // If currently on Home hero screen
    if (isOnHome()) {
      currentSectionId = 'home';
    } else {
      const scrollPosition = window.scrollY + 160;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          currentSectionId = section.getAttribute('id');
        }
      });
    }

    if (currentSectionId) {
      if (currentSectionId !== 'works') {
        closeProjectGallery();
      }
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  }

  // Initial check on load
  handleHeaderVisibility();
  handleScrollSpy();

  // Is the viewer still on the fullscreen Home page?
  function isOnHome() {
    return homeSection && window.scrollY < homeSection.offsetHeight * 0.5;
  }

  // Is the viewer currently on the About section?
  function isOnAbout() {
    const aboutSection = document.getElementById('about');
    if (!aboutSection) return false;
    const aboutTop = aboutSection.offsetTop;
    const aboutHeight = aboutSection.offsetHeight;
    return window.scrollY >= aboutTop - 60 && window.scrollY < aboutTop + aboutHeight - 60;
  }

  // Is the viewer at the top edge of About (Step 0) where scrolling up returns to Home?
  function isAtTopOfAbout() {
    const aboutSection = document.getElementById('about');
    if (!aboutSection) return false;
    const aboutTop = aboutSection.offsetTop;
    return currentAboutStep === 0 && window.scrollY <= aboutTop + 45;
  }

  // About Section: Scroll-Based Content Transitions (4 Steps)
  const aboutSection = document.getElementById('about');
  const aboutPhotoFrame = document.querySelector('.about-photo-frame');
  const aboutPhotoBoxes = document.querySelectorAll('.about-photo-frame .profile-photo-box');
  const aboutStepContents = document.querySelectorAll('.about-step-content');
  const maxAboutStep = Math.max(0, aboutStepContents.length - 1);
  const aboutUpBtn = document.getElementById('about-up-btn');
  const aboutDownBtn = document.getElementById('about-down-btn');
  
  let currentAboutStep = 0;
  let isSteppingAbout = false;
  let aboutStepCooldownTimer = null;

  function updateAboutStep(step) {
    currentAboutStep = step;

    if (aboutPhotoFrame) {
      aboutPhotoFrame.setAttribute('data-active-step', String(step));
    }

    if (aboutUpBtn) {
      aboutUpBtn.style.opacity = step === 0 ? '0' : '';
      aboutUpBtn.style.pointerEvents = step === 0 ? 'none' : '';
    }

    // Transition photo showcase boxes (both base sphere & top-cap occlusion sphere) by data-step
    aboutPhotoBoxes.forEach((box) => {
      const boxStep = Number(box.getAttribute('data-step'));
      box.classList.remove('active', 'passed', 'upcoming');
      if (boxStep === step) {
        box.classList.add('active');
      } else if (boxStep < step) {
        box.classList.add('passed');
      } else {
        box.classList.add('upcoming');
      }
    });

    // Transition text content articles with directional states
    aboutStepContents.forEach((content, i) => {
      content.classList.remove('active', 'passed', 'upcoming');
      if (i === step) {
        content.classList.add('active');
      } else if (i < step) {
        content.classList.add('passed');
      } else {
        content.classList.add('upcoming');
      }
    });
  }

  function goToAboutStep(targetStep) {
    closeProjectGallery();
    if (!aboutSection) return;
    const aboutTop = aboutSection.offsetTop;

    isSteppingAbout = true;
    updateAboutStep(targetStep);

    // Only scroll window if not already positioned on #about; otherwise keep background stationary
    if (Math.abs(window.scrollY - aboutTop) > 40) {
      isSmoothScrolling = true;
      window.scrollTo({
        top: aboutTop,
        behavior: 'smooth'
      });
    }

    if (aboutStepCooldownTimer) clearTimeout(aboutStepCooldownTimer);
    aboutStepCooldownTimer = setTimeout(() => {
      isSteppingAbout = false;
      isSmoothScrolling = false;
    }, 650);
  }

  function handleAboutScroll() {
    // Steps are transitioned in-place without scrolling the page background
  }

  updateAboutStep(0);

  // Upward Glowing Chevron Indicator click handler (Scroll Up within About only; never returns to Home)
  if (aboutUpBtn) {
    aboutUpBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!aboutSection || isSteppingAbout) return;

      if (currentAboutStep > 0) {
        goToAboutStep(currentAboutStep - 1);
      }
    });
  }

  // Downward Glowing Chevron Indicator click handler (Scroll Down)
  if (aboutDownBtn) {
    aboutDownBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!aboutSection || isSteppingAbout) return;

      if (currentAboutStep < maxAboutStep) {
        goToAboutStep(currentAboutStep + 1);
      } else {
        isSteppingAbout = true;
        scrollToSection('#works');
        setTimeout(() => { isSteppingAbout = false; }, 750);
      }
    });
  }

  handleAboutScroll();

  let lastScrollY = window.scrollY;
  let scrollRafPending = false;
  // Scroll listeners (throttled via requestAnimationFrame for 60fps zero-lag mobile scrolling)
  window.addEventListener('scroll', () => {
    const currentY = window.scrollY;

    if (aboutSection && currentY >= aboutSection.offsetTop - 10) {
      hasLeftHome = true;
    }

    // Guard on Home: keep Home locked at top 0 while still on Home before leaving
    if (!hasLeftHome && isOnHome() && !isTransitioning && !isSmoothScrolling && currentY > 0 && currentY < (homeSection ? homeSection.offsetHeight * 0.45 : 300)) {
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.style.scrollBehavior = '';
      return;
    }

    // Guard on About: prevent scrolling upward back into Home (returning to Home is only allowed via the menu bar)
    if (hasLeftHome && !isInitialLoadGuard && !isTransitioning) {
      if (aboutSection) {
        const aboutTop = aboutSection.offsetTop;
        if (currentY < aboutTop) {
          document.documentElement.style.scrollBehavior = 'auto';
          window.scrollTo({ top: aboutTop, behavior: 'instant' });
          document.documentElement.style.scrollBehavior = '';
          lastScrollY = aboutTop;
          return;
        }
      }
    }
    lastScrollY = currentY;

    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(() => {
        scrollRafPending = false;
        handleHeaderVisibility();
        handleScrollSpy();
        handleAboutScroll();
      });
    }
  }, { passive: true });

  // Overlay untuk transisi kembali ke Home dari nav link (memancar dari tombol/tulisan Home)
  const homeReturnOverlay = document.createElement('div');
  homeReturnOverlay.className = 'home-return-transition';
  homeReturnOverlay.setAttribute('aria-hidden', 'true');
  homeReturnOverlay.innerHTML = '<div class="hrt-radial-burst"></div><div class="hrt-solid-white"></div>';
  document.body.appendChild(homeReturnOverlay);

  // Overlay untuk transisi putih fade in dari bawah ke atas (saat slide/scroll dari About ke Home)
  const bottomUpOverlay = document.createElement('div');
  bottomUpOverlay.className = 'bottom-up-transition';
  bottomUpOverlay.setAttribute('aria-hidden', 'true');
  bottomUpOverlay.innerHTML = '<div class="but-wave"></div><div class="but-solid"></div>';
  document.body.appendChild(bottomUpOverlay);

  // 1b. Transisi Kembali ke Home (Memancar dari tulisan/tombol Home di header)
  function playHomeReturnTransition(sourceElement) {
    closeProjectGallery();
    if (isTransitioning) return;
    isTransitioning = true;

    // Ambil posisi persis tombol Home di layar
    if (sourceElement) {
      const rect = sourceElement.getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY = rect.top + rect.height / 2;
      homeReturnOverlay.style.setProperty('--origin-x', `${originX}px`);
      homeReturnOverlay.style.setProperty('--origin-y', `${originY}px`);
    }

    homeReturnOverlay.dataset.state = 'in';

    setTimeout(() => {
      // Pindahkan layar langsung ke paling atas (#home) saat layar tertutup putih penuh
      hasLeftHome = false;
      try { sessionStorage.setItem('fili_on_home', '1'); } catch (_) {}
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.style.scrollBehavior = '';
      handleHeaderVisibility();
      handleScrollSpy();

      setTimeout(() => {
        homeReturnOverlay.dataset.state = 'out';
        runHomeTypewriter();
        setTimeout(() => {
          homeReturnOverlay.dataset.state = '';
          isTransitioning = false;
        }, 850);
      }, 60);
    }, 380);
  }

  // 1c. Transisi Putih Fade In dari Bawah ke Atas (saat slide/scroll dari About ke Home)
  function playBottomUpTransition() {
    closeProjectGallery();
    if (isTransitioning) return;
    isTransitioning = true;

    bottomUpOverlay.dataset.state = 'in';

    setTimeout(() => {
      // Pindahkan layar langsung ke paling atas (#home) saat layar tertutup putih penuh
      hasLeftHome = false;
      try { sessionStorage.setItem('fili_on_home', '1'); } catch (_) {}
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.style.scrollBehavior = '';
      handleHeaderVisibility();
      handleScrollSpy();

      setTimeout(() => {
        bottomUpOverlay.dataset.state = 'out';
        runHomeTypewriter();
        setTimeout(() => {
          bottomUpOverlay.dataset.state = '';
          isTransitioning = false;
        }, 850);
      }, 60);
    }, 380);
  }

  // Mobile Hamburger Navigation Toggle Logic
  function closeMobileMenu() {
    if (hamburgerBtn && mainNav) {
      hamburgerBtn.classList.remove('is-active');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('menu-open');
      document.body.classList.remove('menu-locked');
    }
  }

  function openMobileMenu() {
    if (hamburgerBtn && mainNav) {
      handleScrollSpy(); // Freshly sync which section is active so it glows
      hamburgerBtn.classList.add('is-active');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
      mainNav.classList.add('menu-open');
      document.body.classList.add('menu-locked');
    }
  }

  function toggleMobileMenu() {
    if (!hamburgerBtn || !mainNav) return;
    const isOpen = hamburgerBtn.classList.contains('is-active');
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });
  }

  // Close mobile menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileMenu();
    }
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!mainNav || !hamburgerBtn) return;
    if (mainNav.classList.contains('menu-open')) {
      if (!mainNav.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        closeMobileMenu();
      }
    }
  });

  // Close mobile menu when resizing back to desktop (> 768px)
  window.addEventListener('resize', () => {
    handleHeaderVisibility();
    if (window.innerWidth > 768 && mainNav && mainNav.classList.contains('menu-open')) {
      closeMobileMenu();
    }
  });

  // Header logo click: close mobile menu if open & close popup
  const headerLogo = document.querySelector('.header-logo');
  if (headerLogo) {
    headerLogo.addEventListener('click', () => {
      closeProjectGallery();
      closeMobileMenu();
    });
  }

  // Nav link clicks
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetHref = link.getAttribute('href');
      if (targetHref && targetHref.startsWith('#')) {
        e.preventDefault();
        
        // Always close Works popup when navigating
        closeProjectGallery();

        // Always close mobile navigation drawer when a link is clicked
        closeMobileMenu();

        // Kasus 1: Sedang di Home, mau keluar ke section lain -> transisi aurora glow ke About
        if (isOnHome() && targetHref !== '#home') {
          playTransition(targetHref, e);
        }
        // Kasus 2: Sedang di luar Home, mengklik 'Home' di menu bar
        else if (!isOnHome() && targetHref === '#home') {
          playHomeReturnTransition(link);
        }
        // Kasus 3: Navigasi biasa antar section di bawah (About, Works, Playground, Contact)
        else {
          if (targetHref === '#about') {
            goToAboutStep(0);
          } else {
            scrollToSection(targetHref);
          }
        }
      }
    });
  });

  // Scrolling between Home, About steps, and other sections (mouse wheel / trackpad)
  window.addEventListener('wheel', (e) => {
    if (document.body.classList.contains('viewer-open') || document.body.classList.contains('menu-locked')) {
      return;
    }

    if (isInitialLoadGuard || isTransitioning || isSteppingAbout) {
      e.preventDefault();
      return;
    }

    // 1. On Home: prevent native sliding completely; scroll down triggers glowing transition in-place
    if (isOnHome()) {
      e.preventDefault();
      if (e.deltaY > 5) {
        playTransition('#about', e);
      }
      return;
    }

    // 2. Inside About: smooth step-by-step scrolling per content
    if (isOnAbout()) {
      // Scroll Down inside About
      if (e.deltaY > 12) {
        e.preventDefault();
        if (currentAboutStep < maxAboutStep) {
          goToAboutStep(currentAboutStep + 1);
        } else {
          isSteppingAbout = true;
          scrollToSection('#works');
          setTimeout(() => { isSteppingAbout = false; }, 750);
        }
        return;
      }

      // Scroll Up inside About (stops at Step 0; does NOT scroll back to Home)
      if (e.deltaY < -12) {
        e.preventDefault();
        if (currentAboutStep > 0) {
          goToAboutStep(currentAboutStep - 1);
        }
        return;
      }
    }
  }, { passive: false });

  // Touch swipe handling (swipe up on Home -> About, swipe down on About -> Home, step per content in About)
  let touchStartX = window.innerWidth / 2;
  let touchStartY = window.innerHeight / 2;
  let touchGestureHandled = false;

  window.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches[0]) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchGestureHandled = false;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    // Allow native scrolling inside the Works popup viewer and mobile hamburger menu
    if (document.body.classList.contains('viewer-open') || document.body.classList.contains('menu-locked')) {
      return;
    }

    if (isTransitioning || isSteppingAbout || touchGestureHandled) {
      if (isOnHome() || isOnAbout()) {
        e.preventDefault();
      }
      return;
    }

    if (!e.touches || !e.touches[0]) return;
    const touchDeltaX = touchStartX - e.touches[0].clientX;
    const touchDeltaY = touchStartY - e.touches[0].clientY;

    // Ignore predominantly horizontal swipes
    if (Math.abs(touchDeltaX) > Math.abs(touchDeltaY) * 1.2) {
      return;
    }

    // Swiping on Home: prevent native sliding, swipe up (touchDeltaY > 18) triggers transition in-place
    if (isOnHome()) {
      e.preventDefault();
      if (touchDeltaY > 18) {
        touchGestureHandled = true;
        playTransition('#about', { clientX: touchStartX, clientY: touchStartY });
      }
      return;
    }

    // Swiping inside About: smooth step-by-step scrolling per content (1 step per finger swipe)
    if (isOnAbout()) {
      // Swipe up (scroll down)
      if (touchDeltaY > 28) {
        e.preventDefault();
        touchGestureHandled = true;
        if (currentAboutStep < maxAboutStep) {
          goToAboutStep(currentAboutStep + 1);
        } else {
          isSteppingAbout = true;
          scrollToSection('#works');
          setTimeout(() => { isSteppingAbout = false; }, 750);
        }
        return;
      }

      // Swipe down (scroll up within About; stops at Step 0 and does NOT return to Home)
      if (touchDeltaY < -28) {
        e.preventDefault();
        touchGestureHandled = true;
        if (currentAboutStep > 0) {
          goToAboutStep(currentAboutStep - 1);
        }
        return;
      }
    }
  }, { passive: false });

  // Keyboard: arrow down / page down / space, arrow up / page up
  window.addEventListener('keydown', (e) => {
    // Do not intercept spacebar or arrow keys when typing inside an input/textarea or when Works viewer is open
    if (e.target && e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) {
      return;
    }
    if (document.body.classList.contains('viewer-open') || document.body.classList.contains('menu-locked')) {
      return;
    }

    if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
      if (isOnHome() || isTransitioning) {
        e.preventDefault();
        if (!isTransitioning) playTransition('#about');
        return;
      }

      if (isOnAbout() && !isSteppingAbout) {
        e.preventDefault();
        if (currentAboutStep < maxAboutStep) {
          goToAboutStep(currentAboutStep + 1);
        } else {
          isSteppingAbout = true;
          scrollToSection('#works');
          setTimeout(() => { isSteppingAbout = false; }, 750);
        }
        return;
      }
    }

    if (['ArrowUp', 'PageUp'].includes(e.key)) {
      if (isOnAbout() && !isSteppingAbout) {
        e.preventDefault();
        if (currentAboutStep > 0) {
          goToAboutStep(currentAboutStep - 1);
        }
        return;
      }
    }
  });

  // 4. Works Project Showcase & Gallery Modal Viewer
  const viewerCard = document.getElementById('viewer-card');
  const viewerCardBody = document.getElementById('viewer-card-body');
  const viewerCloseBtn = document.getElementById('viewer-close-btn');

  // Comprehensive project data for the vertically scrollable Works panel
  const worksData = [
    // 0: Burgreens
    {
      id: 'burgreens',
      title: 'Burgreens',
      subtitle: 'Proyek Rebranding',
      lead: 'Produk berbasis Nabati tidak harus selalu hijau. Tampil beda Plant based-food untuk semua.',
      desc: 'Proyek kelas Desain Integratif 1. Alternatif makanan sehat berbasis nabati untuk semua.',
      topMedia: [
        {
          src: 'assets/images/works/burgreens/burgreens%20captions1.png',
          alt: 'Burgreens Mindmap Concept'
        },
        {
          src: 'assets/images/works/burgreens/burgreenscaptions2.png',
          alt: 'Burgreens Pemilihan Warna'
        }
      ],
      showcaseMedia: [
        {
          src: 'assets/images/works/burgreens/burgreens1.png',
          alt: 'Burgreens Logo & Brand Identity'
        },
        {
          src: 'assets/images/works/burgreens/burgreens2.png',
          alt: 'Burgreens Packaging & Menu Showcase'
        },
        {
          src: 'assets/images/works/burgreens/burgreens04.png',
          alt: 'Burgreens Visual Identity & Collateral'
        },
        {
          src: 'assets/images/works/burgreens/burgreens3.png',
          alt: 'Burgreens Brand Guideline Showcase'
        }
      ]
    },
    // 1: Snail-it
    {
      id: 'snailit',
      title: 'Snail-it!',
      subtitle: 'Proyek Branding',
      lead: 'Inovasi pangan masa depan! Hanya untuk mereka yang berani coba. Pempek Bekicot.',
      desc: 'Dengan Inovasinya pengembangan pempek bekicot sebagai alternatif sumber protein tinggi. Project ini berkerja sama dengan jurusan Teknologi Pangan.',
      topMedia: [
        {
          src: 'assets/images/works/snailit/snailitcapt2.png',
          alt: 'Snail-it! Mindmap Pempek Bekicot'
        },
        {
          src: 'assets/images/works/snailit/snailitcapt.png',
          alt: 'Snail-it! Primary Color Palet'
        }
      ],
      showcaseMedia: [
        {
          src: 'assets/images/works/snailit/snailit01.png',
          alt: 'Snail-it! Logo & Brand Identity'
        },
        {
          src: 'assets/images/works/snailit/snailit02.png',
          alt: 'Snail-it! Packaging Design'
        },
        {
          src: 'assets/images/works/snailit/snailit03.png',
          alt: 'Snail-it! Brand Merchandise & Collateral'
        },
        {
          src: 'assets/images/works/snailit/snailit04.png',
          alt: 'Snail-it! Brand Showcase'
        }
      ]
    },
    // 2: Photography
    {
      id: 'photography',
      title: 'Photography',
      subtitle: 'Group Project',
      lead: 'Model : Kemi HUT Yogi',
      desc: 'Proyek grup kelas fotografi dengan thema Wakanda Forever. Peran Kemi sebagai Syuri.',
      topMedia: [
        {
          src: 'assets/images/works/photography/photogrph03.jpg',
          alt: 'Photography Model Kemi HUT Yogi'
        }
      ],
      showcaseMedia: [
        {
          src: 'assets/images/works/photography/photogrph02.jpg',
          alt: 'Portrait Photography'
        },
        {
          src: 'assets/images/works/photography/photogrph04.jpg',
          alt: 'Wakanda Forever Photography'
        }
      ]
    },
    // 3: The Legendary Classic
    {
      id: 'legendary-classic',
      title: 'The Legendary Classic',
      subtitle: 'Desain Buku',
      lead: 'Helvetica dan juga Times New Romans adalah dua font yang sangat sering digunakan sejak kemunculannya. Buku ini berisi sejarah singkan kedua font dan mengulik sedikit anatominya.',
      desc: '',
      topMedia: [
        {
          src: 'assets/images/works/thelegendaryclassic/photos1.png',
          alt: 'The Legendary Classic Book Cover'
        }
      ],
      showcaseMedia: [
        {
          src: 'assets/images/works/thelegendaryclassic/photos2.png',
          alt: 'The Legendary Classic Book Spreads & Typography Anatomy'
        }
      ]
    }
  ];

  let currentProjectIndex = 0;

  function renderProject(projectIdx) {
    const totalProjects = worksData.length;
    currentProjectIndex = ((projectIdx % totalProjects) + totalProjects) % totalProjects;
    const project = worksData[currentProjectIndex];
    if (!project || !viewerCardBody) return;

    // Reset scroll to top of card immediately on project load
    if (viewerCard) {
      viewerCard.scrollTop = 0;
    }

    const subtitleHtml = project.subtitle ? `<span class="viewer-project-subtitle">${project.subtitle}</span>` : '';

    const topMediaHtml = `
      <div class="viewer-media-column ${project.topMedia.length === 1 ? 'single-item' : 'stack-two'}">
        <div class="viewer-media-card" data-src="${project.topMedia[0].src}">
          <img src="${project.topMedia[0].src}" alt="${project.topMedia[0].alt}" class="viewer-card-img" loading="eager">
        </div>
        ${project.topMedia[1] ? `
        <div class="viewer-media-card" data-src="${project.topMedia[1].src}">
          <img src="${project.topMedia[1].src}" alt="${project.topMedia[1].alt}" class="viewer-card-img" loading="eager">
        </div>
        ` : ''}
      </div>
    `;

    const showcaseHtml = project.showcaseMedia.map((item) => `
      <div class="viewer-showcase-card" data-src="${item.src}">
        <img src="${item.src}" alt="${item.alt}" class="viewer-showcase-img" loading="lazy">
      </div>
    `).join('');

    viewerCardBody.innerHTML = `
      <div class="viewer-scroll-container">
        <!-- Top Split Section (2 Media cards on left, Typography on right) -->
        <div class="viewer-hero-split">
          ${topMediaHtml}
          <div class="viewer-text-column">
            ${subtitleHtml}
            <h3 class="viewer-project-title">${project.title}</h3>
            ${project.lead ? `<p class="viewer-project-lead">${project.lead}</p>` : ''}
            ${project.desc ? `<p class="viewer-project-desc">${project.desc}</p>` : ''}
          </div>
        </div>

        <!-- Scrollable Showcase Cards Below -->
        <div class="viewer-showcase-list" id="viewer-showcase-list">
          ${showcaseHtml}
        </div>
      </div>
    `;

    if (viewerCard) {
      viewerCard.style.scrollBehavior = 'auto';
      viewerCard.scrollTop = 0;
      viewerCard.style.scrollBehavior = '';
    }

    if (typeof window.__refreshAreaTextGlow === 'function') {
      window.__refreshAreaTextGlow(viewerCardBody);
    }
  }

  function openProjectGallery(card) {
    if (!viewer || !card) return;
    const idx = parseInt(card.dataset.index, 10);
    currentProjectIndex = isNaN(idx) ? 0 : idx;
    renderProject(currentProjectIndex);
    viewer.classList.add('is-open');
    if (typeof viewer.show === 'function') {
      try {
        viewer.show();
      } catch (err) {
        viewer.setAttribute('open', '');
      }
    } else {
      viewer.setAttribute('open', '');
    }
    if (viewerCard) {
      viewerCard.style.scrollBehavior = 'auto';
      viewerCard.scrollTop = 0;
      viewerCard.style.scrollBehavior = '';
      requestAnimationFrame(() => {
        viewerCard.style.scrollBehavior = 'auto';
        viewerCard.scrollTop = 0;
        viewerCard.style.scrollBehavior = '';
      });
    }
    document.body.classList.add('viewer-open');
    handleHeaderVisibility();
  }

  // History & URL change listener to auto-close modal popup
  window.addEventListener('hashchange', closeProjectGallery);
  window.addEventListener('popstate', closeProjectGallery);

  if (viewer) {
    document.querySelectorAll('.work-card').forEach((card) => {
      card.addEventListener('click', () => {
        openProjectGallery(card);
      });
      card.addEventListener('mouseenter', () => card.classList.add('selected'));
      card.addEventListener('mouseleave', () => card.classList.remove('selected'));
      card.addEventListener('focus', () => card.classList.add('selected'));
      card.addEventListener('blur', () => card.classList.remove('selected'));
    });
    viewerCloseBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      closeProjectGallery();
    });

    // Click outside-card "Scroll to explore" button -> scroll inside viewerCard
    const viewerScrollHintBtn = document.getElementById('viewer-scroll-hint-btn');
    if (viewerScrollHintBtn && viewerCard) {
      viewerScrollHintBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        viewerCard.scrollBy({
          top: viewerCard.clientHeight * 0.75,
          behavior: 'smooth'
        });
      });
    }

    // Click Works section scroll hint button -> scroll to #playground
    const worksScrollBtn = document.getElementById('works-scroll-btn');
    if (worksScrollBtn) {
      worksScrollBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        scrollToSection('#playground');
      });
    }

    // Click outside card closes viewer
    viewer.addEventListener('click', (e) => {
      if (e.target === viewer || e.target.id === 'viewer-layout' || e.target.classList?.contains('viewer-main-row')) {
        closeProjectGallery();
      }
    });

    // Forward wheel events outside viewerCard to scroll viewerCard smoothly
    viewer.addEventListener('wheel', (e) => {
      if (viewerCard && !viewerCard.contains(e.target)) {
        e.preventDefault();
        viewerCard.scrollTop += e.deltaY;
      }
    }, { passive: false });

    document.addEventListener('keydown', (e) => {
      if (viewer.classList.contains('is-open') || viewer.hasAttribute('open')) {
        if (e.key === 'Escape') closeProjectGallery();
        if (e.key === 'ArrowLeft') renderProject(currentProjectIndex - 1);
        if (e.key === 'ArrowRight') renderProject(currentProjectIndex + 1);
      }
    });
  }

  // 5. Playground: Photo Booth Logic (On-Demand Camera 4-Photo Session)
  const snapBtn = document.getElementById('snap-btn');
  const downloadStripBtn = document.getElementById('download-strip-btn');
  const filterToggleBtn = document.getElementById('filter-toggle-btn');
  let selectiveFilterActive = true; // Default ON: Grayscale with Green and Purple preserved

  if (filterToggleBtn) {
    filterToggleBtn.addEventListener('click', () => {
      selectiveFilterActive = !selectiveFilterActive;
      playCosmicToggle(selectiveFilterActive);
      filterToggleBtn.classList.toggle('active', selectiveFilterActive);
      filterToggleBtn.setAttribute('title', selectiveFilterActive ? 'Filter: Green & Purple Only (Grayscale Others)' : 'Filter: Off (Normal Color)');
    });
  }

  // Frame Color Themes (Cosmic Palette)
  let currentFrameColor = {
    color: 'cyan',
    hex: '#00ffd5',
    rgb: '0, 255, 213'
  };

  const colorSwatches = document.querySelectorAll('.color-swatch');
  const mainFilmstrip = document.getElementById('filmstrip-main') || document.querySelector('.filmstrip');

  if (colorSwatches.length && mainFilmstrip) {
    colorSwatches.forEach((swatch) => {
      swatch.addEventListener('click', () => {
        const colorName = swatch.getAttribute('data-color') || 'cyan';
        const hex = swatch.getAttribute('data-hex') || '#00ffd5';
        const rgb = swatch.getAttribute('data-rgb') || '0, 255, 213';

        // Update active class on swatches
        colorSwatches.forEach((s) => s.classList.remove('active'));
        swatch.classList.add('active');

        // Update state
        currentFrameColor = { color: colorName, hex, rgb };

        // Remove old theme classes and apply new one
        mainFilmstrip.classList.remove('theme-cyan', 'theme-purple', 'theme-magenta', 'theme-white', 'theme-gold', 'theme-blue');
        mainFilmstrip.classList.add(`theme-${colorName}`);

        // Set inline CSS variables for instant smooth reactivity
        mainFilmstrip.style.setProperty('--frame-neon', hex);
        mainFilmstrip.style.setProperty('--frame-neon-rgb', rgb);

        // Feedback sound
        if (typeof playCosmicClick === 'function') {
          playCosmicClick();
        }
      });
    });
  }

  // Interactive Photobooth Sticker System (Place anywhere on photobooth surface)
  const stickersLayer = document.getElementById('filmstrip-stickers-layer');
  let stickerCounter = 0;

  function createPlacedSticker(stickerSrc, stickerAlt, initialX, initialY, stickerKey) {
    if (!stickersLayer || !mainFilmstrip) return;

    const stickerEl = document.createElement('div');
    stickerEl.className = 'filmstrip-placed-sticker';
    stickerEl.setAttribute('role', 'img');
    stickerEl.setAttribute('aria-label', `Stiker ${stickerAlt || 'dekorasi'}`);
    stickerEl.tabIndex = 0;
    if (stickerKey) stickerEl.dataset.stickerKey = stickerKey;

    const imgEl = document.createElement('img');
    const safeSrc = (stickerKey && window.STICKER_DATA_URLS && window.STICKER_DATA_URLS[stickerKey]) || stickerSrc;
    imgEl.src = safeSrc;
    imgEl.alt = stickerAlt || 'Sticker';
    imgEl.className = 'placed-sticker-img';
    imgEl.loading = 'eager';
    imgEl.crossOrigin = 'anonymous';

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'placed-sticker-delete';
    delBtn.innerHTML = '&times;';
    delBtn.title = 'Hapus stiker';
    delBtn.setAttribute('aria-label', 'Hapus stiker ini');

    stickerEl.appendChild(imgEl);
    stickerEl.appendChild(delBtn);

    // Initial position scattered across photobooth frames & surface
    const filmstripRect = mainFilmstrip.getBoundingClientRect();
    const fW = filmstripRect.width || 800;
    const fH = filmstripRect.height || 350;

    const offsetIndex = (stickerCounter++ % 6);
    // Scatter across the 4 frames naturally (frame 1: ~15%, frame 2: ~38%, frame 3: ~60%, frame 4: ~80%)
    const frameOffsets = [15, 38, 62, 82, 28, 72];
    const defX = initialX !== undefined ? initialX : (frameOffsets[offsetIndex] + (Math.random() * 6 - 3));
    const defY = initialY !== undefined ? initialY : (36 + (offsetIndex % 3) * 16 + (Math.random() * 6 - 3));

    const clampedX = Math.min(92, Math.max(2, defX));
    const clampedY = Math.min(88, Math.max(5, defY));

    stickerEl.dataset.xPercent = clampedX.toFixed(2);
    stickerEl.dataset.yPercent = clampedY.toFixed(2);
    stickerEl.style.left = `${clampedX}%`;
    stickerEl.style.top = `${clampedY}%`;

    // Delete handler
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      stickerEl.style.transform = 'scale(0) rotate(15deg)';
      stickerEl.style.opacity = '0';
      if (typeof playCosmicClick === 'function') playCosmicClick();
      setTimeout(() => stickerEl.remove(), 200);
    });

    // Drag-and-drop pointer events
    let isDragging = false;
    let startPointerX = 0;
    let startPointerY = 0;
    let startLeft = 0;
    let startTop = 0;

    stickerEl.addEventListener('pointerdown', (e) => {
      if (e.target === delBtn) return;
      isDragging = true;
      stickerEl.classList.add('is-dragging');
      stickerEl.setPointerCapture(e.pointerId);

      startPointerX = e.clientX;
      startPointerY = e.clientY;

      const rect = stickerEl.getBoundingClientRect();
      const parentRect = mainFilmstrip.getBoundingClientRect();

      startLeft = rect.left - parentRect.left;
      startTop = rect.top - parentRect.top;

      if (typeof playCosmicClick === 'function') playCosmicClick();
    });

    stickerEl.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const parentRect = mainFilmstrip.getBoundingClientRect();
      const stickerRect = stickerEl.getBoundingClientRect();

      const deltaX = e.clientX - startPointerX;
      const deltaY = e.clientY - startPointerY;

      let newLeft = startLeft + deltaX;
      let newTop = startTop + deltaY;

      // Bound within the filmstrip surface
      const maxLeft = parentRect.width - stickerRect.width;
      const maxTop = parentRect.height - stickerRect.height;

      newLeft = Math.max(0, Math.min(newLeft, maxLeft));
      newTop = Math.max(0, Math.min(newTop, maxTop));

      stickerEl.style.left = `${newLeft}px`;
      stickerEl.style.top = `${newTop}px`;

      const xPct = (newLeft / parentRect.width) * 100;
      const yPct = (newTop / parentRect.height) * 100;
      stickerEl.dataset.xPercent = xPct.toFixed(2);
      stickerEl.dataset.yPercent = yPct.toFixed(2);
    });

    function finishDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      stickerEl.classList.remove('is-dragging');
      try {
        stickerEl.releasePointerCapture(e.pointerId);
      } catch (_) {}

      // Convert to % for fluid responsive layout
      const parentRect = mainFilmstrip.getBoundingClientRect();
      const curLeft = parseFloat(stickerEl.style.left) || 0;
      const curTop = parseFloat(stickerEl.style.top) || 0;
      if (parentRect.width > 0 && parentRect.height > 0) {
        const xPct = Math.min(95, Math.max(0, (curLeft / parentRect.width) * 100));
        const yPct = Math.min(95, Math.max(0, (curTop / parentRect.height) * 100));
        stickerEl.style.left = `${xPct}%`;
        stickerEl.style.top = `${yPct}%`;
        stickerEl.dataset.xPercent = xPct.toFixed(2);
        stickerEl.dataset.yPercent = yPct.toFixed(2);
      }
    }

    stickerEl.addEventListener('pointerup', finishDrag);
    stickerEl.addEventListener('pointercancel', finishDrag);

    stickersLayer.appendChild(stickerEl);

    // Initial pop entrance animation
    stickerEl.style.transform = 'scale(0.3) rotate(-10deg)';
    requestAnimationFrame(() => {
      stickerEl.style.transition = 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)';
      stickerEl.style.transform = 'scale(1) rotate(0deg)';
    });

    return stickerEl;
  }

  // Filmstrip Custom Label & Emoji Buttons
  const customLabelInput = document.getElementById('filmstrip-custom-label');
  const emojiBtns = document.querySelectorAll('.filmstrip-emoji-btn');

  if (emojiBtns.length) {
    emojiBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const stickerKey = btn.getAttribute('data-sticker') || '';
        const stickerSrc = (stickerKey && window.STICKER_DATA_URLS && window.STICKER_DATA_URLS[stickerKey]) || btn.getAttribute('data-sticker-src') || btn.querySelector('img')?.src;
        const stickerAlt = btn.getAttribute('title') || btn.getAttribute('data-sticker') || 'sticker';
        const emoji = btn.getAttribute('data-emoji') || '';

        // 1. Spawn clean pixel art sticker onto photobooth surface!
        if (stickerSrc) {
          createPlacedSticker(stickerSrc, stickerAlt, undefined, undefined, stickerKey);
        }

        // 2. If user is currently focused on custom label input, also append emoji
        if (customLabelInput && document.activeElement === customLabelInput) {
          const start = customLabelInput.selectionStart ?? customLabelInput.value.length;
          const end = customLabelInput.selectionEnd ?? customLabelInput.value.length;
          const val = customLabelInput.value;
          customLabelInput.value = val.slice(0, start) + emoji + val.slice(end);
          const newCursorPos = start + emoji.length;
          customLabelInput.focus();
          customLabelInput.setSelectionRange(newCursorPos, newCursorPos);
        }

        if (typeof playCosmicClick === 'function') {
          playCosmicClick();
        }
      });
    });
  }

  let webcamFeed = document.querySelector('.webcam-feed');
  if (!webcamFeed) {
    webcamFeed = document.createElement('video');
    webcamFeed.className = 'webcam-feed';
    webcamFeed.setAttribute('playsinline', '');
    webcamFeed.muted = true;
  }

  const frames = [
    document.getElementById('frame-1'),
    document.getElementById('frame-2'),
    document.getElementById('frame-3'),
    document.getElementById('frame-4')
  ];

  let isCapturing = false;
  let capturedPhotos = [];
  let livePreviewAnim = null;

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Run 3-2-1 countdown inside the active frame
  async function runCountdown(frameElement) {
    const cd = document.createElement('div');
    cd.className = 'frame-countdown';
    frameElement.appendChild(cd);

    for (let count = 3; count >= 1; count--) {
      playCosmicCountdownBeep(count);
      cd.textContent = count;
      cd.style.animation = 'none';
      void cd.offsetWidth; // trigger reflow
      cd.style.animation = 'countPulse 0.75s ease-out forwards';
      await wait(750);
    }

    cd.remove();
  }

  // Trigger camera flash effect on the frame
  function triggerFlash(frameElement) {
    playCosmicShutter();
    const flash = document.createElement('div');
    flash.className = 'frame-flash flashing';
    frameElement.appendChild(flash);
    setTimeout(() => flash.remove(), 400);
  }

  // Selective Color Filter: Keep all Greens & Purples, Grayscale everything else
  function applySelectiveGreenPurpleFilter(ctx, width, height) {
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    const len = data.length;

    for (let i = 0; i < len; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const d = max - min;

      // Fast check for low saturation (achromatic gray/black/white)
      if (d < 22) {
        const gray = (r * 77 + g * 150 + b * 29) >> 8;
        data[i] = gray;
        data[i + 1] = gray;
        data[i + 2] = gray;
        continue;
      }

      let h;
      if (max === r) {
        h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      } else if (max === g) {
        h = ((b - r) / d + 2) * 60;
      } else {
        h = ((r - g) / d + 4) * 60;
      }

      // Green range: 65° to 170° (Lime, Emerald, Mint, Olive, Jade, Forest)
      const isGreen = (h >= 65 && h <= 170);

      // Purple range: 250° to 335° (Violet, Lavender, Lilac, Magenta, Deep Purple, Plum)
      const isPurple = (h >= 250 && h <= 335);

      if (isGreen || isPurple) {
        // Keep color + slight vibrance boost (+12%) so greens and purples pop against the monochrome
        const gray = (r * 77 + g * 150 + b * 29) >> 8;
        data[i] = Math.min(255, Math.max(0, gray + Math.round(1.15 * (r - gray))));
        data[i + 1] = Math.min(255, Math.max(0, gray + Math.round(1.15 * (g - gray))));
        data[i + 2] = Math.min(255, Math.max(0, gray + Math.round(1.15 * (b - gray))));
      } else {
        // All other colors (skin tone, red, yellow, orange, blue, etc.) turn grayscale
        const gray = (r * 77 + g * 150 + b * 29) >> 8;
        data[i] = gray;
        data[i + 1] = gray;
        data[i + 2] = gray;
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }

  // Start live filter preview rendering on canvas
  function startLiveCanvasPreview(targetFrame) {
    let canvasFeed = document.querySelector('.webcam-canvas-feed');
    if (!canvasFeed) {
      canvasFeed = document.createElement('canvas');
      canvasFeed.className = 'webcam-canvas-feed';
    }
    targetFrame.appendChild(canvasFeed);
    canvasFeed.style.display = 'block';

    const frameRect = targetFrame.getBoundingClientRect();
    const frameAspect = (frameRect.width && frameRect.height) ? (frameRect.width / frameRect.height) : 1.15;
    const isMobile = window.innerWidth <= 768;
    canvasFeed.width = isMobile ? 640 : 960;
    canvasFeed.height = Math.round(canvasFeed.width / frameAspect);
    const pCtx = canvasFeed.getContext('2d', { willReadFrequently: true });
    pCtx.imageSmoothingEnabled = true;
    pCtx.imageSmoothingQuality = 'high';

    let lastFrameTime = 0;
    const targetFpsInterval = isMobile ? 33 : 0; // ~30 FPS throttle on mobile to keep device cool

    function renderLoop(timestamp) {
      if (!isCapturing && !webcamFeed.srcObject) return;

      if (isMobile && timestamp && (timestamp - lastFrameTime < targetFpsInterval)) {
        livePreviewAnim = requestAnimationFrame(renderLoop);
        return;
      }
      lastFrameTime = timestamp || 0;

      if (webcamFeed.readyState >= 2 && webcamFeed.videoWidth && webcamFeed.videoHeight) {
        const targetAspect = canvasFeed.width / canvasFeed.height;
        const videoW = webcamFeed.videoWidth;
        const videoH = webcamFeed.videoHeight;
        const videoAspect = videoW / videoH;

        let sx = 0, sy = 0, sw = videoW, sh = videoH;
        if (videoAspect > targetAspect) {
          sw = Math.round(videoH * targetAspect);
          sx = Math.round((videoW - sw) / 2);
        } else {
          sh = Math.round(videoW / targetAspect);
          sy = Math.round((videoH - sh) / 2);
        }

        pCtx.save();
        pCtx.translate(canvasFeed.width, 0);
        pCtx.scale(-1, 1); // mirror selfie
        pCtx.drawImage(webcamFeed, sx, sy, sw, sh, 0, 0, canvasFeed.width, canvasFeed.height);
        pCtx.restore();

        if (selectiveFilterActive) {
          applySelectiveGreenPurpleFilter(pCtx, canvasFeed.width, canvasFeed.height);
        }
      }
      livePreviewAnim = requestAnimationFrame(renderLoop);
    }
    cancelAnimationFrame(livePreviewAnim);
    livePreviewAnim = requestAnimationFrame(renderLoop);
  }

  // Stop live filter preview and cleanup canvas
  function stopLiveCanvasPreview() {
    if (livePreviewAnim) {
      cancelAnimationFrame(livePreviewAnim);
      livePreviewAnim = null;
    }
    const canvasFeed = document.querySelector('.webcam-canvas-feed');
    if (canvasFeed) {
      canvasFeed.style.display = 'none';
      if (canvasFeed.parentElement) {
        canvasFeed.parentElement.removeChild(canvasFeed);
      }
    }
  }

  // Capture frame with exact aspect ratio matching the on-screen .filmstrip-frame
  function captureCurrentFrame(hasLiveVideo, targetFrame) {
    const refFrame = targetFrame || frames[0];
    const rect = refFrame ? refFrame.getBoundingClientRect() : null;
    const frameAspect = (rect && rect.width && rect.height) ? (rect.width / rect.height) : 1.15;
    const canvas = document.createElement('canvas');

    if (hasLiveVideo && webcamFeed && webcamFeed.videoWidth && webcamFeed.videoHeight) {
      const videoW = webcamFeed.videoWidth;
      const videoH = webcamFeed.videoHeight;
      const videoAspect = videoW / videoH;

      let sx = 0, sy = 0, sw = videoW, sh = videoH;
      if (videoAspect > frameAspect) {
        // Video is wider than frame: crop horizontal sides equally
        sw = Math.round(videoH * frameAspect);
        sx = Math.round((videoW - sw) / 2);
      } else {
        // Video is taller than frame: crop top/bottom
        sh = Math.round(videoW / frameAspect);
        sy = Math.round((videoH - sh) / 2);
      }

      canvas.width = Math.max(2000, Math.min(3200, sw));
      canvas.height = Math.round(canvas.width / frameAspect);
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      ctx.save();
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1); // mirror selfie
      ctx.drawImage(webcamFeed, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
      ctx.restore();

      // Apply Selective Green & Purple Filter to captured photo
      if (selectiveFilterActive) {
        applySelectiveGreenPurpleFilter(ctx, canvas.width, canvas.height);
      }
    } else {
      canvas.width = 2000;
      canvas.height = Math.round(2000 / frameAspect);
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const scale = canvas.width / 690;

      // Artistic sample photobooth artwork showcasing selective color (green & purple preserved against monochrome)
      ctx.fillStyle = '#16161a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Monochrome geometric grid
      const gridStep = 40 * scale;
      ctx.strokeStyle = '#26262c';
      ctx.lineWidth = Math.max(1, scale);
      for (let x = 0; x < canvas.width; x += gridStep) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridStep) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Vibrant Purple neon flare (Purple is preserved in selective filter!)
      const pGrad = ctx.createRadialGradient(canvas.width * 0.28, canvas.height * 0.42, 10 * scale, canvas.width * 0.28, canvas.height * 0.42, 150 * scale);
      pGrad.addColorStop(0, '#c026d3');
      pGrad.addColorStop(0.5, '#9333ea');
      pGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(canvas.width * 0.28, canvas.height * 0.42, 150 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Vibrant Emerald Green flare (Green is preserved in selective filter!)
      const gGrad = ctx.createRadialGradient(canvas.width * 0.74, canvas.height * 0.58, 10 * scale, canvas.width * 0.74, canvas.height * 0.58, 140 * scale);
      gGrad.addColorStop(0, '#00ffd5');
      gGrad.addColorStop(0.5, '#059669');
      gGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = gGrad;
      ctx.beginPath();
      ctx.arc(canvas.width * 0.74, canvas.height * 0.58, 140 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Monochrome retro title and badge
      ctx.fillStyle = '#f4f4f5';
      ctx.font = `700 ${Math.round(26 * scale)}px "Chakra Petch", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(`SNAP #${capturedPhotos.length + 1}`, canvas.width / 2, canvas.height / 2 - 8 * scale);

      ctx.fillStyle = '#00ffd5';
      ctx.font = `700 ${Math.round(13 * scale)}px "Chakra Petch", sans-serif`;
      ctx.fillText('SELECTIVE FILTER: GREEN & PURPLE', canvas.width / 2, canvas.height / 2 + 24 * scale);

      if (selectiveFilterActive) {
        applySelectiveGreenPurpleFilter(ctx, canvas.width, canvas.height);
      }
    }

    return canvas.toDataURL('image/png');
  }

  // Trigger 4-set photo session on camera button click
  if (snapBtn) {
    snapBtn.addEventListener('click', async () => {
      if (isCapturing) return;
      playCosmicClick();
      isCapturing = true;
      snapBtn.classList.add('capturing');

      // Clear previous photos from frames
      capturedPhotos = [];
      frames.forEach((f) => {
        if (!f) return;
        f.style.backgroundImage = '';
        f.classList.remove('has-photo', 'active-frame');
      });

      let stream = null;
      let hasLiveVideo = false;

      // 1. OPEN CAMERA ON DEMAND
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: 'user',
              width: { ideal: 3840 },
              height: { ideal: 2160 }
            },
            audio: false
          });
          webcamFeed.srcObject = stream;
          webcamFeed.style.display = 'none'; // Render live filtered preview via canvasFeed
          await webcamFeed.play();
          hasLiveVideo = true;
        }
      } catch (err) {
        console.warn('Webcam permission not granted or device not found:', err);
      }

      // 2. TAKE FOUR SET PHOTOS SEQUENTIALLY
      try {
        for (let i = 0; i < frames.length; i++) {
          const frame = frames[i];
          if (!frame) continue;

          // Attach live video / canvas feed into the current active frame
          if (hasLiveVideo) {
            startLiveCanvasPreview(frame);
          }
          frame.classList.add('active-frame');

          // Countdown 3, 2, 1
          await runCountdown(frame);

          // Stop live preview right before flash
          if (hasLiveVideo) {
            stopLiveCanvasPreview();
          }

          // Flash effect
          triggerFlash(frame);

          // Capture un-stretched photo with selective color filter applied
          const photoData = captureCurrentFrame(hasLiveVideo, frame);
          capturedPhotos.push(photoData);

          // Render captured photo on the frame
          frame.style.backgroundImage = `url('${photoData}')`;
          frame.classList.add('has-photo');
          frame.classList.remove('active-frame');

          // Pause briefly between shots for pose adjustment
          if (i < frames.length - 1) {
            await wait(450);
          }
        }
      } finally {
        // 3. STOP CAMERA IMMEDIATELY AFTER 4TH PHOTO
        stopLiveCanvasPreview();

        if (stream) {
          stream.getTracks().forEach((track) => track.stop());
        }
        if (webcamFeed) {
          webcamFeed.srcObject = null;
          webcamFeed.style.display = 'none';
          if (webcamFeed.parentElement) {
            webcamFeed.parentElement.removeChild(webcamFeed);
          }
        }

        isCapturing = false;
        snapBtn.classList.remove('capturing');
      }
    });
  }

  function drawPlacedStickersToCanvas(targetCtx, stripRect) {
    if (!mainFilmstrip || !stripRect) return;
    const placedStickers = mainFilmstrip.querySelectorAll('.filmstrip-placed-sticker');
    placedStickers.forEach((stk) => {
      const sImg = stk.querySelector('.placed-sticker-img');
      if (!sImg) return;

      const stkRect = sImg.getBoundingClientRect();
      const destX = stkRect.left - stripRect.left;
      const destY = stkRect.top - stripRect.top;
      const destW = stkRect.width;
      const destH = stkRect.height;

      try {
        targetCtx.save();
        targetCtx.imageSmoothingEnabled = false; // preserve pixelated crispness
        targetCtx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        targetCtx.shadowBlur = 5;
        targetCtx.shadowOffsetX = 0;
        targetCtx.shadowOffsetY = 2;
        targetCtx.drawImage(sImg, destX, destY, destW, destH);
        targetCtx.restore();
      } catch (err) {
        console.warn('Could not draw sticker to canvas:', err);
      }
    });
  }

  // Helper to load an image asynchronously
  function loadImageAsync(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  // Trigger file download reliably across all browsers
  function exportCanvasDownload(stripCanvas) {
    const colorName = currentFrameColor?.color || 'cyan';
    const filename = `fili-photo-strip-${colorName}-${Date.now()}.png`;

    function triggerAnchor(url) {
      const link = document.createElement('a');
      link.download = filename;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        if (link.parentElement) {
          link.parentElement.removeChild(link);
        }
      }, 300);
    }

    try {
      const dataUrl = stripCanvas.toDataURL('image/png');
      triggerAnchor(dataUrl);
    } catch (err) {
      console.warn('toDataURL failed, attempting toBlob fallback:', err);
      stripCanvas.toBlob((blob) => {
        if (blob) {
          const blobUrl = URL.createObjectURL(blob);
          triggerAnchor(blobUrl);
          setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
        } else {
          alert('Gagal mendownload frame. Silakan coba kembali.');
        }
      }, 'image/png');
    }
  }

  // Helper to draw rounded rectangle path
  function roundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  // Helper to draw text with the portfolio's signature 3D cyan/purple retro text-shadow (--text-fx-light)
  function drawRetroText(ctx, text, x, y, fillStyle, glowColor, glowBlur, fontSizePx) {
    const offset = Math.max(1, fontSizePx * 0.03);
    // 1. Cyan top-left offset (-0.03em -0.03em 0 rgba(34, 230, 181, 0.6))
    ctx.save();
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(34, 230, 181, 0.6)';
    ctx.fillText(text, x - offset, y - offset);
    // 2. Purple bottom-right offset (0.03em 0.03em 0 rgba(157, 78, 221, 0.6))
    ctx.fillStyle = 'rgba(157, 78, 221, 0.6)';
    ctx.fillText(text, x + offset, y + offset);
    ctx.restore();

    // 3. Main text with neon glow
    ctx.save();
    ctx.fillStyle = fillStyle;
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = glowBlur;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  // Saved Photo Strip Notification Modal logic
  const photoSavedModal = document.getElementById('photo-saved-modal');
  const photoSavedBox = document.getElementById('photo-saved-box');
  const photoSavedCloseBtn = document.getElementById('photo-saved-close');
  const photoSavedPreviewImg = document.getElementById('photo-saved-preview-img');

  function openPhotoSavedModal(previewDataUrl) {
    if (!photoSavedModal || !photoSavedPreviewImg) return;
    const themeHex = currentFrameColor?.hex || '#00ffd5';
    const themeRgb = currentFrameColor?.rgb || '0, 255, 213';
    if (photoSavedBox) {
      photoSavedBox.style.setProperty('--saved-neon', themeHex);
      photoSavedBox.style.setProperty('--saved-neon-rgb', themeRgb);
    }
    photoSavedPreviewImg.src = previewDataUrl;
    photoSavedModal.classList.add('is-open');
    if (typeof photoSavedModal.show === 'function') {
      try {
        photoSavedModal.show();
      } catch (_) {
        photoSavedModal.setAttribute('open', '');
      }
    } else {
      photoSavedModal.setAttribute('open', '');
    }
  }

  function closePhotoSavedModal() {
    if (!photoSavedModal) return;
    if (!photoSavedModal.classList.contains('is-open') && !photoSavedModal.hasAttribute('open')) return;
    photoSavedModal.classList.remove('is-open');
    if (typeof photoSavedModal.close === 'function') {
      try {
        photoSavedModal.close();
      } catch (_) {
        photoSavedModal.removeAttribute('open');
      }
    } else {
      photoSavedModal.removeAttribute('open');
    }
    if (typeof playCosmicClick === 'function') {
      playCosmicClick();
    }
  }

  if (photoSavedCloseBtn) {
    photoSavedCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closePhotoSavedModal();
    });
  }

  if (photoSavedModal) {
    photoSavedModal.addEventListener('click', (e) => {
      if (e.target === photoSavedModal) {
        closePhotoSavedModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && photoSavedModal && (photoSavedModal.classList.contains('is-open') || photoSavedModal.hasAttribute('open'))) {
      closePhotoSavedModal();
    }
  });

  // Render #filmstrip-main (frames, custom label, sprocket holes, and placed stickers) onto an exact 1:1 canvas
  async function buildFilmstripCanvas() {
    if (!mainFilmstrip) return null;

    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (e) {}
    }

    const stripRect = mainFilmstrip.getBoundingClientRect();
    const stripStyle = window.getComputedStyle(mainFilmstrip);
    const W = Math.round(stripRect.width);
    const H = Math.round(stripRect.height);

    const themeHex = currentFrameColor?.hex || '#00ffd5';
    const themeRgb = currentFrameColor?.rgb || '0, 255, 213';
    const userLabel = customLabelInput?.value || '';

    const stripCanvas = document.createElement('canvas');
    const dpr = window.devicePixelRatio || 2;
    const minTargetWidth = W < 400 ? 2000 : 3840;
    const exportScale = Math.min(10, Math.max(dpr, 3.5, minTargetWidth / Math.max(1, W)));
    stripCanvas.width = Math.round(W * exportScale);
    stripCanvas.height = Math.round(H * exportScale);
    const sCtx = stripCanvas.getContext('2d');
    sCtx.setTransform(exportScale, 0, 0, exportScale, 0, 0);
    sCtx.imageSmoothingEnabled = true;
    sCtx.imageSmoothingQuality = 'high';

    const outerBorderW = parseFloat(stripStyle.borderTopWidth) || 3.5;
    const outerRadius = parseFloat(stripStyle.borderTopLeftRadius) || 4;

    // 1. Exact Outer Filmstrip Box (#filmstrip-main)
    sCtx.save();
    roundedRectPath(sCtx, 0, 0, W, H, outerRadius);
    sCtx.clip();

    const bgGrad = sCtx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#130b24');
    bgGrad.addColorStop(0.5, '#0e081c');
    bgGrad.addColorStop(1, '#110920');
    sCtx.fillStyle = bgGrad;
    sCtx.fillRect(0, 0, W, H);

    // Subtle inset neon glow
    sCtx.save();
    roundedRectPath(sCtx, 0, 0, W, H, outerRadius);
    sCtx.strokeStyle = `rgba(${themeRgb}, 0.22)`;
    sCtx.lineWidth = 6;
    sCtx.shadowColor = `rgba(${themeRgb}, 0.35)`;
    sCtx.shadowBlur = 18;
    sCtx.stroke();
    sCtx.restore();

    // 2. Top Header: Star Icon (✦) & Input Box (.filmstrip-label-input)
    const iconEl = mainFilmstrip.querySelector('.filmstrip-label-icon');
    if (iconEl) {
      const iconRect = iconEl.getBoundingClientRect();
      const iconStyle = window.getComputedStyle(iconEl);
      const iconFontPx = parseFloat(iconStyle.fontSize) || 17.6;
      const ix = iconRect.left - stripRect.left + iconRect.width / 2;
      const iy = iconRect.top - stripRect.top + iconRect.height / 2;
      sCtx.save();
      sCtx.font = `${iconStyle.fontWeight || '700'} ${iconStyle.fontSize || '1.1rem'} "Pixelify Sans", sans-serif`;
      sCtx.textAlign = 'center';
      sCtx.textBaseline = 'middle';
      drawRetroText(
        sCtx,
        iconEl.textContent.trim() || '✦',
        ix,
        iy,
        themeHex,
        `rgba(${themeRgb}, 0.85)`,
        10,
        iconFontPx
      );
      sCtx.restore();
    }

    if (customLabelInput) {
      const inputRect = customLabelInput.getBoundingClientRect();
      const inputStyle = window.getComputedStyle(customLabelInput);
      const inX = inputRect.left - stripRect.left;
      const inY = inputRect.top - stripRect.top;
      const inW = inputRect.width;
      const inH = inputRect.height;
      const inFontPx = parseFloat(inputStyle.fontSize) || 16;

      // Subtle label input box outline matching the on-screen photobooth bar
      sCtx.save();
      roundedRectPath(sCtx, inX, inY, inW, inH, 2);
      sCtx.fillStyle = 'rgba(7, 4, 16, 0.55)';
      sCtx.fill();
      sCtx.strokeStyle = `rgba(${themeRgb}, 0.32)`;
      sCtx.lineWidth = 1;
      sCtx.stroke();
      sCtx.restore();

      const displayLabel = userLabel.trim().length > 0 ? userLabel : 'type here...';
      const isPlaceholder = userLabel.trim().length === 0;

      sCtx.save();
      if ('letterSpacing' in sCtx) {
        sCtx.letterSpacing = inputStyle.letterSpacing || '0.08em';
      }
      sCtx.font = `700 ${inputStyle.fontSize || '16px'} "Pixelify Sans", "Apple Color Emoji", sans-serif`;
      sCtx.textAlign = 'left';
      sCtx.textBaseline = 'middle';
      const padLeft = parseFloat(inputStyle.paddingLeft) || 12;
      if (isPlaceholder) {
        sCtx.fillStyle = `rgba(${themeRgb}, 0.38)`;
        sCtx.fillText(displayLabel, inX + padLeft, inY + inH / 2 + 0.5);
      } else {
        drawRetroText(
          sCtx,
          displayLabel,
          inX + padLeft,
          inY + inH / 2 + 0.5,
          themeHex,
          `rgba(${themeRgb}, 0.65)`,
          8,
          inFontPx
        );
      }
      sCtx.restore();
    }

    // 3. The 4 Frame Windows (.filmstrip-frame) at exact DOM coordinates
    for (let idx = 0; idx < frames.length; idx++) {
      const frameEl = frames[idx];
      if (!frameEl) continue;
      const fRect = frameEl.getBoundingClientRect();
      const fStyle = window.getComputedStyle(frameEl);
      const fx = fRect.left - stripRect.left;
      const fy = fRect.top - stripRect.top;
      const fw = fRect.width;
      const fh = fRect.height;
      const fBorderW = parseFloat(fStyle.borderTopWidth) || 3;
      const fRadius = parseFloat(fStyle.borderTopLeftRadius) || 2;

      sCtx.save();
      roundedRectPath(sCtx, fx + fBorderW / 2, fy + fBorderW / 2, fw - fBorderW, fh - fBorderW, fRadius);
      sCtx.strokeStyle = themeHex;
      sCtx.lineWidth = fBorderW;
      sCtx.shadowColor = `rgba(${themeRgb}, 0.55)`;
      sCtx.shadowBlur = 10;
      sCtx.stroke();
      sCtx.restore();

      sCtx.save();
      roundedRectPath(sCtx, fx, fy, fw, fh, fRadius);
      sCtx.clip();

      sCtx.fillStyle = 'rgba(11, 7, 24, 0.65)';
      sCtx.fillRect(fx, fy, fw, fh);

      const photoData = capturedPhotos[idx];
      if (photoData) {
        const img = await loadImageAsync(photoData);
        if (img) {
          const imgAspect = img.width / img.height;
          const boxAspect = fw / fh;
          let sx = 0, sy = 0, sw = img.width, sh = img.height;
          if (imgAspect > boxAspect) {
            sw = img.height * boxAspect;
            sx = (img.width - sw) / 2;
          } else {
            sh = img.width / boxAspect;
            sy = (img.height - sh) / 2;
          }
          sCtx.drawImage(img, sx, sy, sw, sh, fx, fy, fw, fh);
        }
      } else {
        const placeholderEl = frameEl.querySelector('.frame-placeholder');
        const phStyle = placeholderEl ? window.getComputedStyle(placeholderEl) : null;
        const phFontSize = phStyle ? phStyle.fontSize : '28px';
        const phFontPx = parseFloat(phFontSize) || 28;
        sCtx.save();
        if ('letterSpacing' in sCtx && phStyle) {
          sCtx.letterSpacing = phStyle.letterSpacing || '0.1em';
        }
        sCtx.font = `700 ${phFontSize} "Pixelify Sans", sans-serif`;
        sCtx.textAlign = 'center';
        sCtx.textBaseline = 'middle';
        drawRetroText(
          sCtx,
          `0${idx + 1}`,
          fx + fw / 2,
          fy + fh / 2,
          `rgba(${themeRgb}, 0.88)`,
          'rgba(0, 255, 213, 0.4)',
          phFontPx * 0.3,
          phFontPx
        );
        sCtx.restore();
      }

      const vigGrad = sCtx.createRadialGradient(
        fx + fw / 2, fy + fh / 2, Math.min(fw, fh) * 0.25,
        fx + fw / 2, fy + fh / 2, Math.max(fw, fh) * 0.72
      );
      vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vigGrad.addColorStop(1, 'rgba(0, 0, 0, 0.55)');
      sCtx.fillStyle = vigGrad;
      sCtx.fillRect(fx, fy, fw, fh);

      sCtx.restore();

      sCtx.save();
      roundedRectPath(sCtx, fx + fBorderW / 2, fy + fBorderW / 2, fw - fBorderW, fh - fBorderW, fRadius);
      sCtx.strokeStyle = themeHex;
      sCtx.lineWidth = fBorderW;
      sCtx.stroke();
      sCtx.restore();
    }

    // 4. Bottom Sprocket Holes (.filmstrip-holes.bottom span) at exact DOM coordinates
    const holeEls = mainFilmstrip.querySelectorAll('.filmstrip-holes.bottom span');
    holeEls.forEach((holeEl) => {
      const hRect = holeEl.getBoundingClientRect();
      const hw = hRect.width;
      const hh = hRect.height;
      if (hw <= 0 || hh <= 0) return;

      const hStyle = window.getComputedStyle(holeEl);
      const hx = hRect.left - stripRect.left;
      const hy = hRect.top - stripRect.top;
      const hBorderW = parseFloat(hStyle.borderTopWidth) || 2.5;
      const hRadius = parseFloat(hStyle.borderTopLeftRadius) || 1;

      sCtx.save();
      roundedRectPath(sCtx, hx, hy, hw, hh, hRadius);
      sCtx.fillStyle = 'rgba(11, 7, 24, 0.65)';
      sCtx.fill();

      roundedRectPath(sCtx, hx + hBorderW / 2, hy + hBorderW / 2, hw - hBorderW, hh - hBorderW, hRadius);
      sCtx.strokeStyle = themeHex;
      sCtx.lineWidth = hBorderW;
      sCtx.shadowColor = `rgba(${themeRgb}, 0.55)`;
      sCtx.shadowBlur = 8;
      sCtx.stroke();
      sCtx.restore();
    });

    // Outer border of #filmstrip-main
    sCtx.save();
    roundedRectPath(
      sCtx,
      outerBorderW / 2,
      outerBorderW / 2,
      W - outerBorderW,
      H - outerBorderW,
      outerRadius
    );
    sCtx.strokeStyle = themeHex;
    sCtx.lineWidth = outerBorderW;
    sCtx.shadowColor = `rgba(${themeRgb}, 0.85)`;
    sCtx.shadowBlur = 16;
    sCtx.stroke();
    sCtx.restore();

    sCtx.restore(); // end outer clip

    // 5. Placed Stickers at exact DOM coordinates
    drawPlacedStickersToCanvas(sCtx, stripRect);

    return stripCanvas;
  }

  // Download film strip preserving the exact 1:1 on-screen size and design of #filmstrip-main, and show notification modal
  if (downloadStripBtn) {
    downloadStripBtn.addEventListener('click', async () => {
      if (typeof playCosmicDownload === 'function') {
        playCosmicDownload();
      }

      // Visual feedback on button click
      downloadStripBtn.style.transform = 'scale(0.92)';
      setTimeout(() => { downloadStripBtn.style.transform = ''; }, 180);

      const stripCanvas = await buildFilmstripCanvas();
      if (!stripCanvas) return;

      try {
        const previewUrl = stripCanvas.toDataURL('image/png');
        openPhotoSavedModal(previewUrl);
      } catch (_) {}

      exportCanvasDownload(stripCanvas);
    });
  }

  // 6. Contact Section: 3D Flip Card
  const contactFlipper = document.getElementById('contact-flipper');
  const contactFrontCard = document.getElementById('contact-front-card');
  const directEmailLink = document.getElementById('contact-direct-email');
  const messageForm = document.getElementById('contact-message-form');

  if (contactFrontCard && contactFlipper) {
    contactFrontCard.addEventListener('click', (e) => {
      // Don't flip if directly clicking email link or WhatsApp link/table
      if (e.target.closest('#contact-direct-email, #contact-whatsapp-link, .contact-whatsapp-panel, .contact-whatsapp-table-wrap')) return;
      contactFlipper.classList.add('flipped');
    });
  }

  // Click anywhere outside the message box to flip back
  const contactBack = contactFlipper?.querySelector('.contact-back');
  if (contactBack && contactFlipper) {
    contactBack.addEventListener('click', (e) => {
      // Don't flip back if clicking inside the message box or interactive elements
      if (e.target.closest('.retro-message-box')) return;
      contactFlipper.classList.remove('flipped');
    });
  }

  // Click outside flip card in contact section to flip back
  const contactSection = document.getElementById('contact');
  if (contactSection && contactFlipper) {
    contactSection.addEventListener('click', (e) => {
      if (!contactFlipper.classList.contains('flipped')) return;
      if (!e.target.closest('.contact-flip-wrapper')) {
        contactFlipper.classList.remove('flipped');
        playCosmicClick();
      }
    });
  }

  // Escape key to flip back
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactFlipper?.classList.contains('flipped')) {
      contactFlipper.classList.remove('flipped');
    }
  });

  if (messageForm) {
    messageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('msg-name').value;
      const email = document.getElementById('msg-email').value;
      const text = document.getElementById('msg-text').value;

      // Direct to mailto or alert confirmation
      const subject = encodeURIComponent(`Portfolio Message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${text}`);
      window.location.href = `mailto:Frifurareany@gmail.com?subject=${subject}&body=${body}`;

      setTimeout(() => {
        messageForm.reset();
        contactFlipper.classList.remove('flipped');
      }, 1000);
    });
  }

  // 6b. Floating CV Star Button & CV PDF / Request Modal
  const floatingCvBtn = document.getElementById('floating-cv-btn');
  const cvPopupModal = document.getElementById('cv-popup-modal');
  const cvPopupCloseBtn = document.getElementById('cv-popup-close');
  const cvRequestForm = document.getElementById('cv-request-form');
  const cvDestEmailInput = document.getElementById('cv-dest-email');

  function openCvPopupModal() {
    if (!cvPopupModal) return;
    if (typeof playCosmicClick === 'function') {
      playCosmicClick();
    }
    cvPopupModal.classList.add('is-open');
    if (typeof cvPopupModal.show === 'function') {
      try {
        cvPopupModal.show();
      } catch (_) {
        cvPopupModal.setAttribute('open', '');
      }
    } else {
      cvPopupModal.setAttribute('open', '');
    }
    document.body.classList.add('viewer-open');
  }

  function closeCvPopupModal() {
    if (!cvPopupModal) return;
    if (!cvPopupModal.classList.contains('is-open') && !cvPopupModal.hasAttribute('open')) return;
    cvPopupModal.classList.remove('is-open');
    if (typeof cvPopupModal.close === 'function') {
      try {
        cvPopupModal.close();
      } catch (_) {
        cvPopupModal.removeAttribute('open');
      }
    } else {
      cvPopupModal.removeAttribute('open');
    }
    if (!viewer || (!viewer.classList.contains('is-open') && !viewer.hasAttribute('open'))) {
      document.body.classList.remove('viewer-open');
    }
    if (typeof playCosmicClick === 'function') {
      playCosmicClick();
    }
  }

  if (floatingCvBtn) {
    floatingCvBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCvPopupModal();
    });
  }

  if (cvPopupCloseBtn) {
    cvPopupCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeCvPopupModal();
    });
  }

  if (cvPopupModal) {
    cvPopupModal.addEventListener('click', (e) => {
      if (e.target === cvPopupModal) {
        closeCvPopupModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cvPopupModal && (cvPopupModal.classList.contains('is-open') || cvPopupModal.hasAttribute('open'))) {
      closeCvPopupModal();
    }
  });

  if (cvRequestForm) {
    cvRequestForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (typeof playCosmicClick === 'function') {
        playCosmicClick();
      }
      const destEmail = cvDestEmailInput ? cvDestEmailInput.value.trim() : '';
      if (!destEmail) return;

      const submitBtn = document.getElementById('cv-send-request-btn');
      const submitSpan = submitBtn ? submitBtn.querySelector('span') : null;
      const originalBtnText = submitSpan ? submitSpan.textContent : 'Send Me CV';
      if (submitSpan) submitSpan.textContent = 'Sending...';
      if (submitBtn) submitBtn.disabled = true;

      let sentAutomatically = false;
      try {
        const res = await fetch('https://formsubmit.co/ajax/frifurareany@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: 'Request CV Filia - Graphic Design Portfolio',
            Permintaan: 'Request CV ke Filia',
            Alamat_Email_Tujuan: destEmail
          })
        });
        if (res.ok) {
          sentAutomatically = true;
        }
      } catch (_) {}

      if (!sentAutomatically) {
        const subject = encodeURIComponent(`Request CV Filia - Graphic Design Portfolio`);
        const body = encodeURIComponent(
          `Halo Filia,\n\nSaya ingin melakukan Request CV.\nMohon kirimkan CV Anda ke alamat email tujuan berikut:\n\nAlamat Email Tujuan: ${destEmail}\n\nTerima kasih!`
        );
        window.location.href = `mailto:frifurareany@gmail.com?subject=${subject}&body=${body}`;
      }

      if (submitSpan) submitSpan.textContent = 'Terkirim!';
      cvRequestForm.reset();

      setTimeout(() => {
        if (submitSpan) submitSpan.textContent = originalBtnText;
        if (submitBtn) submitBtn.disabled = false;
      }, 2200);
    });
  }

  const whatsappBackBtn = document.getElementById('contact-whatsapp-back-btn');
  const msgNameInput = document.getElementById('msg-name');
  const msgEmailInput = document.getElementById('msg-email');
  const msgTextInput = document.getElementById('msg-text');

  function buildWhatsAppUrl() {
    const name = msgNameInput ? msgNameInput.value.trim() : '';
    const email = msgEmailInput ? msgEmailInput.value.trim() : '';
    const text = msgTextInput ? msgTextInput.value.trim() : '';

    const lines = ['Halo Fili, saya ingin memesan jasa desain!'];
    if (name || email || text) {
      lines.push('');
      if (name) lines.push(`Nama: ${name}`);
      if (email) lines.push(`Email: ${email}`);
      if (text) lines.push(`Pesan: ${text}`);
    }

    const fullMessage = lines.join('\n');
    return `https://wa.me/628124809978?text=${encodeURIComponent(fullMessage)}`;
  }

  if (whatsappBackBtn) {
    [msgNameInput, msgEmailInput, msgTextInput].forEach((field) => {
      if (field) {
        field.addEventListener('input', () => {
          whatsappBackBtn.href = buildWhatsAppUrl();
        });
      }
    });

    whatsappBackBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      playCosmicClick();

      const targetUrl = buildWhatsAppUrl();
      whatsappBackBtn.href = targetUrl;
      window.open(targetUrl, '_blank', 'noopener,noreferrer');

      const hasInput = (msgNameInput && msgNameInput.value.trim()) ||
                       (msgEmailInput && msgEmailInput.value.trim()) ||
                       (msgTextInput && msgTextInput.value.trim());
      if (hasInput && messageForm) {
        setTimeout(() => {
          messageForm.reset();
          whatsappBackBtn.href = buildWhatsAppUrl();
          contactFlipper?.classList.remove('flipped');
        }, 1000);
      }
    });
  }

  // Focus inner input or textarea when clicking on the wrapper box
  document.querySelectorAll('.retro-input-wrapper').forEach((wrapper) => {
    wrapper.addEventListener('click', (e) => {
      const field = wrapper.querySelector('input, textarea');
      if (field && e.target !== field) {
        field.focus();
      }
    });
  });

  // 7. Smooth Circular Area Glow & Pixel 'C'/'c' Legibility Fix across all devices
  {
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const areaTextContainersSelector = [
      '.logo-text',
      '.nav-label',
      '#typewriter-subtitle',
      '#typewriter-title',
      '.hero-cta span',
      '.profile-name',
      '.profile-title',
      '.profile-subtitle',
      '.profile-period',
      '.profile-institution',
      '.profile-bio',
      '.profile-internship',
      '.tools-label',
      '.tool-badge > span',
      '.tool-tooltip-name',
      '.work-title',
      '.work-sub',
      '.work-desc',
      '.viewer-project-subtitle',
      '.viewer-project-title',
      '.viewer-project-lead',
      '.viewer-project-desc',
      '.viewer-scroll-hint-text',
      '.color-picker-label',
      '.frame-placeholder',
      '.filter-btn-label',
      '.download-btn-label',
      '.photo-saved-title',
      '.photo-saved-subtext',
      '.contact-heading',
      '.contact-subtext',
      '.contact-email-link',
      '.flip-hint',
      '.message-heading',
      '.retro-label',
      '.retro-submit-btn span',
      '.cv-star-text',
      '.cv-popup-tag',
      '.cv-request-title',
      '.cv-request-desc',
      '.cv-request-table th',
      '.cv-email-badge',
      '.cv-send-request-btn span'
    ].join(', ');

    const wrapCharsForAreaGlow = (rootEl) => {
      if (!rootEl) return;
      const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
      const textNodes = [];
      let current;
      while ((current = walker.nextNode())) {
        if (
          current.nodeValue &&
          current.nodeValue.trim().length > 0 &&
          !(current.parentElement && (current.parentElement.classList.contains('glow-char') || current.parentElement.classList.contains('clean-c-upper') || current.parentElement.classList.contains('clean-c-lower')))
        ) {
          textNodes.push(current);
        }
      }
      textNodes.forEach((node) => {
        const text = node.nodeValue;
        if (!isDesktopPointer) {
          if (!/[Cc]/.test(text)) return;
          const frag = document.createDocumentFragment();
          const parts = text.split(/([Cc])/);
          parts.forEach((part) => {
            if (!part) return;
            if (part === 'C' || part === 'c') {
              const span = document.createElement('span');
              span.className = part === 'C' ? 'clean-c-upper' : 'clean-c-lower';
              span.textContent = part;
              frag.appendChild(span);
            } else {
              frag.appendChild(document.createTextNode(part));
            }
          });
          node.parentNode.replaceChild(frag, node);
          return;
        }
        const frag = document.createDocumentFragment();
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (/\s/.test(ch)) {
            frag.appendChild(document.createTextNode(ch));
          } else {
            const span = document.createElement('span');
            span.className = ch === 'C' ? 'glow-char clean-c-upper' : (ch === 'c' ? 'glow-char clean-c-lower' : 'glow-char');
            span.textContent = ch;
            frag.appendChild(span);
          }
        }
        node.parentNode.replaceChild(frag, node);
      });
    };

    const refreshAreaTextGlow = (root = document) => {
      root.querySelectorAll(areaTextContainersSelector).forEach((el) => {
        if ((el.id === 'typewriter-subtitle' || el.id === 'typewriter-title') && !homeTypewriterFinished) {
          return;
        }
        wrapCharsForAreaGlow(el);
      });
    };

    window.__wrapElementForAreaGlow = wrapCharsForAreaGlow;
    window.__refreshAreaTextGlow = refreshAreaTextGlow;
    refreshAreaTextGlow(document);

    if (isDesktopPointer) {

    const GLOW_RADIUS = 96;
    let activeGlowSpans = new Set();
    let glowRafId = null;
    let lastMouseX = -9999;
    let lastMouseY = -9999;

    const updateGlobalTextAreaGlow = () => {
      glowRafId = null;
      const cx = lastMouseX;
      const cy = lastMouseY;
      const nextActiveSpans = new Set();

      const containers = document.querySelectorAll(areaTextContainersSelector);
      containers.forEach((el) => {
        const cRect = el.getBoundingClientRect();
        if (cRect.width === 0 || cRect.height === 0) return;
        if (
          cx < cRect.left - GLOW_RADIUS ||
          cx > cRect.right + GLOW_RADIUS ||
          cy < cRect.top - GLOW_RADIUS ||
          cy > cRect.bottom + GLOW_RADIUS
        ) {
          return;
        }

        if (!el.querySelector('.glow-char')) {
          if ((el.id === 'typewriter-subtitle' || el.id === 'typewriter-title') && !homeTypewriterFinished) {
            return;
          }
          wrapCharsForAreaGlow(el);
        }

        el.querySelectorAll('.glow-char').forEach((span) => {
          const r = span.getBoundingClientRect();
          const mx = (r.left + r.right) * 0.5;
          const my = (r.top + r.bottom) * 0.5;
          const dist = Math.hypot(cx - mx, cy - my);
          if (dist < GLOW_RADIUS) {
            const t = Math.pow(1 - dist / GLOW_RADIUS, 1.25);
            span.style.color = t > 0.35 ? '#e6fffb' : '#c2fff5';
            span.style.textShadow = `0 0 ${(7 * t).toFixed(1)}px rgba(255,255,255,${(0.78 * t).toFixed(2)}), 0 0 ${(16 * t).toFixed(1)}px rgba(0,255,213,${(0.75 * t).toFixed(2)})`;
            nextActiveSpans.add(span);
          }
        });
      });

      activeGlowSpans.forEach((span) => {
        if (!nextActiveSpans.has(span)) {
          span.style.color = '';
          span.style.textShadow = '';
        }
      });
      activeGlowSpans = nextActiveSpans;
    };

    window.addEventListener('mousemove', (e) => {
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      if (!glowRafId) {
        glowRafId = requestAnimationFrame(updateGlobalTextAreaGlow);
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      activeGlowSpans.forEach((span) => {
        span.style.color = '';
        span.style.textShadow = '';
      });
      activeGlowSpans.clear();
    });

    // Bounded shaped surfaces (only elements with their own visible border/shape, never transparent wrapper divs)
    const boundedSurfaceSelectors = [
      '.navbar .nav-link',
      '.hero-cta',
      '.work-thumb',
      '.filmstrip-frame',
      '.frame-color-picker',
      '.frame-stickers-picker',
      '.filter-btn',
      '.download-btn',
      '.retro-submit-btn'
    ].join(', ');

    document.querySelectorAll(boundedSurfaceSelectors).forEach((el) => {
      el.classList.add('has-area-glow');
      const spot = document.createElement('span');
      spot.className = 'cursor-area-glow-spot';
      spot.setAttribute('aria-hidden', 'true');
      el.appendChild(spot);

      el.addEventListener('mouseenter', () => {
        el.classList.add('is-cursor-inside');
      });

      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        spot.style.transform = `translate3d(${e.clientX - rect.left}px, ${e.clientY - rect.top}px, 0)`;
      }, { passive: true });

      el.addEventListener('mouseleave', () => {
        el.classList.remove('is-cursor-inside');
      });
    });

    // Tool badges: attach clipped inner glow spot so entire badge surface glows on hover without clipping the external tooltip
    document.querySelectorAll('.tool-badge').forEach((badge) => {
      const clip = document.createElement('span');
      clip.className = 'tool-badge-glow-clip has-area-glow';
      clip.setAttribute('aria-hidden', 'true');
      const spot = document.createElement('span');
      spot.className = 'cursor-area-glow-spot';
      clip.appendChild(spot);
      badge.insertBefore(clip, badge.firstChild);

      badge.addEventListener('mouseenter', () => {
        clip.classList.add('is-cursor-inside');
      });

      badge.addEventListener('mousemove', (e) => {
        const rect = badge.getBoundingClientRect();
        spot.style.transform = `translate3d(${e.clientX - rect.left}px, ${e.clientY - rect.top}px, 0)`;
      }, { passive: true });

      badge.addEventListener('mouseleave', () => {
        clip.classList.remove('is-cursor-inside');
      });
    });

    // Circular About photo sphere (.planet-photo-reflection is a single unclipped circle)
    if (aboutPhotoFrame) {
      const reflectionCircle = aboutPhotoFrame.querySelector('.planet-photo-reflection');
      if (reflectionCircle) {
        reflectionCircle.classList.add('has-area-glow');
        const spot = document.createElement('span');
        spot.className = 'cursor-area-glow-spot';
        spot.setAttribute('aria-hidden', 'true');
        reflectionCircle.appendChild(spot);

        aboutPhotoFrame.addEventListener('mouseenter', () => {
          reflectionCircle.classList.add('is-cursor-inside');
        });

        aboutPhotoFrame.addEventListener('mousemove', (e) => {
          const rect = aboutPhotoFrame.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }, { passive: true });

        aboutPhotoFrame.addEventListener('mouseleave', () => {
          reflectionCircle.classList.remove('is-cursor-inside');
        });
      }
    }
    }
  }
});

// Cosmic Pixel-Art Stickers (16x16 crispEdges SVG Data URLs — zero canvas tainting on file:// and all origins)
(function () {
  function svgToDataUrl(svgString) {
    return 'data:image/svg+xml;base64,' + window.btoa(svgString.trim());
  }

  // 1. Bintang (Pixel Star with cyan cosmic sparkles)
  const starSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="512" height="512" shape-rendering="crispEdges">
  <!-- Tiny cyan sparkle pixels -->
  <rect x="2" y="2" width="1" height="1" fill="#00ffd5"/>
  <rect x="13" y="3" width="1" height="1" fill="#00ffd5"/>
  <rect x="1" y="12" width="1" height="1" fill="#c084fc"/>
  <!-- Outer dark pixel outline -->
  <path fill="#0e081c" d="M7,1 h2 v2 h1 v2 h4 v2 h-1 v2 h-1 v2 h1 v3 h-2 v-1 h-2 v-1 h-2 v1 h-2 v1 h-2 v-3 h1 v-2 h-1 v-2 h-1 v-2 h4 v-2 h1 z"/>
  <!-- Golden yellow star body -->
  <path fill="#ffbe0b" d="M7,2 h2 v3 h4 v2 h-2 v2 h1 v3 h-2 v-1 h-4 v1 h-2 v-3 h1 v-2 h-2 v-2 h4 z"/>
  <!-- Bright warm highlight -->
  <path fill="#fde047" d="M7,2 h2 v2 h-2 z M4,5 h7 v1 h-7 z M6,6 h4 v3 h-4 z M5,9 h2 v2 h-2 z"/>
  <!-- White-gold core -->
  <rect x="7" y="6" width="2" height="2" fill="#ffffff"/>
  <!-- Deep amber bottom/right shading -->
  <path fill="#f59e0b" d="M11,6 h2 v1 h-2 z M10,8 h1 v1 h-1 z M10,10 h1 v2 h-1 z M6,10 h4 v1 h-4 z"/>
</svg>`;

  // 2. Bulan Sabit (Pixel Tilted Crescent Moon 🌙 on 24x24 pixel grid)
  const moonSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="512" height="512" shape-rendering="crispEdges">
  <!-- Tiny cosmic pixel stars in the hollow of the crescent -->
  <rect x="14" y="6" width="1" height="3" fill="#00ffd5"/>
  <rect x="13" y="7" width="3" height="1" fill="#00ffd5"/>
  <rect x="14" y="7" width="1" height="1" fill="#ffffff"/>
  <rect x="18" y="9" width="1" height="1" fill="#fde047"/>
  <!-- 1px Dark Pixel Outline around the entire crescent moon -->
  <path fill="#0e081c" d="
    M9,3 h3 v2 h-1 v2 h-1 v2 h-1 v3 h1 v2 h2 v1 h4 v-1 h2 v-2 h3 v3 h-1 v3 h-1 v1 h-2 v1 h-3 v1 h-5 v-1 h-3 v-1 h-1 v-1 h-1 v-2 h-1 v-2 h-1 v-5 h1 v-2 h1 v-2 h1 v-1 h2 z
  "/>
  <!-- Main Golden Crescent Body -->
  <path fill="#facc15" d="
    M9,4 h2 v1 h-4 v-1 h2 z
    M7,5 h3 v1 h-3 z
    M6,6 h3 v1 h-3 z
    M5,7 h3 v1 h-3 z
    M4,8 h4 v2 h-4 z
    M3,10 h5 v2 h-5 z
    M3,12 h6 v1 h-6 z
    M3,13 h7 v1 h-7 z M19,13 h1 v1 h-1 z
    M4,14 h7 v1 h-7 z M18,14 h2 v1 h-2 z
    M4,15 h10 v1 h-10 z M16,15 h3 v1 h-3 z
    M5,16 h14 v1 h-14 z
    M6,17 h12 v1 h-12 z
    M7,18 h10 v1 h-10 z
    M9,19 h6 v1 h-6 z
  "/>
  <!-- Bright Cream-Gold Highlight along the outer left & lower curve -->
  <path fill="#fef08a" d="
    M9,4 h1 v1 h-1 z
    M7,5 h2 v1 h-2 z
    M6,6 h2 v1 h-2 z
    M5,7 h2 v1 h-2 z
    M4,8 h2 v2 h-2 z
    M3,10 h3 v3 h-3 z
    M4,13 h3 v2 h-3 z
    M5,15 h3 v2 h-3 z
    M7,17 h4 v1 h-4 z
    M19,13 h1 v1 h-1 z
  "/>
  <path fill="#ffffff" d="
    M5,8 h1 v2 h-1 z
    M4,10 h1 v3 h-1 z
    M5,13 h1 v2 h-1 z
  "/>
  <!-- Warm Amber Shading along inner concave curve & bottom rim -->
  <path fill="#eab308" d="
    M9,5 h1 v1 h-1 z
    M8,6 h1 v2 h-1 z
    M7,8 h1 v4 h-1 z
    M8,12 h1 v1 h-1 z
    M9,13 h1 v1 h-1 z
    M10,14 h1 v1 h-1 z
    M11,15 h8 v1 h-8 z
    M14,16 h5 v1 h-5 z
    M11,18 h6 v1 h-6 z
    M9,19 h6 v1 h-6 z
  "/>
</svg>`;

  // 3. Planet Saturnus (Pixel Ringed Planet in cosmic purple & aurora cyan)
  const saturnSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="512" height="512" shape-rendering="crispEdges">
  <!-- Dark outline for planet & ring -->
  <path fill="#0e081c" d="M6,2 h4 v1 h2 v1 h2 v3 h-1 v1 h-1 v2 h-1 v2 h-1 v1 h-4 v-1 h-2 v1 h-3 v-3 h1 v-1 h1 v-2 h1 v-2 h1 z"/>
  <!-- Back ring tips -->
  <path fill="#00b4d8" d="M12,4 h2 v2 h-2 z M2,10 h2 v2 h-2 z"/>
  <!-- Planet sphere base (Cosmic Purple) -->
  <path fill="#9333ea" d="M6,3 h4 v1 h1 v1 h1 v5 h-1 v1 h-1 v1 h-4 v-1 h-1 v-1 h-1 v-5 h1 v-1 h1 z"/>
  <!-- Planet upper highlight & atmospheric band -->
  <path fill="#c084fc" d="M6,3 h3 v1 h2 v1 h-6 v-1 h1 z M4,6 h6 v1 h-6 z"/>
  <rect x="6" y="4" width="2" height="1" fill="#f3e8ff"/>
  <!-- Planet shadow bottom-right -->
  <path fill="#6b21a8" d="M6,10 h5 v1 h-1 v1 h-4 z M10,8 h2 v2 h-2 z"/>
  <!-- Front diagonal aurora cyan ring sweeping across planet -->
  <path fill="#00ffd5" d="M13,5 h1 v1 h-2 v1 h-2 v1 h-2 v1 h-2 v1 h-2 v1 h-2 v-1 h2 v-1 h2 v-1 h2 v-1 h2 v-1 h2 v-1 h1 z"/>
  <path fill="#b8fff3" d="M9,7 h2 v1 h-2 z M6,8 h3 v1 h-3 z"/>
</svg>`;

  // 4. Aurora (Pixel Northern Lights curtains with stars)
  const auroraSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="512" height="512" shape-rendering="crispEdges">
  <!-- Tiny stars -->
  <rect x="2" y="2" width="1" height="1" fill="#ffffff"/>
  <rect x="13" y="2" width="1" height="1" fill="#fde047"/>
  <rect x="3" y="13" width="1" height="1" fill="#00ffd5"/>
  <!-- Dark backdrop outline -->
  <path fill="#0e081c" d="M4,1 h3 v1 h2 v1 h3 v1 h2 v7 h-1 v2 h-3 v1 h-3 v-1 h-3 v-1 h-2 v-7 h1 v-2 h1 z"/>
  <!-- Top magenta-violet aurora tips -->
  <path fill="#c026d3" d="M5,2 h2 v2 h-2 z M7,3 h2 v2 h-2 z M10,4 h2 v2 h-2 z M3,4 h2 v2 h-2 z"/>
  <path fill="#a855f7" d="M5,4 h2 v2 h-2 z M7,5 h3 v2 h-3 z M10,6 h3 v2 h-3 z M3,6 h2 v2 h-2 z"/>
  <!-- Middle electric blue-cyan aurora wave -->
  <path fill="#00b4d8" d="M3,8 h2 v2 h-2 z M5,6 h2 v3 h-2 z M7,7 h3 v3 h-3 z M10,8 h3 v2 h-3 z"/>
  <!-- Lower bright aurora cyan & emerald ribbon -->
  <path fill="#00ffd5" d="M3,10 h2 v1 h-2 z M5,9 h2 v2 h-2 z M7,10 h3 v2 h-3 z M10,10 h3 v2 h-3 z"/>
  <path fill="#b8fff3" d="M5,11 h2 v1 h-2 z M7,12 h3 v1 h-3 z M10,12 h2 v1 h-2 z"/>
</svg>`;

  // 5. Meteor (Pixel Falling Star / Shooting Meteor 🌠 on 24x24 pixel grid)
  const meteorSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="512" height="512" shape-rendering="crispEdges">
  <!-- Detached trailing pixel sparks at top-left -->
  <rect x="2" y="2" width="1" height="1" fill="#00ffd5"/>
  <rect x="6" y="1" width="1" height="1" fill="#fde047"/>
  <rect x="1" y="6" width="1" height="1" fill="#e879f9"/>
  <rect x="3" y="4" width="1" height="1" fill="#ffffff"/>

  <!-- 1px Dark Pixel Outline for Tail & Falling Star Head -->
  <path fill="#0e081c" d="
    M5,2 h3 v1 h2 v1 h2 v1 h2 v2 h2 v2 h1 v-1 h2 v2 h1 v2 h3 v2 h-1 v2 h-1 v1 h1 v3 h-3 v-1 h-2 v-1 h-1 v1 h-2 v1 h-3 v-3 h1 v-2 h-2 v-1 h-2 v-1 h-2 v-2 h-2 v-1 h-2 v-1 h-2 v-3 h2 v-1 h-1 v-2 h2 z
  "/>

  <!-- Upper Tail Streak (Cosmic Violet-Magenta) -->
  <path fill="#a855f7" d="M6,3 h2 v1 h2 v1 h2 v1 h-2 v-1 h-2 v-1 h-2 z"/>
  <path fill="#e879f9" d="M12,6 h2 v2 h2 v2 h-2 v-2 h-2 z"/>

  <!-- Center Main Tail Streak (Aurora Cyan -> Bright Mint) -->
  <path fill="#00b4d8" d="M4,5 h2 v1 h2 v1 h-2 v-1 h-2 z"/>
  <path fill="#00ffd5" d="M8,7 h2 v1 h2 v2 h2 v2 h-3 v-2 h-2 v-1 h-1 z"/>
  <path fill="#b8fff3" d="M13,11 h2 v2 h-2 z"/>

  <!-- Lower Tail Streak (Warm Amber -> Gold) -->
  <path fill="#f59e0b" d="M3,8 h2 v1 h2 v1 h2 v1 h-2 v-1 h-2 v-1 h-2 z"/>
  <path fill="#facc15" d="M9,11 h2 v1 h2 v2 h-2 v-1 h-2 z"/>

  <!-- Falling Star Head at Bottom-Right (Golden 5-Point Star) -->
  <path fill="#f59e0b" d="
    M17,10 h1 v2 h1 v2 h3 v1 h-2 v2 h1 v3 h-2 v-1 h-2 v-1 h-1 v1 h-2 v1 h-2 v-3 h1 v-2 h-2 v-1 h3 v-2 h1 v-2 z
  "/>
  <path fill="#fde047" d="
    M17,11 h1 v2 h1 v1 h2 v1 h-2 v2 h1 v2 h-2 v-1 h-2 v1 h-2 v-2 h1 v-2 h-2 v-1 h2 v-1 h1 v-2 z
  "/>
  <!-- White-Hot Glowing Core of the Falling Star -->
  <path fill="#ffffff" d="
    M16,14 h3 v2 h-3 z
    M17,13 h1 v4 h-1 z
  "/>
</svg>`;

  window.STICKER_DATA_URLS = {
    star: svgToDataUrl(starSvg),
    moon: svgToDataUrl(moonSvg),
    saturn: svgToDataUrl(saturnSvg),
    aurora: svgToDataUrl(auroraSvg),
    meteor: svgToDataUrl(meteorSvg)
  };

  // Sync button preview images on DOM ready
  const syncStickerPreviewImages = () => {
    document.querySelectorAll('.filmstrip-emoji-btn[data-sticker]').forEach((btn) => {
      const key = btn.getAttribute('data-sticker');
      const url = key && window.STICKER_DATA_URLS[key];
      if (!url) return;
      btn.setAttribute('data-sticker-src', url);
      const img = btn.querySelector('.filmstrip-emoji-img');
      if (img) {
        img.src = url;
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncStickerPreviewImages);
  } else {
    syncStickerPreviewImages();
  }
})();
