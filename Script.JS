(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.getElementById('year').textContent = new Date().getFullYear();
  if (reduce || !fine) return;

  // 3D tilt on every card: leans toward the pointer
  document.querySelectorAll('[data-tilt]').forEach(card => {
    const max = 9; // degrees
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

  // Hero cube: the whole scene tilts with the pointer
  const stage = document.getElementById('stage');
  const tilt = document.getElementById('tilt');
  stage.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `rotateX(${(-y * 28).toFixed(2)}deg) rotateY(${(x * 28).toFixed(2)}deg)`;
  });
  stage.addEventListener('pointerleave', () => {
    tilt.style.transform = '';
  });
})();
