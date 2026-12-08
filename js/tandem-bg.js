/**
 * Discreet Light-Mode TANDEM SAR Formation Background
 * Renders two SAR satellites flying in close tandem formation with an
 * interferometric baseline (B⊥) and overlapping radar swath cones on #f4f6f9.
 */
(function () {
  const canvas = document.getElementById("bgTandemCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const CYCLE_MS = 22000;
  const REDUCED_MOTION_T = 0.52;
  const FOLLOWER_LAG = 0.055;

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;
  let lastTimestamp = null;
  let elapsedMs = REDUCED_MOTION_T * CYCLE_MS;

  function resize() {
    width = window.innerWidth || document.documentElement.clientWidth || 1280;
    height = window.innerHeight || document.documentElement.clientHeight || 720;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getOrbitAnchors() {
    return {
      p0: { x: -0.06 * width, y: 0.8 * height },
      p1: { x: 0.48 * width, y: 0.36 * height },
      p2: { x: 1.06 * width, y: 0.14 * height },
    };
  }

  function evalOrbit(t) {
    const { p0, p1, p2 } = getOrbitAnchors();
    const u = 1 - t;
    const x = u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x;
    const y = u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y;

    const dx = 2 * u * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
    const dy = 2 * u * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
    const len = Math.hypot(dx, dy) || 1;
    const tx = dx / len;
    const ty = dy / len;

    // Right-hand (down-right) look normal for side-looking SAR
    const nx = -ty;
    const ny = tx;

    return {
      x,
      y,
      tx,
      ty,
      nx,
      ny,
      angle: Math.atan2(ty, tx),
    };
  }

  function drawGraticule() {
    ctx.save();
    ctx.strokeStyle = "rgba(0, 69, 134, 0.045)";
    ctx.lineWidth = 1;

    // Gentle latitude-like curved arcs
    for (let i = 1; i <= 5; i++) {
      const yFrac = i / 6;
      const yEdge = height * yFrac;
      const sag = Math.min(height, width) * 0.07;
      ctx.beginPath();
      ctx.moveTo(-20, yEdge + sag * 0.4);
      ctx.quadraticCurveTo(width * 0.5, yEdge - sag, width + 20, yEdge + sag * 0.4);
      ctx.stroke();
    }

    // Gentle longitude-like vertical arcs
    for (let j = 1; j <= 6; j++) {
      const xFrac = j / 7;
      const xBase = width * xFrac;
      const curve = (xFrac - 0.5) * 44;
      ctx.beginPath();
      ctx.moveTo(xBase, -10);
      ctx.quadraticCurveTo(xBase + curve, height * 0.5, xBase - curve * 0.35, height + 10);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawOrbitAndCorridor() {
    const swathDist = Math.max(95, Math.min(width, height) * 0.19);
    const swathHalf = swathDist * 0.28;
    const steps = 64;

    const nearPts = [];
    const farPts = [];
    const trackPts = [];

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const pt = evalOrbit(t);
      trackPts.push({ x: pt.x, y: pt.y });
      nearPts.push({
        x: pt.x + pt.nx * (swathDist - swathHalf),
        y: pt.y + pt.ny * (swathDist - swathHalf),
      });
      farPts.push({
        x: pt.x + pt.nx * (swathDist + swathHalf),
        y: pt.y + pt.ny * (swathDist + swathHalf),
      });
    }

    // Parallel ground-swath corridor
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(nearPts[0].x, nearPts[0].y);
    for (let i = 1; i < nearPts.length; i++) {
      ctx.lineTo(nearPts[i].x, nearPts[i].y);
    }
    for (let i = farPts.length - 1; i >= 0; i--) {
      ctx.lineTo(farPts[i].x, farPts[i].y);
    }
    ctx.closePath();
    ctx.fillStyle = "rgba(0, 69, 134, 0.04)";
    ctx.fill();

    // Corridor hairline borders
    ctx.strokeStyle = "rgba(0, 69, 134, 0.09)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(nearPts[0].x, nearPts[0].y);
    for (let i = 1; i < nearPts.length; i++) ctx.lineTo(nearPts[i].x, nearPts[i].y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(farPts[0].x, farPts[0].y);
    for (let i = 1; i < farPts.length; i++) ctx.lineTo(farPts[i].x, farPts[i].y);
    ctx.stroke();

    // Subtle nadir/orbital track dashed arc
    ctx.setLineDash([5, 7]);
    ctx.strokeStyle = "rgba(0, 69, 134, 0.14)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(trackPts[0].x, trackPts[0].y);
    for (let i = 1; i < trackPts.length; i++) ctx.lineTo(trackPts[i].x, trackPts[i].y);
    ctx.stroke();
    ctx.restore();

    return swathDist;
  }

  function drawSwathCone(satX, satY, orb, swathDist, fillColor, edgeColor, phaseOffset) {
    const centerOrb = evalOrbit(
      Math.max(0, Math.min(1, orb.tCenter))
    );
    const groundX = satX + centerOrb.nx * swathDist;
    const groundY = satY + centerOrb.ny * swathDist;

    const alongSpan = Math.max(48, Math.min(width, height) * 0.075);
    const crossSpan = Math.max(18, swathDist * 0.17);

    ctx.save();
    ctx.translate(groundX, groundY);
    ctx.rotate(centerOrb.angle);

    // Subtle elliptical ground footprint
    ctx.beginPath();
    ctx.ellipse(0, 0, alongSpan, crossSpan, 0, 0, Math.PI * 2);
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.strokeStyle = edgeColor;
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();

    // Compute world coordinates of ellipse tangent endpoints for radar beam triangle
    const leftPt = {
      x: groundX - centerOrb.tx * alongSpan,
      y: groundY - centerOrb.ty * alongSpan,
    };
    const rightPt = {
      x: groundX + centerOrb.tx * alongSpan,
      y: groundY + centerOrb.ty * alongSpan,
    };

    ctx.save();
    const grad = ctx.createLinearGradient(satX, satY, groundX, groundY);
    grad.addColorStop(0, fillColor);
    grad.addColorStop(1, "rgba(0, 69, 134, 0.015)");

    ctx.beginPath();
    ctx.moveTo(satX, satY);
    ctx.lineTo(leftPt.x, leftPt.y);
    ctx.lineTo(rightPt.x, rightPt.y);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Expanding radar wave pulse arcs traveling toward ground swath
    const lookAngle = Math.atan2(groundY - satY, groundX - satX);
    const pulseSpread = 0.28;
    for (let k = 0; k < 2; k++) {
      const p = (orb.pulseProgress + phaseOffset + k * 0.5) % 1;
      const radius = 14 + p * (swathDist * 0.85);
      const alpha = (1 - p) * 0.22;
      if (alpha <= 0.01) continue;
      ctx.beginPath();
      ctx.arc(satX, satY, radius, lookAngle - pulseSpread, lookAngle + pulseSpread);
      ctx.strokeStyle = `rgba(2, 132, 199, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawSatellite(x, y, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Subtle glow halo behind spacecraft
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 69, 134, 0.07)";
    ctx.fill();

    // Twin solar wings perpendicular to bus/antenna
    ctx.fillStyle = "rgba(30, 107, 184, 0.65)";
    ctx.strokeStyle = "rgba(0, 69, 134, 0.78)";
    ctx.lineWidth = 0.9;
    ctx.fillRect(-3.2, -13.5, 6.4, 8.2);
    ctx.strokeRect(-3.2, -13.5, 6.4, 8.2);
    ctx.fillRect(-3.2, 5.3, 6.4, 8.2);
    ctx.strokeRect(-3.2, 5.3, 6.4, 8.2);

    // Solar panel cell divider lines
    ctx.beginPath();
    ctx.moveTo(0, -13.5);
    ctx.lineTo(0, -5.3);
    ctx.moveTo(0, 5.3);
    ctx.lineTo(0, 13.5);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // Spacecraft bus body
    ctx.fillStyle = "rgba(0, 69, 134, 0.84)";
    ctx.fillRect(-5.5, -3.5, 11, 7);

    // Side-looking SAR radar antenna panel (+y points along look normal N)
    ctx.fillStyle = "rgba(2, 132, 199, 0.88)";
    ctx.fillRect(-7.5, 3.3, 15, 2.2);

    ctx.restore();
  }

  function renderFrame(progress, pulseProgress) {
    ctx.clearRect(0, 0, width, height);

    drawGraticule();
    const swathDist = drawOrbitAndCorridor();

    // Parametric orbital positions for Leader & Follower
    const tLead = -0.04 + progress * 1.08;
    const tFollow = tLead - FOLLOWER_LAG;

    const leadOrb = evalOrbit(tLead);
    const followBaseOrb = evalOrbit(tFollow);

    // Subtle helical interferometric baseline (~12-18px perpendicular normal offset)
    const baselineMag = 15 + 3 * Math.sin(progress * Math.PI * 4);
    const sat1 = { x: leadOrb.x, y: leadOrb.y, angle: leadOrb.angle };
    const sat2 = {
      x: followBaseOrb.x - followBaseOrb.nx * baselineMag,
      y: followBaseOrb.y - followBaseOrb.ny * baselineMag,
      angle: followBaseOrb.angle,
    };

    // Draw overlapping radar swath cones first
    drawSwathCone(
      sat2.x,
      sat2.y,
      { tCenter: tFollow, pulseProgress },
      swathDist + baselineMag,
      "rgba(2, 132, 199, 0.06)",
      "rgba(2, 132, 199, 0.14)",
      0.22
    );
    drawSwathCone(
      sat1.x,
      sat1.y,
      { tCenter: tLead, pulseProgress },
      swathDist,
      "rgba(0, 69, 134, 0.055)",
      "rgba(0, 69, 134, 0.14)",
      0
    );

    // Faint dashed interferometric baseline connecting Sat-1 and Sat-2
    ctx.save();
    ctx.setLineDash([2.5, 2.5]);
    ctx.strokeStyle = "rgba(0, 69, 134, 0.34)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(sat1.x, sat1.y);
    ctx.lineTo(sat2.x, sat2.y);
    ctx.stroke();

    // Subtle B⊥ label near midpoint
    const midX = (sat1.x + sat2.x) * 0.5 - leadOrb.nx * 9;
    const midY = (sat1.y + sat2.y) * 0.5 - leadOrb.ny * 9;
    ctx.setLineDash([]);
    ctx.font = '600 10px "Inter", "Segoe UI", sans-serif';
    ctx.fillStyle = "rgba(0, 69, 134, 0.32)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("B⊥", midX, midY);
    ctx.restore();

    // Draw both satellites in tandem formation
    drawSatellite(sat2.x, sat2.y, sat2.angle);
    drawSatellite(sat1.x, sat1.y, sat1.angle);
  }

  function step(timestamp) {
    if (document.hidden || (reducedMotionQuery && reducedMotionQuery.matches)) {
      lastTimestamp = null;
      rafId = null;
      return;
    }

    if (lastTimestamp === null) {
      lastTimestamp = timestamp;
    }
    const delta = Math.min(timestamp - lastTimestamp, 100);
    lastTimestamp = timestamp;
    elapsedMs = (elapsedMs + delta) % CYCLE_MS;

    const progress = elapsedMs / CYCLE_MS;
    const pulseProgress = (elapsedMs / 3200) % 1;
    renderFrame(progress, pulseProgress);

    rafId = window.requestAnimationFrame(step);
  }

  function startOrStatic() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTimestamp = null;

    if (reducedMotionQuery && reducedMotionQuery.matches) {
      renderFrame(REDUCED_MOTION_T, 0.35);
      return;
    }

    if (!document.hidden) {
      renderFrame(elapsedMs / CYCLE_MS, (elapsedMs / 3200) % 1);
      rafId = window.requestAnimationFrame(step);
    }
  }

  window.addEventListener("resize", () => {
    resize();
    if (reducedMotionQuery && reducedMotionQuery.matches) {
      renderFrame(REDUCED_MOTION_T, 0.35);
    } else {
      renderFrame(elapsedMs / CYCLE_MS, (elapsedMs / 3200) % 1);
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimestamp = null;
    } else {
      startOrStatic();
    }
  });

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", startOrStatic);
  }

  resize();
  startOrStatic();
})();
