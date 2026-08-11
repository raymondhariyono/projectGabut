// Main interactions for the 2-page anniversary site (Invitation & Memories)

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. Real Audio Player & Music Toggle Handling (Dream - Suzy & Baekhyun)
     ========================================================================== */
  const bgAudio = document.getElementById('bgAudio');
  const musicToggle = document.getElementById('musicToggle');
  const ourSongPlayBtn = document.getElementById('ourSongPlayBtn');
  const playTrackBtns = document.querySelectorAll('.play-track-btn');
  const acceptBtn = document.getElementById('acceptBtn');
  const MUSIC_PREF_KEY = 'anniversary-music-preference';

  // Function to update UI play states across buttons
  const updateAudioUI = (isPlaying) => {
    if (musicToggle) {
      if (isPlaying) {
        musicToggle.classList.add('is-playing');
      } else {
        musicToggle.classList.remove('is-playing');
      }
    }

    if (ourSongPlayBtn) {
      const icon = ourSongPlayBtn.querySelector('i');
      const textSpan = ourSongPlayBtn.querySelector('.play-btn-text');
      if (isPlaying) {
        if (icon) icon.className = 'fa-solid fa-pause';
        if (textSpan) textSpan.textContent = 'Pause';
      } else {
        if (icon) icon.className = 'fa-solid fa-play';
        if (textSpan) textSpan.textContent = 'Play';
      }
    }

    playTrackBtns.forEach((btn) => {
      const icon = btn.querySelector('i');
      if (icon) {
        if (isPlaying) {
          icon.className = 'fa-solid fa-pause';
        } else {
          icon.className = 'fa-solid fa-play';
        }
      }
    });
  };

  const playAudio = () => {
    if (!bgAudio) return;
    bgAudio.play().then(() => {
      localStorage.setItem(MUSIC_PREF_KEY, 'true');
      updateAudioUI(true);
    }).catch(() => {
      // Browsers may block autoplay until user interacts
      updateAudioUI(false);
    });
  };

  const pauseAudio = () => {
    if (!bgAudio) return;
    bgAudio.pause();
    localStorage.setItem(MUSIC_PREF_KEY, 'false');
    updateAudioUI(false);
  };

  const toggleAudio = () => {
    if (!bgAudio) return;
    if (bgAudio.paused) {
      playAudio();
    } else {
      pauseAudio();
    }
  };

  // Click handler on "Accept Invitation" button to set preference & trigger play
  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem(MUSIC_PREF_KEY, 'true');
      playAudio();
    });
  }

  // Check URL param ?play=1 or localStorage preference to autoplay on Memories page
  const urlParams = new URLSearchParams(window.location.search);
  const shouldAutoPlay = urlParams.get('play') === '1' || localStorage.getItem(MUSIC_PREF_KEY) === 'true';
  if (shouldAutoPlay && bgAudio) {
    // Attempt play immediately, or on first touch/click if browser blocks autoplay
    playAudio();
    const enableAudioOnUserInteraction = () => {
      if (bgAudio.paused) {
        playAudio();
      }
      document.removeEventListener('click', enableAudioOnUserInteraction);
      document.removeEventListener('touchstart', enableAudioOnUserInteraction);
    };
    document.addEventListener('click', enableAudioOnUserInteraction, { once: true });
    document.addEventListener('touchstart', enableAudioOnUserInteraction, { once: true });
  }

  // Floating music toggle click listener
  if (musicToggle) {
    musicToggle.addEventListener('click', toggleAudio);
  }

  // "Our Song" featured Play button click listener
  if (ourSongPlayBtn) {
    ourSongPlayBtn.addEventListener('click', toggleAudio);
  }

  // Playlist item track button listeners
  playTrackBtns.forEach((btn) => {
    btn.addEventListener('click', toggleAudio);
  });

  // Keep UI synced with audio events
  if (bgAudio) {
    bgAudio.addEventListener('play', () => updateAudioUI(true));
    bgAudio.addEventListener('pause', () => updateAudioUI(false));
    bgAudio.addEventListener('ended', () => updateAudioUI(false));
  }

  /* ==========================================================================
     2. Countdown Timer (Invitation Page)
     ========================================================================== */
  const countdownTargets = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]')
  };

  if (countdownTargets.days && countdownTargets.hours && countdownTargets.minutes && countdownTargets.seconds) {
    const targetDate = new Date('2026-08-12T13:00:00');

    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate - now;
      const safeDifference = Math.max(difference, 0);

      const days = Math.floor(safeDifference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((safeDifference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((safeDifference / (1000 * 60)) % 60);
      const seconds = Math.floor((safeDifference / 1000) % 60);

      countdownTargets.days.textContent = String(days).padStart(2, '0');
      countdownTargets.hours.textContent = String(hours).padStart(2, '0');
      countdownTargets.minutes.textContent = String(minutes).padStart(2, '0');
      countdownTargets.seconds.textContent = String(seconds).padStart(2, '0');
    };

    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  /* ==========================================================================
     3. Scroll Reveal Animation
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index * 90, 450)}ms`;
      revealObserver.observe(element);
    });
  }

  /* ==========================================================================
     4. Animated Statistics Counters & Dynamic "Days Together" Calculation
     ========================================================================== */
  // Calculate dynamic days together starting Day 1 on 12 August 2023
  const daysTogetherEl = document.getElementById('daysTogetherStat');
  if (daysTogetherEl) {
    const startDate = new Date('2023-08-12T00:00:00');
    const now = new Date();
    const diffTime = now.getTime() - startDate.getTime();
    const calculatedDays = Math.max(Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1, 1);
    daysTogetherEl.dataset.value = calculatedDays;
  }

  const statNumbers = document.querySelectorAll('.stat-card strong[data-value]');
  if (statNumbers.length) {
    const animateCounter = (element) => {
      const target = Number(element.dataset.value) || 0;
      const suffix = element.dataset.suffix || '';
      const duration = 1600;
      let start = null;

      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const currentNum = Math.floor(progress * target);
        element.textContent = currentNum.toLocaleString() + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    statNumbers.forEach((num) => statsObserver.observe(num));
  }

  /* ==========================================================================
     5. Modals & Lightbox Handling (Timeline & Gallery)
     ========================================================================== */
  const overlay = document.getElementById('overlay');
  const modal = document.getElementById('timelineModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalNext = document.getElementById('modalNext');
  const modalPrev = document.getElementById('modalPrev');

  let modalIndex = 0;
  let modalItems = [];

  const showModal = () => {
    if (!modal || !overlay) return;
    overlay.classList.remove('hidden');
    overlay.classList.add('show');
    modal.classList.remove('hidden');
    setTimeout(() => modal.classList.add('show'), 10);
    if (modalClose) modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || !overlay) return;
    modal.classList.remove('show');
    overlay.classList.remove('show');
    setTimeout(() => {
      modal.classList.add('hidden');
      overlay.classList.add('hidden');
      if (modalBody) modalBody.innerHTML = '';
    }, 240);
  };

  const showModalContent = () => {
    if (!modalBody) return;
    modalBody.innerHTML = '';
    if (modalItems.length === 0) {
      modalBody.textContent = 'No photos yet.';
      return;
    }
    const img = document.createElement('img');
    img.src = modalItems[modalIndex];
    img.alt = `Memory image ${modalIndex + 1}`;
    modalBody.appendChild(img);
  };

  if (modal && modalClose && overlay) {
    modalClose.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
      if (modal && !modal.classList.contains('hidden')) closeModal();
    });

    if (modalNext) {
      modalNext.addEventListener('click', () => {
        if (!modalItems.length) return;
        modalIndex = (modalIndex + 1) % modalItems.length;
        showModalContent();
      });
    }

    if (modalPrev) {
      modalPrev.addEventListener('click', () => {
        if (!modalItems.length) return;
        modalIndex = (modalIndex - 1 + modalItems.length) % modalItems.length;
        showModalContent();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
        closeModal();
      }
      if (e.key === 'ArrowRight' && modal && !modal.classList.contains('hidden') && modalNext) {
        modalNext.click();
      }
      if (e.key === 'ArrowLeft' && modal && !modal.classList.contains('hidden') && modalPrev) {
        modalPrev.click();
      }
    });
  }

  // Timeline Card Triggers
  const timelineCards = document.querySelectorAll('.timeline-card');
  timelineCards.forEach((card) => {
    const openTimelineModal = () => {
      const title = card.dataset.title || '';
      const date = card.dataset.date || '';
      const description = card.dataset.description || '';
      const images = (card.dataset.images || '').split(',').map((src) => src.trim()).filter(Boolean);

      modalItems = images;
      modalIndex = 0;
      if (modalBody) {
        modalBody.innerHTML = '';
        const header = document.createElement('div');
        header.innerHTML = `<p class="eyebrow">${date}</p><h3>${title}</h3><p>${description}</p>`;
        modalBody.appendChild(header);

        if (modalItems.length) {
          const img = document.createElement('img');
          img.src = modalItems[0];
          img.alt = title || 'Memory image';
          img.style.marginTop = '1rem';
          modalBody.appendChild(img);
        }
      }
      showModal();
    };

    card.addEventListener('click', openTimelineModal);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') openTimelineModal();
    });
  });

  // Gallery Card Triggers
  const galleryCards = document.querySelectorAll('.gallery-card');
  galleryCards.forEach((card, index) => {
    const img = card.querySelector('img');
    const openGalleryModal = () => {
      if (!img) return;
      modalItems = Array.from(document.querySelectorAll('.gallery-card img')).map((i) => i.src);
      modalIndex = index;
      if (modalBody) {
        modalBody.innerHTML = '';
        const caption = card.querySelector('figcaption')?.textContent || '';
        const header = document.createElement('div');
        if (caption) {
          header.innerHTML = `<h3>${caption}</h3>`;
          modalBody.appendChild(header);
        }
        showModalContent();
      }
      showModal();
    };

    card.addEventListener('click', openGalleryModal);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') openGalleryModal();
    });
  });

  /* ==========================================================================
     6. Video Preview Lightbox
     ========================================================================== */
  const videoPreview = document.querySelector('.video-preview');
  const videoLightbox = document.getElementById('videoLightbox');
  const videoLightboxClose = document.getElementById('videoLightboxClose');
  const videoLightboxPlayer = document.getElementById('videoLightboxPlayer');

  if (videoPreview && videoLightbox && videoLightboxPlayer) {
    const openVideoLightbox = () => {
      videoLightbox.classList.remove('hidden');
      setTimeout(() => videoLightbox.classList.add('open'), 10);
      const source = videoLightboxPlayer.querySelector('source');
      if (source && source.getAttribute('src')) {
        videoLightboxPlayer.load();
        videoLightboxPlayer.play().catch(() => {});
      }
    };

    const closeVideoLightbox = () => {
      videoLightbox.classList.remove('open');
      setTimeout(() => videoLightbox.classList.add('hidden'), 240);
      videoLightboxPlayer.pause();
    };

    videoPreview.addEventListener('click', openVideoLightbox);
    videoPreview.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') openVideoLightbox();
    });

    if (videoLightboxClose) {
      videoLightboxClose.addEventListener('click', closeVideoLightbox);
    }
    videoLightbox.addEventListener('click', (event) => {
      if (event.target === videoLightbox) {
        closeVideoLightbox();
      }
    });
  }

  /* ==========================================================================
     7. Back to Top Button (Memories Page)
     ========================================================================== */
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});
