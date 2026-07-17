// Project Data Dictionary
const projectsData = {
  "video-editor": {
    title: "Video Editor - Full-Featured Video Editing Application",
    company: "AinSoft Tech",
    category: "multimedia",
    desc: "Delivered a professional-grade Android video editing application using FFmpeg for high-performance hardware-accelerated media processing, covering key features like cutting, merging, and transitions.",
    longDesc: "A complete mobile video processing suite utilizing hardware-accelerated pipelines. Designed for content creators to edit high-definition videos directly on mid-range Android devices with optimal rendering speeds.",
    features: [
      "Shipped a comprehensive editing toolkit covering cut, merge, trim, split, blur, filters, visual effects, and format conversion (MP4, AVI, MKV).",
      "Added text overlays, animated stickers, watermarks, background music integration, and custom background replacement.",
      "Streamlined the FFmpeg processing pipeline with MediaCodec hardware-accelerated encoding, achieving fast render times while preserving high output quality.",
      "Incorporated Google AdMob rewarded ads and In-App Purchase (IAP) for export feature unlocking, establishing a sustainable freemium revenue model."
    ],
    tech: ["Kotlin", "Java", "FFmpeg", "MediaCodec", "ExoPlayer", "Room Database", "AdMob", "In-App Purchases (IAP)"],
    playStore: "https://play.google.com/store/apps/details?id=com.videoeditor.videomakerpro.ai"
  },
  "photo-translator": {
    title: "Photo Translator - OCR & Document Scanner",
    company: "AinSoft Tech",
    category: "utilities",
    desc: "Architected a full-featured OCR-based photo translation app using Google ML Kit for real-time text recognition from images and documents, supporting 100+ languages.",
    longDesc: "An advanced productivity utility combining computer vision and translation services. Enables users to instantly capture, recognize, and translate text from documents, signs, and books in real-time.",
    features: [
      "Architected OCR-based photo translation using Google ML Kit for real-time, high-accuracy text recognition.",
      "Built a multi-language translation engine supporting 100+ languages with dictionary lookup, phrase bank, and history stored locally in Room Database.",
      "Engineered PDF and DOC export functionality with page-by-page document processing, enabling professional-grade formatted output on mobile devices.",
      "Constructed camera capture using CameraX library and image import pipelines with cropping preprocessing to maximize OCR accuracy."
    ],
    tech: ["Kotlin", "Google ML Kit OCR", "CameraX", "Room Database", "Coroutines", "AdMob", "In-App Purchases (IAP)"],
    playStore: "https://play.google.com/store/apps/details?id=photo.translator.camscan.phototranslate.ocr"
  },
  "recovery-messages": {
    title: "Recovery Messages - WhatsApp Message & Media Recovery",
    company: "AinSoft Tech",
    category: "utilities",
    desc: "Developed an Android application for recovering deleted WhatsApp messages, photos, videos, and status updates using NotificationListenerService and local storage scanning.",
    longDesc: "A system-level monitoring utility that tracks incoming messaging notifications and caches media, allowing users to view deleted messages and media in a clean Jetpack Compose interface.",
    features: [
      "Utilized NotificationListenerService and local backup scanning techniques to log message events instantly.",
      "Designed and implemented a real-time notification monitoring system to detect and log deleted messages.",
      "Built a responsive, modern UI using Jetpack Compose, ensuring smooth navigation and fast rendering on low-end devices.",
      "Integrated Google AdMob (banner and interstitial ads) for app monetization following Android permission guidelines."
    ],
    tech: ["Kotlin", "Jetpack Compose", "NotificationListenerService", "SQLite", "Firebase", "AdMob"],
    playStore: null
  },
  "status-saver": {
    title: "Status Saver - Save WhatsApp Status",
    company: "AinSoft Tech",
    category: "utilities",
    desc: "Developed a lightweight Android utility app to save and download WhatsApp status (images/videos) directly using Storage Access Framework (SAF) for scoped storage compliance.",
    longDesc: "A utility app focused on fast load times, minimalist UI, and efficient memory usage, allowing users to cache, preview, and share media status updates across WhatsApp and WhatsApp Business.",
    features: [
      "Implemented status detection and auto-refresh for both WhatsApp and WhatsApp Business, with separate tabs for photos, videos, and saved items.",
      "Built in-app preview, save, share, and repost-to-status functionality for quick access to downloaded content.",
      "Integrated Storage Access Framework (SAF) for scoped storage compliance across Android versions (Android 10+).",
      "Focused on minimal UI/UX and fast load times to ensure smooth performance even on low-end devices."
    ],
    tech: ["Kotlin", "Jetpack Compose", "Storage Access Framework", "Room Database", "Glide", "AdMob"],
    playStore: "https://play.google.com/store/apps/details?id=whatsappstatussaver.saveit.videodownloader.statusdownloader"
  },
  "pdf-scanner": {
    title: "PDF Scanner - Document Scanner App",
    company: "AinSoft Tech",
    category: "utilities",
    desc: "Diagnosed and resolved critical native library compatibility (.so files) and performance issues, refining UI/UX across key document scanning screens.",
    longDesc: "A complete productivity app that turns mobile devices into scanners. Refactored and optimized legacy C++ libraries to resolve crashes and stabilize PDF generations.",
    features: [
      "Resolved critical native library compatibility issues by rebuilding and updating core .so files, ensuring stable performance across architectures.",
      "Diagnosed and fixed multiple application crashes and stability bugs, reducing crash rates significantly.",
      "Refined UI/UX across key scanning and document management screens, enhancing visual consistency and ease of use.",
      "Optimized app performance through targeted bug fixes and code improvements, improving responsiveness on low-end devices."
    ],
    tech: ["Kotlin", "C++ Native Libraries (.so)", "Camera API", "PDF Rendering", "Performance Optimization"],
    playStore: "https://play.google.com/store/apps/details?id=pdfscanner.camscanner.documentscanner.scannerapp"
  },
  "photo-video-slideshow": {
    title: "Photo to Video Maker - Slideshow Creator",
    company: "AinSoft Tech",
    category: "multimedia",
    desc: "Created a photo slideshow and video maker application enabling users to convert photo collections into polished videos with 20+ animated transitions powered by FFmpeg.",
    longDesc: "A creative app utilizing a custom FFmpeg command pipeline to overlay transitions, audio tracks, and templates onto image arrays, outputting up to 2K resolution files.",
    features: [
      "Built a photo slideshow maker enabling users to convert photo collections into polished shareable videos with 20+ transitions.",
      "Built a background music selector with audio trimming, fade in/out, and volume control.",
      "Added video editing tools like cut, merge, crop.",
      "Established high-resolution video export up to 2K with configurable quality, frame rate, and aspect ratio settings."
    ],
    tech: ["Kotlin", "FFmpeg", "Audio Trimming API", "Jetpack Compose", "Glide", "AdMob"],
    playStore: "https://play.google.com/store/apps/details?id=com.videoeditor.videomaker.music.slideshow"
  },
  "calculator": {
    title: "Calculator - UI Redesign & Feature Expansion",
    company: "AinSoft Tech",
    category: "utilities",
    desc: "Executed a complete UI overhaul following Material Design 3 guidelines, implementing advanced mathematical functions and upgrading expression parsers.",
    longDesc: "A complete modernization of a legacy calculator app. Rebuilt the layout in Jetpack Compose following Material 3 guidelines and resolved floating-point accuracy issues.",
    features: [
      "Executed a complete UI overhaul following Material Design 3 guidelines, modernizing visual identity.",
      "Added advanced mathematical functions including equation history, scientific notation, and unit conversion.",
      "Upgraded expression parser for complex multi-step calculations.",
      "Fixed legacy floating-point accuracy bugs and strengthened input validation logic."
    ],
    tech: ["Kotlin", "Jetpack Compose", "Material Design 3", "Expression Parser", "DataStore"],
    playStore: "https://play.google.com/store/apps/details?id=scientificcalculator.calculatorapp.simplecalculator.calculator"
  },
  "kidz-buddy": {
    title: "Kidz Buddy - Kids Learning Application",
    company: "Solution Surface",
    category: "other",
    desc: "Created an interactive educational Android application for children aged 3 to 8 covering letters, numbers, shapes, and colors with voice-guided lessons.",
    longDesc: "An educational platform designed with child-friendly UX. Features interactive audio narration via Android Text-to-Speech to create an engaging learning environment.",
    features: [
      "Created an interactive educational application covering English alphabet, numbers, shapes, colors, animals, and flowers.",
      "Delivered voice-guided interactive lessons using Android Text-to-Speech (TTS) API and pre-recorded audio clips.",
      "Used child-friendly UX principles including large touch targets, vibrant color palettes, and animated characters to maximize usability."
    ],
    tech: ["Kotlin", "Android SDK", "Text-to-Speech (TTS) API", "Custom Layouts", "Audio Playback Engine"],
    playStore: null
  },
  "lt-soccer": {
    title: "LT Soccer - Football Club Coaching App",
    company: "Solution Surface",
    category: "other",
    desc: "Built a real-time in-app chat module using Flutter and Firebase Realtime Database with optimistic UI updates and sub-second message delivery latency.",
    longDesc: "A cross-platform coaching application. Engineered the chat interface to support coach-to-athlete communication with sub-second message syncing and custom bubble layouts.",
    features: [
      "Built a real-time in-app chat module using Flutter and Firebase Realtime Database.",
      "Achieved sub-second message delivery latency with optimistic UI updates.",
      "Crafted a Flutter chat interface with message bubbles, timestamps, sender identification, read indicators, and automatic scroll-to-latest."
    ],
    tech: ["Flutter", "Dart", "Firebase Realtime Database", "State Management", "Optimistic UI Updates"],
    playStore: null
  }
};

// SVG Icon Helper Map for projects
const projectIcons = {
  "multimedia": `<svg class="project-icon" viewBox="0 0 24 24"><path d="M4 4h16v12H4V4zm0-2a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V4a2 2 0 00-2-2H4zm1.5 18a.5.5 0 00-.5.5v1a.5.5 0 00.5.5h13a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5h-13zM6 6h12v8H6V6zm2 1.5v5l4.5-2.5L8 7.5z"/></svg>`,
  "utilities": `<svg class="project-icon" viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84a.48.48 0 00-.48.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.488.488 0 00-.59.22L3.91 8.87a.49.49 0 00.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.48-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47.01.59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>`,
  "other": `<svg class="project-icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/></svg>`
};

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Mouse Spotlight Effect
  const spotlight = document.querySelector('.spotlight');
  document.addEventListener('mousemove', (e) => {
    spotlight.style.setProperty('--x', `${e.clientX}px`);
    spotlight.style.setProperty('--y', `${e.clientY}px`);
  });

  // Project cards mouse tracker (for individual card hover glow)
  const setMousePosOnCards = () => {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });
  };
  setMousePosOnCards();

  // 2. Navigation scroll effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Scroll active section highlighter
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active-link');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active-link');
      }
    });
  });

  // 3. Mobile Navigation Drawer Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    const isOpen = navMenu.classList.contains('open');
    menuToggle.innerHTML = isOpen 
      ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>`
      : `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>`;
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>`;
    });
  });

  // 4. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger phone animations if hero visual is intersecting
        if (entry.target.classList.contains('hero-visual')) {
          const chartBar1 = document.getElementById('chartBar1');
          const chartBar2 = document.getElementById('chartBar2');
          if (chartBar1 && chartBar2) {
            chartBar1.style.width = '85%';
            chartBar2.style.width = '95%';
          }
        }
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // 5. Projects Filtering Logic
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active filter button
      filterButtons.forEach(b => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 6. Dynamic Modal Details Builder
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('modalOverlay');

  const openModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data) return;

    // Populating modal fields
    document.getElementById('modalIcon').innerHTML = projectIcons[data.category];
    document.getElementById('modalTitle').innerText = data.title;
    document.getElementById('modalCompany').innerText = `${data.company} • Android Project`;
    document.getElementById('modalOverview').innerText = data.longDesc;

    // Features List
    const featuresList = document.getElementById('modalFeatures');
    featuresList.innerHTML = '';
    data.features.forEach(feat => {
      const li = document.createElement('li');
      li.innerText = feat;
      featuresList.appendChild(li);
    });

    // Tech Stack Chips
    const techStack = document.getElementById('modalTech');
    techStack.innerHTML = '';
    data.tech.forEach(t => {
      const span = document.createElement('span');
      span.className = 'project-tag';
      span.innerText = t;
      techStack.appendChild(span);
    });

    // Play Store button link config
    const playStoreLink = document.getElementById('modalPlayStoreLink');
    if (data.playStore) {
      playStoreLink.href = data.playStore;
      playStoreLink.style.display = 'inline-flex';
    } else {
      playStoreLink.style.display = 'none';
    }

    // Launch Modal
    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // prevent scrolling
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = ''; // restore scrolling
  };

  // Click card to open modal (attaching listener to whole card, but ignoring direct external links)
  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // If user clicked direct link, don't open modal
      if (e.target.closest('.project-link-icon-btn')) {
        return;
      }
      const projectId = card.getAttribute('data-id');
      openModal(projectId);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);
  
  // Close modal on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // 7. Clipboard Email Copy Functionality
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailAddress').innerText;
  
  copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(emailText).then(() => {
      // Visual feedback
      const originalHTML = copyEmailBtn.innerHTML;
      copyEmailBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accent-android)"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`;
      
      const tooltip = document.createElement('div');
      tooltip.innerText = 'Copied!';
      tooltip.style.position = 'absolute';
      tooltip.style.background = 'var(--accent-android)';
      tooltip.style.color = '#000';
      tooltip.style.padding = '0.2rem 0.5rem';
      tooltip.style.borderRadius = '4px';
      tooltip.style.fontSize = '0.75rem';
      tooltip.style.fontWeight = 'bold';
      tooltip.style.top = '-25px';
      tooltip.style.left = '50%';
      tooltip.style.transform = 'translateX(-50%)';
      tooltip.style.pointerEvents = 'none';
      
      const wrapper = copyEmailBtn.parentElement;
      wrapper.style.position = 'relative';
      wrapper.appendChild(tooltip);

      setTimeout(() => {
        copyEmailBtn.innerHTML = originalHTML;
        tooltip.remove();
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  });

  // 8. Contact Form Handling
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Grab form values (no email field)
    const name = document.getElementById('formName').value;
    const message = document.getElementById('formMessage').value;
    
    // Construct the email subject & body
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\n\nMessage:\n${message}`);
    
    // Detect mobile or desktop
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
      // On mobile, use native mailto link (opens default mail app like Gmail)
      window.location.href = `mailto:jahangeerahmad1503@gmail.com?subject=${subject}&body=${body}`;
    } else {
      // On desktop, redirect to Gmail Web compose (bypasses need for mail client)
      window.location.href = `https://mail.google.com/mail/?view=cm&fs=1&to=jahangeerahmad1503@gmail.com&su=${subject}&body=${body}`;
    }
    
    // Show success state
    formStatus.innerText = isMobile ? 'Redirecting to your email app...' : 'Redirecting to Gmail...';
    formStatus.className = 'form-status success';
    formStatus.style.display = 'block';
    
    // Reset Form
    contactForm.reset();
    
    // Remove status message after 5 seconds
    setTimeout(() => {
      formStatus.style.display = 'none';
    }, 5000);
  });
});
