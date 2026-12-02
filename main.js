// Renders every page from content.js. You shouldn't need to edit this file.

const $ = (sel) => document.querySelector(sel);
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const projectUrl = (p) => `project.html?id=${encodeURIComponent(p.id)}`;
const page = document.body.dataset.page;

/* ---------- smooth page transitions (fallback for browsers without View Transitions) ---------- */
(function pageTransitions() {
  const nativeVT = "onpagereveal" in window;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (nativeVT || reduce) return;
  document.documentElement.classList.add("fade-nav");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    const samePage = url.pathname === location.pathname && url.search === location.search;
    if (url.origin !== location.origin || samePage || !/\.html$|\/$/.test(url.pathname)) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => (location.href = a.href), 180);
  });
  // coming back via the browser's back button shouldn't leave the page faded out
  addEventListener("pageshow", (e) => e.persisted && document.body.classList.remove("leaving"));
})();

/* ---------- theme ---------- */
(function theme() {
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
  } catch (e) {}
  document.querySelectorAll(".theme-toggle").forEach((btn) =>
    btn.addEventListener("click", () => {
      const dark =
        root.dataset.theme === "dark" ||
        (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
      root.dataset.theme = dark ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    })
  );
})();

/* ---------- nav: active link + frosted bar once past the gradient header ---------- */
document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === page));
(function navScroll() {
  const nav = $(".nav");
  const hero = $(".hero");
  const update = () => nav.classList.toggle("scrolled", scrollY > (hero ? hero.offsetHeight - 80 : 40));
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();

/* ---------- shared fields ---------- */
document.querySelectorAll("[data-field]").forEach((el) => (el.textContent = SITE[el.dataset.field] || ""));
document.querySelectorAll("[data-src]").forEach((el) => (el.src = SITE[el.dataset.src] || ""));
document.querySelectorAll("[data-life]").forEach((el) => (el.textContent = SITE.life?.[el.dataset.life] || ""));
document.querySelectorAll("#resume-link").forEach((el) => (el.href = SITE.resume));
$("#year").textContent = new Date().getFullYear();

const titles = { home: `${SITE.name} | ${SITE.title}`, projects: "Projects", experience: "Experience & Research", life: SITE.life?.pageTitle };
if (titles[page]) document.title = page === "home" ? titles.home : `${titles[page]} | ${SITE.name}`;

/* ---------- hero (home) ---------- */
if ($("#hero-card")) {
  const hero = PROJECTS.find((p) => p.featured) || PROJECTS[0];
  if (hero) {
    const hc = $("#hero-card");
    hc.href = projectUrl(hero);
    hc.innerHTML = `
      <div class="hc-handle"></div>
      <div class="hc-label"><span>Featured project</span><span>${esc(hero.year)} ↗</span></div>
      <div class="hc-img"><img src="${esc(hero.cover)}" alt=""></div>
      <h3>${esc(hero.title)}</h3>
      ${hero.specs?.length ? `<dl class="hc-specs">${hero.specs.slice(0, 2).map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join("")}</dl>` : ""}`;
  }
}
if ($("#stats")) {
  $("#stats").innerHTML = SITE.stats.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join("");
}

/* ---------- project cards ---------- */
const card = (p, big) => `
  <a class="card ${big ? "featured" : ""}" href="${projectUrl(p)}" data-tags="${esc(p.tags.join("|"))}">
    <div class="card-img"><img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy"></div>
    <div class="card-body">
      <div class="card-meta"><span>${esc(p.year)}</span><span>${p.tags.map(esc).join(" · ")}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      ${p.specs?.length ? `<dl class="mini-specs">${p.specs.slice(0, 2).map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join("")}</dl>` : ""}
      <span class="more">Read case study ↗</span>
    </div>
  </a>`;

if ($("#project-grid")) {
  const grid = $("#project-grid");
  const onlyFeatured = grid.dataset.only === "featured";
  let list = [...PROJECTS].sort((a, b) => (b.featured === true) - (a.featured === true));
  if (onlyFeatured) list = list.filter((p) => p.featured);
  // home: two equal cards; projects page: first featured one spans full width
  grid.innerHTML = list.map((p, i) => card(p, !onlyFeatured && p.featured && i === 0)).join("");

  if ($("#filters")) {
    const tags = ["All", ...new Set(PROJECTS.flatMap((p) => p.tags))];
    $("#filters").innerHTML = tags
      .map((t, i) => `<button class="chip ${i === 0 ? "active" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`)
      .join("");
    $("#filters").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
      const tag = btn.dataset.tag;
      document.querySelectorAll(".card").forEach((c) => {
        c.hidden = tag !== "All" && !c.dataset.tags.split("|").includes(tag);
      });
    });
  }
}

/* ---------- in-progress cards (projects page) ---------- */
if ($("#in-progress")) {
  const list = typeof IN_PROGRESS !== "undefined" ? IN_PROGRESS : [];
  if (!list.length) $("#in-progress-wrap").hidden = true;
  $("#in-progress").innerHTML = list
    .map((w) => `
    <article class="wip">
      <div class="wip-top"><span class="wip-badge">In progress</span>${w.status ? `<span class="wip-status">${esc(w.status)}</span>` : ""}</div>
      <h3>${esc(w.title)}</h3>
      ${w.context ? `<p class="wip-context">${esc(w.context)}</p>` : ""}
      <p>${esc(w.text)}</p>
      ${w.tags?.length ? `<ul class="wip-tags">${w.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
    </article>`)
    .join("");
}

/* ---------- about ---------- */
if ($("#about-text")) $("#about-text").innerHTML = SITE.about.map((p) => `<p>${esc(p)}</p>`).join("");

/* ---------- experience ---------- */
if ($("#timeline")) {
  $("#timeline").innerHTML = SITE.experience
    .map((x) => {
      const proj = x.project && PROJECTS.find((p) => p.id === x.project);
      return `
    <li class="${proj ? "linked" : ""}">
      <div class="tl-date">${esc(x.dates)}</div>
      <div><h3>${esc(x.role)} <span class="muted">· ${esc(x.org)}</span></h3>
      <ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      ${proj ? `<a class="tl-link" href="${projectUrl(proj)}" aria-label="View project: ${esc(proj.title)}">View project: ${esc(proj.title)} ↗</a>` : ""}
      </div>
    </li>`;
    })
    .join("");
}
if ($("#education")) {
  const ed = SITE.education;
  $("#education").innerHTML = `<div class="tl-date">${esc(ed.dates)}</div><div><h3>${esc(ed.degree)}</h3><p class="muted">${esc(ed.school)}</p></div>`;
}
if ($("#skills")) {
  $("#skills").innerHTML = SITE.skills
    .map((g) => `<div class="skill-group"><h4>${esc(g.group)}</h4><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`)
    .join("");
}

/* ---------- contact ---------- */
if ($("#contact-links")) {
  const links = [
    SITE.email && `<a class="btn light" href="mailto:${esc(SITE.email)}">Email me ↗</a>`,
    SITE.linkedin && `<a class="btn ghost" href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    SITE.github && `<a class="btn ghost" href="${esc(SITE.github)}" target="_blank" rel="noopener">GitHub</a>`,
    SITE.resume && `<a class="btn ghost" href="${esc(SITE.resume)}" target="_blank" rel="noopener">Résumé (PDF)</a>`,
  ];
  $("#contact-links").innerHTML = links.filter(Boolean).join("");
}

/* ---------- personal page ---------- */
if ($("#journey")) {
  $("#journey").innerHTML = SITE.life.journey
    .map((j, i, all) => `<li style="z-index:${all.length - i}"><span class="j-num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(j.place)}</h3><p>${esc(j.note)}</p></li>`)
    .join("");
}
if ($("#trips")) {
  const pin = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>`;
  $("#trips").innerHTML = SITE.life.trips
    .map((t) => `
    <figure class="trip">
      <img src="${esc(t.image)}" alt="${esc(t.place)}" loading="lazy">
      <figcaption class="glass"><p class="trip-caption">${esc(t.caption || t.note || "")}</p><span class="trip-place">${pin}${esc(t.place)}</span></figcaption>
    </figure>`)
    .join("");
}
if ($("#passions")) {
  $("#passions").innerHTML = SITE.life.passions
    .map((p) => `
    <article class="passion">
      <div class="passion-img"><img src="${esc(p.image)}" alt="${esc(p.team)}" loading="lazy"${p.position ? ` style="object-position:${esc(p.position)}"` : ""}></div>
      <div class="passion-body">
        <span class="kicker">${esc(p.title)}</span>
        <h3>${esc(p.team)}</h3>
        <p>${esc(p.text)}</p>
      </div>
    </article>`)
    .join("");
}

/* ---------- project (case study) page ---------- */
if ($("#case")) {
  const id = new URLSearchParams(location.search).get("id");
  const idx = PROJECTS.findIndex((p) => p.id === id);
  const p = PROJECTS[idx];

  if (!p) {
    $("#case-head").innerHTML = `<h1>Project not found</h1><p class="lede"><a href="projects.html">Back to all projects</a></p>`;
  } else {
    document.title = `${p.title} | ${SITE.name}`;
    const next = PROJECTS[(idx + 1) % PROJECTS.length];

    $("#case-head").innerHTML = `
      <p class="eyebrow">${esc(p.year)} · ${p.tags.map(esc).join(" · ")}</p>
      <h1>${esc(p.title)}</h1>
      <p class="lede">${esc(p.summary)}</p>
      <div class="case-meta">
        <div class="glass"><span class="k">Role</span>${esc(p.role)}</div>
        <div class="glass"><span class="k">Tools</span>${p.tools.map(esc).join(", ")}</div>
        ${p.links?.length ? `<div class="glass"><span class="k">Links</span>${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join(" · ")}</div>` : ""}
      </div>`;

    $("#case").innerHTML = `
      <figure class="case-hero"><img src="${esc(p.cover)}" alt="${esc(p.title)}"></figure>
      ${p.specs?.length ? `<dl class="spec-sheet">${p.specs.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join("")}</dl>` : ""}
      ${p.sections
        .map((s, i) => `
        <section class="case-section">
          <div class="section-head"><span class="kicker">${String(i + 1).padStart(2, "0")}</span><h2>${esc(s.heading)}</h2></div>
          ${s.text ? `<p>${esc(s.text)}</p>` : ""}
          ${s.points?.length ? `<ul class="case-points">${s.points.map((pt) => `<li>${pt.label ? `<strong>${esc(pt.label)}:</strong> ` : ""}${esc(pt.text || pt)}</li>`).join("")}</ul>` : ""}
          ${s.image ? `<figure><img src="${esc(s.image)}" alt="${esc(s.caption || s.heading)}" loading="lazy">${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure>` : ""}
          ${s.images?.length ? `<div class="gallery">${s.images.map((im) => `<figure><a href="${esc(im.src)}" target="_blank" rel="noopener"><img src="${esc(im.src)}" alt="${esc(im.caption || s.heading)}" loading="lazy"></a>${im.caption ? `<figcaption>${esc(im.caption)}</figcaption>` : ""}</figure>`).join("")}</div>` : ""}
        </section>`)
        .join("")}
      ${next && next !== p ? `<a class="next-project" href="${projectUrl(next)}"><span class="k">Next project</span><strong>${esc(next.title)} ↗</strong></a>` : ""}
    `;
  }
}

/* =========================================================
   Motion layer: scroll reveals, hero entrance, count-ups,
   cursor glow, card tilt, background parallax, progress bar.
   Everything is skipped for users who prefer reduced motion.
   ========================================================= */
(function motion() {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* scroll progress bar (cheap; kept even with reduced motion) */
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.body.appendChild(bar);
  const setBar = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener("scroll", setBar, { passive: true });
  addEventListener("resize", setBar);
  setBar();

  if (reduce || !("IntersectionObserver" in window)) return;
  root.classList.add("motion");

  /* hero entrance: stagger the header copy and the glass card */
  document
    .querySelectorAll(".hero-copy > *, .band-inner > *, .hero-card, .hero-strip > div")
    .forEach((el, i) => {
      el.classList.add("hero-in");
      el.style.animationDelay = `${120 + i * 80}ms`;
    });

  /* scroll reveal with per-group stagger */
  const groups = [
    ".section-head", ".filters", ".grid > .card", ".wip-grid > .wip", ".about > *",
    ".about-text > p", ".about .cta", ".timeline > li", ".edu-card", ".skills > .skill-group",
    ".journey > li", ".trips > .trip", ".passions > .passion", ".contact",
    ".case-hero", ".spec-sheet > div", ".case-section", ".next-project",
  ];
  const items = [];
  groups.forEach((sel) => {
    const els = [...document.querySelectorAll(sel)].filter((el) => !el.closest(".hero"));
    els.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--d", `${Math.min(i, 6) * 70}ms`);
      items.push(el);
    });
  });
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));

  /* count-up for purely numeric stats */
  const counters = document.querySelectorAll(".hero-strip dd, .spec-sheet dd, .mini-specs dd, .hc-specs dd");
  const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, txt = el.textContent.trim();
    const m = txt.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m || txt.includes("/") || txt.includes("–")) return;
    const [, pre, num, post] = m, end = parseFloat(num), dec = (num.split(".")[1] || "").length;
    const t0 = performance.now(), dur = 1100;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + (end * ease).toFixed(dec) + post;
      if (k < 1) requestAnimationFrame(tick); else el.textContent = txt;
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  counters.forEach((el) => cio.observe(el));

  if (!finePointer) return;

  /* cursor-following glow on cards */
  const glowSel = ".card, .wip, .passion, .timeline > li, .journey li, .skill-group, .edu-card, .trip, .hero-card";
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest(glowSel);
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });

  /* gentle 3D tilt on project cards */
  document.querySelectorAll(".card, .hero-card").forEach((card) => {
    let raf = 0;
    card.addEventListener("pointermove", (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        const max = card.classList.contains("featured") ? 2.5 : 4;
        card.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-4px)`;
      });
    });
    card.addEventListener("pointerleave", () => { cancelAnimationFrame(raf); card.style.transform = ""; });
  });

  /* gradient blobs drift with the mouse */
  document.querySelectorAll(".hero, .contact").forEach((zone) => {
    zone.addEventListener("pointermove", (e) => {
      const r = zone.getBoundingClientRect();
      zone.style.setProperty("--px", `${((e.clientX - r.left) / r.width - 0.5) * 40}px`);
      zone.style.setProperty("--py", `${((e.clientY - r.top) / r.height - 0.5) * 30}px`);
    }, { passive: true });
  });
})();
