(() => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Hero Capability Switcher (index.html)
  const capabilities = [
    'IoT',
    'Websites',
    'Networking',
    'Computing',
    'Technical Support'
  ];
  const readout = document.getElementById('capabilityReadout');
  const label = document.getElementById('functionLabel');
  const indexEl = document.getElementById('capabilityIndex');
  let capIndex = 0;

  if (readout && label) {
    setInterval(() => {
      readout.classList.add('switching');
      setTimeout(() => {
        capIndex = (capIndex + 1) % capabilities.length;
        label.textContent = capabilities[capIndex];
        if (indexEl) {
          indexEl.textContent = `0${capIndex + 1} / 0${capabilities.length}`;
        }
        readout.classList.remove('switching');
      }, 240);
    }, 2400);
  }

  // 4. Fallback data (used automatically if events.json can't be fetched on file://)
  const fallbackEvents = [
    {
      id: 'iot',
      category: 'IoT',
      tag: 'Embedded Systems',
      title: 'IoT & Smart Systems',
      shortDesc: 'Hands-on sessions covering sensors, ESP32/Arduino platforms, and connected hardware architecture.',
      image: 'https://placehold.co/640x360/111318/3b82f6?text=IoT+%26+Smart+Systems',
      lead: 'Understanding how modern devices sense, communicate, and automate real-world environments.',
      description: 'An applied technical session designed to demystify Internet of Things engineering through live hardware demonstrations and structured prototype walkthroughs.',
      conduct: [
        'Sensor fundamentals: temperature, gas, motion, and distance detection',
        'Live microcontroller programming using Arduino and ESP32 platforms',
        'Wireless communication overview: Wi-Fi, Bluetooth, and cloud telemetry',
        'End-to-end demonstration of safety alert and smart automation nodes',
        'Architecture guidance for student and institutional innovation projects'
      ]
    },
    {
      id: 'websites',
      category: 'Websites',
      tag: 'Web Engineering',
      title: 'Websites & Digital Tools',
      shortDesc: 'Responsive web architecture, portal development, and production deployment workflows.',
      image: 'https://placehold.co/640x360/111318/3b82f6?text=Websites+%26+Portals',
      lead: 'Designing and deploying fast, maintainable websites for institutions and businesses.',
      description: 'A practical overview covering how modern websites and lightweight digital tools are structured, built, hosted, and kept reliable.',
      conduct: [
        'Mobile-first layout planning and professional UI hierarchy',
        'Core frontend engineering with semantic HTML, CSS, and JavaScript',
        'Form automation integrating registrations directly with Google Sheets',
        'Deployment workflows using GitHub Pages and custom domain DNS',
        'Routine maintenance, performance checks, and content governance'
      ]
    },
    {
      id: 'networking',
      category: 'Networking',
      tag: 'Infrastructure',
      title: 'Networking & Connectivity',
      shortDesc: 'Structured LAN design, wireless coverage planning, routing, and fault diagnostics.',
      image: 'https://placehold.co/640x360/111318/3b82f6?text=Networking+%26+LAN',
      lead: 'Reliable network infrastructure engineered for classrooms, offices, and campuses.',
      description: 'Structured sessions explaining how local networks are planned, secured, and maintained to minimize downtime and bottlenecks.',
      conduct: [
        'Router, switch, and wireless access point placement and configuration',
        'Structured LAN cabling best practices for computer labs and offices',
        'IP addressing, DNS fundamentals, and wireless security hardening',
        'Systematic troubleshooting for slow throughput and connection drops',
        'CCTV network integration and secure remote monitoring setup'
      ]
    },
    {
      id: 'computing',
      category: 'Computing',
      tag: 'Systems',
      title: 'Computing & Hardware',
      shortDesc: 'System selection, upgrades, refurbishment, and institutional lab maintenance practices.',
      image: 'https://placehold.co/640x360/111318/3b82f6?text=Computing+%26+Systems',
      lead: 'Right-sized desktop and laptop infrastructure built for long-term reliability.',
      description: 'Guidance and technical walkthroughs focused on procurement, hardware lifecycle management, and performance optimization.',
      conduct: [
        'Hardware sizing for academic computer labs and office workstations',
        'Memory/SSD upgrades, thermal servicing, and system refurbishment',
        'Operating system deployment, driver setup, and standard software imaging',
        'Data backup strategies and routine preventive health inspections',
        'Practical hardware awareness sessions for students and staff'
      ]
    },
    {
      id: 'support',
      category: 'Technical Support',
      tag: 'Operations',
      title: 'Technical Support & Maintenance',
      shortDesc: 'Preventive IT upkeep, CCTV servicing, issue resolution, and operational continuity.',
      image: 'https://placehold.co/640x360/111318/3b82f6?text=Technical+Support',
      lead: 'Structured, responsive support that keeps organizational technology operational.',
      description: 'Covering day-to-day troubleshooting, preventive maintenance schedules, and security system upkeep across offices and campuses.',
      conduct: [
        'System, printer, and peripheral fault isolation and resolution',
        'CCTV installation verification, recording checks, and upkeep',
        'Ongoing website updates and uptime verification workflows',
        'Essential cybersecurity hygiene and account protection practices',
        'Scheduled preventive maintenance programs for local organizations'
      ]
    }
  ];

  // 5. Events Grid, Filters & Modal (event.html)
  const eventsGrid = document.getElementById('eventsGrid');
  const filterBar = document.getElementById('filterBar');
  const modal = document.getElementById('detailModal');
  const modalImage = document.getElementById('modalImage');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalLead = document.getElementById('modalLead');
  const modalDesc = document.getElementById('modalDesc');
  const modalList = document.getElementById('modalList');
  const modalClose = document.getElementById('modalClose');
  const modalDone = document.getElementById('modalDone');

  let eventItems = [];

  function openModal(item) {
    if (!modal) return;
    if (modalImage) {
      modalImage.src = item.image;
      modalImage.alt = item.title;
    }
    if (modalTag) modalTag.textContent = item.tag || '';
    if (modalTitle) modalTitle.textContent = item.title || '';
    if (modalLead) modalLead.textContent = item.lead || '';
    if (modalDesc) modalDesc.textContent = item.description || '';
    if (modalList) {
      const list = Array.isArray(item.conduct) ? item.conduct : [];
      modalList.innerHTML = list.map(point => `<li>${point}</li>`).join('');
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderEvents(filter = 'all') {
    if (!eventsGrid) return;
    eventsGrid.innerHTML = '';

    const filtered = filter === 'all'
      ? eventItems
      : eventItems.filter(item => item.category === filter);

    if (!filtered.length) {
      eventsGrid.innerHTML = '<p style="color: var(--text-secondary);">No programs found for this category.</p>';
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('article');
      card.className = 'event-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View details for ${item.title}`);
      card.innerHTML = `
        <img class="event-thumb" src="${item.image}" alt="${item.title}">
        <div class="event-body">
          <span class="tag">${item.tag}</span>
          <h3>${item.title}</h3>
          <p>${item.shortDesc}</p>
          <span class="event-link">View curriculum &rarr;</span>
        </div>
      `;
      card.addEventListener('click', () => openModal(item));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(item);
        }
      });
      eventsGrid.appendChild(card);
    });
  }

  async function loadEvents() {
    if (!eventsGrid) return;
    try {
      const res = await fetch('events.json', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data) || !data.length) throw new Error('Empty events.json');
      eventItems = data;
    } catch (err) {
      console.warn('Could not fetch events.json, using fallback data:', err.message);
      eventItems = fallbackEvents;
    }
    renderEvents('all');
  }

  if (eventsGrid) {
    loadEvents();
  }

  if (filterBar) {
    filterBar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderEvents(btn.dataset.filter || 'all');
      });
    });
  }

  if (modal) {
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalDone) modalDone.addEventListener('click', closeModal);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }
})();
