/**
 * Blueprint Wireframe-to-UI Portfolio Engine
 * Author: T. Nather Faahim Portfolio Build
 */
(() => {
  'use strict';

  const CASE_STUDIES = {
    'cyber-sentinel': {
      number: '01',
      title: 'Cyber Sentinel',
      category: 'CYBERSECURITY / ATTACK SURFACE ANALYSIS',
      description:
        'Full-stack cybersecurity platform for authorized reconnaissance, vulnerability assessment, and attack surface analysis. Features a React dashboard, Subfinder discovery, Nuclei vulnerability scanning, Nmap/Naabu port scanning, and real-time terminal log streaming powered by BullMQ and Redis queues.',
      tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'BullMQ', 'Redis', 'Nmap', 'Naabu', 'Nuclei'],
      metrics: [
        { label: 'RECON ENGINE', value: 'Subfinder + Nuclei' },
        { label: 'STREAMING', value: 'Real-time Terminal Logs' },
        { label: 'PIPELINE', value: 'BullMQ & Redis Queue' }
      ],
      githubUrl: 'https://github.com/Nather-faa'
    },
    'pos-suite': {
      number: '02',
      title: 'POS & Business Suite',
      category: 'ENTERPRISE / RETAIL DESKTOP & WEB',
      description:
        'Retail POS application for sales, billing, inventory, products, categories, customers, and invoice management. Includes GST calculations, discounts, split payments, UPI QR payments, bill hold/resume, thermal ESC/POS receipt printing, RS-232 weighing-scale integration, and Electron desktop support.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Electron.js', 'Tailwind CSS', 'RS-232 Serial', 'Thermal ESC/POS'],
      metrics: [
        { label: 'HARDWARE', value: 'RS-232 Scale & Thermal Print' },
        { label: 'PAYMENTS', value: 'Split Pay & UPI QR' },
        { label: 'RUNTIME', value: 'Desktop Electron & Web' }
      ],
      githubUrl: 'https://github.com/Nather-faa'
    },
    'markov-tool': {
      number: '03',
      title: 'AI-Powered Brute-force Tool',
      category: 'ETHICAL HACKING / SECURITY LAB',
      description:
        'Python-based security research tool exploring predictive password generation using a 3-gram Markov model. Demonstrates concurrent multithreading, raw network socket protocols, and password-strength testing within an authorized, isolated security lab.',
      tech: ['Python', '3-Gram Markov Model', 'Network Sockets', 'Multithreading', 'FTP / SSH / HTTP', 'Ethical Hacking'],
      metrics: [
        { label: 'AI MODEL', value: '3-Gram Markov Chains' },
        { label: 'PROTOCOLS', value: 'FTP, SSH, HTTP' },
        { label: 'PROCESSING', value: 'Concurrent Multithreading' }
      ],
      githubUrl: 'https://github.com/Nather-faa'
    },
    'owasp-platform': {
      number: '04',
      title: 'OWASP-Hardened Web Platform',
      category: 'FULL-STACK / SECURE MERN APPLICATION',
      description:
        'Secure full-stack web application built around reusable React components, hardened REST APIs, JWT authentication, and role-based access control. Focuses on strict input validation, XSS prevention, safe database queries, and CSRF protections.',
      tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'OWASP Top 10', 'Git / GitHub'],
      metrics: [
        { label: 'COMPLIANCE', value: 'OWASP Security Practices' },
        { label: 'SECURITY', value: 'JWT Role-Based Access' },
        { label: 'ARCHITECTURE', value: 'MERN Stack' }
      ],
      githubUrl: 'https://github.com/Nather-faa'
    },
    'mobileshop-pos': {
      number: '05',
      title: 'MobileShop POS',
      category: 'RETAIL / MOBILE STORE MANAGEMENT',
      description:
        'Mobile shop management system designed to organize product catalogs, customer records, sales transactions, billing, invoices, and inventory. Built to simplify everyday retail workflows through a clear, responsive interface.',
      tech: ['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
      metrics: [
        { label: 'BUSINESS', value: 'Mobile Retail Management' },
        { label: 'WORKFLOW', value: 'Sales & Billing' },
        { label: 'INVENTORY', value: 'Product Tracking' }
      ],
      githubUrl: 'https://github.com/Nather-faa/MobileShop-POS'
    },
    'dance-studio': {
      number: '06',
      title: 'Dance Studio Management',
      category: 'BUSINESS / BOOKING MANAGEMENT',
      description:
        'Web application concept for managing a dance studio, including class schedules, student information, instructor details, registrations, and booking workflows. Designed to help organize studio operations through an accessible management interface.',
      tech: ['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
      metrics: [
        { label: 'MANAGEMENT', value: 'Students & Instructors' },
        { label: 'SCHEDULING', value: 'Class Organisation' },
        { label: 'WORKFLOW', value: 'Registration & Booking' }
      ],
      githubUrl: 'https://github.com/Nather-faa'
    },
    'doctor-admin': {
      number: '07',
      title: 'Doctor Booking Admin',
      category: 'HEALTHCARE / APPOINTMENT MANAGEMENT',
      description:
        'Healthcare administration interface for managing doctor profiles, appointment bookings, patient records, schedules, and booking status. Designed to make appointment administration and daily healthcare workflows easier to manage.',
      tech: ['React.js', 'JavaScript', 'Firebase', 'Tailwind CSS', 'Authentication', 'Firestore'],
      metrics: [
        { label: 'ADMIN', value: 'Doctor Management' },
        { label: 'BOOKING', value: 'Appointment Tracking' },
        { label: 'BACKEND', value: 'Firebase / Firestore' }
      ],
      githubUrl: 'https://github.com/Nather-faa'
    },
    'merchant-portal': {
      number: '08',
      title: 'Merchant Management Portal',
      category: 'FINTECH / MERCHANT OPERATIONS',
      description:
        'Merchant portal concept for managing business profiles, transaction information, account details, and operational dashboards. Focuses on reusable UI components, clear data presentation, and streamlined merchant administration workflows.',
      tech: ['React.js', 'Next.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'REST API', 'MongoDB'],
      metrics: [
        { label: 'PORTAL', value: 'Merchant Dashboard' },
        { label: 'OPERATIONS', value: 'Business Administration' },
        { label: 'UI', value: 'Reusable Components' }
      ],
      githubUrl: 'https://github.com/Nather-faa'
    }
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const blueprintNodes = Array.from(document.querySelectorAll('[data-blueprint]'));
  const pendingTimers = new WeakMap();

  function clearNodeTimers(node) {
    const timers = pendingTimers.get(node);
    if (!timers) return;
    timers.forEach((id) => clearTimeout(id));
    pendingTimers.delete(node);
  }

  function clearTimers() {
    blueprintNodes.forEach(clearNodeTimers);
  }

  function revealNode(node, delayMs = 0) {
    if (
      node.dataset.bpState === 'revealed' ||
      node.dataset.bpState === 'snapping' ||
      pendingTimers.has(node)
    ) {
      return;
    }

    if (prefersReducedMotion) {
      node.dataset.bpState = 'revealed';
      return;
    }

    clearNodeTimers(node);

    const startTimer = setTimeout(() => {
      if (node.dataset.bpState !== 'wireframe') return;
      node.dataset.bpState = 'snapping';

      const snapTimer = setTimeout(() => {
        if (node.dataset.bpState === 'snapping') {
          node.dataset.bpState = 'revealed';
        }
        pendingTimers.delete(node);
      }, 220);

      pendingTimers.set(node, [snapTimer]);
    }, delayMs);

    pendingTimers.set(node, [startTimer]);
  }

  function resetNodeToWireframe(node) {
    clearNodeTimers(node);
    node.dataset.bpState = 'wireframe';
    node.style.setProperty('--bp-entry', '0');
  }

  function initBlueprintObserver() {
    clearTimers();

    blueprintNodes.forEach((node) => {
      node.dataset.bpState = prefersReducedMotion ? 'revealed' : 'wireframe';
      node.style.setProperty('--bp-entry', prefersReducedMotion ? '1' : '0');
    });

    if (prefersReducedMotion) return;

    // Initial Hero reveal choreography right after initial wireframe glimpse
    const heroNodes = blueprintNodes.filter((n) => n.closest('#hero'));
    heroNodes.forEach((node, idx) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        const delay = Number(node.dataset.bpDelay || idx * 100) + 180;
        node.style.setProperty('--bp-entry', '1');
        revealNode(node, delay);
      }
    });
  }

  // Continuous 60fps Scroll Engine: Progress Rail + Scroll-Synced Wireframe-to-UI + Parallax
  function initScrollProgress() {
    const fillEl = document.getElementById('scrollProgressLine');
    const percentEl = document.getElementById('scrollPercent');
    const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
    const railDots = Array.from(document.querySelectorAll('[data-rail-dot]'));
    const sections = Array.from(document.querySelectorAll('[data-section]'));

    let rafId = null;

    function update() {
      rafId = null;
      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - vh;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      const nearPageBottom = scrollY + vh >= document.documentElement.scrollHeight - 40;

      // Drive global CSS scroll variable for grid parallax & portrait ring rotation
      document.documentElement.style.setProperty('--scroll-p', progress.toFixed(4));

      if (fillEl) {
        fillEl.style.transform = `scaleY(${progress.toFixed(4)})`;
      }
      if (percentEl) {
        const pct = Math.round(progress * 100);
        percentEl.textContent = `${String(pct).padStart(2, '0')}%`;
      }

      // Active section lookup
      const scrollMarker = scrollY + vh * 0.36;
      let activeId = 'hero';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollMarker) {
          activeId = sec.dataset.section;
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.navLink === activeId);
      });
      railDots.forEach((dot) => {
        dot.classList.toggle('is-active', dot.dataset.railDot === activeId);
      });

      if (prefersReducedMotion) return;

      // Batch DOM reads first for 60fps performance
      const measurements = blueprintNodes.map((node) => ({
        node,
        rect: node.getBoundingClientRect(),
        state: node.dataset.bpState
      }));

      let batchStagger = 0;
      const entryStart = vh * 0.96;
      const revealLine = vh * 0.75;

      for (const { node, rect, state } of measurements) {
        // Re-arm to wireframe cleanly only if scrolled completely below viewport
        if (rect.top > vh + 80) {
          if (state !== 'wireframe') {
            resetNodeToWireframe(node);
          }
          continue;
        }

        if (state === 'wireframe') {
          // Smoothly scrub wireframe alignment as node rises from 96%vh -> 75%vh
          const entryProgress = Math.min(
            1,
            Math.max(0, (entryStart - rect.top) / Math.max(1, entryStart - revealLine))
          );
          node.style.setProperty('--bp-entry', entryProgress.toFixed(3));

          // Phase 2 Snap & Reveal once element moves cleanly into view (or near page bottom)
          const shouldReveal =
            rect.top <= revealLine ||
            rect.bottom <= vh - 12 ||
            (nearPageBottom && rect.top < vh);

          if (shouldReveal) {
            node.style.setProperty('--bp-entry', '1');
            const customDelay = Number(node.dataset.bpDelay || 0);
            const delay = customDelay > 0 ? Math.min(customDelay, 240) : batchStagger * 75;
            batchStagger += 1;
            revealNode(node, delay);
          }
        }
      }
    }

    function onScroll() {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  // Wireframe X-Ray Inspection Toggle
  function initXrayToggle() {
    const toggleBtn = document.getElementById('xrayToggle');
    if (!toggleBtn) return;

    function setXray(active) {
      document.body.classList.toggle('xray-active', active);
      toggleBtn.setAttribute('aria-pressed', String(active));
    }

    toggleBtn.addEventListener('click', () => {
      const next = !document.body.classList.contains('xray-active');
      setXray(next);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'w' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        const modal = document.getElementById('caseModal');
        if (modal && !modal.hidden) return;
        setXray(!document.body.classList.contains('xray-active'));
      }
    });
  }

  // Replay Blueprint Construction
  function initReplayButton() {
    const replayBtn = document.getElementById('replayBtn');
    if (!replayBtn) return;

    replayBtn.addEventListener('click', () => {
      clearTimers();
      document.body.classList.remove('xray-active');
      const toggleBtn = document.getElementById('xrayToggle');
      if (toggleBtn) toggleBtn.setAttribute('aria-pressed', 'false');

      window.scrollTo({ top: 0, behavior: 'smooth' });
      const checkTop = setInterval(() => {
        if (window.scrollY <= 8) {
          clearInterval(checkTop);
          initBlueprintObserver();
        }
      }, 60);
      setTimeout(() => {
        clearInterval(checkTop);
      }, 1600);
    });
  }

  // Mobile Menu Drawer
  function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (!btn || !drawer) return;

    function setOpen(open) {
      btn.setAttribute('aria-expanded', String(open));
      drawer.hidden = !open;
    }

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  // Interactive Case Study Modal
  function initCaseStudyModal() {
    const modal = document.getElementById('caseModal');
    if (!modal) return;

    const metaEl = document.getElementById('caseModalMeta');
    const titleEl = document.getElementById('caseModalTitle');
    const catEl = document.getElementById('caseModalCategory');
    const descEl = document.getElementById('caseModalDesc');
    const metricsEl = document.getElementById('caseModalMetrics');
    const tagsEl = document.getElementById('caseModalTags');
    const githubEl = document.getElementById('caseModalGithub');
    const closeBtn = document.getElementById('closeModalBtn');

    let lastTrigger = null;

    function openModal(projectId, trigger) {
      const data = CASE_STUDIES[projectId];
      if (!data) return;

      lastTrigger = trigger || null;
      metaEl.textContent = `${data.number} // CASE STUDY`;
      titleEl.textContent = data.title;
      catEl.textContent = data.category;
      descEl.textContent = data.description;
      githubEl.href = data.githubUrl;

      metricsEl.innerHTML = data.metrics
        .map(
          (m) => `
          <div class="modal-metric-box">
            <span class="metric-k">${m.label}</span>
            <span class="metric-v">${m.value}</span>
          </div>`
        )
        .join('');

      tagsEl.innerHTML = data.tech.map((t) => `<span>${t}</span>`).join('');

      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeModal() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll('[data-open-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(btn.dataset.openCase, btn);
      });
    });

    modal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });
    closeBtn.addEventListener('click', closeModal);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  // Footer Year
  const yearEl = document.getElementById('yearNow');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Boot
  initBlueprintObserver();
  initScrollProgress();
  initXrayToggle();
  initReplayButton();
  initMobileMenu();
  initCaseStudyModal();
})();
