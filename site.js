/* =====================================================================
   SS Santhosh — Shared Multi-Page Interactions (inner pages)
   - Enlarged portrait preview modal
   - Contact modal ("Work with me") with copy buttons
   - Category filter pills on projects.html
   - Toast feedback & Escape key dismissal
   ===================================================================== */

const SITE_CONTACT = {
  email: "san1282004@gmail.com",
  phone: "+91 6379487724",
  location: "Namakkal, Tamil Nadu, India",
  instagram: "https://www.instagram.com/santhosh_senthilkumar_/",
  instagramHandle: "santhosh_senthilkumar_",
  linkedin: "https://www.linkedin.com/in/ss-santhosh",
  github: "https://github.com/santhosh1282004"
};

let siteToastTimer = null;
function showSiteToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(siteToastTimer);
  siteToastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

const modalBackdrop = document.getElementById("modal-backdrop");
const modalEyebrow = document.getElementById("modal-eyebrow");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");

function openSiteModal(eyebrow, title, bodyHtml) {
  if (!modalBackdrop) return;
  modalEyebrow.textContent = eyebrow;
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modalBackdrop.hidden = false;

  modalBody.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showSiteToast(`Copied: ${btn.dataset.copy}`);
      } catch {
        showSiteToast(btn.dataset.copy);
      }
    });
  });
}

function closeSiteModal() {
  if (modalBackdrop) modalBackdrop.hidden = true;
}

if (modalClose) modalClose.addEventListener("click", closeSiteModal);
if (modalBackdrop) {
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeSiteModal();
  });
}

function openPhotoView() {
  openSiteModal(
    "Profile Photo · Larger View",
    "SS Santhosh",
    `
      <div class="photo-preview-wrap">
        <img
          src="assets/profile-crop.jpg"
          alt="Large portrait photo of SS Santhosh"
          class="photo-preview-img"
        />
        <p class="photo-preview-caption">Software Developer &amp; AI Engineer</p>
      </div>
    `
  );
}

function openContactView() {
  openSiteModal(
    "Contact · Direct Links",
    "Work with Santhosh",
    `
      <div class="modal-section">
        <h3>Direct Contact</h3>
        <div class="contact-row">
          <span>${SITE_CONTACT.email}</span>
          <button class="copy-btn" type="button" data-copy="${SITE_CONTACT.email}">Copy</button>
        </div>
        <div class="contact-row">
          <span>${SITE_CONTACT.phone}</span>
          <button class="copy-btn" type="button" data-copy="${SITE_CONTACT.phone}">Copy</button>
        </div>
        <div class="contact-row">
          <span>${SITE_CONTACT.location}</span>
        </div>
      </div>
      <div class="modal-section">
        <h3>Social Profiles</h3>
        <p style="margin:0;color:#4b5563;">
          Instagram: <a href="${SITE_CONTACT.instagram}" target="_blank" rel="noopener noreferrer">@${SITE_CONTACT.instagramHandle}</a><br/>
          LinkedIn: <a href="${SITE_CONTACT.linkedin}" target="_blank" rel="noopener noreferrer">linkedin.com/in/ss-santhosh</a><br/>
          GitHub: <a href="${SITE_CONTACT.github}" target="_blank" rel="noopener noreferrer">github.com/santhosh1282004</a>
        </p>
      </div>
    `
  );
}

document.querySelectorAll("[data-open-contact]").forEach((btn) => {
  btn.addEventListener("click", openContactView);
});
document.querySelectorAll("[data-open-photo]").forEach((btn) => {
  btn.addEventListener("click", openPhotoView);
});

const avatarBtn = document.getElementById("avatar-btn");
if (avatarBtn) avatarBtn.addEventListener("click", openPhotoView);

const contactBtn = document.getElementById("contact-btn");
if (contactBtn) contactBtn.addEventListener("click", openContactView);

// Copy buttons inside pages (e.g., freelancing.html)
document.querySelectorAll("[data-inline-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.inlineCopy);
      showSiteToast(`Copied: ${btn.dataset.inlineCopy}`);
    } catch {
      showSiteToast(btn.dataset.inlineCopy);
    }
  });
});

// Project filter pills (projects.html)
const filterButtons = document.querySelectorAll("[data-project-filter]");
const projectCards = document.querySelectorAll("[data-project-cat]");
if (filterButtons.length && projectCards.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.projectFilter;
      filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
      projectCards.forEach((card) => {
        const cats = (card.dataset.projectCat || "").split(" ");
        const match = target === "all" || cats.includes(target);
        card.hidden = !match;
      });
    });
  });
}

// Warm cursor-following glow on animated Experience cards
document.querySelectorAll("[data-glow-card]").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  });
});

// ---------------------------------------------------------------------
// Full 6-Page Scroll / Swipe Slide Chain Navigation
// Home -> Experience -> Freelancing -> Projects -> Skills -> Education
// ---------------------------------------------------------------------
const PAGE_ORDER = [
  "index.html",
  "experience.html",
  "freelancing.html",
  "projects.html",
  "skills.html",
  "education.html"
];
const PAGE_NAMES = {
  "index.html": "Home",
  "experience.html": "Experience",
  "freelancing.html": "Freelancing",
  "projects.html": "Projects",
  "skills.html": "Skills",
  "education.html": "Education"
};

const currentFile = window.location.pathname.split("/").pop() || "index.html";
const currentPageIdx = PAGE_ORDER.indexOf(currentFile);

if (currentPageIdx !== -1) {
  const prevPage = currentPageIdx > 0 ? PAGE_ORDER[currentPageIdx - 1] : null;
  const nextPage = PAGE_ORDER[(currentPageIdx + 1) % PAGE_ORDER.length];

  const barBottom = document.createElement("div");
  barBottom.className = "scroll-progress-bar";
  barBottom.setAttribute("aria-hidden", "true");
  document.body.appendChild(barBottom);

  const barTop = document.createElement("div");
  barTop.className = "scroll-progress-bar is-top";
  barTop.setAttribute("aria-hidden", "true");
  document.body.appendChild(barTop);

  let downAccum = 0;
  let upAccum = 0;
  let resetTimer = null;
  let sliding = false;
  const THRESHOLD = 150;

  function modalIsOpen() {
    return Boolean(modalBackdrop && !modalBackdrop.hidden);
  }

  function atBottom() {
    return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 6;
  }

  function atTop() {
    return window.scrollY <= 6;
  }

  function resetBars() {
    downAccum = 0;
    upAccum = 0;
    barBottom.style.transform = "scaleX(0)";
    barTop.style.transform = "scaleX(0)";
  }

  function slideTo(target, direction) {
    if (sliding || !target) return;
    sliding = true;
    showSiteToast(`Opening ${PAGE_NAMES[target] || target}...`);
    if (direction === "next") {
      barBottom.style.transform = "scaleX(1)";
      document.body.classList.add("page-exit-up");
    } else {
      barTop.style.transform = "scaleX(1)";
      document.body.classList.add("page-exit-down");
    }
    setTimeout(() => {
      window.location.href = target;
    }, 260);
  }

  window.addEventListener(
    "wheel",
    (e) => {
      if (sliding || modalIsOpen()) return;

      if (e.deltaY > 0 && atBottom() && nextPage) {
        upAccum = 0;
        barTop.style.transform = "scaleX(0)";
        downAccum = Math.min(THRESHOLD, downAccum + e.deltaY);
        barBottom.style.transform = `scaleX(${(downAccum / THRESHOLD).toFixed(3)})`;
        if (downAccum >= THRESHOLD) {
          slideTo(nextPage, "next");
          return;
        }
        clearTimeout(resetTimer);
        resetTimer = setTimeout(resetBars, 650);
      } else if (e.deltaY < 0 && atTop() && prevPage) {
        downAccum = 0;
        barBottom.style.transform = "scaleX(0)";
        upAccum = Math.min(THRESHOLD, upAccum + Math.abs(e.deltaY));
        barTop.style.transform = `scaleX(${(upAccum / THRESHOLD).toFixed(3)})`;
        if (upAccum >= THRESHOLD) {
          slideTo(prevPage, "prev");
          return;
        }
        clearTimeout(resetTimer);
        resetTimer = setTimeout(resetBars, 650);
      } else {
        resetBars();
      }
    },
    { passive: true }
  );

  // Mobile swipe gestures at page top / bottom edge
  let touchY = null;
  let startedAtBottom = false;
  let startedAtTop = false;
  window.addEventListener(
    "touchstart",
    (e) => {
      if (sliding || modalIsOpen() || e.touches.length !== 1) {
        touchY = null;
        return;
      }
      touchY = e.touches[0].clientY;
      startedAtBottom = atBottom();
      startedAtTop = atTop();
    },
    { passive: true }
  );
  window.addEventListener(
    "touchend",
    (e) => {
      if (touchY === null || sliding || modalIsOpen()) return;
      const dy = touchY - e.changedTouches[0].clientY;
      if (dy > 80 && startedAtBottom && nextPage) {
        slideTo(nextPage, "next");
      } else if (dy < -80 && startedAtTop && prevPage) {
        slideTo(prevPage, "prev");
      }
      touchY = null;
    },
    { passive: true }
  );
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSiteModal();
});

