// Main interactions for the anniversary site
// - Invitation accept transition
// - Timeline + modal handling
// - Gallery lightbox
// - Video play

document.addEventListener('DOMContentLoaded', () => {
  const acceptBtn = document.getElementById('acceptBtn');
  const invitation = document.getElementById('invitation');
  const memories = document.getElementById('memories');
  const overlay = document.getElementById('overlay');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalNext = document.getElementById('modalNext');
  const modalPrev = document.getElementById('modalPrev');
  const backBtn = document.getElementById('backBtn');
  const videoThumb = document.getElementById('videoThumb');
  const mainVideo = document.getElementById('mainVideo');

  // Sample placeholders for timeline and gallery (user will replace content later)
  const timelineData = [
    {date:'2018-05-12',title:'First Date',desc:'A beautiful first evening together',photos:['assets/images/gallery-1.svg','assets/images/gallery-2.svg']},
    {date:'2019-09-30',title:'Trip',desc:'The time we explored together',photos:['assets/images/gallery-2.svg','assets/images/gallery-3.svg']},
    {date:'2021-02-14',title:'Promise',desc:'A quiet promise shared',photos:['assets/images/hero-portrait.svg']}
  ];

  const galleryData = ['assets/images/gallery-1.svg','assets/images/gallery-2.svg','assets/images/gallery-3.svg','assets/images/hero-portrait.svg'];

  // build timeline items
  const timelineList = document.getElementById('timelineList');
  timelineData.forEach((t,i)=>{
    const el = document.createElement('div');
    el.className = 'timeline-item';
    el.tabIndex = 0;
    el.dataset.index = i;
    el.innerHTML = `<div class="meta">${t.date}</div><h4>${t.title}</h4><p>${t.desc}</p>`;
    el.addEventListener('click', ()=> openEventModal(i));
    el.addEventListener('keydown', (e)=>{ if(e.key==='Enter') openEventModal(i); });
    timelineList.appendChild(el);
  });

  // build gallery
  const galleryGrid = document.getElementById('galleryGrid');
  galleryData.forEach((src, i)=>{
    const item = document.createElement('div');
    item.className = 'grid-item';
    item.innerHTML = `<img src="${src}" alt="photo ${i+1}"><div class="caption">Photo ${i+1}</div>`;
    item.addEventListener('click', ()=> openGallery(i));
    galleryGrid.appendChild(item);
  });

  // Invitation accept flow
  acceptBtn.addEventListener('click', () => {
    // emotional transition: gentle overlay, fade out invitation, fade in memories
    overlay.classList.remove('hidden');
    overlay.classList.add('show');
    invitation.classList.add('fade-out');
    setTimeout(()=>{
      invitation.classList.add('hidden');
      memories.classList.remove('hidden');
      memories.classList.add('fade-in');
      overlay.classList.remove('show');
      overlay.classList.add('hidden');
      // focus first memory section for accessibility
      document.getElementById('hero').scrollIntoView({behavior:'smooth'});
    },900);
  });

  // Back to invitation
  backBtn.addEventListener('click', ()=>{
    // smooth reverse transition
    overlay.classList.remove('hidden');
    overlay.classList.add('show');
    memories.classList.add('fade-out');
    setTimeout(()=>{
      memories.classList.add('hidden');
      memories.classList.remove('fade-out');
      invitation.classList.remove('hidden');
      invitation.classList.remove('fade-out');
      invitation.classList.add('fade-in');
      overlay.classList.remove('show');
      overlay.classList.add('hidden');
      invitation.scrollIntoView({behavior:'smooth'});
    },700);
  });

  // modal handling
  let modalIndex = 0;
  let modalItems = [];
  function openEventModal(i){
    modalItems = timelineData[i].photos || [];
    modalIndex = 0;
    showModalContent();
    showModal();
  }

  function openGallery(i){
    modalItems = galleryData.slice();
    modalIndex = i;
    showModalContent();
    showModal();
  }

  function showModalContent(){
    modalBody.innerHTML = '';
    if(modalItems.length===0){
      modalBody.textContent = 'No photos yet.';
      return;
    }
    const img = document.createElement('img');
    img.src = modalItems[modalIndex];
    img.alt = `image ${modalIndex+1}`;
    modalBody.appendChild(img);
  }

  function showModal(){
    overlay.classList.remove('hidden');
    overlay.classList.add('show');
    modal.classList.remove('hidden');
    setTimeout(()=>modal.classList.add('show'),10);
    // trap focus minimally
    modalClose.focus();
  }

  function closeModal(){
    modal.classList.remove('show');
    overlay.classList.remove('show');
    setTimeout(()=>{
      modal.classList.add('hidden');
      overlay.classList.add('hidden');
      modalBody.innerHTML = '';
    },240);
  }

  modalNext.addEventListener('click', ()=>{
    modalIndex = (modalIndex+1) % Math.max(1,modalItems.length);
    showModalContent();
  });
  modalPrev.addEventListener('click', ()=>{
    modalIndex = (modalIndex-1+modalItems.length) % Math.max(1,modalItems.length);
    showModalContent();
  });
  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e)=>{ if(!modal.classList.contains('hidden')) closeModal(); });

  document.addEventListener('keydown', (e)=>{
    if(e.key==='Escape'){
      if(!modal.classList.contains('hidden')) closeModal();
    }
    if(e.key==='ArrowRight' && !modal.classList.contains('hidden')) modalNext.click();
    if(e.key==='ArrowLeft' && !modal.classList.contains('hidden')) modalPrev.click();
  });

  // video
  videoThumb.addEventListener('click', ()=>{
    videoThumb.classList.add('hidden');
    mainVideo.classList.remove('hidden');
    // if a source exists, attempt to play; otherwise leave paused for user
    const src = mainVideo.querySelector('source').getAttribute('src');
    if(src) mainVideo.play().catch(()=>{});
  });
  videoThumb.addEventListener('keydown', (e)=>{ if(e.key==='Enter') videoThumb.click(); });

});
const loadingScreen = document.getElementById('loadingScreen');

if (loadingScreen) {
  window.addEventListener('load', () => {
    window.setTimeout(() => {
      loadingScreen.classList.add('hidden');
    }, 1200);
  });
}

const revealElements = document.querySelectorAll('.reveal');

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
  element.style.transitionDelay = `${Math.min(index * 110, 500)}ms`;
  revealObserver.observe(element);
});

const envelope = document.getElementById('envelope');
const letterPanel = document.getElementById('letterPanel');

if (envelope && letterPanel) {
  envelope.addEventListener('click', () => {
    envelope.classList.toggle('is-open');
    letterPanel.classList.toggle('visible');
  });
}

const countdownTargets = {
  days: document.querySelector('[data-unit="days"]'),
  hours: document.querySelector('[data-unit="hours"]'),
  minutes: document.querySelector('[data-unit="minutes"]'),
  seconds: document.querySelector('[data-unit="seconds"]')
};

if (countdownTargets.days && countdownTargets.hours && countdownTargets.minutes && countdownTargets.seconds) {
  const targetDate = new Date('2027-02-14T00:00:00');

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

const galleryImages = document.querySelectorAll('.gallery-card img');
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<button type="button" aria-label="Close preview"><i class="fa-solid fa-xmark"></i></button><img alt="Expanded memory" />';
document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector('img');
const closeButton = lightbox.querySelector('button');

const closeLightbox = () => {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
};

galleryImages.forEach((image) => {
  image.addEventListener('click', () => {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

closeButton.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

const musicToggle = document.getElementById('musicToggle');
const MUSIC_PREF_KEY = 'music-preference';
let audioContext = null;
let masterGain = null;
let oscillators = [];

const createAudioContext = () => {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      return null;
    }
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.03;
    masterGain.connect(audioContext.destination);
  }

  return audioContext;
};

const startMusic = () => {
  const context = createAudioContext();
  if (!context) {
    return;
  }

  if (context.state === 'suspended') {
    context.resume();
  }

  if (oscillators.length) {
    return;
  }

  const frequencies = [220, 277.18, 329.63, 392];
  frequencies.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = index % 2 === 0 ? 'sine' : 'triangle';
    oscillator.frequency.value = frequency;
    gain.gain.value = index === 0 ? 0.032 : 0.018;
    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start();
    oscillators.push({ oscillator, gain });
  });
};

const stopMusic = () => {
  oscillators.forEach(({ oscillator }) => {
    try {
      oscillator.stop();
    } catch (error) {
      // Ignore already stopped nodes.
    }
  });
  oscillators = [];

  if (audioContext && audioContext.state !== 'closed') {
    audioContext.suspend();
  }
};

if (musicToggle) {
  const rememberedPreference = localStorage.getItem(MUSIC_PREF_KEY);
  if (rememberedPreference === 'true') {
    musicToggle.classList.add('is-playing');
  }

  musicToggle.addEventListener('click', () => {
    const shouldPlay = !musicToggle.classList.contains('is-playing');

    if (shouldPlay) {
      startMusic();
      musicToggle.classList.add('is-playing');
      localStorage.setItem(MUSIC_PREF_KEY, 'true');
    } else {
      stopMusic();
      musicToggle.classList.remove('is-playing');
      localStorage.setItem(MUSIC_PREF_KEY, 'false');
    }
  });
}
