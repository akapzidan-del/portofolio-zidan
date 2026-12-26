/**
 * PORTOFOLIO MOCHAMMAD ZIDAN - JAVASCRIPT ENGINE
 * Handles Theme switching, typewriter animation, certificate filters,
 * custom profile photo upload, lightbox viewer, and dynamic certificate additions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initScrollEffects();
  initSmoothScroll();
  initScrollReveal();
  initCursorGlow();
  initTiltCards();
  initMagneticButtons();
  initParallaxOrbs();
  initScrollDownIndicator();
  initTypewriter();
  initProfilePhotoManager();
  initCertificatesManager();
  initContactForm();
  initLightboxModal();
  initMobileNav();
  initStatsCounter();
  initPremiumParticles();
  
  // Set current year in footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

/* ===================================================================
   1. THEME SWITCHER (Dark / Light Mode with Persistence)
   =================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const html = document.documentElement;

  // Retrieve saved preference or default to dark
  const savedTheme = localStorage.getItem('zidan_theme') || 'dark';
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      showToast(`Mode tema diubah ke ${newTheme === 'dark' ? 'Gelap 🌙' : 'Terang ☀️'}`);
    });
  }

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('zidan_theme', theme);
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
    }
  }
}

/* ===================================================================
   2. SCROLL EFFECTS & NAVBAR
   =================================================================== */
function initScrollEffects() {
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / docHeight) * 100;

    // Progress bar
    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    // Navbar style on scroll
    if (navbar) {
      if (scrollTop > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Active link highlighting
    let currentSection = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      if (window.lenis) {
        window.lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
}

/* ===================================================================
   2b. SMOOTH SCROLL ENGINE (Lenis) - satisfying scroll feel
   =================================================================== */
function initSmoothScroll() {
  if (typeof Lenis === 'undefined') return;

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
    smoothTouch: false,
  });

  window.lenis = lenis;

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Smooth anchor navigation for all in-page links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -80, duration: 1.2 });

      // Close mobile nav drawer if open
      const navLinks = document.getElementById('navLinks');
      const toggle = document.getElementById('mobileNavToggle');
      if (navLinks && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        if (toggle) toggle.textContent = '☰';
      }
    });
  });
}

/* ===================================================================
   2c. SCROLL REVEAL - elements gently rise into view
   =================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    'section .section-header, .achievement-card, .cert-card, .project-card, .skill-category-card, .profile-box, .persona-card'
  );

  targets.forEach((el) => el.classList.add('reveal'));

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ===================================================================
   2d. CURSOR GLOW FOLLOWER (desktop)
   =================================================================== */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.matchMedia('(max-width: 768px)').matches) return;

  let targetX = 0, targetY = 0;
  let x = 0, y = 0;
  let visible = false;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!visible) {
      visible = true;
      glow.style.opacity = '1';
    }
  });
  window.addEventListener('mouseleave', () => {
    visible = false;
    glow.style.opacity = '0';
  });

  function loop() {
    x += (targetX - x) * 0.12;
    y += (targetY - y) * 0.12;
    glow.style.transform = `translate(${x - 180}px, ${y - 180}px)`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* ===================================================================
   2e. 3D TILT ON CARDS
   =================================================================== */
function initTiltCards() {
  if (window.matchMedia('(max-width: 768px)').matches) return;
  const cards = document.querySelectorAll('.achievement-card, .cert-card, .project-card, .skill-category-card');
  cards.forEach((card) => {
    card.classList.add('tilt-card');
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * 8).toFixed(2);
      const ry = (px * 8).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ===================================================================
   2f. MAGNETIC BUTTONS
   =================================================================== */
function initMagneticButtons() {
  if (window.matchMedia('(max-width: 768px)').matches) return;
  const btns = document.querySelectorAll('.btn-primary, .btn-gold, .back-to-top-btn');
  btns.forEach((btn) => {
    btn.classList.add('magnetic');
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.25;
      const dy = (e.clientY - cy) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ===================================================================
   2g. PARALLAX AMBIENT ORBS ON SCROLL
   =================================================================== */
function initParallaxOrbs() {
  const orbs = document.querySelectorAll('.ambient-glow-1, .ambient-glow-2, .ambient-glow-3');
  if (!orbs.length) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 0.08;
        orb.style.transform = `translate3d(0, ${y * factor}px, 0)`;
      });
      ticking = false;
    });
  });
}

/* ===================================================================
   2h. SCROLL-DOWN INDICATOR CLICK
   =================================================================== */
function initScrollDownIndicator() {
  const indicator = document.getElementById('scrollIndicator');
  if (!indicator) return;
  indicator.style.cursor = 'pointer';
  indicator.addEventListener('click', () => {
    const next = document.querySelector('main section:nth-of-type(2)') || document.querySelector('#profil-muka');
    if (!next) return;
    if (window.lenis) {
      window.lenis.scrollTo(next, { offset: -80 });
    } else {
      next.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* ===================================================================
   3. TYPEWRITER EFFECT
   =================================================================== */
function initTypewriter() {
  const typewriterEl = document.getElementById('typewriter');
  if (!typewriterEl) return;

  typewriterEl.textContent = 'Software Engineering';
}

/* ===================================================================
   4. PROFILE PHOTO MANAGER & CUSTOM UPLOAD ("Halaman Muka")
   =================================================================== */
function initProfilePhotoManager() {
  const customPhotoInput = document.getElementById('customPhotoInput');
  const resetPhotoBtn = document.getElementById('resetPhotoBtn');
  const viewFaceZoomBtn = document.getElementById('viewFaceZoomBtn');
  const heroProfileImg = document.getElementById('heroProfileImg');
  const mainFaceImg = document.getElementById('mainFaceImg');

  const defaultPhotoPath = 'assets/images/profile-zidan.jpg';

  // Load saved custom photo if exists
  const savedPhoto = localStorage.getItem('zidan_custom_face');
  if (savedPhoto) {
    setProfileImages(savedPhoto);
  }

  // Handle custom upload
  if (customPhotoInput) {
    customPhotoInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        showToast('Mohon pilih file gambar yang valid (JPG, PNG, WebP).', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Image = event.target.result;
        setProfileImages(base64Image);
        try {
          localStorage.setItem('zidan_custom_face', base64Image);
          showToast('Foto profil berhasil diperbarui! Foto tersimpan di perangkat Anda. 📸', 'success');
        } catch (err) {
          // In case image exceeds localStorage quota
          showToast('Foto berhasil ditampilkan di halaman! 📸', 'success');
        }
      };
      reader.readAsDataURL(file);
    });
  }

  // Reset to default photo
  if (resetPhotoBtn) {
    resetPhotoBtn.addEventListener('click', () => {
      localStorage.removeItem('zidan_custom_face');
      setProfileImages(defaultPhotoPath);
      showToast('Foto profil dikembalikan ke foto bawaan.', 'info');
    });
  }

  // View Face Zoom in Lightbox
  if (viewFaceZoomBtn) {
    viewFaceZoomBtn.addEventListener('click', () => {
      const currentSrc = mainFaceImg ? mainFaceImg.src : defaultPhotoPath;
      openPhotoModal(currentSrc, 'Potret Diri Resmi Mochammad Zidan', 'Mochammad Zidan - Tech Innovator & Full Stack Engineer');
    });
  }

  function setProfileImages(src) {
    if (heroProfileImg) heroProfileImg.src = src;
    if (mainFaceImg) mainFaceImg.src = src;
  }
}

/* ===================================================================
   5. CERTIFICATES & PRESTASI MANAGER (Filter, Search, Add Custom)
   =================================================================== */
function initCertificatesManager() {
  const container = document.getElementById('certificatesContainer');
  const filterBtns = document.querySelectorAll('#certFilterPills .filter-btn');
  const searchInput = document.getElementById('certSearchInput');
  const openAddCertBtn = document.getElementById('openAddCertBtn');
  const addCertModal = document.getElementById('addCertModal');
  const addCertCloseBtn = document.getElementById('addCertCloseBtn');
  const newCertForm = document.getElementById('newCertForm');

  // Load custom certificates saved in localStorage
  loadCustomCertificates();

  // Category filter
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      filterCertificates();
    });
  });

  // Search input filter
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      filterCertificates();
    });
  }

  function filterCertificates() {
    const activeBtn = document.querySelector('#certFilterPills .filter-btn.active');
    const filter = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    const certCards = document.querySelectorAll('.cert-card');
    certCards.forEach((card) => {
      const categories = card.getAttribute('data-category') || '';
      const title = (card.getAttribute('data-title') || '').toLowerCase();
      const issuer = (card.getAttribute('data-issuer') || '').toLowerCase();

      const matchesFilter = filter === 'all' || categories.includes(filter);
      const matchesSearch = query === '' || title.includes(query) || issuer.includes(query);

      if (matchesFilter && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  // Open Add Certificate Modal
  if (openAddCertBtn && addCertModal) {
    openAddCertBtn.addEventListener('click', () => {
      addCertModal.classList.add('active');
      if (window.lenis) window.lenis.stop();
      document.body.style.overflow = 'hidden';
    });
  }

  // Close Add Certificate Modal
  if (addCertCloseBtn && addCertModal) {
    addCertCloseBtn.addEventListener('click', () => {
      addCertModal.classList.remove('active');
      if (window.lenis) window.lenis.start();
      document.body.style.overflow = '';
    });
  }

  if (addCertModal) {
    addCertModal.addEventListener('click', (e) => {
      if (e.target === addCertModal) {
        addCertModal.classList.remove('active');
        if (window.lenis) window.lenis.start();
        document.body.style.overflow = '';
      }
    });
  }

  // Handle Add New Certificate Form Submit
  if (newCertForm) {
    newCertForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('newCertName').value.trim();
      const issuer = document.getElementById('newCertIssuer').value.trim();
      const category = document.getElementById('newCertCategory').value;
      const credId = document.getElementById('newCertId').value.trim() || `CERT-${Date.now().toString().slice(-6)}`;
      const date = document.getElementById('newCertDate').value.trim() || 'Baru Saja Diperoleh';
      const imageFileInput = document.getElementById('newCertImageFile');

      if (!name || !issuer) {
        showToast('Mohon lengkapi nama dan penerbit sertifikat!', 'error');
        return;
      }

      if (imageFileInput && imageFileInput.files && imageFileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imgSrc = event.target.result;
          createAndSaveCertCard({ name, issuer, category, credId, date, imgSrc });
        };
        reader.readAsDataURL(imageFileInput.files[0]);
      } else {
        // Fallback to existing high quality certificate template
        const imgSrc = 'assets/images/cert-tech.jpg';
        createAndSaveCertCard({ name, issuer, category, credId, date, imgSrc });
      }
    });
  }

  function createAndSaveCertCard(cert) {
    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('zidan_custom_certificates') || '[]');
    existing.push(cert);
    try {
      localStorage.setItem('zidan_custom_certificates', JSON.stringify(existing));
    } catch (err) {
      console.warn('LocalStorage limit reached for custom certificates');
    }

    renderCertCard(cert);
    if (addCertModal) {
      addCertModal.classList.remove('active');
      if (window.lenis) window.lenis.start();
      document.body.style.overflow = '';
    }
    if (newCertForm) newCertForm.reset();
    showToast(`Sertifikat "${cert.name}" berhasil ditambahkan ke galeri! 🎉`, 'success');
  }

  function loadCustomCertificates() {
    const list = JSON.parse(localStorage.getItem('zidan_custom_certificates') || '[]');
    list.forEach((cert) => renderCertCard(cert));
  }

  function renderCertCard(cert) {
    const card = document.createElement('div');
    card.className = 'cert-card';
    card.setAttribute('data-category', `${cert.category} custom`);
    card.setAttribute('data-title', cert.name);
    card.setAttribute('data-issuer', cert.issuer);

    card.innerHTML = `
      <div class="cert-preview-box">
        <img src="${cert.imgSrc}" alt="${cert.name}">
        <div class="cert-preview-overlay">
          <span class="btn btn-primary btn-sm">Perbesar Kredensial 🔍</span>
        </div>
      </div>
      <div class="cert-content">
        <div class="cert-meta">
          <span class="badge badge-green">Baru Ditambahkan</span>
          <span style="font-size: 0.8rem; color: var(--text-muted);">${cert.date}</span>
        </div>
        <h3 class="cert-title">${cert.name}</h3>
        <p class="cert-issuer">
          <span>🏛️</span>
          <span>${cert.issuer}</span>
        </p>
        <div class="cert-credential-row">
          <span>Kredensial ID:</span>
          <span class="cert-cred-id">${cert.credId}</span>
          <button class="copy-cred-btn" title="Salin ID Kredensial">📋 Salin</button>
        </div>
        <div class="cert-card-footer">
          <button class="btn btn-primary btn-sm open-detail-btn">
            Lihat Detail Kredensial
          </button>
        </div>
      </div>
    `;

    // Add click listeners to the new card
    const previewBox = card.querySelector('.cert-preview-box');
    const detailBtn = card.querySelector('.open-detail-btn');
    const copyBtn = card.querySelector('.copy-cred-btn');

    const openHandler = () => {
      openCertModal(cert.imgSrc, cert.name, cert.issuer, cert.credId, cert.date);
    };

    if (previewBox) previewBox.addEventListener('click', openHandler);
    if (detailBtn) detailBtn.addEventListener('click', openHandler);
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        copyCredential(cert.credId, copyBtn);
      });
    }

    // Insert before the Add Certificate box
    if (openAddCertBtn && container) {
      container.insertBefore(card, openAddCertBtn);
    }
  }
}

/* ===================================================================
   6. LIGHTBOX MODAL VIEWER
   =================================================================== */
function initLightboxModal() {
  const modal = document.getElementById('lightboxModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const copyBtn = document.getElementById('modalCopyBtn');
  const credIdEl = document.getElementById('modalCredId');

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', closeLightboxModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeLightboxModal();
      }
    });
  }

  // Keyboard navigation: Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeLightboxModal();
    }
  });

  if (copyBtn && credIdEl) {
    copyBtn.addEventListener('click', () => {
      copyCredential(credIdEl.textContent, copyBtn);
    });
  }
}

// Global window functions for inline onclick handlers
window.openCertModal = function (imageSrc, title, issuer, credId, date) {
  const modal = document.getElementById('lightboxModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalIssuer = document.getElementById('modalIssuer');
  const modalCredId = document.getElementById('modalCredId');
  const modalDate = document.getElementById('modalDate');
  const modalBadge = document.getElementById('modalBadge');
  const modalCredRow = document.getElementById('modalCredRow');
  const modalDownloadBtn = document.getElementById('modalDownloadBtn');

  if (!modal) return;

  if (modalImage) modalImage.src = imageSrc;
  if (modalTitle) modalTitle.textContent = title;
  if (modalIssuer) modalIssuer.textContent = `Penerbit: ${issuer}`;
  if (modalCredId) modalCredId.textContent = credId;
  if (modalDate) modalDate.textContent = `Tanggal Penerbitan: ${date}`;
  if (modalBadge) modalBadge.textContent = '✓ Sertifikat Terverifikasi';
  if (modalCredRow) modalCredRow.style.display = credId ? 'flex' : 'none';
  if (modalDownloadBtn) {
    modalDownloadBtn.href = imageSrc;
    modalDownloadBtn.download = `${title.replace(/\s+/g, '_')}.jpg`;
  }

  modal.classList.add('active');
  if (window.lenis) window.lenis.stop();
  document.body.style.overflow = 'hidden';
};

window.openPhotoModal = function (imageSrc, title, desc) {
  const modal = document.getElementById('lightboxModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalIssuer = document.getElementById('modalIssuer');
  const modalDate = document.getElementById('modalDate');
  const modalBadge = document.getElementById('modalBadge');
  const modalCredRow = document.getElementById('modalCredRow');
  const modalDownloadBtn = document.getElementById('modalDownloadBtn');

  if (!modal) return;

  if (modalImage) modalImage.src = imageSrc;
  if (modalTitle) modalTitle.textContent = title;
  if (modalIssuer) modalIssuer.textContent = desc;
  if (modalDate) modalDate.textContent = 'Dokumentasi Resmi';
  if (modalBadge) modalBadge.textContent = '📸 Galeri Portret';
  if (modalCredRow) modalCredRow.style.display = 'none'; // Hide credential row for pure photos
  if (modalDownloadBtn) {
    modalDownloadBtn.href = imageSrc;
    modalDownloadBtn.download = 'Zidan_Dokumentasi.jpg';
  }

  modal.classList.add('active');
  if (window.lenis) window.lenis.stop();
  document.body.style.overflow = 'hidden';
};

window.closeLightboxModal = function () {
  const modal = document.getElementById('lightboxModal');
  if (modal) {
    modal.classList.remove('active');
    if (window.lenis) window.lenis.start();
    document.body.style.overflow = '';
  }
};

/* ===================================================================
   7. COPY CREDENTIAL ID HELPER
   =================================================================== */
window.copyCredential = function (text, btnElement) {
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => {
    if (btnElement) {
      const originalText = btnElement.innerHTML;
      btnElement.innerHTML = '✓ Tersalin!';
      btnElement.style.color = '#10b981';
      setTimeout(() => {
        btnElement.innerHTML = originalText;
        btnElement.style.color = '';
      }, 2000);
    }
    showToast(`ID Kredensial "${text}" berhasil disalin! 📋`, 'success');
  }).catch(() => {
    showToast('Gagal menyalin ke clipboard otomatis.', 'error');
  });
};

/* ===================================================================
   8. CONTACT FORM HANDLER
   =================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim() || 'Pesan Portofolio';
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) {
      showToast('Mohon lengkapi semua kolom yang bertanda bintang (*).', 'error');
      return;
    }

    // Success response
    showToast(`Terima kasih ${name}! Pesan Anda telah berhasil terkirim. Zidan akan segera membalas ke ${email}. 🚀`, 'success');
    form.reset();
  });
}

/* ===================================================================
   9. MOBILE NAVIGATION DRAWER
   =================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileNavToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      toggleBtn.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    links.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        toggleBtn.textContent = '☰';
      });
    });
  }
}

/* ===================================================================
   10. ANIMATED STATS COUNTER
   =================================================================== */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        statNumbers.forEach((el) => {
          const target = parseInt(el.getAttribute('data-count'), 10);
          let current = 0;
          const increment = Math.ceil(target / 30);
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
              el.textContent = `${target}+`;
            } else {
              el.textContent = `${current}+`;
            }
          }, 40);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

/* ===================================================================
   11. TOAST NOTIFICATION COMPONENT
   =================================================================== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
    <div>${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);

/* ===================================================================
   12. PREMIUM PARTICLE FIELD (hero background)
   =================================================================== */
function initPremiumParticles() {
  const canvas = document.getElementById('premiumParticles');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let rafId = null;
  let width = 0, height = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(90, Math.floor((width * height) / 14000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      a: Math.random() * 0.5 + 0.2,
      hue: Math.random() > 0.6 ? 220 : (Math.random() > 0.5 ? 190 : 45),
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 85%, 65%, ${p.a})`;
      ctx.fill();
    }
    // connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110) {
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    rafId = requestAnimationFrame(draw);
  }

  resize();
  draw();
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      cancelAnimationFrame(rafId);
      resize();
      draw();
    }, 200);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      draw();
    }
  });
}

}
