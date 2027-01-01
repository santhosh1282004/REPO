/* =====================================================================
   Interactive Sections:
   - Projects 3D Carousel Wheel (3 focused projects)
   - Skills Upright Single-Direction Atom + Clean Index (pauses offscreen & tab hidden!)
   - Education 3-Card Physical Arc Swap Deck (College always front)
   ===================================================================== */

// ---------------------------------------------------------------------
// 0. Freelancing Section — Luminous Theme 1 (Bill Pay 3-Page Showcase)
//    - Sliding segmented pill + animated gradient progress bar
//    - Real Google Drive / Gmail / PDF / Excel / GitHub / SQLite SVG logos
//    - 3D mouse-tilt screens + click-to-zoom lightbox
//    - Animated roadmap timeline with live tech icons
// ---------------------------------------------------------------------
(function initFreelancingShowcase() {
  const stage = document.getElementById("fl-stage");
  const tabsWrap = document.getElementById("fl-tabs");
  const tabThumb = document.getElementById("fl-tab-thumb");
  const tabBtns = Array.from(document.querySelectorAll("[data-fl-page]"));
  const pageStage = document.getElementById("fl-page-stage");
  const progressFill = document.getElementById("fl-progress-fill");
  const pageCount = document.getElementById("fl-page-count");
  const prevBtn = document.getElementById("fl-prev");
  const nextBtn = document.getElementById("fl-next");
  const flContactBtn = document.getElementById("fl-contact-btn");
  if (!stage || !tabsWrap || !pageStage || tabBtns.length !== 3) return;

  // Crisp official-style vector icons for Page 2 features & Page 3 roadmap
  const FL_LOGOS = {
    gdrive: `<svg viewBox="0 0 87.3 78" xmlns="http://www.w3.org/2000/svg"><path d="M6.6 66.85 10.45 73.5c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/><path d="M43.65 25 29.9 1.2c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44A9.06 9.06 0 0 0 0 53h27.5z" fill="#00ac47"/><path d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5H59.8l5.85 11.5z" fill="#ea4335"/><path d="M43.65 25 57.4 1.2C56.05.4 54.5 0 52.9 0H34.4c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/><path d="M59.8 53H27.5L13.75 76.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/><path d="M73.4 26.5 60.7 4.5c-.8-1.4-1.95-2.5-3.3-3.3L43.65 25 59.8 53h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/></svg>`,
    pdf: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M14 6h24l14 14v38a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4Z" fill="#E11D48"/><path d="M38 6v14h14Z" fill="#FDA4AF"/><rect x="14" y="31" width="36" height="17" rx="4" fill="#FFFFFF"/><text x="32" y="43.5" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="12" fill="#E11D48">PDF</text></svg>`,
    gmail: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M8 18v28a4 4 0 0 0 4 4h6V28l14 11 14-11v22h6a4 4 0 0 0 4-4V18a5 5 0 0 0-8-4L32 26 16 14a5 5 0 0 0-8 4Z" fill="#EA4335"/><path d="M8 18v28a4 4 0 0 0 4 4h6V25L8 18Z" fill="#4285F4"/><path d="M56 18v28a4 4 0 0 1-4 4h-6V25l10-7Z" fill="#34A853"/><path d="M46 25v-11l-14 11 14 0Z" fill="#FBBC05" opacity=".25"/><path d="M48 14a5 5 0 0 1 8 4l-10 7V14Z" fill="#FBBC05"/></svg>`,
    cicd: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="28" fill="#181A20"/><path d="M32 14a18 18 0 0 0-5.7 35.1c.9.2 1.2-.4 1.2-.9v-3c-5 1.1-6-2.1-6-2.1-.8-2.1-2-2.6-2-2.6-1.6-1.1.1-1.1.1-1.1 1.8.1 2.7 1.8 2.7 1.8 1.6 2.7 4.2 1.9 5.2 1.5.2-1.2.6-2 1.1-2.4-4-.4-8.2-2-8.2-8.8 0-1.9.7-3.5 1.8-4.8-.2-.4-.8-2.3.2-4.7 0 0 1.5-.5 5 1.8a17 17 0 0 1 9 0c3.4-2.3 4.9-1.8 4.9-1.8 1 2.4.4 4.3.2 4.7 1.1 1.3 1.8 2.9 1.8 4.8 0 6.8-4.2 8.4-8.2 8.8.6.5 1.2 1.6 1.2 3.3v4.9c0 .5.3 1.1 1.2.9A18 18 0 0 0 32 14Z" fill="#fff"/><circle cx="49" cy="49" r="9" fill="#FF5416" stroke="#fff" stroke-width="2"/><path d="m45.5 49 2.3 2.3 4.7-4.7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    vip: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="52" height="52" rx="16" fill="#FEF3C7"/><path d="m14 43 4-19 10 9 4-13 4 13 10-9 4 19H14Z" fill="#F59E0B"/><rect x="14" y="45" width="36" height="5" rx="2.5" fill="#B45309"/><circle cx="32" cy="17" r="3" fill="#B45309"/></svg>`,
    excel: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="22" y="10" width="34" height="44" rx="5" fill="#107C41"/><rect x="36" y="18" width="14" height="6" rx="1.5" fill="#33C481"/><rect x="36" y="29" width="14" height="6" rx="1.5" fill="#33C481"/><rect x="36" y="40" width="14" height="6" rx="1.5" fill="#33C481"/><rect x="8" y="17" width="28" height="30" rx="5" fill="#185C37"/><text x="22" y="38.5" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="18" fill="#fff">X</text></svg>`,
    shield: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M32 6 12 14v16c0 13.8 8.5 24.8 20 28 11.5-3.2 20-14.2 20-28V14L32 6Z" fill="#0F172A"/><path d="M32 12 17 18v12c0 10.2 6.2 18.6 15 21.5 8.8-2.9 15-11.3 15-21.5V18L32 12Z" fill="#2563EB"/><path d="m24 32 5.5 5.5L40 27" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    html: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M10 8h44l-4 44-18 5-18-5L10 8Z" fill="#E34F26"/><path d="M32 12h17.5l-3.3 36.2L32 52V12Z" fill="#EF652A"/><text x="32" y="39" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="18" fill="#fff">5</text></svg>`,
    css: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M10 8h44l-4 44-18 5-18-5L10 8Z" fill="#1572B6"/><path d="M32 12h17.5l-3.3 36.2L32 52V12Z" fill="#33A9DC"/><text x="32" y="39" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="18" fill="#fff">3</text></svg>`,
    tailwind: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M32 16c-8.5 0-13.8 4.3-16 12.8 3.2-4.3 6.9-5.9 11.2-4.8 2.4.6 4.2 2.4 6.1 4.3 3.1 3.2 6.8 6.9 14.7 6.9 8.5 0 13.8-4.3 16-12.8-3.2 4.3-6.9 5.9-11.2 4.8-2.4-.6-4.2-2.4-6.1-4.3C43.6 19.7 39.9 16 32 16ZM16 35.2C7.5 35.2 2.2 39.5 0 48c3.2-4.3 6.9-5.9 11.2-4.8 2.4.6 4.2 2.4 6.1 4.3 3.1 3.2 6.8 6.9 14.7 6.9 8.5 0 13.8-4.3 16-12.8-3.2 4.3-6.9 5.9-11.2 4.8-2.4-.6-4.2-2.4-6.1-4.3-3.1-3.2-6.8-6.9-14.7-6.9Z" fill="#06B6D4"/></svg>`,
    oauth: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="24" fill="#EFF6FF" stroke="#2563EB" stroke-width="3"/><circle cx="32" cy="28" r="7" fill="#2563EB"/><rect x="29" y="33" width="6" height="13" rx="3" fill="#2563EB"/></svg>`,
    windows: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M8 14 29 11v20H8V14Zm24-3.4L56 7v24H32V10.6ZM8 33h21v20L8 50V33Zm24 0h24v24l-24-3.4V33Z" fill="#0078D4"/></svg>`,
    pages: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="26" fill="#FF5416"/><circle cx="32" cy="32" r="14" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M18 32h28M32 18c6 6 6 22 0 28M32 18c-6 6-6 22 0 28" fill="none" stroke="#fff" stroke-width="2.6"/></svg>`
  };
  const getLogo = (key) => FL_LOGOS[key] || SKILL_ICONS[key] || "";

  const FEATURES = [
    { logo: "gdrive", tag: "Cloud", title: "Google Drive Sync", desc: "OAuth 2.0 auto-backup daemon, 3 rolling snapshots, offline retry queue & empty-overwrite guard.", bar: "Auto-Sync · 3 Copies", fg: "#1d4ed8", bg: "#eff6ff", bd: "#bfdbfe", glow: "rgba(37,99,235,0.16)" },
    { logo: "pdf", tag: "PDF", title: "PDF Bill Generation", desc: "Renders receipt PNGs via Pillow and converts alpha-safe into crisp 150 DPI PDF invoices.", bar: "Thermal + A4 Ready", fg: "#e11d48", bg: "#fff1f2", bd: "#fecdd3", glow: "rgba(225,29,72,0.15)" },
    { logo: "gmail", tag: "Mail API", title: "Direct Gmail Sending", desc: "Emails PDF bills directly from the shop's Gmail API (zero App Password) with SMTP fallback.", bar: "OAuth 2.0 · SMTP", fg: "#047857", bg: "#ecfdf5", bd: "#a7f3d0", glow: "rgba(16,185,129,0.16)" },
    { logo: "cicd", tag: "CI/CD", title: "3-OS Build Pipeline", desc: "GitHub Actions builds, smoke-tests & publishes Win (.exe), Linux (.deb) & macOS (.zip) releases.", bar: "Win · Linux · macOS", fg: "#ff5416", bg: "#fff2ed", bd: "#ffcbb7", glow: "rgba(255,84,22,0.17)" },
    { logo: "vip", tag: "CRM", title: "Repeat Buyers & VIP", desc: "Phone dedup, weighted Top-5 VIP ranking (spend + visits), history & 1-click dues payout.", bar: "Top-5 VIP Scoring", fg: "#b45309", bg: "#fffbeb", bd: "#fde68a", glow: "rgba(245,158,11,0.17)" },
    { logo: "excel", tag: "Analytics", title: "P&L & 4-Chart Excel", desc: "Single-scan profit trends, 52-week heatmap & 3-sheet styled .xlsx with 4 embedded charts.", bar: "3 Sheets · 4 Charts", fg: "#107c41", bg: "#ecfdf5", bd: "#a7f3d0", glow: "rgba(16,124,65,0.15)" },
    { logo: "shield", tag: "Security", title: "SHA-256 Self-Updater", desc: "Verifies release hash, takes a WAL-safe DB backup before upgrade & launches the installer.", bar: "Hash Verified", fg: "#1e40af", bg: "#eff6ff", bd: "#bfdbfe", glow: "rgba(30,64,175,0.14)" },
    { logo: "sqlite", tag: "Engine", title: "Atomic Offline SQLite", desc: "Integer-paise math stops rounding errors; single-txn billing prevents double counting.", bar: "WAL · 27 Indexes", fg: "#0369a1", bg: "#f0f9ff", bd: "#bae6fd", glow: "rgba(3,105,161,0.15)" }
  ];

  const ROADMAP = [
    { num: "01", col: "#7c3aed", area: "UI / UX Design", did: "Designed every screen, dashboard layout, bill preview & the live showcase website from scratch.", stack: [["html", "HTML5"], ["css", "CSS3"], ["js", "Vanilla JS"], ["tailwind", "Tailwind CSS"]] },
    { num: "02", col: "#2563eb", area: "Backend & APIs", did: "Built modular Flask REST backend (75 routes), PNG-to-PDF rendering & 3-sheet Excel report engine.", stack: [["python", "Python 3.12"], ["flask", "Flask 3.1"], ["pdf", "Pillow PDF"], ["excel", "XlsxWriter"]] },
    { num: "03", col: "#0284c7", area: "Database Engine", did: "Modeled 12 normalized tables, 27 indexes, WAL-mode concurrency & integer-paise money math.", stack: [["sqlite", "SQLite WAL"], ["shield", "Atomic Txns"]] },
    { num: "04", col: "#059669", area: "Cloud & Email", did: "Integrated Google OAuth 2.0 loopback sign-in, Drive auto-backup daemon & Gmail PDF emailing.", stack: [["oauth", "OAuth 2.0"], ["gdrive", "Drive API"], ["gmail", "Gmail API"]] },
    { num: "05", col: "#d97706", area: "Desktop Packaging", did: "Wrapped app in native low-RAM OS windows (~30–50 MB) and scripted cross-OS installers.", stack: [["windows", "Inno .exe"], ["linux", "Debian .deb"], ["python", "pywebview"]] },
    { num: "06", col: "#ff5416", area: "CI/CD & Deployment", did: "Automated 3-OS smoke-tested builds, GitHub Releases, SHA-256 updater & GitHub Pages site.", stack: [["cicd", "GitHub Actions"], ["github", "Releases"], ["pages", "GitHub Pages"]] }
  ];

  let curPage = 0;

  function openBillPayLightbox(src, title, caption) {
    if (typeof openModal !== "function") return;
    openModal(
      "Bill Pay · Full Screen View",
      title,
      `<div class="fl-lightbox-wrap">
        <img src="${src}" alt="${title}" class="fl-lightbox-img" />
        <p class="photo-preview-caption">${caption}</p>
      </div>`,
      { wide: true }
    );
  }

  function updateTabThumb() {
    const activeTab = tabBtns[curPage];
    if (!tabThumb || !activeTab) return;
    tabThumb.style.width = `${activeTab.offsetWidth}px`;
    tabThumb.style.transform = `translateX(${activeTab.offsetLeft - 4}px)`;
  }

  function bindInteractiveFX() {
    pageStage.querySelectorAll(".fl-feat-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      }, { passive: true });
    });

    pageStage.querySelectorAll("[data-fl-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
        card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }, { passive: true });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "rotateX(0deg) rotateY(0deg)";
      });
    });

    pageStage.querySelectorAll("[data-fl-zoom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openBillPayLightbox(btn.dataset.flSrc, btn.dataset.flTitle, btn.dataset.flCaption);
      });
    });
  }

  function buildPageHtml(idx) {
    if (idx === 0) {
      return `
        <div class="fl-p1-grid">
          <div class="fl-p1-left">
            <p class="fl-kicker">Page 01 · About &amp; Screens</p>
            <h4 class="fl-page-h">Billing, Repeat Customers &amp; Profit-Loss — Built for Any Shop</h4>
            <p class="fl-page-copy">
              A client asked for software to generate bills, track repeat customers, and understand business profit and loss. I designed and built <strong>Bill Pay</strong> from scratch and packaged it so any shop can install and run it easily.
            </p>
            <div class="fl-use-chips">
              <span class="fl-pill is-blue">Print &amp; Xerox Shops</span>
              <span class="fl-pill is-green">Retail &amp; Stationery</span>
              <span class="fl-pill is-orange">Service Counters</span>
            </div>
            <div class="fl-mini-metrics">
              <div class="fl-metric"><strong>~30–50 MB RAM</strong><span>Runs on older PCs</span></div>
              <div class="fl-metric"><strong>Win · Linux · Mac</strong><span>Free desktop builds</span></div>
            </div>
          </div>

          <div class="fl-screens-grid">
            <figure class="fl-screen-card" data-fl-tilt style="margin:0;">
              <div class="fl-screen-bar">
                <span class="fl-win-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span>Income &amp; Billing Screen</span>
                <span>Click ⤢</span>
              </div>
              <button type="button" class="fl-screen-btn" data-fl-zoom
                data-fl-src="assets/billpay/screen-billing.jpg"
                data-fl-title="Income &amp; Billing Dashboard"
                data-fl-caption="Live daily income, payment split, generated bills, and unpaid dues (demo: BrightPrint Studio).">
                <img src="assets/billpay/screen-billing.jpg" alt="Bill Pay income and billing screen" loading="lazy" decoding="async" />
              </button>
            </figure>

            <figure class="fl-screen-card" data-fl-tilt style="margin:0;">
              <div class="fl-screen-bar">
                <span class="fl-win-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span>Bill Preview</span>
                <span>PDF ⤢</span>
              </div>
              <button type="button" class="fl-screen-btn is-receipt" data-fl-zoom
                data-fl-src="assets/billpay/bill-receipt.png"
                data-fl-title="Generated Bill / Invoice Receipt"
                data-fl-caption="Actual PNG receipt exported by Bill Pay — ready for thermal print, PDF download, or Gmail send.">
                <img src="assets/billpay/bill-receipt.png" alt="Sample bill receipt generated by Bill Pay" loading="lazy" decoding="async" />
              </button>
            </figure>
          </div>
        </div>`;
    }

    if (idx === 1) {
      return `
        <div>
          <div class="fl-p2-head">
            <div>
              <p class="fl-kicker">Page 02 · Software Features</p>
              <h4 class="fl-page-h">Major Capabilities Built Into Bill Pay</h4>
            </div>
            <span class="card-tag is-blue">8 Core Systems</span>
          </div>
          <div class="fl-feat-grid">
            ${FEATURES.map((f, i) => `
              <article class="fl-feat-card" style="--f-fg:${f.fg};--f-bg:${f.bg};--f-bd:${f.bd};--f-glow:${f.glow};animation-delay:${i * 48}ms;">
                <div class="fl-feat-top">
                  <span class="fl-feat-logo" aria-hidden="true">${getLogo(f.logo)}</span>
                  <span class="fl-feat-tag">${f.tag}</span>
                </div>
                <h4>${f.title}</h4>
                <p>${f.desc}</p>
                <div class="fl-feat-visual">
                  <span>${f.bar}</span>
                  <span class="fl-mini-bar" aria-hidden="true"><i></i></span>
                </div>
              </article>
            `).join("")}
          </div>
        </div>`;
    }

    return `
      <div>
        <div class="fl-p2-head">
          <div>
            <p class="fl-kicker">Page 03 · Build Roadmap</p>
            <h4 class="fl-page-h">What I Built Step by Step — From Scratch</h4>
          </div>
          <span class="card-tag is-green">Solo End-to-End Build</span>
        </div>
        <div class="fl-road-wrap">
          <div class="fl-road-line" aria-hidden="true"></div>
          ${ROADMAP.map((r, i) => `
            <div class="fl-road-row" style="--r-col:${r.col};animation-delay:${i * 65}ms;">
              <span class="fl-road-dot" aria-hidden="true"></span>
              <div class="fl-road-info">
                <h4><span>${r.num}</span>${r.area}</h4>
                <p>${r.did}</p>
              </div>
              <div class="fl-road-stacks">
                ${r.stack.map(([ico, lbl], j) => `
                  <span class="fl-stack-pill" style="animation-delay:${i * 65 + j * 45}ms;">
                    <span class="fl-stack-ico" aria-hidden="true">${getLogo(ico)}</span>
                    ${lbl}
                  </span>
                `).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>`;
  }

  function goPage(next, isInit = false) {
    const target = (next + 3) % 3;
    const dirClass = next >= curPage ? "fl-page-enter-next" : "fl-page-enter-prev";
    curPage = target;

    tabBtns.forEach((btn, i) => {
      const on = i === curPage;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-selected", String(on));
    });
    updateTabThumb();

    if (progressFill) progressFill.style.width = `${((curPage + 1) / 3) * 100}%`;
    if (pageCount) pageCount.textContent = `${curPage + 1} / 3`;

    pageStage.classList.remove("fl-page-enter-next", "fl-page-enter-prev");
    if (!isInit) void pageStage.offsetWidth;
    pageStage.innerHTML = buildPageHtml(curPage);
    if (!isInit) pageStage.classList.add(dirClass);
    bindInteractiveFX();
  }

  tabBtns.forEach((btn, i) => btn.addEventListener("click", () => { if (i !== curPage) goPage(i); }));
  if (prevBtn) prevBtn.addEventListener("click", () => goPage(curPage - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goPage(curPage + 1));
  if (flContactBtn && typeof openContactModal === "function") {
    flContactBtn.addEventListener("click", openContactModal);
  }

  tabsWrap.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goPage(curPage - 1);
    if (e.key === "ArrowRight") goPage(curPage + 1);
  });

  // Pause all infinite CSS animations when #freelancing is offscreen or tab is hidden
  let isFlVisible = false;
  const syncFlPause = () => {
    stage.classList.toggle("is-paused", !isFlVisible || document.hidden);
  };
  const flVisObs = new IntersectionObserver(
    (entries) => {
      isFlVisible = entries[0].isIntersecting;
      syncFlPause();
    },
    { rootMargin: "120px 0px" }
  );
  flVisObs.observe(stage);
  document.addEventListener("visibilitychange", syncFlPause);
  syncFlPause();

  window.addEventListener("resize", updateTabThumb, { passive: true });
  goPage(0, true);
  requestAnimationFrame(updateTabThumb);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateTabThumb);
  }
  observeOnce(stage, () => stage.classList.add("is-in-view"), 0.1);
})();

// ---------------------------------------------------------------------
// 1. Projects Section — 3D Carousel Wheel
// ---------------------------------------------------------------------
(function initProjectsWheel() {
  const stage = document.getElementById("proj-stage");
  const wheel = document.getElementById("wheel-stage");
  const cards = Array.from(document.querySelectorAll("[data-wheel-idx]"));
  const dots = Array.from(document.querySelectorAll("[data-wheel-dot]"));
  const prevBtn = document.getElementById("wheel-prev");
  const nextBtn = document.getElementById("wheel-next");
  const spinBtn = document.getElementById("proj-spin-btn");
  if (!stage || !wheel || cards.length !== 3) return;

  let activeIdx = 0;

  function getSpread() {
    const w = wheel.getBoundingClientRect().width || window.innerWidth;
    if (w < 560) return 110;
    if (w < 860) return 190;
    if (w < 1060) return 245;
    return 295;
  }

  function layoutWheel(idx) {
    activeIdx = (idx + 3) % 3;
    const spread = getSpread();
    const isNarrow = wheel.getBoundingClientRect().width < 560;

    cards.forEach((c, i) => {
      const diff = (i - activeIdx + 3) % 3;
      c.classList.toggle("is-center", diff === 0);
      if (diff === 0) {
        c.style.transform = "translate3d(0px, 0px, 60px) rotateY(0deg) scale(1)";
        c.style.opacity = "1";
        c.style.filter = "none";
        c.style.zIndex = "10";
      } else if (diff === 1) {
        c.style.transform = `translate3d(${spread}px, 16px, -90px) rotateY(-22deg) scale(${isNarrow ? 0.78 : 0.84})`;
        c.style.opacity = isNarrow ? "0.45" : "0.74";
        c.style.filter = "blur(0.4px)";
        c.style.zIndex = "5";
      } else {
        c.style.transform = `translate3d(${-spread}px, 16px, -90px) rotateY(22deg) scale(${isNarrow ? 0.78 : 0.84})`;
        c.style.opacity = isNarrow ? "0.45" : "0.74";
        c.style.filter = "blur(0.4px)";
        c.style.zIndex = "5";
      }
    });

    dots.forEach((d, i) => {
      d.classList.toggle("is-on", i === activeIdx);
      d.setAttribute("aria-current", i === activeIdx ? "true" : "false");
    });
  }

  cards.forEach((c, i) => {
    c.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      if (i !== activeIdx) layoutWheel(i);
    });
  });
  dots.forEach((d, i) => d.addEventListener("click", () => layoutWheel(i)));
  if (prevBtn) prevBtn.addEventListener("click", () => layoutWheel(activeIdx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => layoutWheel(activeIdx + 1));
  if (spinBtn) spinBtn.addEventListener("click", () => layoutWheel(activeIdx + 1));

  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") layoutWheel(activeIdx - 1);
    if (e.key === "ArrowRight") layoutWheel(activeIdx + 1);
  });

  window.addEventListener("resize", () => layoutWheel(activeIdx), { passive: true });
  layoutWheel(0);

  observeOnce(stage, () => stage.classList.add("is-in-view"), 0.14);
})();

// ---------------------------------------------------------------------
// 2. Skills Section — Upright Single-Direction Atom + Clean Index
//    (Stops rAF completely when offscreen, tab hidden, or reduced-motion)
// ---------------------------------------------------------------------
(function initSkillsAtom() {
  const stage = document.getElementById("skills-stage");
  const skillsSection = document.getElementById("skills");
  const atomBox = document.getElementById("atom-box");
  const atomCore = document.getElementById("atom-core");
  const coreTitle = document.getElementById("core-title");
  const coreSub = document.getElementById("core-sub");
  const ringEls = [
    document.getElementById("ring-1"),
    document.getElementById("ring-2"),
    document.getElementById("ring-3")
  ];
  const planetsLayer = document.getElementById("atom-planets");
  const idxPanel = document.getElementById("skills-index");
  const resetBtn = document.getElementById("skills-reset-btn");
  if (!stage || !skillsSection || !atomBox || !planetsLayer || !idxPanel) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeGroupId = null;
  let selectedSkillName = null;
  let orbitNodes = [];
  let ringAngles = [0, 0, 0];
  let ringSpeeds = [0, 0, 0];
  let rafId = 0;
  let isSkillsVisible = false;
  let lastOrbitTime = performance.now();

  idxPanel.innerHTML = SKILL_GROUPS.map((g, rowIdx) => `
    <div class="skills-idx-row" style="--row-i:${rowIdx}" role="button" tabindex="0" data-group="${g.id}" aria-pressed="false" aria-label="Show ${g.label} skills">
      <span class="skills-idx-name">${g.label}</span>
      <div class="skills-idx-chips">
        ${g.items.map((item) => `
          <span class="skills-chip">
            <span class="chip-ico" aria-hidden="true">${SKILL_ICONS[item.icon] || ""}</span>
            ${item.name}
          </span>`).join("")}
      </div>
      <span class="skills-idx-arrow" aria-hidden="true">›</span>
    </div>`).join("");

  const allRows = Array.from(idxPanel.querySelectorAll(".skills-idx-row"));

  function buildRings(group) {
    if (!group) return DEFAULT_SKILL_RINGS;
    const list = group.items.map((it) => ({ ...it, groups: [group.id] }));
    if (list.length <= 5) {
      return [{ radius: 152, speed: list.length <= 2 ? 0.3 : 0.24, items: list }];
    }
    const innerCount = Math.ceil(list.length / 2);
    return [
      { radius: 114, speed: 0.24, items: list.slice(0, innerCount) },
      { radius: 214, speed: 0.16, items: list.slice(innerCount) }
    ];
  }

  function showCoreDefault() {
    coreSub.hidden = true;
    coreSub.textContent = "";
    if (selectedSkillName) coreTitle.textContent = selectedSkillName;
    else if (!activeGroupId) coreTitle.innerHTML = "SS<br />AI + DEV";
    else coreTitle.textContent = SKILL_GROUPS.find((x) => x.id === activeGroupId).short;
  }

  function positionPlanets() {
    for (let i = 0; i < orbitNodes.length; i += 1) {
      const n = orbitNodes[i];
      const ang = n.baseAngle + ringAngles[n.ringIdx];
      n.el.style.transform = `translate3d(${(Math.cos(ang) * n.radius).toFixed(2)}px, ${(Math.sin(ang) * n.radius).toFixed(2)}px, 0)`;
    }
  }

  function renderAtom(groupId) {
    activeGroupId = groupId;
    selectedSkillName = null;
    ringAngles = [0, 0, 0];
    ringSpeeds = [0, 0, 0];
    const group = groupId ? SKILL_GROUPS.find((x) => x.id === groupId) : null;
    const rings = buildRings(group);

    atomBox.classList.remove("has-preview");
    atomBox.classList.toggle("is-category-mode", Boolean(group));

    ringEls.forEach((el, rIdx) => {
      const cfg = rings[rIdx];
      if (!cfg) {
        el.style.width = "0px";
        el.style.height = "0px";
        el.style.opacity = "0";
        return;
      }
      el.style.opacity = "1";
      el.style.width = `${cfg.radius * 2}px`;
      el.style.height = `${cfg.radius * 2}px`;
      ringSpeeds[rIdx] = cfg.speed;
    });

    planetsLayer.innerHTML = "";
    orbitNodes = [];

    rings.forEach((cfg, rIdx) => {
      cfg.items.forEach((s, i) => {
        const baseAngle = (i / cfg.items.length) * Math.PI * 2 - Math.PI / 2;
        const planetEl = document.createElement("div");
        planetEl.className = "planet";
        planetEl.innerHTML = `
          <div class="planet-pop" style="animation-delay:${(rIdx * 4 + i) * 35}ms">
            <div class="planet-inner" role="button" tabindex="0" data-groups="${s.groups.join(",")}" aria-label="${s.name}">
              ${SKILL_ICONS[s.icon] || ""}
              <span class="planet-tag">${s.short}</span>
            </div>
          </div>`;

        const innerBtn = planetEl.querySelector(".planet-inner");
        const displayLabel = s.name.length > 11 ? s.short : s.name;
        const showNameOnly = () => {
          coreSub.hidden = true;
          coreSub.textContent = "";
          coreTitle.textContent = displayLabel;
        };
        const selectOnlyName = (e) => {
          e.stopPropagation();
          planetsLayer.querySelectorAll(".planet.is-selected").forEach((el) => el.classList.remove("is-selected"));
          planetEl.classList.add("is-selected");
          selectedSkillName = displayLabel;
          showNameOnly();
        };

        innerBtn.addEventListener("pointerenter", showNameOnly);
        innerBtn.addEventListener("pointerleave", showCoreDefault);
        innerBtn.addEventListener("click", selectOnlyName);
        innerBtn.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectOnlyName(e); }
        });

        planetsLayer.appendChild(planetEl);
        orbitNodes.push({ el: planetEl, radius: cfg.radius, baseAngle, ringIdx: rIdx });
      });
    });

    positionPlanets();

    allRows.forEach((row) => {
      const isActive = row.dataset.group === groupId;
      row.classList.toggle("is-active", isActive);
      row.setAttribute("aria-pressed", String(isActive));
      const arrow = row.querySelector(".skills-idx-arrow");
      if (arrow) arrow.textContent = isActive ? "●" : "›";
    });

    resetBtn.hidden = !group;
    showCoreDefault();
  }

  allRows.forEach((row) => {
    const gid = row.dataset.group;
    const toggle = () => renderAtom(activeGroupId === gid ? null : gid);

    row.addEventListener("click", toggle);
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
    row.addEventListener("pointerenter", () => {
      if (activeGroupId) return;
      const matches = Array.from(planetsLayer.querySelectorAll(".planet-inner")).filter((p) =>
        p.dataset.groups.split(",").includes(gid)
      );
      coreSub.hidden = true;
      coreTitle.textContent = SKILL_GROUPS.find((x) => x.id === gid).short;
      if (matches.length) {
        atomBox.classList.add("has-preview");
        matches.forEach((p) => p.classList.add("is-lit"));
      }
    });
    row.addEventListener("pointerleave", () => {
      if (activeGroupId) return;
      atomBox.classList.remove("has-preview");
      planetsLayer.querySelectorAll(".planet-inner").forEach((p) => p.classList.remove("is-lit"));
      showCoreDefault();
    });
  });

  atomCore.addEventListener("click", () => {
    if (selectedSkillName) {
      selectedSkillName = null;
      planetsLayer.querySelectorAll(".planet.is-selected").forEach((el) => el.classList.remove("is-selected"));
      showCoreDefault();
    } else if (activeGroupId) {
      renderAtom(null);
    }
  });
  resetBtn.addEventListener("click", () => renderAtom(null));

  function stepOrbit(now) {
    rafId = 0;
    if (prefersReduced || !isSkillsVisible || document.hidden) return;
    const dt = Math.min(0.05, Math.max(0, (now - lastOrbitTime) / 1000));
    lastOrbitTime = now;
    for (let k = 0; k < 3; k += 1) ringAngles[k] += ringSpeeds[k] * dt;
    positionPlanets();
    rafId = requestAnimationFrame(stepOrbit);
  }

  function syncOrbit() {
    if (!prefersReduced && isSkillsVisible && !document.hidden) {
      if (!rafId) {
        lastOrbitTime = performance.now();
        rafId = requestAnimationFrame(stepOrbit);
      }
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  renderAtom(null);

  const visObs = new IntersectionObserver(
    (entries) => {
      isSkillsVisible = entries[0].isIntersecting;
      syncOrbit();
    },
    { rootMargin: "120px 0px" }
  );
  visObs.observe(skillsSection);
  document.addEventListener("visibilitychange", syncOrbit);
  observeOnce(stage, () => stage.classList.add("is-in-view"), 0.12);
})();

// ---------------------------------------------------------------------
// 3. Education Section — 3-Card Physical Arc Swap (College always front)
// ---------------------------------------------------------------------
(function initEducationSwap() {
  const stage = document.getElementById("edu-stage");
  const deck = document.getElementById("edu-deck-stage");
  const cards = [
    document.getElementById("edu-card-0"),
    document.getElementById("edu-card-1"),
    document.getElementById("edu-card-2")
  ].filter(Boolean);
  const swapBtn = document.getElementById("edu-swap-btn");
  const pickers = Array.from(document.querySelectorAll("[data-edu-pick]"));
  if (!stage || !deck || cards.length < 3) return;

  let frontIdx = 0;
  let isSwapping = false;

  deck.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", (e) => e.stopPropagation());
  });

  function applyRestClasses(active) {
    const n = cards.length;
    cards.forEach((c, i) => {
      c.classList.remove("is-front", "is-back-1", "is-back-2", "anim-to-front", "anim-to-back");
      const offset = (i - active + n) % n;
      c.classList.add(offset === 0 ? "is-front" : offset === 1 ? "is-back-1" : "is-back-2");
    });
    pickers.forEach((b, i) => b.classList.toggle("is-active", i === active));
  }

  function swapTo(targetIdx) {
    if (isSwapping || targetIdx === frontIdx) return;
    isSwapping = true;

    const outCard = cards[frontIdx];
    const inCard = cards[targetIdx];
    const n = cards.length;

    outCard.classList.remove("is-front", "is-back-1", "is-back-2");
    inCard.classList.remove("is-front", "is-back-1", "is-back-2");
    void deck.offsetWidth;

    outCard.classList.add("anim-to-back");
    inCard.classList.add("anim-to-front");

    cards.forEach((c, i) => {
      if (i !== frontIdx && i !== targetIdx) {
        c.classList.remove("is-front", "is-back-1", "is-back-2");
        c.classList.add((i - targetIdx + n) % n === 1 ? "is-back-1" : "is-back-2");
      }
    });

    frontIdx = targetIdx;
    pickers.forEach((b, i) => b.classList.toggle("is-active", i === frontIdx));

    setTimeout(() => {
      applyRestClasses(frontIdx);
      isSwapping = false;
    }, 740);
  }

  cards.forEach((c, i) => c.addEventListener("click", () => { if (i !== frontIdx) swapTo(i); }));
  pickers.forEach((b, i) => b.addEventListener("click", () => swapTo(i)));
  if (swapBtn) swapBtn.addEventListener("click", () => swapTo((frontIdx + 1) % cards.length));

  applyRestClasses(0);
  observeOnce(stage, () => stage.classList.add("is-in-view"), 0.14);
})();

