/* Portfolio Vrije Ruimte, Esmee Hoetink */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* handgeschreven notities: een pennetje schrijft ze uit */
  const PEN = '<svg viewBox="0 0 40 40" aria-hidden="true"><g transform="rotate(-38 4 36)"><path d="M4 36 L10 32.5 L10 39.5 Z" fill="#2b1118"/><rect x="10" y="32.5" width="6" height="7" fill="#bcd8f1"/><rect x="16" y="32" width="22" height="8" rx="2" fill="#7a1631"/><rect x="31" y="32" width="2.2" height="8" fill="#e6a5bb"/></g></svg>';
  if (!reduce) {
    document.querySelectorAll(".note").forEach((n) => {
      const text = n.textContent;
      n.classList.add("write");
      n.innerHTML = '<span class="ink"></span><span class="pen">' + PEN + "</span>";
      n.querySelector(".ink").textContent = text;
      n.style.setProperty("--dur", Math.max(1.2, Math.min(3.2, text.length * 0.11)) + "s");
      const go = () => n.classList.add("is-writing");
      if (n.closest(".hero")) { setTimeout(go, 700); return; }
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { go(); io.disconnect(); } }, { threshold: 0.6 });
      io.observe(n);
    });
  }

  /* clips: niet bewegen bij reduced motion, pauzeren buiten beeld */
  document.querySelectorAll("video.clip").forEach((v) => {
    if (reduce) { v.removeAttribute("autoplay"); v.pause(); return; }
    new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }).observe(v);
  });
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ── 1. Achtergrond van de opening ──
     Een eigen video (assets/video/hero.mp4) heeft voorrang.
     Zolang die er niet is, tekent het canvas een rustig, filmisch lichtspel:
     zacht licht dat over de ruimte schuift en een dunne geluidsgolf van het gesprek. */
  const hero = $(".hero");
  const video = $(".hero-media video");
  if (video) {
    const ready = () => hero.classList.add("has-video");
    if (video.readyState >= 2) ready(); else video.addEventListener("loadeddata", ready);
    if (reduce) video.removeAttribute("autoplay");
  }

  const canvas = $(".hero-media canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = 1, running = true, t0 = performance.now();

    const lights = [
      { x: .30, y: .30, r: .55, c: [232, 168, 72], a: .26, sx: .00011, sy: .00007, p: 0 },
      { x: .74, y: .58, r: .50, c: [184, 24, 90], a: .16, sx: .00008, sy: .00010, p: 2 },
      { x: .55, y: .85, r: .65, c: [52, 84, 160], a: .26, sx: .00006, sy: .00009, p: 4 },
    ];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      const t = now - t0;
      ctx.fillStyle = "#0f1626";
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = "lighter";
      for (const L of lights) {
        const x = (L.x + Math.sin(t * L.sx + L.p) * .12) * w;
        const y = (L.y + Math.cos(t * L.sy + L.p) * .10) * h;
        const r = L.r * Math.max(w, h);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, `rgba(${L.c},${L.a})`);
        g.addColorStop(1, `rgba(${L.c},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // geluidsgolf: dunne lijnen die zacht ademen, als een gesprek in de verte
      const mid = h * .44;
      for (let k = 0; k < 18; k++) {
        ctx.beginPath();
        const amp = (h * .05) * (1 - k / 22);
        const phase = t * .00025 + k * .22;
        for (let x = 0; x <= w; x += 8) {
          const u = x / w;
          const env = Math.sin(Math.PI * u) ** 1.6;
          const y = mid + Math.sin(u * 9 + phase) * amp * env + Math.sin(u * 23 - phase * 1.7) * amp * .35 * env + (k - 9) * 1.4;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(243, 222, 180, ${0.035 + (k % 6 === 0 ? .05 : 0)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (now) => {
      if (!running) return;
      draw(now);
      requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", () => { resize(); if (reduce) draw(performance.now()); });

    if (reduce) {
      draw(t0 + 20000);
    } else {
      requestAnimationFrame(loop);
      const io = new IntersectionObserver(([e]) => {
        const vis = e.isIntersecting && !document.hidden;
        if (vis && !running) { running = true; requestAnimationFrame(loop); }
        if (!vis) running = false;
      });
      io.observe(hero);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) running = false;
        else if (hero.getBoundingClientRect().bottom > 0 && !running) { running = true; requestAnimationFrame(loop); }
      });
    }
  }

  /* ── 2. Ondertitels ──
     Echte zinnen uit de transcripties. De afspeelkop springt naar het moment in het gesprek. */
  const subs = $(".subs");
  if (subs) {
    const lines = JSON.parse($("#subs-data").textContent);
    const line = $(".subs-line", subs), meta = $(".subs-meta", subs);
    const fill = $(".playbar-fill"), head = $(".playbar-head");
    let i = 0;
    const show = () => {
      const L = lines[i];
      line.textContent = `“${L.q}”`;
      meta.textContent = `${L.who}, ${L.when}, ${L.ts}`;
      const pct = Math.min(100, (L.s / 900) * 100);
      fill.style.width = pct + "%";
      head.style.left = pct + "%";
    };
    show();
    if (!reduce) {
      setInterval(() => {
        subs.classList.add("is-out");
        setTimeout(() => { i = (i + 1) % lines.length; show(); subs.classList.remove("is-out"); }, 650);
      }, 5200);
    }
  }

  /* ── 3. Navigatie: actief hoofdstuk en voortgang ── */
  const navLinks = $$(".site-nav ol a");
  const chapters = navLinks.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const setActive = (id) => navLinks.forEach(a => a.setAttribute("aria-current", a.getAttribute("href") === "#" + id ? "true" : "false"));
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  chapters.forEach(c => cio.observe(c));

  const progress = $(".progress");
  const main = $("#inhoud");
  const onScroll = () => {
    const r = main.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = Math.max(0, Math.min(1, -r.top / Math.max(1, total)));
    progress.style.width = (p * 100).toFixed(2) + "%";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── 4. Tijdbalken ──
     data-dur: lengte in seconden. data-items: segmenten (s, e) en punten (s).
     Elk segment of punt is een knop met een korte uitleg; een link springt naar het bewijs. */
  const fmt = (sec) => {
    const m = Math.floor(sec / 60), s = Math.round(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  $$(".tbar").forEach(bar => {
    const dur = +bar.dataset.dur;
    const start = +(bar.dataset.start || 0);
    const items = JSON.parse(bar.dataset.items || "[]");
    const track = document.createElement("div");
    track.className = "track";
    bar.appendChild(track);

    items.forEach(it => {
      const el = document.createElement(it.href ? "a" : "button");
      if (it.href) { el.href = it.href; el.setAttribute("role", "button"); } else { el.type = "button"; }
      const left = ((it.s - start) / dur) * 100;
      const time = it.e != null ? `${it.ts || fmt(it.s)} tot ${it.te || fmt(it.e)}` : (it.ts || fmt(it.s));
      if (it.e != null) {
        el.className = "seg" + (it.est ? " est" : "") + (it.off ? " off" : "");
        el.style.left = left + "%";
        el.style.width = (((it.e - it.s) / dur) * 100) + "%";
      } else {
        el.className = "pt";
        el.style.left = left + "%";
      }
      if (!it.off) el.style.backgroundColor = it.c ? `var(--${it.c})` : "var(--ink)";
      el.setAttribute("aria-label", `${time}: ${it.label}`);
      const tip = document.createElement("span");
      tip.className = "tip" + (left > 70 ? " r" : left < 25 ? " l" : "");
      tip.innerHTML = `<b>${time}</b>${it.label}`;
      el.appendChild(tip);
      if (!it.href) el.addEventListener("click", () => {
        $$(".tbar .is-open").forEach(o => o !== el && o.classList.remove("is-open"));
        el.classList.toggle("is-open");
      });
      bar.appendChild(el);
    });

    if (bar.dataset.scale !== "none") {
      const scale = document.createElement("div");
      scale.className = "tbar-scale";
      scale.setAttribute("aria-hidden", "true");
      const marks = bar.dataset.marks ? JSON.parse(bar.dataset.marks) : [0, 300, 600, 900].filter(m => m <= dur);
      if (!bar.dataset.marks && marks[marks.length - 1] !== dur && dur - marks[marks.length - 1] > 60) marks.push(dur);
      marks.forEach(m => {
        const s = document.createElement("span");
        s.style.left = ((m - start) / dur) * 100 + "%";
        s.textContent = fmt(m);
        scale.appendChild(s);
      });
      bar.insertAdjacentElement("afterend", scale);
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".tbar")) $$(".tbar .is-open").forEach(o => o.classList.remove("is-open"));
  });

  /* ── 5. Voor/na-schuif en tabbladen bij de slides ── */
  $$(".compare").forEach(c => {
    const input = $("input", c);
    const set = () => c.style.setProperty("--pos", input.value + "%");
    input.addEventListener("input", set);
    set();
  });

  $$(".tabs").forEach(t => {
    const tabs = $$('[role="tab"]', t);
    const panels = $$('[role="tabpanel"]', t);
    const select = (tab) => {
      tabs.forEach(x => { const on = x === tab; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; });
      panels.forEach(p => p.hidden = p.id !== tab.getAttribute("aria-controls"));
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
      });
    });
  });
})();
