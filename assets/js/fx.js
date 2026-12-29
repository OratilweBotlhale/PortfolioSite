/* Motion layer: network background, reveals, typing, tilt. Everything works without it.
   Respects the system "reduce motion" setting and the on-page Motion switch. */
(() => {
  const root = document.documentElement, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let on = !reduce;
  try { if (localStorage.getItem("motion") === "off") on = false; } catch {}

  const toggle = document.createElement("button");
  toggle.type = "button"; toggle.className = "motion";
  document.body.append(toggle);

  // Network background that follows the pointer
  const c = document.getElementById("net"), x = c.getContext("2d"), mouse = { x: -999, y: -999 };
  let dots = [], frame;
  const size = () => {
    const d = Math.min(devicePixelRatio, 2);
    c.width = innerWidth * d; c.height = innerHeight * d; x.setTransform(d, 0, 0, d, 0, 0);
    dots = Array.from({ length: Math.min(90, innerWidth / 16 | 0) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45 }));
    draw(false);
  };
  const line = (a, b, rgb, alpha) => { x.strokeStyle = `rgba(${rgb},${alpha})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); };
  function draw(move) {
    x.clearRect(0, 0, innerWidth, innerHeight);
    dots.forEach((p, i) => {
      if (move) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > innerWidth) p.vx *= -1; if (p.y < 0 || p.y > innerHeight) p.vy *= -1; }
      x.fillStyle = i % 3 ? "#8d3bff" : "#54f7d1"; x.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      for (let j = i + 1; j < dots.length; j++) { const d = Math.hypot(p.x - dots[j].x, p.y - dots[j].y); if (d < 130) line(p, dots[j], "124,92,255", .28 * (1 - d / 130)); }
      const m = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (m < 190) line(p, mouse, "84,247,209", .55 * (1 - m / 190));
    });
  }
  const loop = () => { draw(true); frame = requestAnimationFrame(loop); };

  // Code card types itself once
  const typed = document.getElementById("typed"), source = typed?.textContent;
  const paint = t => typed.innerHTML = t.replace(/(".*?")|\b(const)\b|^(\s+\w+):/gm, (m, str, kw, key) => str ? `<em>${str}</em>` : kw ? `<b>${kw}</b>` : `<i>${key}</i>:`);
  let timer;
  const type = () => { let n = 0; clearInterval(timer); timer = setInterval(() => { paint(source.slice(0, n += 2)); if (n >= source.length) clearInterval(timer); }, 28); };

  // Reveal on scroll, with a count-up for academic figures
  const count = el => { const end = +el.dataset.count, t0 = performance.now(); const tick = t => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(end * k); if (k < 1 && on) requestAnimationFrame(tick); else el.textContent = end; }; requestAnimationFrame(tick); };
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in"); e.target.querySelectorAll("[data-count]").forEach(n => on && count(n)); seen.unobserve(e.target);
  }), { rootMargin: "0px 0px -8% 0px" });
  const watch = () => document.querySelectorAll(".head,.about>*,.edu,.stack-row,.lab>li,.card,.timeline li,.case-row,.contact h2").forEach(el => { if (!el.classList.contains("reveal")) { el.classList.add("reveal"); seen.observe(el); } });
  watch();
  const grid = document.getElementById("grid");
  if (grid) new MutationObserver(watch).observe(grid, { childList: true });

  // Cursor spotlight and 3D tilt
  addEventListener("pointermove", e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    const el = e.target.closest?.(".cover,.stack-row,.lab>li");
    if (!on || !el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`); el.style.setProperty("--my", `${py * 100}%`);
    if (el.matches(".cover") && el.closest(".card")) el.style.transform = `perspective(900px) rotateX(${(.5 - py) * 7}deg) rotateY(${(px - .5) * 7}deg)`;
  });
  document.addEventListener("pointerout", e => { const el = e.target.closest?.(".cover"); if (el && !el.contains(e.relatedTarget)) el.style.transform = ""; });

  // Scroll progress and active menu link
  const bar = document.querySelector(".progress"), links = [...document.querySelectorAll(".nav a")];
  const onScroll = () => {
    bar.style.transform = `scaleX(${scrollY / Math.max(1, root.scrollHeight - innerHeight)})`;
    const now = links.filter(a => { const s = a.hash && document.querySelector(a.hash); return s && s.getBoundingClientRect().top < innerHeight * .4; }).pop();
    links.forEach(a => a.classList.toggle("active", a === now));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  function apply() {
    root.classList.toggle("still", !on);
    toggle.textContent = `Motion: ${on ? "on" : "off"}`; toggle.setAttribute("aria-pressed", on);
    cancelAnimationFrame(frame); clearInterval(timer);
    if (on) { loop(); if (typed) type(); } else { draw(false); if (typed) paint(source); document.querySelectorAll(".cover").forEach(el => el.style.transform = ""); }
  }
  toggle.addEventListener("click", () => { on = !on; try { localStorage.setItem("motion", on ? "on" : "off"); } catch {} apply(); });
  addEventListener("resize", size);
  size(); apply();
})();
