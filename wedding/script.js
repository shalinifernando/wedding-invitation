// SMOOTH SCROLL FUNCTION
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// WHATSAPP RSVP FUNCTION
function sendRSVP() {
  const name = document.getElementById('name').value.trim();
  const status = document.getElementById('status').value;

  if (!name) {
    alert('Please enter your name');
    return;
  }

  // 👉 PUT YOUR WHATSAPP NUMBER HERE (Sri Lanka format example)
  const phoneNumber = "+94767856776"; // <-- change this

  const message =
`🎊 Wedding RSVP

Name: ${name}
Status: ${status}

Event: Alexander & Victoria's Wedding
Date: September 12th, 2026`;

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, '_blank');
}

// PLAY FEATURED VIDEO
function playFeaturedVideo() {
  const video = document.getElementById('featuredTrailer');
  const overlay = document.querySelector('.play-button-overlay');
  if (video) {
    video.play();
    if (overlay) overlay.style.display = 'none';
  }
}

// VIDEO MODAL FUNCTIONS
function openVideoModal(videoSrc, title, desc) {
  const modal = document.getElementById('videoModal');
  const modalVideo = document.getElementById('modalVideo');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  
  modalVideo.src = videoSrc;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modal.classList.add('active');
  modalVideo.play();
}

function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  const modalVideo = document.getElementById('modalVideo');
  modal.classList.remove('active');
  modalVideo.pause();
  modalVideo.src = '';
}

// PHOTO MODAL FUNCTIONS
function openPhotoModal(photoSrc) {
  const modal = document.getElementById('photoModal');
  const modalPhoto = document.getElementById('modalPhoto');
  modalPhoto.src = photoSrc;
  modal.classList.add('active');
}

function closePhotoModal() {
  const modal = document.getElementById('photoModal');
  modal.classList.remove('active');
}

// GALLERY ITEM EVENT HANDLERS
document.addEventListener('DOMContentLoaded', () => {
  // Handle gallery item clicks
  document.querySelectorAll('.gallery-item').forEach(item => {
    // Hover video playback
    const video = item.querySelector('video');
    if (video) {
      item.addEventListener('mouseenter', () => {
        video.play();
      });
      item.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
      });
    }

    // Click handler
    item.addEventListener('click', () => {
      const type = item.dataset.type;
      if (type === 'video') {
        openVideoModal(item.dataset.video, item.dataset.title, item.dataset.desc);
      } else if (type === 'photo') {
        openPhotoModal(item.dataset.photo);
      }
    });
  });

  // Handle photo gallery clicks
  document.querySelectorAll('.photo-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        openPhotoModal(img.src);
      }
    });
  });

  // Featured video ended handler
  const featuredVideo = document.getElementById('featuredTrailer');
  if (featuredVideo) {
    featuredVideo.addEventListener('ended', () => {
      const overlay = document.querySelector('.play-button-overlay');
      if (overlay) overlay.style.display = 'flex';
    });
  }
});

// CLOSE MODALS WITH ESCAPE KEY
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeVideoModal();
    closePhotoModal();
  }
});

// CLOSE MODAL WHEN CLICKING OUTSIDE
document.getElementById('videoModal')?.addEventListener('click', (e) => {
  if (e.target === document.getElementById('videoModal')) {
    closeVideoModal();
  }
});

document.getElementById('photoModal')?.addEventListener('click', (e) => {
  if (e.target === document.getElementById('photoModal')) {
    closePhotoModal();
  }
});

// SPARKLE ANIMATION
const canvas = document.getElementById('sparkleCanvas');
let ctx = canvas?.getContext('2d');
let sparks = [];

function resizeCanvas() {
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
}

function createSparkle(x, y) {
  return {
    x: x,
    y: y,
    size: Math.random() * 3 + 1,
    alpha: 1,
    life: 1,
    speedX: (Math.random() - 0.5) * 1.5,
    speedY: (Math.random() - 0.5) * 1.5 - 1
  };
}

function addRandomSparkle() {
  if (canvas && Math.random() > 0.95) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    sparks.push(createSparkle(x, y));
  }
}

function animateSparkles() {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  for (let i = 0; i < sparks.length; i++) {
    const s = sparks[i];
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 215, 0, ${s.alpha})`;
    ctx.fill();
    
    s.x += s.speedX;
    s.y += s.speedY;
    s.life -= 0.02;
    s.alpha = s.life;
    
    if (s.life <= 0 || s.y < 0 || s.x < 0 || s.x > canvas.width) {
      sparks.splice(i, 1);
      i--;
    }
  }
  
  addRandomSparkle();
  requestAnimationFrame(animateSparkles);
}

// INITIALIZE SPARKLES
window.addEventListener('resize', () => {
  resizeCanvas();
});

document.addEventListener('mousemove', (e) => {
  for (let i = 0; i < 2; i++) {
    sparks.push(createSparkle(e.clientX + (Math.random() - 0.5) * 15, e.clientY + (Math.random() - 0.5) * 15));
  }
});

resizeCanvas();
animateSparkles();

// HERO VIDEO ERROR HANDLER
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  heroVideo.addEventListener('error', function() {
    console.log('Hero video not found - using gradient background');
  });
  if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('SW registered'))
      .catch(err => console.log('SW failed', err));
  });
}
let isMusicPlaying = false;
const music = document.getElementById("bgMusic");
const musicIcon = document.getElementById("musicIcon");
const musicToggle = document.querySelector(".music-toggle");

function toggleMusic() {
  if (!isMusicPlaying) {
    music.play().catch(err => console.log("Autoplay blocked:", err));
    musicIcon.classList.remove("fa-music");
    musicIcon.classList.add("fa-pause");
    musicToggle.classList.add("active");
    isMusicPlaying = true;
  } else {
    music.pause();
    musicIcon.classList.remove("fa-pause");
    musicIcon.classList.add("fa-music");
    musicToggle.classList.remove("active");
    isMusicPlaying = false;
  }
}document.addEventListener("click", function initMusicOnce() {
  music.volume = 0.5; // soft volume
  document.removeEventListener("click", initMusicOnce);
});
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  if (scrollY > 200 && !isMusicPlaying) {
    toggleMusic();
  }
});
}