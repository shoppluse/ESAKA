(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = id => document.getElementById(id);
  $('year').textContent = new Date().getFullYear();

  // Scroll progress bar
  const bar = $('bar');
  const prog = () => { bar.style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight || 1) * 100) + '%'; };
  addEventListener('scroll', prog, { passive: true }); prog();

  // Network background: drifting nodes that link to each other and to the pointer
  const c = $('net'), g = c.getContext('2d');
  let w, h, pts = [], m = { x: -999, y: -999 };
  const link = (a, b, d, al) => {
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    if (dist < d) {
      g.strokeStyle = `rgba(124,140,255,${al * (1 - dist / d)})`;
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    }
  };
  const size = () => {
    const d = devicePixelRatio || 1;
    w = innerWidth; h = innerHeight;
    c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
    pts = Array.from({ length: Math.min(Math.round(w * h / 18000), 90) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
    }));
  };
  const draw = () => {
    g.clearRect(0, 0, w, h);
    pts.forEach((p, i) => {
      if (!reduce) { p.x += p.vx; p.y += p.vy; }
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      g.fillStyle = 'rgba(156,194,255,.7)';
      g.beginPath(); g.arc(p.x, p.y, 1.6, 0, 6.283); g.fill();
      for (let j = i + 1; j < pts.length; j++) link(p, pts[j], 130, .28);
      link(p, m, 170, .55);
    });
    if (!reduce) requestAnimationFrame(draw);
  };
  addEventListener('resize', size);
  addEventListener('pointermove', e => { m.x = e.clientX; m.y = e.clientY; });
  size(); draw();

  if (reduce) return;

  // Cards fly in with a 3D flip, staggered within their row
  const cards = [...document.querySelectorAll('[data-tilt]')];
  cards.forEach(el => el.classList.add('pre', 'rv'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; io.unobserve(el);
    const i = [...el.parentElement.children].indexOf(el);
    setTimeout(() => { el.classList.remove('pre'); setTimeout(() => el.classList.remove('rv'), 1000); }, i * 130);
  }), { threshold: .15 });
  cards.forEach(el => io.observe(el));

  if (!fine) return;

  // 3D tilt + glare following the pointer
  cards.forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.setProperty('--mx', (x + .5) * 100 + '%');
      card.style.setProperty('--my', (y + .5) * 100 + '%');
      card.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  // Hero scene tilts with the pointer
  const stage = $('stage'), tilt = $('tilt');
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    tilt.style.transform = `rotateX(${(-y * 28).toFixed(2)}deg) rotateY(${(x * 28).toFixed(2)}deg)`;
  });
  stage.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
})();
