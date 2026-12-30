/* =====================================================================
   Interactive Sections:
   - Projects 3D Carousel Wheel (3 focused projects)
   - Skills Upright Single-Direction Atom + Clean Index (pauses offscreen & tab hidden!)
   - Education 3-Card Physical Arc Swap Deck (College always front)
   ===================================================================== */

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

