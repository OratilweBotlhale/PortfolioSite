/* Shared helpers: escaping, covers, header behaviour, résumé dialog. */
(() => {
  const P = window.PORTFOLIO;
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const img = (name, alt, sizes, eager) =>
    `<img src="assets/img/${name}.webp" srcset="assets/img/${name}-sm.webp 720w, assets/img/${name}.webp 1400w" sizes="${sizes}" alt="${esc(alt)}" width="1400" height="875" ${eager ? "" : 'loading="lazy"'} decoding="async">`;
  const cover = (p, sizes = "(max-width:900px) 100vw, 50vw", eager) => {
    if (p.cover === "diagram") return `<ol class="flow" aria-label="${esc(p.name)} concept diagram">${p.diagram.map(d => `<li>${esc(d)}</li>`).join("")}</ol>`;
    if (p.cover) return img(p.cover, p.gallery?.[0]?.alt || p.name, sizes, eager);
    const host = p.live ? new URL(p.live).hostname : "";
    const [a, b] = p.hue || ["#176bff", "#ff3eb5"];
    return `<div class="neon" style="--a:${esc(a)};--b:${esc(b)}"><span>&lt;${esc(P.categories[p.category])} /&gt;</span><strong>${esc(p.name)}</strong><span>${esc(host)}</span></div>`;
  };
  const tags = t => t?.length ? `<ul class="tags" aria-label="Technologies">${t.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  const list = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const external = (url, label, cls = "btn small") => url ? `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${label} <span aria-hidden="true">↗</span></a>` : "";
  const draft = p => {
    if (!new URLSearchParams(location.search).has("draft")) return "";
    const missing = ["role", "problem", "approach", "implemented", "outcome", "cover", "status"].filter(k => !p[k] || p[k].length === 0);
    return missing.length ? `<p class="draft">Draft view · still to add: ${missing.join(", ")}</p>` : "";
  };
  window.UI = { esc, img, cover, tags, list, external, draft };

  document.querySelectorAll("[data-link]").forEach(a => {
    const k = a.dataset.link;
    a.href = k === "email" ? `mailto:${P.site.email}` : P.site[k];
  });
  document.querySelectorAll("[data-site]").forEach(el => el.textContent = P.site[el.dataset.site]);
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const menu = document.querySelector(".menu"), nav = document.querySelector(".nav");
  const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; };
  menu?.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav?.addEventListener("click", e => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav?.classList.contains("open")) { setMenu(false); menu.focus(); } });

  document.querySelectorAll("[data-resume]").forEach(el => {
    if (P.site.resume) { el.outerHTML = `<a class="${el.className}" href="${esc(P.site.resume)}" target="_blank" rel="noopener">View résumé</a>`; return; }
    el.addEventListener("click", () => {
      let d = document.getElementById("resume-note");
      if (!d) {
        d = document.createElement("dialog"); d.id = "resume-note"; d.className = "note"; d.setAttribute("aria-labelledby", "resume-title");
        d.innerHTML = `<h3 id="resume-title">Résumé being updated</h3><p>Email me and I'll send you the current version.</p><form method="dialog" class="actions"><a class="btn primary small" href="mailto:${esc(P.site.email)}?subject=R%C3%A9sum%C3%A9%20request">Request by email</a><button class="btn small">Close</button></form>`;
        document.body.append(d);
      }
      d.showModal();
    });
  });
})();
