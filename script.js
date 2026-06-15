/* ==========================================================================
   GOLDEN BARBERSHOP - PREMIUM INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  /* --------------------------------------------------------------------------
     1. STICKY NAVBAR & BACK-TO-TOP TRIGGER
     -------------------------------------------------------------------------- */
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('shrink');
    } else {
      navbar.classList.remove('shrink');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case page loads scrolled down

  /* --------------------------------------------------------------------------
     2. MOBILE MENU INTERACTIVE DRAWER
     -------------------------------------------------------------------------- */
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  navToggle.addEventListener('click', toggleMenu);

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') && 
        !navMenu.contains(e.target) && 
        !navToggle.contains(e.target)) {
      toggleMenu();
    }
  });

  /* --------------------------------------------------------------------------
     3. ACTIVE SECTION HIGHLIGHT ON SCROLL
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const activeScrollSpy = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100; // Offset for sticky header
      const sectionId = current.getAttribute('id');
      const element = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
      
      if (element) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          element.classList.add('active');
        } else {
          element.classList.remove('active');
        }
      }
    });
  };
  window.addEventListener('scroll', activeScrollSpy);
  activeScrollSpy();

  /* --------------------------------------------------------------------------
     4. SCROLL REVEAL (INTERSECTION OBSERVER)
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once revealed, we don't need to observe it anymore
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null, // viewport
    threshold: 0.15, // 15% element is visible
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* --------------------------------------------------------------------------
     5. ANIMATED STATS COUNTER
     -------------------------------------------------------------------------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  
  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const isFloat = el.getAttribute('data-float') === 'true';
    const duration = 2000; // 2 seconds
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;
    
    const count = () => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const current = easeProgress * target;
      
      if (isFloat) {
        el.innerText = current.toFixed(1);
      } else {
        el.innerText = Math.floor(current).toLocaleString('id-ID');
      }
      
      if (frame < totalFrames) {
        requestAnimationFrame(count);
      } else {
        // Ensure final target value is exact
        el.innerText = isFloat ? target.toFixed(1) : target.toLocaleString('id-ID');
        // Append suffix if exists
        const suffix = el.getAttribute('data-suffix') || '';
        el.innerText += suffix;
      }
    };
    
    count();
  };

  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target); // Trigger animation once
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(num => statsObserver.observe(num));

  /* --------------------------------------------------------------------------
     6. PORTFOLIO GALLERY LIGHTBOX POPUP
     -------------------------------------------------------------------------- */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const lightboxCategory = lightbox.querySelector('.lightbox-category');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  const lightboxPrev = lightbox.querySelector('.lightbox-prev');
  const lightboxNext = lightbox.querySelector('.lightbox-next');
  
  let currentGalleryIndex = 0;
  const galleryData = [];

  // Parse gallery items to array for navigation
  galleryItems.forEach((item, index) => {
    const img = item.querySelector('.gallery-img');
    const title = item.querySelector('.gallery-overlay h3').innerText;
    const cat = item.querySelector('.gallery-overlay p').innerText;
    
    galleryData.push({
      src: img.src || img.getAttribute('data-src'),
      title: title,
      category: cat
    });

    item.addEventListener('click', (e) => {
      e.preventDefault();
      currentGalleryIndex = index;
      openLightbox();
    });
  });

  const openLightbox = () => {
    updateLightboxContent();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  const updateLightboxContent = () => {
    const data = galleryData[currentGalleryIndex];
    lightboxImg.src = data.src;
    lightboxCaption.innerText = data.title;
    lightboxCategory.innerText = data.category;
  };

  const showNextImage = () => {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryData.length;
    updateLightboxContent();
  };

  const showPrevImage = () => {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryData.length) % galleryData.length;
    updateLightboxContent();
  };

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxNext.addEventListener('click', showNextImage);
  lightboxPrev.addEventListener('click', showPrevImage);

  // Close lightbox on clicking backdrop shadow
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });

  /* --------------------------------------------------------------------------
     7. TESTIMONIAL SLIDER (VANILLA TOUCH-SUPPORTED)
     -------------------------------------------------------------------------- */
  const sliderTrack = document.querySelector('.testimonial-track');
  const sliderItems = document.querySelectorAll('.testimonial-item');
  const dotsContainer = document.querySelector('.testimonial-dots');
  
  if (sliderTrack && sliderItems.length > 0) {
    let currentSlide = 0;
    let autoPlayInterval;
    
    // Create dots dynamically
    sliderItems.forEach((_, index) => {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetAutoPlay();
      });
      dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('.dot');
    
    const goToSlide = (index) => {
      currentSlide = index;
      sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
      });
    };
    
    const nextSlide = () => {
      const next = (currentSlide + 1) % sliderItems.length;
      goToSlide(next);
    };
    
    const startAutoPlay = () => {
      autoPlayInterval = setInterval(nextSlide, 5000); // 5 seconds auto play
    };
    
    const resetAutoPlay = () => {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    };
    
    startAutoPlay();

    // Swipe support for touch screens
    let startX = 0;
    let endX = 0;
    
    sliderTrack.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    
    sliderTrack.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      const threshold = 50; // min swipe distance
      if (startX - endX > threshold) {
        // swipe left -> next slide
        const next = (currentSlide + 1) % sliderItems.length;
        goToSlide(next);
        resetAutoPlay();
      } else if (endX - startX > threshold) {
        // swipe right -> prev slide
        const prev = (currentSlide - 1 + sliderItems.length) % sliderItems.length;
        goToSlide(prev);
        resetAutoPlay();
      }
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     8. FAQ ACCORDION ACCESSIBILITY
     -------------------------------------------------------------------------- */
  const faqHeaders = document.querySelectorAll('.faq-header');
  
  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const faqItem = header.parentElement;
      const faqBody = faqItem.querySelector('.faq-body');
      const isActive = faqItem.classList.contains('active');
      
      // Close all other FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
          item.querySelector('.faq-body').style.maxHeight = null;
          item.querySelector('.faq-header').setAttribute('aria-expanded', 'false');
        }
      });
      
      // Toggle current item
      faqItem.classList.toggle('active');
      header.setAttribute('aria-expanded', !isActive);
      
      if (!isActive) {
        faqBody.style.maxHeight = faqBody.scrollHeight + "px";
      } else {
        faqBody.style.maxHeight = null;
      }
    });
  });

  /* --------------------------------------------------------------------------
     9. BOOKING FORM WHATSAPP INTEGRATION
     -------------------------------------------------------------------------- */
  const bookingForm = document.getElementById('bookingForm');
  const waPhoneNumber = '6283101216941'; // Standard international format without '+' or spaces

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('bookingName').value.trim();
      const phone = document.getElementById('bookingPhone').value.trim();
      const service = document.getElementById('bookingService').value;
      const date = document.getElementById('bookingDate').value;
      const time = document.getElementById('bookingTime').value;
      
      if (!name || !phone || !service || !date || !time) {
        alert('Mohon lengkapi semua kolom formulir booking.');
        return;
      }

      // Format Date to indonesian readable format (YYYY-MM-DD -> DD/MM/YYYY)
      const dateParts = date.split('-');
      const formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

      // Build Message String
      const message = `Halo Golden Barbershop, saya ingin melakukan booking layanan haircut:\n\n` +
                      `👑 *DATA BOOKING CLIENT* 👑\n` +
                      `👤 Nama : ${name}\n` +
                      `📞 No. HP : ${phone}\n` +
                      `💈 Layanan : ${service}\n` +
                      `📅 Tanggal : ${formattedDate}\n` +
                      `⏰ Jam : ${time} WIB\n\n` +
                      `Mohon konfirmasi ketersediaan jadwal. Terima kasih!`;

      // URL Encode message
      const encodedMessage = encodeURIComponent(message);
      
      // Redirect to WhatsApp web/app
      const waURL = `https://wa.me/${waPhoneNumber}?text=${encodedMessage}`;
      window.open(waURL, '_blank');
      
      // Optional: reset form
      bookingForm.reset();
    });
  }

  /* --------------------------------------------------------------------------
     10. CONTACT FORM (FALLBACK ACTION TO WHATSAPP)
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const message = document.getElementById('contactMessage').value.trim();
      
      if (!name || !email || !subject || !message) {
        alert('Mohon isi semua kolom pesan.');
        return;
      }
      
      const waMessage = `Halo Golden Barbershop, ada pesan kontak masuk:\n\n` +
                        `✉️ *PESAN KONTAK* ✉️\n` +
                        `👤 Pengirim : ${name}\n` +
                        `📧 Email : ${email}\n` +
                        `🏷️ Subjek : ${subject}\n` +
                        `💬 Isi Pesan :\n"${message}"`;
                        
      const encodedWaMsg = encodeURIComponent(waMessage);
      const waURL = `https://wa.me/${waPhoneNumber}?text=${encodedWaMsg}`;
      window.open(waURL, '_blank');
      
      contactForm.reset();
    });
  }

  /* --------------------------------------------------------------------------
     11. DYNAMIC BOOKING PREFILL FROM SERVICES
     -------------------------------------------------------------------------- */
  // Auto fill service selection when clicking "Booking" in pricing section
  const bookingButtons = document.querySelectorAll('.pricing-btn');
  const serviceDropdown = document.getElementById('bookingService');

  bookingButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const packageName = btn.getAttribute('data-package');
      if (packageName && serviceDropdown) {
        // Select package in dropdown
        for (let i = 0; i < serviceDropdown.options.length; i++) {
          if (serviceDropdown.options[i].value.toLowerCase().includes(packageName.toLowerCase())) {
            serviceDropdown.selectedIndex = i;
            break;
          }
        }
      }
    });
  });

});
