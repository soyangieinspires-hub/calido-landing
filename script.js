document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // SCROLLED HEADER & SCROLL INDICATOR
  // ==========================================
  const header = document.getElementById('header');
  const scrollIndicator = document.querySelector('.scroll-indicator');
  
  const handleScroll = () => {
    // Header effect
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Hide scroll down indicator
    if (scrollIndicator) {
      if (window.scrollY > 150) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
      } else {
        scrollIndicator.style.opacity = '0.7';
        scrollIndicator.style.pointerEvents = 'all';
      }
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check on load
  
  
  // ==========================================
  // MOBILE NAVIGATION DRAWER
  // ==========================================
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('active');
      
      // Animate hamburger lines
      const spans = mobileToggle.querySelectorAll('span');
      if (!isExpanded) {
        spans[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(3px, -3px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }
  
  
  // ==========================================
  // INTERACTIVE MENU TABS
  // ==========================================
  const tabButtons = document.querySelectorAll('.menu-tab-btn');
  const tabPanels = document.querySelectorAll('.menu-grid');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // 0. Trigger subtle click animation
      button.classList.add('click-animate');
      button.addEventListener('animationend', () => {
        button.classList.remove('click-animate');
      }, { once: true });

      // 1. Deactivate current active tab
      const currentActiveTab = document.querySelector('.menu-tab-btn.active');
      const currentActivePanel = document.querySelector('.menu-grid.active');
      
      if (currentActiveTab) currentActiveTab.classList.remove('active');
      if (currentActivePanel) {
        currentActivePanel.style.opacity = '0';
        currentActivePanel.style.transform = 'translateY(15px)';
        // Wait briefly for fade out transition before removing active
        setTimeout(() => {
          currentActivePanel.classList.remove('active');
        }, 150);
      }
      
      // 2. Activate clicked tab
      button.classList.add('active');
      const targetPanelId = button.getAttribute('aria-controls');
      const targetPanel = document.getElementById(targetPanelId);
      
      setTimeout(() => {
        if (targetPanel) {
          targetPanel.classList.add('active');
          // Trigger browser layout refresh
          targetPanel.offsetHeight; 
          targetPanel.style.opacity = '1';
          targetPanel.style.transform = 'translateY(0)';
        }
      }, 160);
      
      // Update ARIA attributes
      tabButtons.forEach(btn => {
        btn.setAttribute('aria-selected', btn === button ? 'true' : 'false');
      });
    });
  });
  
  
  // ==========================================
  // RESERVATION FORM HANDLING & MODAL
  // ==========================================
  const reservationForm = document.getElementById('reservation-form');
  const successOverlay = document.getElementById('success-overlay');
  const successMessage = document.querySelector('#success-overlay strong'); // We'll target strong tags
  
  // Set minimum date in reservation to today
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1;
    let dd = today.getDate();
    
    if (mm < 10) mm = '0' + mm;
    if (dd < 10) dd = '0' + dd;
    
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }
  
  if (reservationForm && successOverlay) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Capture details
      const name = document.getElementById('name').value;
      const dateVal = document.getElementById('date').value;
      const timeVal = document.getElementById('time').value;
      const guests = document.getElementById('guests').options[document.getElementById('guests').selectedIndex].text;
      
      // Format Date nicely for display (e.g., DD/MM/YYYY)
      const dateParts = dateVal.split('-');
      const formattedDate = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
      
      // Build Success message inside modal
      const modalMessageContainer = document.getElementById('success-message');
      modalMessageContainer.innerHTML = `Gracias <strong>${name}</strong>.<br><br>Tu solicitud de reserva para el día <strong>${formattedDate}</strong> a las <strong>${timeVal} hs</strong> (para <strong>${guests}</strong>) ha sido enviada.<br><br>Nos pondremos en contacto a tu número para reconfirmar la mesa.`;
      
      // Trigger Success Overlay Modal
      successOverlay.classList.add('active');
      
      // Reset form
      reservationForm.reset();
    });
  }
  
  
  // ==========================================
  // SMOOTH SCROLL FOR LINK CORRECTION
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        
        // Offset for sticky header
        const headerOffset = header.offsetHeight + 10;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  
  // ==========================================
  // SCROLL REVEAL (INTERSECTION OBSERVER)
  // ==========================================
  // Setup elements to animate
  const revealElements = [
    document.querySelector('.menu-section .text-center'),
    document.querySelector('.menu-tabs'),
    document.querySelector('.reservation-card'),
    document.querySelector('.footer-info'),
    document.querySelector('.footer-map-container')
  ];
  
  // Also add menu items & featured cards
  const menuItems = document.querySelectorAll('.menu-item, .menu-featured-card');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  // Combine all items to animate
  const allAnimatables = [...revealElements, ...menuItems, ...galleryItems].filter(el => el !== null);
  
  // Add initial styling via JS so it works fallback-free
  allAnimatables.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
  });
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Trigger reveal styling
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        
        // Unobserve once revealed
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters fully
  });
  
  allAnimatables.forEach(el => {
    revealObserver.observe(el);
  });

  // ==========================================
  // DYNAMIC SKELETON LOADERS FOR IMAGES
  // ==========================================
  const allImages = document.querySelectorAll('img');
  allImages.forEach(img => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => {
        img.classList.add('loaded');
      });
    }
  });

  // ==========================================
  // MOUSE-PARALLAX AMBIENT GLOWS
  // ==========================================
  const glows = document.querySelectorAll('.candle-glow-bg');
  if (glows.length > 0) {
    document.addEventListener('mousemove', (e) => {
      // Gentle parallax shift based on cursor offset from window center
      const x = (window.innerWidth / 2 - e.clientX) / 45;
      const y = (window.innerHeight / 2 - e.clientY) / 45;
      
      glows.forEach(glow => {
        glow.style.setProperty('--tx', `${x}px`);
        glow.style.setProperty('--ty', `${y}px`);
      });
    });
  }

  // ==========================================
  // DYNAMIC HERO AMBIENT EMBER PARTICLES
  // ==========================================
  const hero = document.getElementById('hero');
  if (hero) {
    const emberCount = 10; // Increased count for visibility
    for (let i = 0; i < emberCount; i++) {
      const ember = document.createElement('div');
      ember.classList.add('hero-ember');
      
      // Generate randomized aesthetic values
      const size = Math.random() * 4 + 3; // 3px to 7px (more visible)
      const left = Math.random() * 100; // 0% to 100%
      const delay = Math.random() * 12; // Spread initial entry
      const duration = Math.random() * 8 + 10; // 10s to 18s drift time
      const drift = (Math.random() - 0.5) * 80; // -40px to 40px left-to-right float
      
      ember.style.width = `${size}px`;
      ember.style.height = `${size}px`;
      ember.style.left = `${left}%`;
      ember.style.animationDelay = `${delay}s`;
      ember.style.animationDuration = `${duration}s`;
      ember.style.setProperty('--drift', `${drift}px`);
      
      hero.appendChild(ember);
    }
  }

  // ==========================================
  // UNIVERSAL GOLD CLICK RIPPLE EFFECT
  // ==========================================
  const rippleTargets = document.querySelectorAll('.btn, .menu-tab-btn, .menu-item, .map-btn');
  rippleTargets.forEach(target => {
    // Ensure relative positioning
    if (window.getComputedStyle(target).position === 'static') {
      target.style.position = 'relative';
    }
    
    target.addEventListener('click', function(e) {
      // Create ripple element
      const ripple = document.createElement('span');
      ripple.classList.add('gold-ripple');
      
      // Calculate coordinates relative to clicked element
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Determine ripple size
      const size = Math.max(rect.width, rect.height) * 2.2;
      
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${x - size / 2}px`;
      ripple.style.top = `${y - size / 2}px`;
      
      // Remove old ripples if they exist
      const existingRipple = this.querySelector('.gold-ripple');
      if (existingRipple) {
        existingRipple.remove();
      }
      
      this.appendChild(ripple);
      
      // Clean up after animation finishes
      ripple.addEventListener('animationend', () => {
        ripple.remove();
      });
    });
  });
});
