/* =====================================================================
   Shared Helpers, Navigation Scroll-Spy, Modals & Experience FX
   ===================================================================== */

function observeOnce(el, onEnter, threshold = 0.15) {
  if (!el) return;
  const obs = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        onEnter();
        obs.disconnect();
      }
    },
    { threshold }
  );
  obs.observe(el);
}

// Hydrate multi-color SVG icons on every [data-icon] chip
document.querySelectorAll(".tech-chip[data-icon]").forEach((chip) => {
  const svg = SKILL_ICONS[chip.dataset.icon];
  if (!svg) return;
  const dot = chip.querySelector(".dot");
  if (!dot) return;
  const ico = document.createElement("span");
  ico.className = "chip-ico";
  ico.setAttribute("aria-hidden", "true");
  ico.innerHTML = svg;
  dot.replaceWith(ico);
});

// Toast + clipboard helper
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
}

async function copyText(text, okMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(okMsg || `Copied: ${text}`);
  } catch {
    showToast(text);
  }
}

document.querySelectorAll("[data-inline-copy]").forEach((btn) => {
  btn.addEventListener("click", () => copyText(btn.dataset.inlineCopy));
});

// Modals
const modalBackdrop = document.getElementById("modal-backdrop");
const modalCard = document.getElementById("modal-card");
const modalEyebrow = document.getElementById("modal-eyebrow");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");

function closeModal() {
  modalBackdrop.hidden = true;
}

function openModal(eyebrow, title, bodyHtml, options = {}) {
  modalCard.classList.toggle("is-split", Boolean(options.split));
  modalCard.classList.toggle("is-wide", Boolean(options.wide));
  modalEyebrow.textContent = eyebrow;
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modalBackdrop.hidden = false;

  modalBody.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy));
  });
  const inlineClose = modalBody.querySelector("[data-close-modal]");
  if (inlineClose) inlineClose.addEventListener("click", closeModal);
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// Profile photo zoom modal
document.getElementById("avatar-btn").addEventListener("click", () => {
  openModal(
    "Profile Photo · Larger View",
    "SS Santhosh",
    `
      <div class="photo-preview-wrap">
        <img src="assets/profile-crop.jpg" alt="Large portrait photo of SS Santhosh" class="photo-preview-img" />
        <p class="photo-preview-caption">Software Developer &amp; AI Engineer</p>
      </div>
    `
  );
});

// Option 01 Split Dark Contact Modal wired live to Formspree
function openContactModal() {
  openModal(
    "Contact",
    "Work with Santhosh",
    `
      <div class="split-modal-grid">
        <aside class="split-left">
          <div>
            <p class="split-eyebrow">Let's build</p>
            <h2 class="split-title">Work with me</h2>
            <p class="split-loc">${SITE_CONTACT.location}</p>
          </div>

          <div class="split-mail-box">
            <span>${SITE_CONTACT.email}</span>
            <button class="split-copy-btn" type="button" data-copy="${SITE_CONTACT.email}">Copy</button>
          </div>

          <div class="split-soc-list">
            <a class="split-soc-card" href="${SITE_CONTACT.linkedin}" target="_blank" rel="noopener noreferrer">
              <span class="split-soc-ico is-li" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.2 3.5A2.2 2.2 0 1 0 5.2 8a2.2 2.2 0 0 0 0-4.4ZM3.3 9.7h3.8v10.8H3.3V9.7Zm6.3 0h3.6v1.5h.1c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.8v5.4h-3.8v-4.8c0-1.1 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5v4.9H9.6V9.7Z"/></svg>
              </span>
              <span>LinkedIn<small>in/ss-santhosh</small></span>
            </a>
            <a class="split-soc-card" href="${SITE_CONTACT.github}" target="_blank" rel="noopener noreferrer">
              <span class="split-soc-ico is-gh" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.3a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.7.3-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.5 4.9.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.3Z"/></svg>
              </span>
              <span>GitHub<small>santhosh1282004</small></span>
            </a>
            <a class="split-soc-card" href="${SITE_CONTACT.instagram}" target="_blank" rel="noopener noreferrer">
              <span class="split-soc-ico is-ig" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </span>
              <span>Instagram<small>@${SITE_CONTACT.instagramHandle}</small></span>
            </a>
          </div>
        </aside>

        <div class="split-right">
          <div class="split-right-head">
            <h3>Send a quick note</h3>
            <button type="button" class="drawer-close" data-close-modal aria-label="Close dialog">&times;</button>
          </div>

          <form class="contact-form" id="contact-form" action="${SITE_CONTACT.formEndpoint}" method="POST">
            <div class="contact-grid">
              <label class="field-label">
                Name
                <input class="field-input" type="text" name="name" id="cf-name" placeholder="Your name" required />
              </label>
              <label class="field-label">
                Email
                <input class="field-input" type="email" name="email" id="cf-email" placeholder="you@example.com" required />
              </label>
            </div>
            <label class="field-label">
              Message
              <textarea class="field-textarea" name="message" id="cf-message" placeholder="Tell me about the role, project, or idea..." required></textarea>
            </label>
            <div class="form-actions">
              <button class="solid-btn" type="submit" id="cf-submit">Send Message →</button>
              <button class="copy-btn" type="button" id="cf-copy-draft" hidden>Copy Note</button>
            </div>
            <p class="form-status" id="cf-status" role="status" aria-live="polite" hidden></p>
          </form>
        </div>
      </div>
    `,
    { split: true }
  );

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("cf-status");
  const submitBtn = document.getElementById("cf-submit");
  const copyDraftBtn = document.getElementById("cf-copy-draft");
  let lastDraft = "";

  copyDraftBtn.addEventListener("click", () => {
    if (lastDraft) copyText(lastDraft, "Message copied!");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const email = document.getElementById("cf-email").value.trim();
    const message = document.getElementById("cf-message").value.trim();
    if (!name || !email || !message) {
      statusEl.hidden = false;
      statusEl.classList.add("is-error");
      statusEl.textContent = "Please fill in your name, email, and message.";
      return;
    }

    const subject = `Portfolio inquiry from ${name}`;
    lastDraft = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    statusEl.hidden = false;
    statusEl.classList.remove("is-error");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      const res = await fetch(SITE_CONTACT.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message, _subject: subject })
      });
      if (res.ok) {
        statusEl.textContent = "Message sent! Santhosh will reply to your email soon.";
        copyDraftBtn.hidden = true;
        form.reset();
        showToast("Message sent to Santhosh!");
      } else {
        const data = await res.json().catch(() => ({}));
        const errMsg = data.errors ? data.errors.map((x) => x.message).join(" ") : "Could not send right now.";
        statusEl.classList.add("is-error");
        statusEl.textContent = `${errMsg} You can copy your note or email ${SITE_CONTACT.email}.`;
        copyDraftBtn.hidden = false;
      }
    } catch {
      statusEl.classList.add("is-error");
      statusEl.textContent = `Network error. Copy your note or email ${SITE_CONTACT.email}.`;
      copyDraftBtn.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message →";
    }
  });
}

document.getElementById("contact-btn").addEventListener("click", openContactModal);
const footerContactBtn = document.getElementById("footer-contact-btn");
if (footerContactBtn) footerContactBtn.addEventListener("click", openContactModal);

// Scroll-Spy for Fixed Left Nav Pills
const navPills = document.querySelectorAll(".nav-pill");
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navPills.forEach((pill) => {
        const active = pill.dataset.sec === id;
        pill.classList.toggle("is-active", active);
        if (active) pill.setAttribute("aria-current", "page");
        else pill.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
);
document.querySelectorAll("[data-section]").forEach((s) => navObserver.observe(s));

// Experience 5-step entrance & warm cursor glow
const expSection = document.getElementById("experience");
observeOnce(expSection, () => expSection.classList.add("is-in-view"), 0.18);

document.querySelectorAll("[data-glow-card]").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  }, { passive: true });
});

