/* =====================================================================
   SS Santhosh — Seamless One-Page Portfolio Script
   - 20 floating multi-colored tech icons strictly INSIDE #home
   - Zero-G buoyancy + cursor repulsion + elastic collisions + drag-to-toss
   - Scroll-spy auto-highlights fixed nav pills while scrolling
   - Triggers Experience 5-step entrance animation when scrolled into view
   - Warm cursor glow on Experience cards + Project filters + Photo/Contact modals
   ===================================================================== */

const SITE_CONTACT = {
  email: "san1282004@gmail.com",
  location: "Namakkal, Tamil Nadu, India",
  instagram: "https://www.instagram.com/santhosh_senthilkumar_/",
  instagramHandle: "santhosh_senthilkumar_",
  linkedin: "https://www.linkedin.com/in/ss-santhosh",
  github: "https://github.com/santhosh1282004",
  formEndpoint: "https://formspree.io/f/xaejvpla"
};

// 20 Floating Home-Screen Tech Icons (no Gemini; real Flask horn; new AI Agent hub)
const TECH_CATALOG = [
  {
    id: "python",
    name: "Python",
    brandColor: "#3776AB",
    note: "Primary language · AI/ML & Backend",
    anchor: [0.22, 0.13],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M31.8 6C20.2 6 21 11 21 11v5.2h11.1v1.7H16.6S8 16.9 8 28.6s7.5 11.3 7.5 11.3h4.5v-5.4s-.2-7.5 7.4-7.5h12.7s7.1.1 7.1-6.9V13s1.1-7-15.4-7Zm-6.8 4.2a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2Z" fill="#3776AB"/>
        <path d="M32.2 58c11.6 0 10.8-5 10.8-5v-5.2H31.9v-1.7h15.5S56 47.1 56 35.4s-7.5-11.3-7.5-11.3H44v5.4s.2 7.5-7.4 7.5H23.9s-7.1-.1-7.1 6.9V51s-1.1 7 15.4 7Zm6.8-4.2a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2Z" fill="#FFD43B"/>
      </svg>`
  },
  {
    id: "java",
    name: "Java",
    brandColor: "#E76F00",
    note: "Object-Oriented Programming",
    anchor: [0.23, 0.34],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M29 9c5 4-4 8 1 13 3 3-1 6-1 6s7-3 5-9c-2-5-5-6-5-10Z" fill="#E76F00"/>
        <path d="M38 12c3 3-2 6 1 10 2 2-1 5-1 5s5-2 4-7c-1-4-4-5-4-8Z" fill="#EA2D2E"/>
        <path d="M18 33h24v9c0 6.2-5 11-12 11s-12-4.8-12-11v-9Z" fill="#5382A1"/>
        <path d="M42 35h4a4.5 4.5 0 1 1 0 9h-4" fill="none" stroke="#5382A1" stroke-width="3.6" stroke-linecap="round"/>
        <ellipse cx="30" cy="54.5" rx="18" ry="3.2" fill="#5382A1" opacity="0.28"/>
        <path d="M15 51.5c5 3.2 25 3.2 30 0" fill="none" stroke="#E76F00" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`
  },
  {
    id: "javascript",
    name: "JavaScript",
    shortLabel: "JS",
    brandColor: "#E5B800",
    note: "Core scripting language",
    anchor: [0.31, 0.12],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="8" width="48" height="48" rx="10" fill="#F7DF1E"/>
        <text x="48" y="48" text-anchor="end" font-family="DM Sans, sans-serif" font-weight="800" font-size="24" fill="#111318">JS</text>
      </svg>`
  },
  {
    id: "pytorch",
    name: "PyTorch",
    brandColor: "#EE4C2C",
    note: "Deep learning framework",
    anchor: [0.41, 0.16],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M44.3 20.4l-4.5 4.5a12.5 12.5 0 1 1-17.7 0l9.9-9.9 1.6-1.6V6L17.6 22a19 19 0 1 0 26.8 0l-.1-1.6Z" fill="#EE4C2C"/>
        <circle cx="40.5" cy="14.5" r="3.4" fill="#EE4C2C"/>
      </svg>`
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    shortLabel: "TensorFlow",
    brandColor: "#FF6F00",
    note: "Neural networks & ML models",
    anchor: [0.54, 0.11],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <polygon points="32,6 10,19 10,29 24,21 24,53 32,58 32,16" fill="#FF6F00"/>
        <polygon points="32,6 54,19 54,29 40,21 40,29 48,34 48,43 40,38 40,53 32,58 32,16" fill="#FFA800"/>
        <polygon points="32,26 40,21 40,29 32,34" fill="#FF8F00"/>
      </svg>`
  },
  {
    id: "scikit",
    name: "Scikit-learn",
    shortLabel: "Sklearn",
    brandColor: "#F7931E",
    note: "Classical ML pipelines",
    anchor: [0.68, 0.16],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="26" cy="36" rx="18" ry="12" transform="rotate(-18 26 36)" fill="#F7931E"/>
        <circle cx="43" cy="23" r="11" fill="#3499CD"/>
        <text x="25" y="40" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="11.5" fill="#ffffff">sk</text>
        <text x="43" y="27" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="700" font-size="9" fill="#ffffff">ml</text>
      </svg>`
  },
  {
    id: "ai-agents",
    name: "AI Agents",
    shortLabel: "AI Agent",
    brandColor: "#6366F1",
    note: "Autonomous tool-using AI agents",
    anchor: [0.47, 0.22],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="agentCore" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#6366F1"/>
            <stop offset="55%" stop-color="#8B5CF6"/>
            <stop offset="100%" stop-color="#06B6D4"/>
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="24" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="32" y1="32" x2="32" y2="9" stroke="#06B6D4" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="32" y1="32" x2="52" y2="44" stroke="#F97316" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="32" y1="32" x2="12" y2="44" stroke="#10B981" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="32" cy="32" r="14" fill="url(#agentCore)"/>
        <path d="M32 23.2l2.1 6.2 6.2 2.1-6.2 2.1-2.1 6.2-2.1-6.2-6.2-2.1 6.2-2.1 2.1-6.2Z" fill="#FFFFFF"/>
        <circle cx="32" cy="9" r="5" fill="#06B6D4" stroke="#FFFFFF" stroke-width="1.8"/>
        <circle cx="52" cy="44" r="5" fill="#F97316" stroke="#FFFFFF" stroke-width="1.8"/>
        <circle cx="12" cy="44" r="5" fill="#10B981" stroke="#FFFFFF" stroke-width="1.8"/>
      </svg>`
  },
  {
    id: "langchain",
    name: "LangChain",
    brandColor: "#10B981",
    note: "RAG pipelines & LLM chains",
    anchor: [0.24, 0.72],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="7" y="19" width="26" height="16" rx="8" transform="rotate(-24 20 27)" fill="none" stroke="#1C3C3C" stroke-width="5.2"/>
        <rect x="31" y="28" width="26" height="16" rx="8" transform="rotate(-24 44 36)" fill="none" stroke="#10B981" stroke-width="5.2"/>
        <circle cx="17" cy="28" r="3" fill="#10B981"/>
        <circle cx="47" cy="35" r="3" fill="#1C3C3C"/>
      </svg>`
  },
  {
    id: "langgraph",
    name: "LangGraph",
    brandColor: "#4F46E5",
    note: "Agentic workflows & state graphs",
    anchor: [0.90, 0.25],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 46L32 16l14 30H18Z" fill="none" stroke="#4F46E5" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="32" cy="16" r="6.5" fill="#06B6D4"/>
        <circle cx="18" cy="46" r="6.5" fill="#4F46E5"/>
        <circle cx="46" cy="46" r="6.5" fill="#7C3AED"/>
      </svg>`
  },
  {
    id: "yolo",
    name: "YOLO",
    brandColor: "#1D4ED8",
    note: "ANPR object & license-plate detection",
    anchor: [0.79, 0.25],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 21V12a2 2 0 0 1 2-2h9M43 10h9a2 2 0 0 1 2 2v9M54 43v9a2 2 0 0 1-2 2h-9M21 54h-9a2 2 0 0 1-2-2v-9" fill="none" stroke="#1D4ED8" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="19" y="19" width="26" height="26" rx="5" fill="#FACC15" opacity="0.92"/>
        <circle cx="32" cy="32" r="5" fill="#1D4ED8"/>
      </svg>`
  },
  {
    id: "flask",
    name: "Flask",
    brandColor: "#181A20",
    note: "Official Flask drinking horn logo (Python web framework)",
    anchor: [0.16, 0.28],
    svg: `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path fill="#111318" d="M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018l-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004c.106.062.127.128.13.327Z"/>
        <path fill="#3776AB" d="M11.453 9.878c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.4 19.4 0 0 1-1.81-2.83z"/>
        <path fill="#111318" d="M23.885 18.664h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647c-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178c2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.3.3 0 0 1 .342.086l.748-.288a.31.31 0 0 1 .341.086z"/>
      </svg>`
  },
  {
    id: "restapi",
    name: "REST API",
    brandColor: "#0EA5E9",
    note: "RESTful services & JSON API integration",
    anchor: [0.23, 0.56],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 24h26l-6-6" fill="none" stroke="#0EA5E9" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M48 40H22l6 6" fill="none" stroke="#10B981" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="8" y="8" width="48" height="48" rx="12" fill="none" stroke="#CBD5E1" stroke-width="2.5"/>
        <text x="32" y="35.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="11" fill="#1E293B">{API}</text>
      </svg>`
  },
  {
    id: "postgresql",
    name: "PostgreSQL (SQL)",
    shortLabel: "SQL",
    brandColor: "#336791",
    note: "PostgreSQL · Your primary SQL database",
    anchor: [0.91, 0.42],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="17" rx="18" ry="8" fill="#336791"/>
        <path d="M14 17v13c0 4.4 8 8 18 8s18-3.6 18-8V17" fill="#4A86B8"/>
        <path d="M14 30v14c0 4.4 8 8 18 8s18-3.6 18-8V30" fill="#336791"/>
        <ellipse cx="32" cy="17" rx="14" ry="5" fill="#7FB5E6" opacity="0.75"/>
      </svg>`
  },
  {
    id: "mongodb",
    name: "MongoDB",
    brandColor: "#47A248",
    note: "NoSQL document database",
    anchor: [0.85, 0.59],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 6C24 18 17 26 17 37c0 9 7 15 14 17l1 5 1-5c7-2 14-8 14-17 0-11-7-19-15-31Z" fill="#47A248"/>
        <path d="M32 6v48c7-2 14-8 14-17 0-11-6-19-14-31Z" fill="#00684A" opacity="0.48"/>
        <line x1="32" y1="22" x2="32" y2="57" stroke="#A6E3B0" stroke-width="2" stroke-linecap="round"/>
      </svg>`
  },
  {
    id: "aws",
    name: "AWS",
    brandColor: "#FF9900",
    note: "AWS EC2, RDS & S3 integration",
    anchor: [0.92, 0.76],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <text x="32" y="33" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="21" letter-spacing="-0.5" fill="#232F3E">aws</text>
        <path d="M12 41c11 8.5 29 8.5 40 0" fill="none" stroke="#FF9900" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M46 39l6.5 1.8-2 6" fill="none" stroke="#FF9900" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
  },
  {
    id: "docker",
    name: "Docker",
    brandColor: "#2496ED",
    note: "Containerized AI & web deployment",
    anchor: [0.77, 0.79],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="13" y="25" width="7" height="7" rx="1" fill="#2496ED"/>
        <rect x="21" y="25" width="7" height="7" rx="1" fill="#1D84D6"/>
        <rect x="29" y="25" width="7" height="7" rx="1" fill="#2496ED"/>
        <rect x="21" y="17" width="7" height="7" rx="1" fill="#38BDF8"/>
        <rect x="29" y="17" width="7" height="7" rx="1" fill="#2496ED"/>
        <rect x="37" y="25" width="7" height="7" rx="1" fill="#38BDF8"/>
        <path d="M8 35h40c1 0 3.5-3.5 5.5-2.5 1.5.8 1.2 3.8 0 5.5 2-.1 3.5.7 3.5.7s-1 2.7-4.6 3.1C48 51 39 54 27 54 14 54 7 47 8 35Z" fill="#2496ED"/>
        <circle cx="19" cy="43" r="1.6" fill="#ffffff"/>
      </svg>`
  },
  {
    id: "git",
    name: "Git",
    brandColor: "#F05032",
    note: "Distributed version control",
    anchor: [0.07, 0.78],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <rect x="13" y="13" width="38" height="38" rx="7" transform="rotate(45 32 32)" fill="#F05032"/>
        <path d="M24 22l16 16M32 30v14" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
        <circle cx="24" cy="22" r="4" fill="#ffffff"/>
        <circle cx="32" cy="30" r="4" fill="#ffffff"/>
        <circle cx="40" cy="38" r="4" fill="#ffffff"/>
        <circle cx="32" cy="44" r="4" fill="#ffffff"/>
      </svg>`
  },
  {
    id: "github",
    name: "GitHub",
    brandColor: "#24292F",
    note: "Source hosting & open-source repos",
    anchor: [0.16, 0.80],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="25" fill="#181A20"/>
        <path fill="#FFFFFF" d="M32 13a19 19 0 0 0-6 37c1 .2 1.3-.4 1.3-.9v-3.4c-5.2 1.1-6.3-2.2-6.3-2.2-.9-2.2-2.1-2.8-2.1-2.8-1.7-1.2.1-1.2.1-1.2 1.9.1 2.9 1.9 2.9 1.9 1.7 2.9 4.5 2.1 5.6 1.6.2-1.3.7-2.1 1.2-2.6-4.2-.5-8.6-2.1-8.6-9.3 0-2.1.7-3.8 1.9-5.1-.2-.5-.8-2.4.2-5 0 0 1.6-.5 5.2 2a18.2 18.2 0 0 1 9.5 0c3.6-2.5 5.2-2 5.2-2 1 2.6.4 4.5.2 5 1.2 1.3 1.9 3 1.9 5.1 0 7.2-4.4 8.8-8.6 9.3.7.6 1.3 1.8 1.3 3.6v5.3c0 .5.3 1.1 1.3.9A19 19 0 0 0 32 13Z"/>
      </svg>`
  },
  {
    id: "bitbucket",
    name: "Bitbucket",
    brandColor: "#0052CC",
    note: "Git repositories & team workflows",
    anchor: [0.39, 0.82],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 12a2 2 0 0 1 2-2h42a2 2 0 0 1 2 2.4l-6.8 39.2A2.5 2.5 0 0 1 45.7 54H18.3a2.5 2.5 0 0 1-2.5-2.1L9 12.4V12Z" fill="#2684FF"/>
        <path d="M51 30H37l-2.3 12h-5.4L26.8 26H11.5l4.3 25.9A2.5 2.5 0 0 0 18.3 54h27.4a2.5 2.5 0 0 0 2.5-2.1L51 30Z" fill="#0052CC"/>
        <polygon points="26,24 38,24 36,38 28,38" fill="#FFFFFF"/>
      </svg>`
  },
  {
    id: "linux",
    name: "Linux",
    brandColor: "#FCC624",
    note: "Shell & deployment environment",
    anchor: [0.63, 0.83],
    svg: `
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="35" rx="16" ry="21" fill="#181A20"/>
        <ellipse cx="32" cy="40" rx="11" ry="14" fill="#FFFFFF"/>
        <circle cx="27" cy="21" r="2.2" fill="#FFFFFF"/>
        <circle cx="37" cy="21" r="2.2" fill="#FFFFFF"/>
        <polygon points="32,29 26,24 38,24" fill="#FCC624"/>
        <ellipse cx="22" cy="54" rx="7" ry="4" fill="#FCC624"/>
        <ellipse cx="42" cy="54" rx="7" ry="4" fill="#FCC624"/>
      </svg>`
  }
];

// ---------------------------------------------------------------------
// Toast & Modals
// ---------------------------------------------------------------------
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

const modalBackdrop = document.getElementById("modal-backdrop");
const modalEyebrow = document.getElementById("modal-eyebrow");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");

function openModal(eyebrow, title, bodyHtml, options = {}) {
  const cardEl = document.getElementById("modal-card");
  if (cardEl) cardEl.classList.toggle("is-split", Boolean(options.split));
  modalEyebrow.textContent = eyebrow;
  modalTitle.textContent = title;
  modalBody.innerHTML = bodyHtml;
  modalBackdrop.hidden = false;

  modalBody.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast(`Copied: ${btn.dataset.copy}`);
      } catch {
        showToast(btn.dataset.copy);
      }
    });
  });

  const inlineClose = modalBody.querySelector("[data-close-modal]");
  if (inlineClose) inlineClose.addEventListener("click", closeModal);
}

function closeModal() {
  modalBackdrop.hidden = true;
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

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

document.getElementById("contact-btn").addEventListener("click", () => {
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

  copyDraftBtn.addEventListener("click", async () => {
    if (!lastDraft) return;
    try {
      await navigator.clipboard.writeText(lastDraft);
      showToast("Message copied!");
    } catch {
      showToast("Copy your message from the box above.");
    }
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
});

document.querySelectorAll("[data-inline-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.inlineCopy);
      showToast(`Copied: ${btn.dataset.inlineCopy}`);
    } catch {
      showToast(btn.dataset.inlineCopy);
    }
  });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

// ---------------------------------------------------------------------
// Scroll-Spy for Fixed Left Nav Pills + Experience 5-Step Animation Trigger
// ---------------------------------------------------------------------
const navPills = document.querySelectorAll(".nav-pill");
const sections = document.querySelectorAll("[data-section]");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navPills.forEach((pill) => {
          const active = pill.dataset.sec === id;
          pill.classList.toggle("is-active", active);
          if (active) pill.setAttribute("aria-current", "page");
          else pill.removeAttribute("aria-current");
        });
      }
    });
  },
  { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
);
sections.forEach((s) => navObserver.observe(s));

const expSection = document.getElementById("experience");
const expObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        expSection.classList.add("is-in-view");
        expObserver.disconnect();
      }
    });
  },
  { threshold: 0.18 }
);
if (expSection) expObserver.observe(expSection);

// Warm cursor-following glow on Experience cards
document.querySelectorAll("[data-glow-card]").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
  });
});

// Project Filter Pills
const filterBtns = document.querySelectorAll("[data-project-filter]");
const projectCards = document.querySelectorAll("[data-project-cat]");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.projectFilter;
    filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    projectCards.forEach((card) => {
      const cats = (card.dataset.projectCat || "").split(" ");
      card.hidden = !(key === "all" || cats.includes(key));
    });
  });
});

// ---------------------------------------------------------------------
// Shared Multi-Color Skill Icons Registry (Skills Atom + Projects + Exp)
// ---------------------------------------------------------------------
const SKILL_ICONS = {
  python: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M31.8 6C20.2 6 21 11 21 11v5.2h11.1v1.7H16.6S8 16.9 8 28.6s7.5 11.3 7.5 11.3h4.5v-5.4s-.2-7.5 7.4-7.5h12.7s7.1.1 7.1-6.9V13s1.1-7-15.4-7Zm-6.8 4.2a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2Z" fill="#3776AB"/><path d="M32.2 58c11.6 0 10.8-5 10.8-5v-5.2H31.9v-1.7h15.5S56 47.1 56 35.4s-7.5-11.3-7.5-11.3H44v5.4s.2 7.5-7.4 7.5H23.9s-7.1-.1-7.1 6.9V51s-1.1 7 15.4 7Zm6.8-4.2a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0-4.2Z" fill="#FFD43B"/></svg>`,
  java: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M29 9c5 4-4 8 1 13 3 3-1 6-1 6s7-3 5-9c-2-5-5-6-5-10Z" fill="#E76F00"/><path d="M38 12c3 3-2 6 1 10 2 2-1 5-1 5s5-2 4-7c-1-4-4-5-4-8Z" fill="#EA2D2E"/><path d="M18 33h24v9c0 6.2-5 11-12 11s-12-4.8-12-11v-9Z" fill="#5382A1"/><path d="M42 35h4a4.5 4.5 0 1 1 0 9h-4" fill="none" stroke="#5382A1" stroke-width="3.6" stroke-linecap="round"/><path d="M15 52c5 3 25 3 30 0" fill="none" stroke="#E76F00" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  js: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="10" fill="#F7DF1E"/><text x="48" y="48" text-anchor="end" font-family="DM Sans, sans-serif" font-weight="800" font-size="24" fill="#111318">JS</text></svg>`,
  sql: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="32" cy="17" rx="18" ry="8" fill="#336791"/><path d="M14 17v13c0 4.4 8 8 18 8s18-3.6 18-8V17" fill="#4A86B8"/><path d="M14 30v14c0 4.4 8 8 18 8s18-3.6 18-8V30" fill="#336791"/><ellipse cx="32" cy="17" rx="14" ry="5" fill="#7FB5E6" opacity="0.75"/></svg>`,
  pytorch: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M44.3 20.4l-4.5 4.5a12.5 12.5 0 1 1-17.7 0l9.9-9.9 1.6-1.6V6L17.6 22a19 19 0 1 0 26.8 0l-.1-1.6Z" fill="#EE4C2C"/><circle cx="40.5" cy="14.5" r="3.4" fill="#EE4C2C"/></svg>`,
  tensorflow: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><polygon points="32,6 10,19 10,29 24,21 24,53 32,58 32,16" fill="#FF6F00"/><polygon points="32,6 54,19 54,29 40,21 40,29 48,34 48,43 40,38 40,53 32,58 32,16" fill="#FFA800"/><polygon points="32,26 40,21 40,29 32,34" fill="#FF8F00"/></svg>`,
  sklearn: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="26" cy="36" rx="18" ry="12" transform="rotate(-18 26 36)" fill="#F7931E"/><circle cx="43" cy="23" r="11" fill="#3499CD"/><text x="25" y="40" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="11.5" fill="#fff">sk</text><text x="43" y="27" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="700" font-size="9" fill="#fff">ml</text></svg>`,
  ml: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="14" fill="#FFF7ED"/><polyline points="16,44 26,34 34,39 48,20" fill="none" stroke="#EA580C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="44" r="4" fill="#2563EB"/><circle cx="26" cy="34" r="4" fill="#F97316"/><circle cx="34" cy="39" r="4" fill="#2563EB"/><circle cx="48" cy="20" r="4.5" fill="#EA580C"/></svg>`,
  dl: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="14" fill="#EEF2FF"/><line x1="18" y1="20" x2="32" y2="16" stroke="#818CF8" stroke-width="2.4"/><line x1="18" y1="20" x2="32" y2="32" stroke="#818CF8" stroke-width="2.4"/><line x1="18" y1="44" x2="32" y2="32" stroke="#818CF8" stroke-width="2.4"/><line x1="18" y1="44" x2="32" y2="48" stroke="#818CF8" stroke-width="2.4"/><line x1="32" y1="16" x2="46" y2="32" stroke="#4F46E5" stroke-width="2.4"/><line x1="32" y1="32" x2="46" y2="32" stroke="#4F46E5" stroke-width="2.4"/><line x1="32" y1="48" x2="46" y2="32" stroke="#4F46E5" stroke-width="2.4"/><circle cx="18" cy="20" r="4.5" fill="#6366F1"/><circle cx="18" cy="44" r="4.5" fill="#6366F1"/><circle cx="32" cy="16" r="4.5" fill="#06B6D4"/><circle cx="32" cy="32" r="4.5" fill="#4F46E5"/><circle cx="32" cy="48" r="4.5" fill="#06B6D4"/><circle cx="46" cy="32" r="5" fill="#EC4899"/></svg>`,
  genai: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="24" fill="none" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="5 4"/><line x1="32" y1="32" x2="32" y2="9" stroke="#06B6D4" stroke-width="2.6" stroke-linecap="round"/><line x1="32" y1="32" x2="52" y2="44" stroke="#F97316" stroke-width="2.6" stroke-linecap="round"/><line x1="32" y1="32" x2="12" y2="44" stroke="#10B981" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="32" r="14" fill="#6366F1"/><path d="M32 23.2l2.1 6.2 6.2 2.1-6.2 2.1-2.1 6.2-2.1-6.2-6.2-2.1 6.2-2.1 2.1-6.2Z" fill="#fff"/><circle cx="32" cy="9" r="5" fill="#06B6D4" stroke="#fff" stroke-width="1.8"/><circle cx="52" cy="44" r="5" fill="#F97316" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="44" r="5" fill="#10B981" stroke="#fff" stroke-width="1.8"/></svg>`,
  llms: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="14" fill="#F5F3FF"/><rect x="15" y="18" width="34" height="28" rx="8" fill="#7C3AED"/><text x="32" y="36" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="11.5" fill="#fff">LLM</text></svg>`,
  rag: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="14" width="18" height="26" rx="4" fill="#0EA5E9"/><line x1="14" y1="22" x2="24" y2="22" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><line x1="14" y1="29" x2="22" y2="29" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M29 27h9" stroke="#6366F1" stroke-width="3.4" stroke-linecap="round"/><circle cx="46" cy="27" r="10" fill="#8B5CF6"/><path d="M46 21l1.5 4.3 4.3 1.5-4.3 1.5L46 33l-1.5-4.7-4.3-1.5 4.3-1.5Z" fill="#fff"/><rect x="18" y="45" width="28" height="9" rx="4.5" fill="#10B981"/></svg>`,
  nlp: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M12 16a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H26l-10 9v-9h-2a2 2 0 0 1-2-2V16Z" fill="#0EA5E9"/><line x1="20" y1="22" x2="44" y2="22" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><line x1="20" y1="31" x2="36" y2="31" stroke="#FEF08A" stroke-width="3.6" stroke-linecap="round"/></svg>`,
  langchain: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="7" y="19" width="26" height="16" rx="8" transform="rotate(-24 20 27)" fill="none" stroke="#1C3C3C" stroke-width="5.2"/><rect x="31" y="28" width="26" height="16" rx="8" transform="rotate(-24 44 36)" fill="none" stroke="#10B981" stroke-width="5.2"/><circle cx="17" cy="28" r="3" fill="#10B981"/><circle cx="47" cy="35" r="3" fill="#1C3C3C"/></svg>`,
  langgraph: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M18 46L32 16l14 30H18Z" fill="none" stroke="#4F46E5" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="16" r="6.5" fill="#06B6D4"/><circle cx="18" cy="46" r="6.5" fill="#4F46E5"/><circle cx="46" cy="46" r="6.5" fill="#7C3AED"/></svg>`,
  yolo: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M10 21V12a2 2 0 0 1 2-2h9M43 10h9a2 2 0 0 1 2 2v9M54 43v9a2 2 0 0 1-2 2h-9M21 54h-9a2 2 0 0 1-2-2v-9" fill="none" stroke="#1D4ED8" stroke-width="4.5" stroke-linecap="round"/><rect x="19" y="19" width="26" height="26" rx="5" fill="#FACC15"/><circle cx="32" cy="32" r="5" fill="#1D4ED8"/></svg>`,
  ocr: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="10" width="40" height="44" rx="7" fill="#EFF6FF" stroke="#2563EB" stroke-width="3"/><text x="32" y="34" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="16" fill="#1E3A8A">Aa</text><line x1="8" y1="39" x2="56" y2="39" stroke="#F97316" stroke-width="4" stroke-linecap="round"/></svg>`,
  flask: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#111318" d="M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018l-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004c.106.062.127.128.13.327Z"/><path fill="#3776AB" d="M11.453 9.878c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.4 19.4 0 0 1-1.81-2.83z"/><path fill="#111318" d="M23.885 18.664h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647c-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178c2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.3.3 0 0 1 .342.086l.748-.288a.31.31 0 0 1 .341.086z"/></svg>`,
  restapi: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M16 24h26l-6-6" fill="none" stroke="#0EA5E9" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 40H22l6 6" fill="none" stroke="#10B981" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="8" y="8" width="48" height="48" rx="12" fill="none" stroke="#CBD5E1" stroke-width="2.5"/><text x="32" y="35.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="11" fill="#1E293B">{API}</text></svg>`,
  sqlite: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="32" cy="18" rx="16" ry="7" fill="#003B57"/><path d="M16 18v12c0 4 7 7 16 7s16-3 16-7V18" fill="#0F80CC"/><path d="M16 30v14c0 4 7 7 16 7s16-3 16-7V30" fill="#003B57"/><ellipse cx="32" cy="18" rx="12" ry="4.2" fill="#8CCCF5"/></svg>`,
  mongodb: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M32 6C24 18 17 26 17 37c0 9 7 15 14 17l1 5 1-5c7-2 14-8 14-17 0-11-7-19-15-31Z" fill="#47A248"/><path d="M32 6v48c7-2 14-8 14-17 0-11-6-19-14-31Z" fill="#00684A" opacity="0.48"/><line x1="32" y1="22" x2="32" y2="57" stroke="#A6E3B0" stroke-width="2" stroke-linecap="round"/></svg>`,
  aws: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><text x="32" y="33" text-anchor="middle" font-family="DM Sans, sans-serif" font-weight="800" font-size="21" letter-spacing="-0.5" fill="#232F3E">aws</text><path d="M12 41c11 8.5 29 8.5 40 0" fill="none" stroke="#FF9900" stroke-width="4.2" stroke-linecap="round"/><path d="M46 39l6.5 1.8-2 6" fill="none" stroke="#FF9900" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  awsec2: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="44" height="44" rx="10" fill="#ED7100"/><rect x="20" y="20" width="24" height="24" rx="4" fill="#fff"/><text x="32" y="36" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="10.5" fill="#ED7100">EC2</text></svg>`,
  awsrds: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="44" height="44" rx="10" fill="#3B48CC"/><ellipse cx="32" cy="23" rx="12" ry="4.5" fill="#fff"/><path d="M20 23v18c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5V23" fill="none" stroke="#fff" stroke-width="2.6"/><text x="32" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="9" fill="#fff">RDS</text></svg>`,
  awss3: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M16 18h32l-4 32a5 5 0 0 1-5 4H25a5 5 0 0 1-5-4l-4-32Z" fill="#569A31"/><ellipse cx="32" cy="18" rx="16" ry="5.5" fill="#81C752"/><text x="32" y="39" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="12" fill="#fff">S3</text></svg>`,
  git: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="13" width="38" height="38" rx="7" transform="rotate(45 32 32)" fill="#F05032"/><path d="M24 22l16 16M32 30v14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="22" r="4" fill="#fff"/><circle cx="32" cy="30" r="4" fill="#fff"/><circle cx="40" cy="38" r="4" fill="#fff"/><circle cx="32" cy="44" r="4" fill="#fff"/></svg>`,
  github: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="25" fill="#181A20"/><path fill="#fff" d="M32 13a19 19 0 0 0-6 37c1 .2 1.3-.4 1.3-.9v-3.4c-5.2 1.1-6.3-2.2-6.3-2.2-.9-2.2-2.1-2.8-2.1-2.8-1.7-1.2.1-1.2.1-1.2 1.9.1 2.9 1.9 2.9 1.9 1.7 2.9 4.5 2.1 5.6 1.6.2-1.3.7-2.1 1.2-2.6-4.2-.5-8.6-2.1-8.6-9.3 0-2.1.7-3.8 1.9-5.1-.2-.5-.8-2.4.2-5 0 0 1.6-.5 5.2 2a18.2 18.2 0 0 1 9.5 0c3.6-2.5 5.2-2 5.2-2 1 2.6.4 4.5.2 5 1.2 1.3 1.9 3 1.9 5.1 0 7.2-4.4 8.8-8.6 9.3.7.6 1.3 1.8 1.3 3.6v5.3c0 .5.3 1.1 1.3.9A19 19 0 0 0 32 13Z"/></svg>`,
  bitbucket: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M9 12a2 2 0 0 1 2-2h42a2 2 0 0 1 2 2.4l-6.8 39.2A2.5 2.5 0 0 1 45.7 54H18.3a2.5 2.5 0 0 1-2.5-2.1L9 12.4V12Z" fill="#2684FF"/><path d="M51 30H37l-2.3 12h-5.4L26.8 26H11.5l4.3 25.9A2.5 2.5 0 0 0 18.3 54h27.4a2.5 2.5 0 0 0 2.5-2.1L51 30Z" fill="#0052CC"/><polygon points="26,24 38,24 36,38 28,38" fill="#fff"/></svg>`,
  linux: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><ellipse cx="32" cy="35" rx="16" ry="21" fill="#181A20"/><ellipse cx="32" cy="40" rx="11" ry="14" fill="#fff"/><circle cx="27" cy="21" r="2.2" fill="#fff"/><circle cx="37" cy="21" r="2.2" fill="#fff"/><polygon points="32,29 26,24 38,24" fill="#FCC624"/><ellipse cx="22" cy="54" rx="7" ry="4" fill="#FCC624"/><ellipse cx="42" cy="54" rx="7" ry="4" fill="#FCC624"/></svg>`,
  docker: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="25" width="7" height="7" rx="1" fill="#2496ED"/><rect x="21" y="25" width="7" height="7" rx="1" fill="#1D84D6"/><rect x="29" y="25" width="7" height="7" rx="1" fill="#2496ED"/><rect x="21" y="17" width="7" height="7" rx="1" fill="#38BDF8"/><rect x="29" y="17" width="7" height="7" rx="1" fill="#2496ED"/><rect x="37" y="25" width="7" height="7" rx="1" fill="#38BDF8"/><path d="M8 35h40c1 0 3.5-3.5 5.5-2.5 1.5.8 1.2 3.8 0 5.5 2-.1 3.5.7 3.5.7s-1 2.7-4.6 3.1C48 51 39 54 27 54 14 54 7 47 8 35Z" fill="#2496ED"/><circle cx="19" cy="43" r="1.6" fill="#fff"/></svg>`,
  dsa: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><line x1="32" y1="18" x2="18" y2="38" stroke="#0EA5E9" stroke-width="3.6"/><line x1="32" y1="18" x2="46" y2="38" stroke="#0EA5E9" stroke-width="3.6"/><circle cx="32" cy="18" r="8" fill="#0284C7"/><circle cx="18" cy="42" r="8" fill="#38BDF8"/><circle cx="46" cy="42" r="8" fill="#0EA5E9"/></svg>`,
  algo: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="12" width="16" height="16" rx="4" fill="#2563EB"/><rect x="38" y="12" width="16" height="16" rx="4" fill="#10B981"/><rect x="24" y="38" width="16" height="16" rx="4" fill="#F59E0B"/><path d="M26 20h12M46 28v10H39" fill="none" stroke="#64748B" stroke-width="3" stroke-linecap="round"/></svg>`,
  oop: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="12" width="22" height="22" rx="6" fill="#6366F1"/><rect x="24" y="24" width="22" height="22" rx="6" fill="#0EA5E9" opacity="0.9"/><rect x="34" y="34" width="18" height="18" rx="5" fill="#10B981"/></svg>`,
  problem: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="26" r="15" fill="#FACC15"/><path d="M25 39h14l-2 9H27l-2-9Z" fill="#64748B"/><line x1="27" y1="52" x2="37" y2="52" stroke="#334155" stroke-width="4" stroke-linecap="round"/><path d="M32 18v8M28 24l4 4 4-4" fill="none" stroke="#B45309" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  analytics: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="34" width="10" height="18" rx="3" fill="#38BDF8"/><rect x="27" y="22" width="10" height="30" rx="3" fill="#6366F1"/><rect x="42" y="12" width="10" height="40" rx="3" fill="#10B981"/></svg>`,
  comm: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M10 18a6 6 0 0 1 6-6h22a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H22l-8 7v-7h-4Z" fill="#10B981"/><path d="M26 30h22a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-2v6l-8-6H26a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6Z" fill="#0EA5E9" opacity="0.92"/></svg>`,
  team: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="24" r="7" fill="#3B82F6"/><circle cx="42" cy="24" r="7" fill="#F97316"/><circle cx="32" cy="21" r="8" fill="#10B981"/><path d="M10 49c0-7 5-12 12-12s12 5 12 12M30 49c0-7 5-12 12-12s12 5 12 12" fill="#CBD5E1"/><path d="M20 51c0-8 5-13 12-13s12 5 12 13" fill="#10B981"/></svg>`,
  // Extra project & work-history icons
  streamlit: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M8 22l24 14L56 22l-8 26H16L8 22Z" fill="#FF4B4B"/><path d="M32 36L56 22l-6 18-18-4Z" fill="#FF8A8A"/><path d="M20 48l12-12 12 12H20Z" fill="#B91C1C"/></svg>`,
  faiss: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="12" fill="#EFF6FF"/><circle cx="22" cy="22" r="5" fill="#0668E1"/><circle cx="44" cy="20" r="4.5" fill="#0EA5E9"/><circle cx="34" cy="36" r="6" fill="#2563EB"/><circle cx="20" cy="46" r="4" fill="#6366F1"/><circle cx="46" cy="44" r="4.5" fill="#10B981"/><line x1="22" y1="22" x2="34" y2="36" stroke="#93C5FD" stroke-width="2.4"/><line x1="44" y1="20" x2="34" y2="36" stroke="#93C5FD" stroke-width="2.4"/><line x1="20" y1="46" x2="34" y2="36" stroke="#93C5FD" stroke-width="2.4"/><line x1="46" y1="44" x2="34" y2="36" stroke="#93C5FD" stroke-width="2.4"/></svg>`,
  pymupdf: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M16 10h22l12 12v32a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4Z" fill="#DC2626"/><path d="M38 10v12h12Z" fill="#FCA5A5"/><text x="31" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="800" font-size="13" fill="#fff">PDF</text></svg>`,
  react: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="5" fill="#0EA5E9"/><ellipse cx="32" cy="32" rx="22" ry="8.5" fill="none" stroke="#0EA5E9" stroke-width="3.2"/><ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(60 32 32)" fill="none" stroke="#0EA5E9" stroke-width="3.2"/><ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(120 32 32)" fill="none" stroke="#0EA5E9" stroke-width="3.2"/></svg>`,
  typescript: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="8" width="48" height="48" rx="10" fill="#3178C6"/><text x="48" y="48" text-anchor="end" font-family="DM Sans, sans-serif" font-weight="800" font-size="22" fill="#fff">TS</text></svg>`
};

// Hydrate multi-color SVG icons inside Project & Experience skill chips
function hydrateSkillChipIcons() {
  document.querySelectorAll(".tech-chip[data-icon]").forEach((chip) => {
    const svg = SKILL_ICONS[chip.dataset.icon];
    if (!svg) return;
    const dot = chip.querySelector(".dot");
    if (dot) {
      const ico = document.createElement("span");
      ico.className = "chip-ico";
      ico.setAttribute("aria-hidden", "true");
      ico.innerHTML = svg;
      dot.replaceWith(ico);
    }
  });
}

hydrateSkillChipIcons();

// ---------------------------------------------------------------------
// Interactive Skills Section: Click-to-Convert Atom (Left) + Index (Right)
// ---------------------------------------------------------------------
const SKILL_GROUPS = [
  {
    id: "languages", num: "01", label: "Languages", short: "Languages",
    items: [
      { name: "Python", short: "Python", icon: "python" },
      { name: "Java", short: "Java", icon: "java" },
      { name: "JavaScript", short: "JS", icon: "js" },
      { name: "SQL", short: "SQL", icon: "sql" }
    ]
  },
  {
    id: "aiml", num: "02", label: "AI & Machine Learning", short: "AI & ML",
    items: [
      { name: "Machine Learning", short: "ML", icon: "ml" },
      { name: "Deep Learning", short: "Deep Learning", icon: "dl" },
      { name: "Scikit-learn", short: "Sklearn", icon: "sklearn" },
      { name: "PyTorch", short: "PyTorch", icon: "pytorch" },
      { name: "TensorFlow", short: "TensorFlow", icon: "tensorflow" }
    ]
  },
  {
    id: "genai", num: "03", label: "Gen AI & Vision", short: "Gen AI",
    items: [
      { name: "LLMs", short: "LLMs", icon: "llms" },
      { name: "RAG", short: "RAG", icon: "rag" },
      { name: "NLP", short: "NLP", icon: "nlp" },
      { name: "LangChain", short: "LangChain", icon: "langchain" },
      { name: "LangGraph", short: "LangGraph", icon: "langgraph" },
      { name: "AI Agents", short: "AI Agents", icon: "genai" },
      { name: "YOLO", short: "YOLO", icon: "yolo" },
      { name: "OCR", short: "OCR", icon: "ocr" }
    ]
  },
  {
    id: "backend", num: "04", label: "Backend & APIs", short: "Backend",
    items: [
      { name: "Flask", short: "Flask", icon: "flask" },
      { name: "REST APIs", short: "REST APIs", icon: "restapi" }
    ]
  },
  {
    id: "dbaws", num: "05", label: "Databases & AWS", short: "DB & AWS",
    items: [
      { name: "PostgreSQL", short: "PostgreSQL", icon: "sql" },
      { name: "SQLite", short: "SQLite", icon: "sqlite" },
      { name: "MongoDB", short: "MongoDB", icon: "mongodb" },
      { name: "AWS EC2", short: "AWS EC2", icon: "awsec2" },
      { name: "AWS RDS", short: "AWS RDS", icon: "awsrds" },
      { name: "AWS S3", short: "AWS S3", icon: "awss3" }
    ]
  },
  {
    id: "devops", num: "06", label: "DevOps & Tools", short: "DevOps",
    items: [
      { name: "Git", short: "Git", icon: "git" },
      { name: "GitHub", short: "GitHub", icon: "github" },
      { name: "Bitbucket", short: "Bitbucket", icon: "bitbucket" },
      { name: "Linux", short: "Linux", icon: "linux" },
      { name: "Docker", short: "Docker", icon: "docker" }
    ]
  },
  {
    id: "cs", num: "07", label: "CS Concepts", short: "CS Core",
    items: [
      { name: "Data Structures", short: "DSA", icon: "dsa" },
      { name: "Algorithms", short: "Algorithms", icon: "algo" },
      { name: "Object-Oriented Programming", short: "OOP", icon: "oop" }
    ]
  },
  {
    id: "soft", num: "08", label: "Soft Skills", short: "Soft Skills",
    items: [
      { name: "Problem Solving", short: "Problem Solving", icon: "problem" },
      { name: "Analytical Thinking", short: "Analytical", icon: "analytics" },
      { name: "Communication", short: "Comms", icon: "comm" },
      { name: "Team Collaboration", short: "Teamwork", icon: "team" }
    ]
  }
];

// Default 13 Core Skills — ALL rings spin clockwise (same direction), icons stay 100% straight!
const DEFAULT_SKILL_RINGS = [
  {
    radius: 104, speed: 0.24,
    items: [
      { name: "Python", short: "Python", icon: "python", groups: ["languages"] },
      { name: "Java", short: "Java", icon: "java", groups: ["languages"] },
      { name: "JavaScript", short: "JS", icon: "js", groups: ["languages"] },
      { name: "SQL", short: "SQL", icon: "sql", groups: ["languages", "dbaws"] }
    ]
  },
  {
    radius: 166, speed: 0.17,
    items: [
      { name: "PyTorch", short: "PyTorch", icon: "pytorch", groups: ["aiml"] },
      { name: "TensorFlow", short: "TensorFlow", icon: "tensorflow", groups: ["aiml"] },
      { name: "GenAI", short: "GenAI", icon: "genai", groups: ["genai"] },
      { name: "LangChain", short: "LangChain", icon: "langchain", groups: ["genai"] }
    ]
  },
  {
    radius: 228, speed: 0.12,
    items: [
      { name: "AWS", short: "AWS", icon: "aws", groups: ["dbaws"] },
      { name: "Git", short: "Git", icon: "git", groups: ["devops"] },
      { name: "Docker", short: "Docker", icon: "docker", groups: ["devops"] },
      { name: "Linux", short: "Linux", icon: "linux", groups: ["devops"] },
      { name: "Bitbucket", short: "Bitbucket", icon: "bitbucket", groups: ["devops"] }
    ]
  }
];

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
  if (!stage || !atomBox || !planetsLayer || !idxPanel) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeGroupId = null;
  let selectedSkillName = null;
  let orbitNodes = []; // [{ el, radius, baseAngle, speed, ringIdx }]
  let ringAngles = [0, 0, 0];
  let lastOrbitTime = performance.now();

  // Render clean clickable category rows (NO numbers 01..08, NO "X skills" counts)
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
    if (selectedSkillName) {
      coreTitle.textContent = selectedSkillName;
    } else if (!activeGroupId) {
      coreTitle.innerHTML = "SS<br />AI + DEV";
    } else {
      const g = SKILL_GROUPS.find((x) => x.id === activeGroupId);
      coreTitle.textContent = g.short;
    }
  }

  function positionPlanets() {
    for (let i = 0; i < orbitNodes.length; i += 1) {
      const n = orbitNodes[i];
      const ang = n.baseAngle + ringAngles[n.ringIdx];
      const x = Math.cos(ang) * n.radius;
      const y = Math.sin(ang) * n.radius;
      // Pure translate3d — ZERO rotation, so every icon & label stays 100% straight!
      n.el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    }
  }

  function renderAtom(groupId) {
    activeGroupId = groupId;
    selectedSkillName = null;
    ringAngles = [0, 0, 0];
    const group = groupId ? SKILL_GROUPS.find((x) => x.id === groupId) : null;
    const rings = buildRings(group);

    atomBox.classList.remove("has-preview");
    atomBox.classList.toggle("is-category-mode", Boolean(group));

    // Update static visual dashed rings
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
    });

    // Rebuild upright planet nodes directly inside #atom-planets
    planetsLayer.innerHTML = "";
    orbitNodes = [];

    rings.forEach((cfg, rIdx) => {
      cfg.items.forEach((s, i) => {
        const baseAngle = (i / cfg.items.length) * Math.PI * 2 - Math.PI / 2;
        const delay = (rIdx * 4 + i) * 35;

        const planetEl = document.createElement("div");
        planetEl.className = "planet";
        planetEl.innerHTML = `
          <div class="planet-pop" style="animation-delay:${delay}ms">
            <div class="planet-inner" role="button" tabindex="0" data-name="${s.name}" data-short="${s.short}" data-groups="${s.groups.join(",")}" aria-label="${s.name}">
              ${SKILL_ICONS[s.icon] || ""}
              <span class="planet-tag">${s.short}</span>
            </div>
          </div>`;

        const innerBtn = planetEl.querySelector(".planet-inner");
        const displayLabel = s.name.length > 11 ? s.short : s.name;

        // Hover or press/click an icon inside the Atom -> show NAME ONLY (no auto switch or extra text!)
        const showNameOnly = () => {
          coreSub.hidden = true;
          coreSub.textContent = "";
          coreTitle.textContent = displayLabel;
        };

        innerBtn.addEventListener("pointerenter", showNameOnly);
        innerBtn.addEventListener("pointerleave", showCoreDefault);

        const selectOnlyName = (e) => {
          e.stopPropagation();
          planetsLayer.querySelectorAll(".planet.is-selected").forEach((el) => el.classList.remove("is-selected"));
          planetEl.classList.add("is-selected");
          selectedSkillName = displayLabel;
          showNameOnly();
        };

        innerBtn.addEventListener("click", selectOnlyName);
        innerBtn.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectOnlyName(e);
          }
        });

        planetsLayer.appendChild(planetEl);
        orbitNodes.push({ el: planetEl, radius: cfg.radius, baseAngle, speed: cfg.speed, ringIdx: rIdx });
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

  // Click a right-side category row to show ONLY that group's skills on the Atom
  allRows.forEach((row) => {
    const gid = row.dataset.group;
    const toggle = () => renderAtom(activeGroupId === gid ? null : gid);

    row.addEventListener("click", toggle);
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
    row.addEventListener("pointerenter", () => {
      if (activeGroupId) return;
      const matches = Array.from(planetsLayer.querySelectorAll(".planet-inner")).filter((p) =>
        p.dataset.groups.split(",").includes(gid)
      );
      const g = SKILL_GROUPS.find((x) => x.id === gid);
      coreSub.hidden = true;
      coreTitle.textContent = g.short;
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

  // Reset triggers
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

  renderAtom(null);

  // Smooth single-direction orbit loop (paused offscreen or under reduced-motion)
  function stepOrbit(now) {
    const dt = Math.min(0.05, Math.max(0, (now - lastOrbitTime) / 1000));
    lastOrbitTime = now;

    if (!prefersReduced && skillsSection) {
      const r = skillsSection.getBoundingClientRect();
      if (r.bottom > -80 && r.top < window.innerHeight + 80) {
        const speeds = [];
        for (let i = 0; i < orbitNodes.length; i += 1) {
          speeds[orbitNodes[i].ringIdx] = orbitNodes[i].speed;
        }
        for (let k = 0; k < 3; k += 1) {
          if (speeds[k]) ringAngles[k] += speeds[k] * dt;
        }
        positionPlanets();
      }
    }
    requestAnimationFrame(stepOrbit);
  }
  requestAnimationFrame(stepOrbit);

  // Trigger scroll-in animation when Skills comes into view
  const skillsObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          stage.classList.add("is-in-view");
          skillsObs.disconnect();
        }
      });
    },
    { threshold: 0.12 }
  );
  skillsObs.observe(stage);
})();

// ---------------------------------------------------------------------
// Education Section: 3-Card Physical Arc Swap (College Always Front!)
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

  let frontIdx = 0; // College (card-0) ALWAYS starts on top
  let isSwapping = false;

  deck.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", (e) => e.stopPropagation());
  });

  function applyRestClasses(active) {
    const n = cards.length;
    cards.forEach((c, i) => {
      c.classList.remove("is-front", "is-back-1", "is-back-2", "anim-to-front", "anim-to-back");
      const offset = (i - active + n) % n;
      if (offset === 0) c.classList.add("is-front");
      else if (offset === 1) c.classList.add("is-back-1");
      else c.classList.add("is-back-2");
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

    // Smoothly shift the remaining 3rd card to its new resting back slot
    cards.forEach((c, i) => {
      if (i !== frontIdx && i !== targetIdx) {
        c.classList.remove("is-front", "is-back-1", "is-back-2");
        const newOffset = (i - targetIdx + n) % n;
        c.classList.add(newOffset === 1 ? "is-back-1" : "is-back-2");
      }
    });

    frontIdx = targetIdx;
    pickers.forEach((b, i) => b.classList.toggle("is-active", i === frontIdx));

    setTimeout(() => {
      applyRestClasses(frontIdx);
      isSwapping = false;
    }, 740);
  }

  cards.forEach((c, i) => {
    c.addEventListener("click", () => {
      if (i !== frontIdx) swapTo(i);
    });
  });

  pickers.forEach((b, i) => b.addEventListener("click", () => swapTo(i)));
  if (swapBtn) {
    swapBtn.addEventListener("click", () => swapTo((frontIdx + 1) % cards.length));
  }

  applyRestClasses(0);

  const eduObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          stage.classList.add("is-in-view");
          eduObs.disconnect();
        }
      });
    },
    { threshold: 0.14 }
  );
  eduObs.observe(stage);
})();

// ---------------------------------------------------------------------
// Home-Only Floating Zero-G Physics Engine (Lives inside #home!)
// ---------------------------------------------------------------------
const homeSection = document.getElementById("home");
const physicsLayer = document.getElementById("physics-layer");
const rippleCanvas = document.getElementById("ripple-canvas");
const rCtx = rippleCanvas.getContext("2d");
const tooltip = document.getElementById("icon-tooltip");

const bodies = [];
const ripples = [];
let stageW = 0;
let stageH = 0;
let dpr = Math.min(window.devicePixelRatio || 1, 2);
let obstacles = [];

const pointer = { active: false, x: -999, y: -999, vx: 0, vy: 0, lastTime: 0 };
let draggingBody = null;
let dragOffsetX = 0;
let dragOffsetY = 0;
let lastFrameTime = performance.now();

function measureHome() {
  const rect = homeSection.getBoundingClientRect();
  stageW = rect.width;
  stageH = rect.height;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  rippleCanvas.width = Math.max(1, Math.round(stageW * dpr));
  rippleCanvas.height = Math.max(1, Math.round(stageH * dpr));
  rCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const toLocal = (el, pad = 10, radius = 20) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      left: r.left - rect.left - pad,
      right: r.right - rect.left + pad,
      top: r.top - rect.top - pad,
      bottom: r.bottom - rect.top + pad,
      radius
    };
  };

  // Individual collision shields for fixed avatar, separate nav pills, socials, CTA & hero card
  const pillObs = Array.from(document.querySelectorAll(".fixed-nav .nav-pill")).map((el) =>
    toLocal(el, 6, 18)
  );
  obstacles = [
    toLocal(document.getElementById("avatar-zone"), 8, 86),
    ...pillObs,
    toLocal(document.getElementById("social-zone"), 8, 16),
    toLocal(document.getElementById("contact-btn"), 12, 24),
    toLocal(document.getElementById("hero-card-zone"), 20, 28),
    toLocal(document.getElementById("interaction-cue"), 6, 16)
  ].filter(Boolean);
}

function getOrbRadius() {
  if (stageW < 520) return 26;
  if (stageW < 920) return 30;
  return 34;
}

function spawnRipple(x, y, color, maxR = 44) {
  if (ripples.length > 22) ripples.shift();
  ripples.push({ x, y, r: 10, maxR, alpha: 0.44, color });
}

function pushOutOfRoundedRect(body, rect) {
  const halfW = (rect.right - rect.left) / 2;
  const halfH = (rect.bottom - rect.top) / 2;
  const cx = (rect.left + rect.right) / 2;
  const cy = (rect.top + rect.bottom) / 2;
  const innerR = Math.min(rect.radius || 20, halfW, halfH);
  const dx = body.x - cx;
  const dy = body.y - cy;
  const clampedX = Math.max(-(halfW - innerR), Math.min(halfW - innerR, dx));
  const clampedY = Math.max(-(halfH - innerR), Math.min(halfH - innerR, dy));
  const rx = dx - clampedX;
  const ry = dy - clampedY;
  const dist = Math.hypot(rx, ry);
  const minDist = innerR + body.r;

  if (dist < minDist) {
    let nx = 0;
    let ny = -1;
    if (dist > 0.001) {
      nx = rx / dist;
      ny = ry / dist;
    } else {
      const px = halfW - Math.abs(dx);
      const py = halfH - Math.abs(dy);
      if (px < py) { nx = dx < 0 ? -1 : 1; ny = 0; }
      else { nx = 0; ny = dy < 0 ? -1 : 1; }
    }
    const overlap = minDist - dist;
    body.x += nx * overlap;
    body.y += ny * overlap;
    const vn = body.vx * nx + body.vy * ny;
    if (vn < 0) {
      body.vx -= 1.78 * vn * nx;
      body.vy -= 1.78 * vn * ny;
      body.vrot += (body.vx * ny - body.vy * nx) * 0.002;
    }
  }
}

function positionTooltip(body) {
  const homeRect = homeSection.getBoundingClientRect();
  tooltip.style.left = `${homeRect.left + body.x}px`;
  tooltip.style.top = `${homeRect.top + body.y - body.r - 4}px`;
}

function initOrbs() {
  measureHome();
  const r = getOrbRadius();
  TECH_CATALOG.forEach((skill, idx) => {
    const el = document.createElement("div");
    el.className = "tech-orb";
    el.style.setProperty("--orb-color", skill.brandColor);
    el.style.width = `${r * 2}px`;
    el.style.height = `${r * 2}px`;
    el.setAttribute("aria-label", `${skill.name} — ${skill.note}`);
    el.innerHTML = `
      <div class="tech-orb-svg">${skill.svg}</div>
      <span class="tech-orb-label">${skill.shortLabel || skill.name}</span>
    `;

    const angle = Math.random() * Math.PI * 2;
    const speed = 0.25 + Math.random() * 0.24;
    const body = {
      skill,
      el,
      r,
      mass: 1 + (skill.id.length % 3) * 0.14,
      x: Math.max(r + 12, Math.min(stageW - r - 12, skill.anchor[0] * stageW)),
      y: Math.max(r + 12, Math.min(stageH - r - 12, skill.anchor[1] * stageH)),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      rot: (Math.random() - 0.5) * 12,
      vrot: (Math.random() - 0.5) * 0.1,
      phaseX: idx * 1.37 + Math.random() * 2,
      phaseY: idx * 2.11 + Math.random() * 2,
      freqX: 0.00055 + Math.random() * 0.00035,
      freqY: 0.00048 + Math.random() * 0.00032,
      bumpTimer: 0
    };

    el.addEventListener("pointerenter", () => {
      tooltip.innerHTML = `<strong>${skill.name}</strong> · ${skill.note}`;
      tooltip.hidden = false;
      positionTooltip(body);
    });
    el.addEventListener("pointerleave", () => {
      if (draggingBody !== body) tooltip.hidden = true;
    });
    el.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      draggingBody = body;
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");
      const rect = homeSection.getBoundingClientRect();
      dragOffsetX = body.x - (e.clientX - rect.left);
      dragOffsetY = body.y - (e.clientY - rect.top);
      spawnRipple(body.x, body.y, skill.brandColor, 44);
    });
    el.addEventListener("pointermove", (e) => {
      if (draggingBody !== body) return;
      const rect = homeSection.getBoundingClientRect();
      const nx = e.clientX - rect.left + dragOffsetX;
      const ny = e.clientY - rect.top + dragOffsetY;
      body.vx = Math.max(-16, Math.min(16, (nx - body.x) * 0.65));
      body.vy = Math.max(-16, Math.min(16, (ny - body.y) * 0.65));
      body.x = nx;
      body.y = ny;
      positionTooltip(body);
    });
    const release = () => {
      if (draggingBody !== body) return;
      draggingBody.el.classList.remove("is-dragging");
      draggingBody = null;
    };
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);

    physicsLayer.appendChild(el);
    bodies.push(body);
  });

  relaxOrbs();
}

function relaxOrbs() {
  measureHome();
  const r = getOrbRadius();
  bodies.forEach((b) => {
    b.r = r;
    b.el.style.width = `${r * 2}px`;
    b.el.style.height = `${r * 2}px`;
  });
  for (let pass = 0; pass < 16; pass += 1) {
    for (let i = 0; i < bodies.length; i += 1) {
      for (let j = i + 1; j < bodies.length; j += 1) {
        const a = bodies[i];
        const b = bodies[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const minDist = a.r + b.r + 12;
        if (dist < minDist) {
          const ov = (minDist - dist) * 0.5;
          a.x -= (dx / dist) * ov; a.y -= (dy / dist) * ov;
          b.x += (dx / dist) * ov; b.y += (dy / dist) * ov;
        }
      }
      for (const obs of obstacles) pushOutOfRoundedRect(bodies[i], obs);
      bodies[i].x = Math.max(bodies[i].r + 10, Math.min(stageW - bodies[i].r - 10, bodies[i].x));
      bodies[i].y = Math.max(bodies[i].r + 10, Math.min(stageH - bodies[i].r - 10, bodies[i].y));
    }
  }
}

homeSection.addEventListener("pointermove", (e) => {
  const rect = homeSection.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const now = performance.now();
  const dt = Math.max(8, now - (pointer.lastTime || now - 16));
  if (pointer.active) {
    pointer.vx = Math.max(-22, Math.min(22, ((x - pointer.x) / dt) * 14));
    pointer.vy = Math.max(-22, Math.min(22, ((y - pointer.y) / dt) * 14));
  }
  pointer.x = x; pointer.y = y; pointer.lastTime = now; pointer.active = true;
});

homeSection.addEventListener("pointerleave", () => {
  pointer.active = false; pointer.vx = 0; pointer.vy = 0; tooltip.hidden = true;
});

function stepPhysics(now) {
  const rawDt = (now - lastFrameTime) / 16.6667;
  lastFrameTime = now;
  const dt = Math.min(2.2, Math.max(0.25, rawDt));

  // Only animate physics while #home is in or near the viewport
  if (homeSection.getBoundingClientRect().bottom > -60) {
    const cursorRadius = stageW < 820 ? 74 : 104;
    pointer.vx *= 0.88;
    pointer.vy *= 0.88;

    for (const b of bodies) {
      if (b.bumpTimer > 0) b.bumpTimer -= dt;
      if (b === draggingBody) continue;

      b.vx += Math.sin(now * b.freqX + b.phaseX) * 0.0085 * dt;
      b.vy += Math.cos(now * b.freqY + b.phaseY) * 0.0085 * dt;

      if (pointer.active) {
        const dx = b.x - pointer.x;
        const dy = b.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const zone = cursorRadius + b.r;
        if (dist < zone && dist > 0.001) {
          const strength = 1 - dist / zone;
          const eased = strength * strength;
          const nx = dx / dist;
          const ny = dy / dist;
          b.vx += nx * eased * 0.92 * dt + pointer.vx * eased * 0.065;
          b.vy += ny * eased * 0.92 * dt + pointer.vy * eased * 0.065;
          b.vrot += (nx * pointer.vy - ny * pointer.vx) * eased * 0.012;
          if (dist < b.r + 20 && b.bumpTimer <= 0) {
            b.bumpTimer = 18;
            spawnRipple(b.x, b.y, b.skill.brandColor, 42);
          }
        }
      }

      const speed = Math.hypot(b.vx, b.vy);
      if (speed > 10.5) {
        b.vx = (b.vx / speed) * 10.5;
        b.vy = (b.vy / speed) * 10.5;
      } else if (speed > 0.62) {
        const drag = Math.pow(0.986, dt);
        b.vx *= drag; b.vy *= drag;
      } else if (speed < 0.14) {
        const a = Math.atan2(b.vy || Math.sin(now + b.phaseX), b.vx || Math.cos(now + b.phaseY));
        b.vx += Math.cos(a) * 0.02 * dt;
        b.vy += Math.sin(a) * 0.02 * dt;
      }

      b.vrot *= Math.pow(0.96, dt);
      b.rot = Math.max(-18, Math.min(18, (b.rot + b.vrot * dt) * 0.996));
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      const pad = 12;
      if (b.x - b.r < pad) { b.x = pad + b.r; b.vx = Math.abs(b.vx) * 0.82; }
      else if (b.x + b.r > stageW - pad) { b.x = stageW - pad - b.r; b.vx = -Math.abs(b.vx) * 0.82; }
      if (b.y - b.r < pad) { b.y = pad + b.r; b.vy = Math.abs(b.vy) * 0.82; }
      else if (b.y + b.r > stageH - pad) { b.y = stageH - pad - b.r; b.vy = -Math.abs(b.vy) * 0.82; }

      for (const obs of obstacles) pushOutOfRoundedRect(b, obs);
    }

    // Elastic pairwise collisions
    for (let i = 0; i < bodies.length; i += 1) {
      for (let j = i + 1; j < bodies.length; j += 1) {
        const a = bodies[i];
        const b = bodies[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const minDist = a.r + b.r + 4;
        if (dist < minDist && dist > 0.0001) {
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = minDist - dist;
          const invA = a === draggingBody ? 0 : 1 / a.mass;
          const invB = b === draggingBody ? 0 : 1 / b.mass;
          const total = invA + invB;
          if (total > 0) {
            a.x -= nx * overlap * (invA / total); a.y -= ny * overlap * (invA / total);
            b.x += nx * overlap * (invB / total); b.y += ny * overlap * (invB / total);
            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const vn = rvx * nx + rvy * ny;
            if (vn < 0) {
              const imp = (-1.92 * vn) / total;
              a.vx -= imp * nx * invA; a.vy -= imp * ny * invA;
              b.vx += imp * nx * invB; b.vy += imp * ny * invB;
              const t = rvx * -ny + rvy * nx;
              a.vrot -= t * 0.07; b.vrot += t * 0.07;
              if (Math.abs(vn) > 0.38) {
                spawnRipple((a.x + b.x) / 2, (a.y + b.y) / 2, a.skill.brandColor, 26);
                a.bumpTimer = 12; b.bumpTimer = 12;
              }
            }
          }
        }
      }
    }

    for (const b of bodies) {
      b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(2)}px, ${(b.y - b.r).toFixed(2)}px, 0) rotate(${b.rot.toFixed(2)}deg)`;
      b.el.classList.toggle("is-bumping", b.bumpTimer > 4);
    }

    rCtx.clearRect(0, 0, stageW, stageH);
    if (pointer.active) {
      const grad = rCtx.createRadialGradient(pointer.x, pointer.y, 4, pointer.x, pointer.y, 82);
      grad.addColorStop(0, "rgba(255, 84, 22, 0.08)");
      grad.addColorStop(1, "rgba(255, 84, 22, 0)");
      rCtx.fillStyle = grad;
      rCtx.beginPath();
      rCtx.arc(pointer.x, pointer.y, 82, 0, Math.PI * 2);
      rCtx.fill();
    }
    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      const rp = ripples[i];
      rp.r += 1.65 * dt; rp.alpha -= 0.02 * dt;
      if (rp.alpha <= 0 || rp.r >= rp.maxR) { ripples.splice(i, 1); continue; }
      rCtx.save();
      rCtx.globalAlpha = rp.alpha;
      rCtx.strokeStyle = rp.color;
      rCtx.lineWidth = 2;
      rCtx.beginPath();
      rCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      rCtx.stroke();
      rCtx.restore();
    }
  }

  requestAnimationFrame(stepPhysics);
}

let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(relaxOrbs, 80);
});

window.addEventListener("scroll", () => {
  tooltip.hidden = true;
}, { passive: true });

initOrbs();
requestAnimationFrame(stepPhysics);
