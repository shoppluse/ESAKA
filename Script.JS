(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 1. Function switcher below the bouncing logo (index.html)
  const functionsList = [
    'IoT',
    'Websites',
    'Networking',
    'Computing',
    'Technical Support'
  ];
  const pill = document.getElementById('functionPill');
  const label = document.getElementById('functionLabel');
  let fnIndex = 0;

  if (pill && label) {
    setInterval(() => {
      pill.classList.add('switching');
      setTimeout(() => {
        fnIndex = (fnIndex + 1) % functionsList.length;
        label.textContent = functionsList[fnIndex];
        pill.classList.remove('switching');
      }, 280);
    }, 2200);
  }

  // 2. Events data for event.html (replace image URLs with your own images anytime)
  const eventItems = [
    {
      id: 'iot',
      tag: 'Hands-on Tech',
      title: 'IoT',
      shortDesc: 'Smart sensors, ESP32/Arduino fundamentals, and real-world connected device builds.',
      image: 'https://placehold.co/600x360/1b1b1e/9cc2ff?text=IoT+Workshop',
      lead: 'How smart gadgets sense, connect, and automate everyday life.',
      description: 'An interactive session introducing students and teams to the Internet of Things using live hardware demonstrations and practical prototypes.',
      conduct: [
        'Introduction to sensors (temperature, gas, motion, distance)',
        'Live microcontroller demos with Arduino and ESP32',
        'How Wi-Fi, Bluetooth, and cloud dashboards connect devices',
        'Building simple smart home and safety alert prototypes',
        'Idea-to-prototype roadmap for student projects'
      ]
    },
    {
      id: 'websites',
      tag: 'Digital Presence',
      title: 'Websites',
      shortDesc: 'Modern responsive web design, custom portals, and live deployment workflows.',
      image: 'https://placehold.co/600x360/1b1b1e/9cc2ff?text=Websites+%26+Apps',
      lead: 'Designing and launching fast, mobile-ready websites and web apps.',
      description: 'We cover end-to-end website creation tailored for schools, colleges, businesses, and student portfolios.',
      conduct: [
        'Planning layouts and mobile-first responsive UI',
        'Building clean pages with HTML, CSS, and JavaScript',
        'Creating enquiry and registration forms linked to Google Sheets',
        'Hosting and deploying websites on GitHub Pages and custom domains',
        'Ongoing maintenance, updates, and performance checks'
      ]
    },
    {
      id: 'networking',
      tag: 'Infrastructure',
      title: 'Networking',
      shortDesc: 'LAN setup, Wi-Fi coverage planning, router configuration, and connectivity troubleshooting.',
      image: 'https://placehold.co/600x360/1b1b1e/9cc2ff?text=Networking',
      lead: 'Keeping offices, classrooms, and devices reliably connected.',
      description: 'Practical guidance and setup sessions on local area networks, routers, switching, and secure wireless access.',
      conduct: [
        'Router, switch, and access point setup and placement',
        'Structured LAN cabling and office/lab network planning',
        'IP addressing, DNS basics, and Wi-Fi security best practices',
        'Diagnosing slow speeds, dropouts, and connectivity faults',
        'CCTV network integration and remote viewing setup'
      ]
    },
    {
      id: 'computing',
      tag: 'Hardware',
      title: 'Computing',
      shortDesc: 'Desktop and laptop setup, upgrades, refurbishment, and system selection guidance.',
      image: 'https://placehold.co/600x360/1b1b1e/9cc2ff?text=Computing',
      lead: 'Right-sized systems built for institutional and everyday performance.',
      description: 'We help schools, offices, and individuals choose, maintain, and extend the life of their computers.',
      conduct: [
        'System selection for computer labs, offices, and student needs',
        'RAM/SSD upgrades, thermal servicing, and refurbishment',
        'Operating system installation, drivers, and essential software setup',
        'Data backup planning and routine system health checks',
        'Hands-on PC hardware awareness sessions'
      ]
    },
    {
      id: 'support',
      tag: 'Assistance',
      title: 'Technical Support',
      shortDesc: 'Preventive maintenance, CCTV upkeep, troubleshooting, and dependable on-call help.',
      image: 'https://placehold.co/600x360/1b1b1e/9cc2ff?text=Technical+Support',
      lead: 'Practical, ongoing IT support that keeps your work moving.',
      description: 'Dedicated troubleshooting and maintenance support for websites, office systems, CCTV cameras, and local networks.',
      conduct: [
        'Software, printer, and peripheral troubleshooting',
        'CCTV installation verification and maintenance support',
        'Regular website content updates and uptime checks',
        'Basic cybersecurity hygiene and account safety guidance',
        'Scheduled preventive maintenance visits for organisations'
      ]
    }
  ];

  // Render side-by-side event cards on event.html
  const eventsRow = document.getElementById('eventsRow');
  const modal = document.getElementById('detailModal');
  const modalImage = document.getElementById('modalImage');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalLead = document.getElementById('modalLead');
  const modalDesc = document.getElementById('modalDesc');
  const modalList = document.getElementById('modalList');
  const modalClose = document.getElementById('modalClose');
  const modalDone = document.getElementById('modalDone');

  function openEventDetail(item) {
    if (!modal) return;
    modalImage.src = item.image;
    modalImage.alt = item.title;
    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    modalLead.textContent = item.lead;
    modalDesc.textContent = item.description;
    modalList.innerHTML = item.conduct.map(point => `<li>${point}</li>`).join('');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeEventDetail() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (eventsRow) {
    eventItems.forEach(item => {
      const card = document.createElement('article');
      card.className = 'event-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View details for ${item.title}`);
      card.innerHTML = `
        <img class="event-thumb" src="${item.image}" alt="${item.title}">
        <div class="event-info">
          <span class="event-tag">${item.tag}</span>
          <h3>${item.title}</h3>
          <p>${item.shortDesc}</p>
          <span class="event-cta">View details &rarr;</span>
        </div>
      `;
      card.addEventListener('click', () => openEventDetail(item));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openEventDetail(item);
        }
      });
      eventsRow.appendChild(card);
    });
  }

  if (modal) {
    modalClose.addEventListener('click', closeEventDetail);
    modalDone.addEventListener('click', closeEventDetail);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeEventDetail();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeEventDetail();
    });
  }

  // 3. 3D tilt on desktop cards
  if (reduce || !fine) return;
  document.querySelectorAll('[data-tilt]').forEach(card => {
    const max = 9;
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform =
        `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
})();
