class PortfolioSite {
  constructor(data, rootEl) {
    this.data = data;
    this.root = rootEl;
  }

  init() {
    this.restorePreferences();
    this.renderAll();
    this.bindCopyEmail();
    this.bindTweaks();
    this.startWibClock();
  }

  renderAll() {
    const brand = document.getElementById("nav-brand");
    if (brand) brand.textContent = this.data.profile.name;

    this.mount("hero-mount", this.renderHero(this.data.profile));
    this.mount("about-mount", this.renderAbout(this.data.about));
    this.mount("pillars-mount", this.renderPillars(this.data.about));
    this.mount("experience-mount", this.renderExperience(this.data.experience));
    this.mount("education-mount", this.renderEducation(this.data.education));
    this.mount("projects-mount", this.renderProjects(this.data.projects));
    this.mount("skills-mount", this.renderSkills(this.data.skills));
    this.mount("contact-mount", this.renderContact(this.data.contact, this.data.profile));
  }

  renderHero(p) {
    return `
      <div class="hero-main">
        <div class="hero-id">
          <img class="hero-photo" src="${esc(p.photo)}" alt="${esc(p.photoAlt)}" width="116" height="116">
          <div class="hero-meta">
            <div>${esc(p.role.toUpperCase())}</div>
            <div>${esc(p.location)}</div>
          </div>
        </div>
        <h1 class="hero-name">${esc(p.name)}</h1>
        <p class="hero-thesis">${esc(p.thesis)}</p>
        <p class="hero-summary">${esc(p.summary)}</p>
        <div class="hero-actions">
          <a class="btn-primary" href="${esc(p.ctaPrimary.href)}">${esc(p.ctaPrimary.label)}</a>
          <a class="link-accent" href="${esc(p.ctaSecondary.href)}">${esc(p.ctaSecondary.label)} &darr;</a>
        </div>
      </div>
      <div class="hero-record" aria-label="Ringkasan profil berformat respons API">
        <div class="record-bar">
          <span><span class="record-verb">GET</span> ${esc(p.apiEndpoint)}</span>
          <span class="record-status">200 OK</span>
        </div>
        <pre class="record-pre">${formatJsonRecord(p.apiRecord)}</pre>
      </div>
    `;
  }

  renderAbout(about) {
    return `
      <div class="rail-col">
        <h2 class="mono-label rail-title">Tentang</h2>
      </div>
      <div class="content-col about-body">
        <p class="pull-line">${esc(about.pullLine)}</p>
        <p class="prose-muted">${esc(about.bio)}</p>
      </div>
    `;
  }

  renderPillars(about) {
    const items = about.pillars.map((item) => `
      <div class="pillar-item">
        <h3 class="pillar-title">${esc(item.title)}</h3>
        <p class="pillar-desc">${esc(item.description)}</p>
      </div>
    `).join("");

    return `
      <div class="band-header">
        <h2 id="pillars-heading" class="mono-label band-gold">${esc(about.pillarsTitle)}</h2>
      </div>
      <div class="pillars-grid">${items}</div>
    `;
  }

  renderExperience(roles) {
    const list = roles.map((r) => {
      const cls = r.primary ? "is-primary" : "";
      const media = r.image ? `
        <figure class="role-figure">
          <img class="${esc(r.imageCropClass || "")}" src="${esc(r.image)}" alt="${esc(r.imageAlt || r.organization)}" loading="lazy">
        </figure>` : "";

      return `
        <article class="role-entry">
          <span class="role-dot ${cls}" aria-hidden="true"></span>
          <div class="role-top">
            <span class="${cls}">${esc(r.endpoint)}</span>
            <span>${esc(r.period)}</span>
          </div>
          <h3 class="role-heading">${esc(r.role)} &middot; ${esc(r.organization)}</h3>
          <p class="role-stack">${esc(r.stack)}</p>
          <p class="role-brief">${esc(r.oneLiner)}</p>
          <dl class="pbo-grid">
            <div class="pbo-cell"><dt class="mono-label">Masalah</dt><dd>${esc(r.problem)}</dd></div>
            <div class="pbo-cell"><dt class="mono-label">Dibangun</dt><dd>${esc(r.built)}</dd></div>
            <div class="pbo-cell"><dt class="mono-label">Hasil</dt><dd>${esc(r.outcome)}</dd></div>
          </dl>
          ${media}
        </article>`;
    }).join("");

    return `
      <div class="rail-col">
        <h2 class="mono-label rail-title">Perjalanan</h2>
        <p class="rail-note">Peran nyata yang pernah dijalankan, disusun dari masalah hingga hasil.</p>
      </div>
      <div class="content-col">
        <div class="timeline">${list}</div>
      </div>
    `;
  }

  renderEducation(items) {
    const rows = items.map((ed) => `
      <div class="edu-row">
        <div>
          <h3 class="edu-title">${esc(ed.institution)}</h3>
          <p class="edu-degree">${esc(ed.degree)}</p>
          <p class="edu-note">${esc(ed.note)}</p>
        </div>
        <div class="edu-meta">${esc(ed.period)} &middot; ${esc(ed.gpa)}</div>
      </div>
    `).join("");

    return `
      <div class="rail-col"><h2 class="mono-label rail-title">Pendidikan</h2></div>
      <div class="content-col edu-list">${rows}</div>
    `;
  }

  renderProjects(projects) {
    const cards = projects.map((w) => this.renderProjectCard(w)).join("");
    return `
      <div class="rail-col">
        <h2 class="mono-label rail-title">Karya Pilihan</h2>
        <p class="rail-note">Eksperimen data dan produk web yang dibangun di luar peran magang.</p>
      </div>
      <div class="content-col works-stack">${cards}</div>
    `;
  }

  renderProjectCard(w) {
    if (w.layout === "featured") {
      return `
        <article class="work-featured">
          <div class="work-meta-bar">
            <span class="work-tag-accent">${esc(w.tag)}</span>
            <span>${esc(w.stack)}</span>
          </div>
          <h3 class="work-title-lg">${esc(w.title)}</h3>
          <p class="work-summary">${esc(w.summary)}</p>
          ${w.detail ? `<p class="work-detail">${esc(w.detail)}</p>` : ""}
          ${w.image ? `<figure class="work-frame"><img src="${esc(w.image)}" alt="${esc(w.imageAlt || w.title)}" loading="lazy"></figure>` : ""}
        </article>`;
    }
    if (w.layout === "split") {
      return `
        <article class="work-split">
          <div class="work-split-text">
            <span class="mono-label">${esc(w.tag)}</span>
            <h3 class="work-title-md">${esc(w.title)}</h3>
            <p class="work-detail">${esc(w.summary)}</p>
            <p class="work-stack-accent">${esc(w.stack)}</p>
          </div>
          ${w.image ? `<figure class="work-split-media"><img src="${esc(w.image)}" alt="${esc(w.imageAlt || w.title)}" loading="lazy"></figure>` : ""}
        </article>`;
    }
    return `
      <article class="work-compact">
        <div class="work-compact-body">
          <span class="mono-label">${esc(w.tag)}</span>
          <h3 class="edu-title">${esc(w.title)}</h3>
          <p class="work-detail">${esc(w.summary)}</p>
        </div>
        <div class="work-stack-accent">${esc(w.stack)}</div>
      </article>`;
  }

  renderSkills(layers) {
    const strata = layers.map((layer) => {
      const body = layer.featured
        ? `<p class="stratum-headline">${esc(layer.headline)}</p>
           <div class="pill-row">${layer.items.map((i) => `<span class="skill-pill">${esc(i)}</span>`).join("")}</div>`
        : `<div class="item-row">${layer.items.map((i) => `<span>${esc(i)}</span>`).join("")}</div>`;

      return `
        <div class="stratum ${layer.featured ? "is-frontier" : ""}">
          <div class="stratum-head">
            <span class="mono-label">${esc(layer.label)}</span>
            <span>${esc(layer.tier)}</span>
          </div>
          ${body}
        </div>`;
    }).join("");

    return `
      <div class="rail-col">
        <h2 class="mono-label rail-title">Susunan Keahlian</h2>
        <p class="rail-note">Disusun berlapis dari area yang sedang diperdalam hingga fondasi bahasa sehari-hari.</p>
      </div>
      <div class="content-col skills-strata">${strata}</div>
    `;
  }

  renderContact(c, p) {
    const subject = encodeURIComponent(c.emailSubject || "Halo");
    const links = c.links.map((l) => `
      <div>
        <dt>${esc(l.label)}</dt>
        <dd><a href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.text)} &nearr;</a></dd>
      </div>
    `).join("");

    return `
      <div class="rail-col">
        <h2 class="mono-label band-gold">Kontak</h2>
        <p class="footer-endpoint">${esc(c.endpoint)}</p>
      </div>
      <div class="content-col">
        <p class="footer-headline">${esc(c.headline)}</p>
        <div class="email-bar">
          <a class="email-link" href="mailto:${esc(c.email)}?subject=${subject}">${esc(c.email)}</a>
          <button type="button" class="btn-copy" data-copy-email="${esc(c.email)}">Salin email</button>
        </div>
        <dl class="footer-links">
          ${links}
          <div>
            <dt>Telepon &amp; Waktu</dt>
            <dd>
              <a href="${esc(c.phoneHref)}">${esc(c.phoneDisplay)}</a>
              <span class="footer-sub" data-wib-clock>${esc(p.timezoneLabel)} &middot; WIB</span>
            </dd>
          </div>
        </dl>
        <div class="footer-bottom">
          <span>${esc(c.copyright)}</span>
          <span>${esc(c.colophon)}</span>
        </div>
      </div>
    `;
  }

  bindCopyEmail() {
    const btn = document.querySelector("[data-copy-email]");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(btn.dataset.copyEmail);
        btn.textContent = "Tersalin";
      } catch {
        btn.textContent = "Gagal salin";
      }
      setTimeout(() => { btn.textContent = original; }, 1800);
    });
  }

  bindTweaks() {
    const toggle = document.getElementById("tweak-toggle");
    const panel = document.getElementById("tweak-panel");
    if (!toggle || !panel) return;

    toggle.addEventListener("click", () => {
      const open = panel.hidden;
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !panel.hidden) {
        panel.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    panel.querySelectorAll("[data-tweak]").forEach((btn) => {
      btn.addEventListener("click", () => this.applyPref(btn.dataset.tweak, btn.dataset.val));
    });
  }

  restorePreferences() {
    ["surface", "rhythm", "exp"].forEach((key) => {
      const saved = readStorage(`alwi_${key}`);
      if (saved) this.applyPref(key, saved);
    });
  }

  applyPref(key, value) {
    this.root.dataset[key] = value;
    writeStorage(`alwi_${key}`, value);
    document.querySelectorAll(`[data-tweak="${key}"]`).forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.val === value));
    });
  }

  startWibClock() {
    const clock = document.querySelector("[data-wib-clock]");
    if (!clock) return;
    const fmt = new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta"
    });
    const tick = () => {
      clock.textContent = `${this.data.profile.timezoneLabel} · ${fmt.format(new Date())} WIB`;
    };
    tick();
    setInterval(tick, 30000);
  }

  mount(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }
}

function formatJsonRecord(obj) {
  const raw = JSON.stringify(obj, null, 2);
  return esc(raw).replace(/^(\s*)&quot;([^&]+)&quot;:/gm, '$1<span class="json-key">"$2"</span>:');
}

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function readStorage(key) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}

function writeStorage(key, val) {
  try { window.localStorage.setItem(key, val); } catch { /* Sandboxed iframe safe */ }
}

new PortfolioSite(window.PORTFOLIO_DATA, document.documentElement).init();
