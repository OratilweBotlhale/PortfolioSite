(() => {
  const P = window.PORTFOLIO, { esc, cover, tags, list, external, draft } = window.UI;
  const $ = s => document.querySelector(s);
  const grid = $("#grid"), filters = $("#filters"), drawer = $("#quick"), body = $("#quick-body");
  let filter = "all", current = null;
  const visible = () => P.projects.filter(p => filter === "all" || p.category === filter);
  // Lead card full width, two asymmetric rows, then pairs. A lone last card goes full width.
  const sizeFor = (i, n) => i === 0 || (i === n - 1 && i % 2 === 1) ? "wide" : ["broad", "tall", "tall", "broad"][i - 1] || "";

  function renderGrid() {
    grid.innerHTML = visible().map((p, i) => {
      const size = sizeFor(i, visible().length);
      return `<li class="card ${size}">
        <div class="cover">${cover(p, size === "wide" ? "(max-width:900px) 100vw, 66vw" : undefined)}</div>
        <div>
          <div class="meta mono">${p.status ? `<span class="badge">${esc(p.status)}</span>` : ""}<span>${esc(P.categories[p.category])}</span></div>
          <h3>${esc(p.name)}</h3><p>${esc(p.summary)}</p>${tags(p.tech)}
          <div class="actions">
            <button type="button" class="btn small" data-quick="${p.id}" aria-haspopup="dialog">Quick look<span class="sr"> at ${esc(p.name)}</span></button>
            <a class="link" href="project.html?id=${p.id}">View case study<span class="sr">: ${esc(p.name)}</span></a>
          </div>
        </div></li>`;
    }).join("");
    $("#count").textContent = `${visible().length} projects shown`;
  }

  const used = Object.keys(P.categories).filter(k => P.projects.some(p => p.category === k));
  filters.innerHTML = [["all", "All projects"], ...used.map(k => [k, P.categories[k]])].map(([k, label]) =>
    `<button type="button" class="pill" data-filter="${k}" aria-pressed="${k === filter}">${esc(label)}<sup>${P.projects.filter(p => k === "all" || p.category === k).length}</sup></button>`).join("");
  filters.addEventListener("click", e => {
    const b = e.target.closest("[data-filter]"); if (!b) return;
    filter = b.dataset.filter;
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderGrid();
  });

  function show(id) {
    const items = visible(), p = P.projects.find(x => x.id === id); if (!p) return;
    current = id;
    const row = (t, v) => v && v.length ? `<dt>${t}</dt><dd>${Array.isArray(v) ? list(v) : esc(v)}</dd>` : "";
    const gaps = [["role", p.role], ["challenge", p.problem], ["approach", p.approach], ["personal contribution", p.implemented]].filter(x => !x[1]).map(x => x[0]);
    $("#quick-pos").textContent = `${items.findIndex(x => x.id === id) + 1} / ${items.length}`;
    body.innerHTML = `
      <span class="label">${esc(P.categories[p.category])}</span><h2 id="quick-title">${esc(p.name)}</h2>
      <p class="muted">${esc(p.summary)}</p><div class="cover">${cover(p, "640px", true)}</div>${draft(p)}
      <dl class="facts">${row("My role", p.role)}${row("The challenge", p.problem)}${row("My approach", p.approach)}
      ${row("Technologies", p.tech?.join(" · "))}${row("What I implemented", p.implemented)}${row("Outcome / status", p.outcome || p.status)}</dl>
      ${gaps.length ? `<p class="muted mono">Not written up yet: ${gaps.join(", ")}.</p>` : ""}
      ${p.note ? `<p class="muted mono">${esc(p.note)}</p>` : ""}
      <div class="actions"><a class="btn primary small" href="project.html?id=${p.id}">View case study</a>${external(p.live, "Visit site")}${external(p.github, "Source code")}</div>`;
    if (!drawer.open) drawer.showModal();
    drawer.scrollTop = 0;
  }
  const step = d => { const items = visible(), i = items.findIndex(x => x.id === current); show(items[(i + d + items.length) % items.length].id); };

  grid.addEventListener("click", e => { const b = e.target.closest("[data-quick]"); if (b) show(b.dataset.quick); });
  $("#quick-prev").addEventListener("click", () => step(-1));
  $("#quick-next").addEventListener("click", () => step(1));
  $("#quick-close").addEventListener("click", () => drawer.close());
  drawer.addEventListener("click", e => { if (e.target === drawer) drawer.close(); });
  drawer.addEventListener("keydown", e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
  // Return focus to the card for the project last viewed.
  drawer.addEventListener("close", () => grid.querySelector(`[data-quick="${current}"]`)?.focus());

  $("#skills-list").innerHTML = P.skills.map(g => `<div class="stack-row"><h3>${esc(g.title)}</h3><ul class="chips">${g.items.map(([n, l]) =>
    `<li class="${l}">${esc(n)}${l === "learning" ? " · learning" : ""}</li>`).join("")}</ul></div>`).join("");

  $("#lab-list").innerHTML = P.lab.map(x => {
    const head = `<span class="badge">${esc(x.status || x.type)}</span><h3>${esc(x.title)}</h3><span class="label">${esc(x.type)}</span><p>${esc(x.text)}</p>`;
    if (x.blueprint) return `<li class="blueprint"><div>${head}</div><ol class="slots" aria-label="Planned write-up sections"><li>01 architecture diagram</li><li>02 infrastructure decisions</li><li>03 security</li><li>04 deployment</li><li>05 cost</li><li>06 lessons learned</li></ol></li>`;
    const ext = x.link?.startsWith("http");
    return `<li>${head}${x.link ? `<a class="link" href="${esc(x.link)}"${ext ? ' target="_blank" rel="noopener"' : ""}>${esc(x.linkText)}</a>` : ""}</li>`;
  }).join("");

  $("#timeline").innerHTML = P.journey.map(j => `<li class="${j.future ? "future" : ""}"><span class="mono muted">${esc(j.when)}</span><div><h3>${esc(j.title)}</h3><p>${esc(j.where)}</p></div><p>${esc(j.text)}</p></li>`).join("");
  $("#credentials").innerHTML = P.credentials.map(c => `<li>${esc(c)}</li>`).join("");

  $("#education").innerHTML = P.education.map(e => `<li><strong><span data-count="${e.value}">${e.value}</span>${esc(e.suffix)}</strong><p>${esc(e.label)}</p></li>`).join("");

  renderGrid();
  // Content is injected after load, so re-apply any #section link.
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
})();
