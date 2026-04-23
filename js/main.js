/* ===== AKYRA TRAVEL – MAIN JS ===== */

document.addEventListener('DOMContentLoaded', () => {

  // ===================== NAVBAR =====================
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll → add "scrolled" class
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // Mobile toggle
  navToggle?.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle?.classList.remove('active');
      navMenu?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Active nav highlight based on scroll
  const sections = document.querySelectorAll('section[id]');
  const highlightNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + height);
      }
    });
  };
  window.addEventListener('scroll', highlightNav);

  // ===================== SCROLL ANIMATIONS =====================
  const animateElements = document.querySelectorAll('.animate');
  const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animateElements.forEach(el => observer.observe(el));

  // ===================== HERO PARTICLES =====================
  const particlesContainer = document.querySelector('.hero-particles');
  if (particlesContainer) {
    for (let i = 0; i < 30; i++) {
      const span = document.createElement('span');
      span.style.left = Math.random() * 100 + '%';
      span.style.top = Math.random() * 100 + '%';
      span.style.width = (Math.random() * 4 + 1) + 'px';
      span.style.height = span.style.width;
      span.style.animationDuration = (Math.random() * 6 + 4) + 's';
      span.style.animationDelay = (Math.random() * 4) + 's';
      span.style.opacity = Math.random() * 0.6 + 0.2;
      particlesContainer.appendChild(span);
    }
  }

  // ===================== COUNTER ANIMATION =====================
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 2000;
        const startTime = performance.now();

        const animate = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
          const current = Math.floor(eased * target);
          el.textContent = current.toLocaleString('id-ID') + suffix;
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // ===================== PROMO SLIDER =====================
  const promoSlider = document.querySelector('.promo-slider');
  const promoLeft = document.getElementById('promo-prev');
  const promoRight = document.getElementById('promo-next');

  promoLeft?.addEventListener('click', () => {
    promoSlider.scrollBy({ left: -370, behavior: 'smooth' });
  });
  promoRight?.addEventListener('click', () => {
    promoSlider.scrollBy({ left: 370, behavior: 'smooth' });
  });

  // ===================== VIDEO SLIDER =====================
  const videoContainer = document.querySelector('.video-container');
  const videoPrev = document.getElementById('video-prev');
  const videoNext = document.getElementById('video-next');

  videoPrev?.addEventListener('click', () => {
    videoContainer.scrollBy({ left: -590, behavior: 'smooth' });
  });
  videoNext?.addEventListener('click', () => {
    videoContainer.scrollBy({ left: 590, behavior: 'smooth' });
  });

  // Auto-slide video
  let videoAutoSlide;
  const startVideoSlide = () => {
    videoAutoSlide = setInterval(() => {
      if (videoContainer) {
        const max = videoContainer.scrollWidth - videoContainer.clientWidth;
        if (videoContainer.scrollLeft >= max - 10) {
          videoContainer.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          videoContainer.scrollBy({ left: 590, behavior: 'smooth' });
        }
      }
    }, 5000);
  };

  if (videoContainer) {
    startVideoSlide();
    videoContainer.addEventListener('mouseenter', () => clearInterval(videoAutoSlide));
    videoContainer.addEventListener('mouseleave', () => startVideoSlide());
  }

  // ===================== GALERI LIGHTBOX =====================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');
  const galeriItems = document.querySelectorAll('.galeri-item');
  let currentIndex = 0;

  const galeriImages = Array.from(galeriItems).map(item =>
    item.querySelector('img')?.src
  ).filter(Boolean);

  const showLightbox = (index) => {
    currentIndex = index;
    if (lightboxImg && galeriImages[index]) {
      lightboxImg.src = galeriImages[index];
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };
  const closeLightbox = () => {
    lightbox?.classList.remove('active');
    document.body.style.overflow = '';
  };

  galeriItems.forEach((item, i) => {
    item.addEventListener('click', () => showLightbox(i));
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  lightboxPrev?.addEventListener('click', (e) => {
    e.stopPropagation();
    const newIndex = (currentIndex - 1 + galeriImages.length) % galeriImages.length;
    showLightbox(newIndex);
  });
  lightboxNext?.addEventListener('click', (e) => {
    e.stopPropagation();
    const newIndex = (currentIndex + 1) % galeriImages.length;
    showLightbox(newIndex);
  });

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev?.click();
    if (e.key === 'ArrowRight') lightboxNext?.click();
  });

  // ===================== BOOKING FORM → WHATSAPP =====================
  const bookingForm = document.getElementById('booking-form');
  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const nama = document.getElementById('field-nama')?.value || '';
    const wa = document.getElementById('field-wa')?.value || '';
    const paket = document.getElementById('field-paket')?.value || '';
    const tanggal = document.getElementById('field-tanggal')?.value || '';
    const catatan = document.getElementById('field-catatan')?.value || '';

    const message = encodeURIComponent(
      `Assalamualaikum, saya ingin booking Umrah.\n\n` +
      `📌 *Nama:* ${nama}\n` +
      `📱 *No. WA:* ${wa}\n` +
      `📦 *Paket:* ${paket}\n` +
      `📅 *Tanggal:* ${tanggal}\n` +
      `📝 *Catatan:* ${catatan || '-'}\n\n` +
      `Mohon informasi lebih lanjut. Jazakallahu khairan.`
    );

    const waNumber = '6281234567890'; // Ganti dengan nomor WA bisnis
    window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank');
  });

  // ===================== SMOOTH SCROLL =====================
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-h')) || 72;
        const top = target.offsetTop - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
