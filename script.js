// Scroll reveal: smooth staggered entrance for each section
const revealBlocks = [...document.querySelectorAll('.reveal')];
revealBlocks.forEach((block, index) => {
  const order = Number(block.dataset.revealOrder || index);
  block.style.setProperty('--reveal-delay', `${Math.min(order * 70, 420)}ms`);
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.2,
    rootMargin: '0px 0px -8% 0px',
  }
);

revealBlocks.forEach((block) => {
  if (!block.classList.contains('is-visible')) {
    revealObserver.observe(block);
  }
});

// Highlight current section in the sticky nav while scrolling
const sectionIds = ['home', 'story', 'messages', 'little-things', 'memories', 'promises', 'music'];
const navLinks = [...document.querySelectorAll('.nav-links a')];
const sectionElements = sectionIds
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const currentId = entry.target.id;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${currentId}`;
        if (isActive) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    });
  },
  {
    threshold: 0.4,
    rootMargin: '-25% 0px -45% 0px',
  }
);

sectionElements.forEach((section) => sectionObserver.observe(section));

// Tap to reveal hidden notes with smooth open/close
const revealButtons = [...document.querySelectorAll('.reveal-btn')];
revealButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('data-reveal-target');
    if (!targetId) return;

    const note = document.getElementById(targetId);
    if (!note) return;

    const isOpen = note.classList.toggle('is-open');
    note.setAttribute('aria-hidden', String(!isOpen));
    button.setAttribute('aria-expanded', String(isOpen));
    button.textContent = isOpen ? 'Tap to hide' : 'Tap to reveal';
  });
});

// User-activated background music controls (no autoplay)
const music = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
const musicStatus = document.getElementById('music-status');
const volumeSlider = document.getElementById('volume-slider');

if (music && musicToggle && musicStatus && volumeSlider) {
  music.volume = Number(volumeSlider.value) / 100;

  volumeSlider.addEventListener('input', () => {
    music.volume = Number(volumeSlider.value) / 100;
  });

  musicToggle.addEventListener('click', async () => {
    if (music.paused) {
      try {
        await music.play();
        musicToggle.textContent = 'Pause Music';
        musicToggle.setAttribute('aria-pressed', 'true');
        musicStatus.textContent = 'Playing';
      } catch (error) {
        musicStatus.textContent = 'Unable to play audio on this device right now.';
      }
      return;
    }

    music.pause();
    musicToggle.textContent = 'Play Music';
    musicToggle.setAttribute('aria-pressed', 'false');
    musicStatus.textContent = 'Paused';
  });

  music.addEventListener('ended', () => {
    musicToggle.textContent = 'Play Music';
    musicToggle.setAttribute('aria-pressed', 'false');
    musicStatus.textContent = 'Paused';
  });
}

// Lightweight scroll-driven parallax variable for the hero glow
let ticking = false;
const handleScroll = () => {
  if (ticking) return;
  ticking = true;

  requestAnimationFrame(() => {
    document.documentElement.style.setProperty('--scroll-shift', `${window.scrollY}px`);
    ticking = false;
  });
};

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();
