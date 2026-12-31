/* =====================================================================
   Home-Only Floating Zero-G Physics Engine
   - Same smooth buoyancy drift, cursor repulsion, collisions & drag-to-toss
   - GPU/CPU optimized:
     * Stops requestAnimationFrame completely when #home is offscreen or tab is hidden
     * Skips canvas clear/gradient redraw when cursor is inactive and no ripples exist
     * Updates .is-bumping class only when state actually changes
   ===================================================================== */

(function initHomePhysics() {
  const homeSection = document.getElementById("home");
  const physicsLayer = document.getElementById("physics-layer");
  const rippleCanvas = document.getElementById("ripple-canvas");
  const tooltip = document.getElementById("icon-tooltip");
  if (!homeSection || !physicsLayer || !rippleCanvas || !tooltip) return;

  const rCtx = rippleCanvas.getContext("2d");
  const bodies = [];
  const ripples = [];
  let stageW = 0;
  let stageH = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let obstacles = [];
  let canvasDirty = false;
  let rafId = 0;
  let isHomeVisible = true;
  let lastFrameTime = performance.now();

  const pointer = { active: false, x: -999, y: -999, vx: 0, vy: 0, lastTime: 0 };
  let draggingBody = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;

  function measureObstacles(rect = homeSection.getBoundingClientRect()) {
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

  function measureHome() {
    const rect = homeSection.getBoundingClientRect();
    stageW = rect.width;
    stageH = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    rippleCanvas.width = Math.max(1, Math.round(stageW * dpr));
    rippleCanvas.height = Math.max(1, Math.round(stageH * dpr));
    rCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    measureObstacles(rect);
  }

  function getOrbRadius() {
    if (stageW < 520) return 26;
    if (stageW < 920) return 30;
    return 34;
  }

  function spawnRipple(x, y, color, maxR = 44) {
    if (ripples.length > 18) ripples.shift();
    ripples.push({ x, y, r: 10, maxR, alpha: 0.42, color });
    canvasDirty = true;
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
        <div class="tech-orb-svg">${SKILL_ICONS[skill.icon] || ""}</div>
        <span class="tech-orb-label">${skill.shortLabel || skill.name}</span>
      `;

      const angle = Math.random() * Math.PI * 2;
      const speed = 0.25 + Math.random() * 0.24;
      const body = {
        skill, el, r,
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
        bumpTimer: 0,
        wasBumping: false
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
    for (let i = 0; i < bodies.length; i += 1) {
      bodies[i].r = r;
      bodies[i].el.style.width = `${r * 2}px`;
      bodies[i].el.style.height = `${r * 2}px`;
    }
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
    canvasDirty = true;
  }, { passive: true });

  homeSection.addEventListener("pointerleave", () => {
    pointer.active = false; pointer.vx = 0; pointer.vy = 0; tooltip.hidden = true;
    canvasDirty = true;
  });

  function stepPhysics(now) {
    rafId = 0;
    if (!isHomeVisible || document.hidden) return;

    const dt = Math.min(2.2, Math.max(0.25, (now - lastFrameTime) / 16.6667));
    lastFrameTime = now;

    const cursorRadius = stageW < 820 ? 74 : 104;
    pointer.vx *= 0.88;
    pointer.vy *= 0.88;

    for (let i = 0; i < bodies.length; i += 1) {
      const b = bodies[i];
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

      for (let k = 0; k < obstacles.length; k += 1) pushOutOfRoundedRect(b, obstacles[k]);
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

    for (let i = 0; i < bodies.length; i += 1) {
      const b = bodies[i];
      b.el.style.transform = `translate3d(${(b.x - b.r).toFixed(2)}px, ${(b.y - b.r).toFixed(2)}px, 0) rotate(${b.rot.toFixed(2)}deg)`;
      const isBumping = b.bumpTimer > 4;
      if (isBumping !== b.wasBumping) {
        b.el.classList.toggle("is-bumping", isBumping);
        b.wasBumping = isBumping;
      }
    }

    // Only touch the 2D canvas when pointer glow or ripples actually need drawing
    if (canvasDirty || pointer.active || ripples.length > 0) {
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
      canvasDirty = pointer.active || ripples.length > 0;
    }

    rafId = requestAnimationFrame(stepPhysics);
  }

  function syncLoop() {
    if (isHomeVisible && !document.hidden) {
      if (!rafId) {
        lastFrameTime = performance.now();
        rafId = requestAnimationFrame(stepPhysics);
      }
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  const visObs = new IntersectionObserver(
    (entries) => {
      isHomeVisible = entries[0].isIntersecting;
      if (isHomeVisible) measureObstacles();
      syncLoop();
    },
    { rootMargin: "80px 0px" }
  );
  visObs.observe(homeSection);
  document.addEventListener("visibilitychange", syncLoop);

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(relaxOrbs, 100);
  }, { passive: true });

  let scrollMeasureQueued = false;
  window.addEventListener("scroll", () => {
    tooltip.hidden = true;
    if (!isHomeVisible || scrollMeasureQueued) return;
    scrollMeasureQueued = true;
    requestAnimationFrame(() => {
      scrollMeasureQueued = false;
      if (isHomeVisible) measureObstacles();
    });
  }, { passive: true });

  initOrbs();
  syncLoop();
})();
