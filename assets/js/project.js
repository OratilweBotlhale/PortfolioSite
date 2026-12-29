(() => {
  const P = window.PORTFOLIO, { esc, img, cover, tags, list, external, draft } = window.UI;
  const root = document.getElementById("case");
  const id = new URLSearchParams(location.search).get("id");
  const i = P.projects.findIndex(p => p.id === id), p = P.projects[i];
  if (!p) {
    root.innerHTML = `<div class="shell case-head"><h1>Project not found</h1><p>That link doesn't match a project.</p><a class="btn primary" href="index.html#work">Back to selected work</a></div>`;
    return;
  }
  document.title = `${p.name} — case study · ${P.site.name}`;
  document.querySelector('meta[name="description"]').content = p.summary;

  const text = v => `<p>${esc(v)}</p>`;
  const flow = v => `<ol class="arch">${v.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
  const gallery = p.gallery?.length > 1 ? p.gallery.slice(1) : null;
  // [heading, value, renderer]. A section only appears when its value exists.
  const sections = [
    ["The problem", p.problem, text], ["Goals and requirements", p.goals, list], ["My role", p.role, text],
    ["Approach", p.approach, text], ["Design and architecture decisions", p.decisions, list], ["How it flows", p.architecture, flow],
    ["Model or service", p.model, text], ["What I implemented", p.implemented, list],
    ["Screens", gallery, g => `<div class="gallery">${g.map(s => img(s.src, s.alt, "(max-width:900px) 100vw, 66vw")).join("")}</div>`],
    ["Testing", p.testing, text], ["Security", p.security, text], ["Deployment", p.deployment, text], ["Cost", p.cost, text],
    ["Challenges", p.challenges, list], ["Outcome", p.outcome, text], ["Limitations and lessons", p.lessons, list]
  ];
  // With ?draft in the address, empty sections show the field to fill in data.js.
  const drafting = new URLSearchParams(location.search).has("draft");
  const keys = ["problem", "goals", "role", "approach", "decisions", "architecture", "model", "implemented", "gallery", "testing", "security", "deployment", "cost", "challenges", "outcome", "lessons"];
  const filled = sections.map(([h, v, r], n) => v && v.length ? [h, v, r] : drafting ? [h, keys[n], k => `<p class="draft">Empty. In assets/js/data.js, find id "${esc(p.id)}" and add: ${esc(k)}</p>`] : null).filter(Boolean);
  const prev = P.projects[(i - 1 + P.projects.length) % P.projects.length], next = P.projects[(i + 1) % P.projects.length];

  root.innerHTML = `<article class="shell">
    <header class="case-head"><a class="link mono" href="index.html#work">← All work</a>
      <div class="meta mono">${p.status ? `<span class="badge">${esc(p.status)}</span>` : ""}<span>${esc(P.categories[p.category])}</span></div>
      <h1>${esc(p.name)}</h1><p>${esc(p.summary)}</p>${tags(p.tech)}
      <div class="actions">${external(p.live, "Visit live site", "btn primary")}${external(p.github, "View source", "btn")}</div></header>
    <div class="cover case-hero">${cover(p, "100vw", true)}</div>${draft(p)}
    ${p.note ? `<p class="muted mono">${esc(p.note)}</p>` : ""}
    ${filled.map(([h, v, r]) => `<section class="case-row"><h2>${h}</h2><div>${r(v)}</div></section>`).join("")}
    ${!drafting && filled.length < 3 ? `<section class="case-row"><h2>Full write-up</h2><div><p>The detailed case study is still being written. <a href="mailto:${esc(P.site.email)}">Ask me about this project</a>.</p></div></section>` : ""}
    <nav class="pager" aria-label="More projects"><a class="btn" href="project.html?id=${prev.id}">← ${esc(prev.name)}</a><a class="btn" href="project.html?id=${next.id}">${esc(next.name)} →</a></nav>
  </article>`;
})();
