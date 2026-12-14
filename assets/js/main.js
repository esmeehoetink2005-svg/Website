(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Vloeiend scrollen (Lenis), uit bij "minder beweging"
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  // Ankerlinks via Lenis, met ruimte voor de vaste balken bovenaan
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1); const el = id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#' + id);
  }));

  // Menu op telefoon
  const nav = document.querySelector('.nav'); const menuBtn = document.querySelector('.nav__menu');
  if (nav && menuBtn) {
    const setMenu = (open) => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.firstElementChild.textContent = open ? 'Sluiten' : 'Menu'; document.documentElement.style.overflow = open ? 'hidden' : ''; if (lenis) open ? lenis.stop() : lenis.start(); };
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    document.querySelector('.nav__links').addEventListener('click', (e) => { if (e.target.closest('a') && nav.classList.contains('open')) setMenu(false); }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  }

  // Slides vergroten
  const box = document.querySelector('.lightbox');
  if (box) {
    const big = box.querySelector('img');
    $$('.zoom').forEach((b) => b.addEventListener('click', () => {
      const im = b.querySelector('img'); big.src = im.src; big.alt = im.alt;
      if (box.showModal) box.showModal(); else box.setAttribute('open', '');
    }));
    box.querySelector('.lightbox__x').addEventListener('click', () => box.close());
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  }

  // Koppen woord voor woord laten opkomen
  $$('.split').forEach((el) => {
    const nodes = [...el.childNodes]; el.textContent = '';
    nodes.forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { el.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = part; w.append(s); el.append(w);
        });
      } else {
        const w = document.createElement('span'); w.className = 'w';
        const s = document.createElement('span'); s.append(n); w.append(s); el.append(w);
      }
    });
    el.querySelectorAll('.w > span').forEach((s, i) => { s.style.transitionDelay = (i * 45) + 'ms'; });
  });

  // Reveal bij scrollen
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv, .split, .skills, .rbars').forEach((el) => io.observe(el));

  // Tellers
  const fmt = (n, d) => n.toLocaleString('nl-NL', { minimumFractionDigits: d, maximumFractionDigits: d });
  const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target; cio.unobserve(el);
    const to = parseFloat(el.dataset.count), d = parseInt(el.dataset.dec || '0', 10), from = parseFloat(el.dataset.from || '0');
    if (reduce) { el.textContent = fmt(to, d); return; }
    const t0 = performance.now(), dur = 1400;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = fmt(from + (to - from) * (1 - Math.pow(1 - k, 3)), d); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => cio.observe(el));

  // Pixelhartje in de kaart "Vier bewijzen": vier rode blokjes per rij
  $$('[data-pix]').forEach((el) => {
    const on = [1,2,6,7, 9,10,11,12,13,14,15,16,17, 18,19,20,21,22,23,24,25,26, 28,29,30,31,32,33,34, 38,39,40,41,42, 48,49,50, 58];
    for (let i = 0; i < 63; i++) { const c = document.createElement('i'); if (on.includes(i)) c.className = 'r'; el.append(c); }
  });

  // Beursbord: cijfers klappen om tot de echte waarde
  const flapIn = (el) => {
    const cells = el.children.length ? [...el.children] : [el];
    cells.forEach((c, i) => {
      const final = c.textContent; if (reduce) return;
      let n = 0; const steps = 10 + i * 3;
      const tick = () => {
        n++;
        c.textContent = n >= steps ? final : final.replace(/\d/g, () => String(Math.floor(Math.random() * 10)));
        c.classList.remove('flip'); void c.offsetWidth; c.classList.add('flip');
        if (n < steps) setTimeout(tick, 70);
      };
      setTimeout(tick, 120);
    });
  };
  const fio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { fio.unobserve(e.target); flapIn(e.target); }
  }), { threshold: 0.6 });
  $$('[data-flap]').forEach((el) => fio.observe(el));

  // Vloeibare chrome in de footer beweegt mee met de muis
  const chromeG = document.getElementById('chromeG');
  const chromeSvg = document.querySelector('.chrome');
  if (reduce && chromeSvg && chromeSvg.pauseAnimations) chromeSvg.pauseAnimations();

  // Pixelbanden tussen hoofdstukken
  const bands = $$('[data-pixels]').map((el) => {
    const cols = getComputedStyle(el).getPropertyValue('--cols').trim() || 24;
    const n = parseInt(cols, 10) * 6; const cells = [];
    for (let i = 0; i < n; i++) {
      const c = document.createElement('i'); const r = Math.random();
      c.className = r < 0.28 ? 'r' : r < 0.62 ? 'g' : 'd';
      c.dataset.t = Math.random().toFixed(3); el.append(c); cells.push(c);
    }
    return { el, cells };
  });

  // Sticky "Oefenen / Feedback* / Competitie"
  const stack = document.querySelector('[data-stack]');
  const words = stack ? $$('.stack__words span', stack) : [];
  const cards = stack ? $$('.stack__card', stack) : [];

  // Objecten kantelen mee met de muis
  const tilts = $$('[data-tilt]');
  let mx = 0, my = 0;
  if (!reduce) window.addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });

  // Woorden lichten een voor een op terwijl je scrolt
  const scrubs = $$('.scrub').map((el) => {
    const walk = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const w = document.createElement('span'); w.className = 'sw'; w.textContent = part; frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el);
    return { el, words: $$('.sw', el) };
  });

  // Foto's en objecten bewegen elk met hun eigen snelheid
  const movers = $$('[data-speed]').map((el) => ({ el, v: parseFloat(el.dataset.speed), img: el.querySelector(':scope > img') }));

  const bar = document.querySelector('.progress');
  const clocks = $$('[data-clock]');
  const frame = () => {
    const h = document.documentElement; const vh = innerHeight;
    const p = Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    if (bar) bar.style.width = (p * 100).toFixed(2) + '%';
    const left = Math.round(900 * (1 - p));
    const txt = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
    clocks.forEach((c) => { if (c.textContent !== txt) c.textContent = txt; });

    bands.forEach(({ el, cells }) => {
      const r = el.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const wave = 1 - Math.abs(k - 0.5) * 2; // vol in het midden, leeg aan de randen
      cells.forEach((c) => c.classList.toggle('on', reduce ? true : parseFloat(c.dataset.t) < wave * 1.15));
    });

    if (stack) {
      const r = stack.getBoundingClientRect();
      const k = Math.min(0.999, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      const idx = reduce ? -1 : Math.floor(k * 3);
      words.forEach((w, i) => w.classList.toggle('on', i === idx));
      cards.forEach((c, i) => c.classList.toggle('on', i === idx));
    }

    if (!reduce) {
      scrubs.forEach(({ el, words }) => {
        const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
        const k = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.45 + r.height * 0.6)));
        const n = Math.round(k * words.length);
        words.forEach((w, i) => w.classList.toggle('on', i < n));
      });
      const f = innerWidth < 700 ? 0.5 : 1;
      movers.forEach(({ el, v, img }) => {
        const r = el.getBoundingClientRect(); if (r.bottom < -300 || r.top > vh + 300) return;
        const d = r.top + r.height / 2 - vh / 2;
        el.style.setProperty('--py', (d * v * f).toFixed(1) + 'px');
        if (img) img.style.setProperty('--iy', (d * -0.05 * f).toFixed(1) + 'px');
      });
    }
    if (!reduce) tilts.forEach((t) => {
      const r = t.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
      const c = (r.top + r.height / 2) / vh - 0.5;
      t.style.transform = `perspective(900px) rotateY(${(mx * 18).toFixed(2)}deg) rotateX(${(-my * 12 + c * 10).toFixed(2)}deg) rotateZ(${(c * -4).toFixed(2)}deg)`;
    });
    if (chromeG && !reduce) chromeG.setAttribute('transform', `translate(${(mx * 60).toFixed(1)} ${(my * 40).toFixed(1)}) rotate(${(mx * 3).toFixed(2)} 600 300)`);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  // Actieve menu-link
  const links = $$('.nav__links a');
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const sio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.classList.remove('is-active'));
    map.get(e.target.id)?.classList.add('is-active');
  }), { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) sio.observe(s); });
  $$('article[id^="bewijs-"]').forEach((a) => { map.set(a.id, map.get('bewijzen')); sio.observe(a); });
  const st = document.querySelector('.statement'); if (st) { st.id = st.id || 'statement'; map.set(st.id, map.get('bewijzen')); sio.observe(st); }
})();
