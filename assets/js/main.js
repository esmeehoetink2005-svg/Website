(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Ticker: duplicate content for a seamless loop
  const track = document.querySelector('.ticker__track');
  if (track) track.innerHTML += track.innerHTML;

  // Progress bar + 15:00 countdown linked to scroll
  const bar = document.querySelector('.progress');
  const clock = document.querySelector('[data-clock]');
  const onScroll = () => {
    const h = document.documentElement;
    const p = Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    if (bar) bar.style.width = (p * 100).toFixed(2) + '%';
    if (clock) {
      const left = Math.round(900 * (1 - p));
      clock.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
    }
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.rv, .skills, .rbars').forEach((el) => io.observe(el));

  // Count-up numbers
  const fmt = (n, d) => n.toLocaleString('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d });
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target; cio.unobserve(el);
      const to = parseFloat(el.dataset.count); const d = parseInt(el.dataset.dec || '0', 10);
      const pre = el.dataset.pre || ''; const suf = el.dataset.suf || '';
      if (reduce) { el.textContent = pre + fmt(to, d) + suf; return; }
      const from = parseFloat(el.dataset.from || '0'); const t0 = performance.now(); const dur = 1200;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur); const v = from + (to - from) * (1 - Math.pow(1 - k, 3));
        el.textContent = pre + fmt(v, d) + suf;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));

  // Words that light up while scrolling
  document.querySelectorAll('.lit').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    const gold = (el.dataset.gold || '').split('|').filter(Boolean);
    el.innerHTML = words.map((w) => `<span class="${gold.some((g) => w.toLowerCase().includes(g)) ? 'gold' : ''}">${w}</span>`).join(' ');
  });
  const lightUp = () => {
    document.querySelectorAll('.lit').forEach((el) => {
      const r = el.getBoundingClientRect(); const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const spans = el.querySelectorAll('span'); const n = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle('on', i < n));
    });
  };
  if (!reduce) { document.addEventListener('scroll', lightUp, { passive: true }); lightUp(); }

  // Active nav link
  const links = [...document.querySelectorAll('.nav__links a')];
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const sio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { links.forEach((a) => a.classList.remove('is-active')); map.get(e.target.id)?.classList.add('is-active'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) sio.observe(s); });
  // De vier case files horen bij "Mijn bewijzen"
  document.querySelectorAll('article[id^="bewijs-"]').forEach((a) => { map.set(a.id, map.get('bewijzen')); sio.observe(a); });
})();
