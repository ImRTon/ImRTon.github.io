(function () {
  'use strict';

  var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var prefersReduced = reducedMotionQuery.matches;
  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', function (e) {
      prefersReduced = e.matches;
    });
  }

  function isEnglish() {
    var root = document.getElementById('works-lang-root');
    return !!(root && root.getAttribute('data-lang') === 'en');
  }

  /* ========================================================================
     1. HOW'S THE WEATHER — Cartographic Precipitation Radar Animation
     ======================================================================== */
  function initWeatherRadar() {
    var stage = document.querySelector('[data-weather-radar]');
    var canvas = stage && stage.querySelector('[data-weather-canvas]');
    if (!stage || !canvas || !canvas.getContext) return;

    var ctx = canvas.getContext('2d');
    var toggleBtn = stage.querySelector('[data-radar-toggle]');
    var width = 0;
    var height = 0;
    var dpr = 1;
    var inView = false;
    var userPaused = false;
    var rafId = 0;
    var time = 18; // start mid-drift so radar bands are nicely positioned
    var lastTs = 0;

    // Multi-band CWA-inspired Doppler precipitation cells drifting SW -> NE
    var cells = [
      // Broad outer light-rain moisture shield
      { x: 0.72, y: 0.42, rx: 0.28, ry: 0.19, angle: -0.35, vx: 0.011, vy: -0.0045, phase: 0.2, kind: 'light' },
      { x: 0.56, y: 0.62, rx: 0.24, ry: 0.16, angle: -0.25, vx: 0.009, vy: -0.0038, phase: 1.7, kind: 'light' },
      { x: 0.88, y: 0.26, rx: 0.22, ry: 0.15, angle: -0.42, vx: 0.012, vy: -0.005, phase: 3.1, kind: 'light' },
      { x: 0.28, y: 0.76, rx: 0.25, ry: 0.14, angle: -0.28, vx: 0.0085, vy: -0.0035, phase: 4.5, kind: 'light' },
      // Moderate teal-emerald rain bands
      { x: 0.69, y: 0.46, rx: 0.17, ry: 0.11, angle: -0.38, vx: 0.0135, vy: -0.0055, phase: 0.9, kind: 'moderate' },
      { x: 0.84, y: 0.34, rx: 0.14, ry: 0.095, angle: -0.45, vx: 0.0145, vy: -0.006, phase: 2.4, kind: 'moderate' },
      { x: 0.52, y: 0.68, rx: 0.13, ry: 0.085, angle: -0.3, vx: 0.0115, vy: -0.0048, phase: 3.9, kind: 'moderate' },
      // Convective amber/gold rain cores (subtle, realistic meteorological reflectivity)
      { x: 0.71, y: 0.45, rx: 0.075, ry: 0.052, angle: -0.35, vx: 0.014, vy: -0.0058, phase: 1.3, kind: 'heavy' },
      { x: 0.85, y: 0.33, rx: 0.058, ry: 0.042, angle: -0.42, vx: 0.015, vy: -0.0062, phase: 2.9, kind: 'heavy' }
    ];

    // Subtle wind-streamline particles
    var wisps = [];
    for (var i = 0; i < 18; i++) {
      wisps.push({
        x: (i * 0.173) % 1,
        y: (i * 0.291 + 0.12) % 1,
        len: 26 + (i % 5) * 14,
        speed: 0.022 + (i % 4) * 0.007,
        alpha: 0.08 + (i % 3) * 0.04
      });
    }

    function resize() {
      var rect = stage.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(time);
    }

    function drawCell(c, t) {
      var wrapX = ((c.x + c.vx * t) % 1.45 + 1.45) % 1.45 - 0.22;
      var wrapY = ((c.y + c.vy * t) % 1.4 + 1.4) % 1.4 - 0.2;
      var cx = wrapX * width;
      var cy = wrapY * height;
      var pulse = 1 + Math.sin(t * 0.55 + c.phase) * 0.08;
      var rx = c.rx * width * pulse;
      var ry = c.ry * height * pulse;
      var maxR = Math.max(rx, ry);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(c.angle + Math.sin(t * 0.25 + c.phase) * 0.06);
      ctx.scale(rx / maxR, ry / maxR);

      var grad = ctx.createRadialGradient(0, 0, maxR * 0.06, 0, 0, maxR);
      if (c.kind === 'light') {
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.30)');
        grad.addColorStop(0.55, 'rgba(56, 189, 248, 0.14)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      } else if (c.kind === 'moderate') {
        grad.addColorStop(0, 'rgba(45, 212, 191, 0.34)');
        grad.addColorStop(0.55, 'rgba(52, 211, 153, 0.18)');
        grad.addColorStop(1, 'rgba(52, 211, 153, 0)');
      } else {
        grad.addColorStop(0, 'rgba(245, 158, 11, 0.38)');
        grad.addColorStop(0.48, 'rgba(234, 138, 60, 0.18)');
        grad.addColorStop(1, 'rgba(234, 138, 60, 0)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, maxR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawRadarSweep(t) {
      var originX = width * 0.647;
      var originY = height * 0.484;
      var sweepR = Math.min(width, height) * 0.62;
      var sweepAngle = (t * 0.34) % (Math.PI * 2);
      var wedgeSpan = 0.55;

      ctx.save();
      ctx.translate(originX, originY);

      // Soft trailing radar wedge
      var steps = 12;
      for (var s = 0; s < steps; s++) {
        var frac = s / steps;
        var a0 = sweepAngle - wedgeSpan * (1 - frac);
        var a1 = sweepAngle - wedgeSpan * (1 - (s + 1) / steps);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, sweepR, a0, a1);
        ctx.closePath();
        ctx.fillStyle = 'rgba(92, 225, 248, ' + (0.068 * frac * frac).toFixed(4) + ')';
        ctx.fill();
      }

      // Crisp leading radar beam hairline
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(sweepAngle) * sweepR, Math.sin(sweepAngle) * sweepR);
      ctx.strokeStyle = 'rgba(110, 232, 252, 0.32)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Subtle pulsing ping ring at station center
      var pingProgress = (t * 0.26) % 1;
      var pingRadius = 12 + pingProgress * 124;
      ctx.beginPath();
      ctx.arc(0, 0, pingRadius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(92, 225, 248, ' + ((1 - pingProgress) * 0.32).toFixed(3) + ')';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.restore();
    }

    function drawWindWisps(t) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineWidth = 1.25;
      for (var i = 0; i < wisps.length; i++) {
        var w = wisps[i];
        var px = (((w.x + w.speed * t) % 1.2) - 0.1) * width;
        var py = (((w.y - w.speed * 0.42 * t) % 1.2 + 1.2) % 1.2 - 0.1) * height;
        var dx = w.len;
        var dy = -w.len * 0.42;

        var grad = ctx.createLinearGradient(px, py, px + dx, py + dy);
        grad.addColorStop(0, 'rgba(196, 242, 252, 0)');
        grad.addColorStop(0.5, 'rgba(196, 242, 252, ' + (w.alpha * 1.9).toFixed(3) + ')');
        grad.addColorStop(1, 'rgba(196, 242, 252, 0)');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + dx, py + dy);
        ctx.stroke();
      }
      ctx.restore();
    }

    function renderFrame(t) {
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < cells.length; i++) {
        drawCell(cells[i], t);
      }
      drawWindWisps(t);
      if (!prefersReduced) {
        drawRadarSweep(t);
      }
    }

    function tick(ts) {
      if (!inView || document.hidden || prefersReduced || userPaused) {
        rafId = 0;
        lastTs = 0;
        return;
      }
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      time += dt;
      renderFrame(time);
      rafId = window.requestAnimationFrame(tick);
    }

    function start() {
      if (prefersReduced || userPaused) {
        renderFrame(time);
        return;
      }
      if (!rafId && inView && !document.hidden) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        userPaused = !userPaused;
        toggleBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
        toggleBtn.setAttribute(
          'aria-label',
          isEnglish()
            ? (userPaused ? 'Play radar animation' : 'Pause radar animation')
            : (userPaused ? '播放雷達掃描動畫' : '暫停雷達掃描動畫')
        );
        if (userPaused) stop();
        else start();
      });
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          inView = entries[0].isIntersecting;
          if (inView) start();
          else stop();
        },
        { rootMargin: '120px 0px' }
      );
      observer.observe(stage);
    } else {
      inView = true;
      start();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else if (inView) start();
    });

    window.addEventListener('resize', resize, { passive: true });
    resize();
  }

  /* ========================================================================
     2. EXPENSE BUCKET — Scroll & Gyroscope Reactive Liquid Vessel
     ======================================================================== */
  function initExpenseBucket() {
    var vessel = document.querySelector('[data-expense-bucket]');
    var canvas = vessel && vessel.querySelector('[data-bucket-canvas]');
    if (!vessel || !canvas || !canvas.getContext) return;

    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var pctEl = vessel.querySelector('[data-bucket-pct]');
    var gyroBtn = vessel.querySelector('[data-bucket-gyro]');
    var gyroLabel = vessel.querySelector('[data-bucket-gyro-label]');
    var toggleBtn = vessel.querySelector('[data-bucket-toggle]');

    var width = 0;
    var height = 0;
    var dpr = 1;
    var inView = false;
    var userPaused = false;
    var rafId = 0;
    var lastTs = 0;
    var time = 0;

    // Damped water level and tilt, with a trailing rear surface.
    var fillLevel = 0.46;
    var fillVel = 0;
    var backFillLevel = 0.46;
    var targetFill = 0.46;
    var tiltAngle = 0;
    var backTiltAngle = 0;
    var tiltVel = 0;
    var scrollSlosh = 0;
    var pointerSlosh = 0;
    var waveEnergy = 0.28;
    var pointerRipple = 0;
    var pointerXNorm = 0.5;

    // Scroll speed is sampled once per animation frame.
    var lastScrollY = window.scrollY;

    // Gyroscope tracking
    var gyroActive = false;
    var gyroTiltTarget = 0;
    var gyroTiltSmoothed = 0;
    var gyroFillOffset = 0;

    // Subtle rising micro-bubbles inside the liquid
    var bubbles = [];
    for (var i = 0; i < 14; i++) {
      bubbles.push({
        x: 0.08 + ((i * 0.137) % 0.84),
        y: (i * 0.19) % 1,
        r: 1.6 + (i % 4) * 1.1,
        speed: 0.045 + (i % 5) * 0.014,
        drift: i * 1.1
      });
    }

    function clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    function updateScrollTargets() {
      var rect = vessel.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      // 0 when vessel enters bottom of viewport, 1 when vessel exits top
      var progress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
      // Smoothly vary budget level between 32% and 62% as user scrolls through
      targetFill = clamp(0.32 + progress * 0.30 + gyroFillOffset, 0.24, 0.74);
    }

    function handleOrientation(event) {
      if (event.gamma === null || typeof event.gamma === 'undefined') return;
      gyroActive = true;
      var gamma = clamp(event.gamma, -40, 40); // left/right roll
      var beta = typeof event.beta === 'number' ? clamp(event.beta, -45, 90) : 45;

      // Convert device roll to liquid counter-tilt so water stays horizontal with gravity
      gyroTiltTarget = -gamma / 40;
      // Subtle pitch offset shifts perceived depth slightly
      gyroFillOffset = clamp((beta - 45) / 160, -0.08, 0.08);

      updateScrollTargets();
    }

    function setupGyroscope() {
      if (typeof window.DeviceOrientationEvent === 'undefined') return;

      if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
        // iOS 13+ requires explicit user gesture
        if (gyroBtn) {
          gyroBtn.hidden = false;
          gyroBtn.addEventListener('click', function () {
            window.DeviceOrientationEvent.requestPermission()
              .then(function (state) {
                if (state === 'granted') {
                  window.addEventListener('deviceorientation', handleOrientation, { passive: true });
                  gyroBtn.classList.add('is-active');
                  if (gyroLabel) gyroLabel.textContent = isEnglish() ? 'Tilt Active' : '體感水位已開啟';
                }
              })
              .catch(function () {
                if (gyroLabel) gyroLabel.textContent = isEnglish() ? 'Tilt Unavailable' : '無法啟用體感';
              });
          });
        }
      } else {
        // Android / browsers without permission gate
        window.addEventListener('deviceorientation', handleOrientation, { passive: true });
      }
    }

    function onPointerMove(e) {
      if (prefersReduced || userPaused || gyroActive || e.pointerType === 'touch') return;
      var rect = vessel.getBoundingClientRect();
      var xNorm = clamp((e.clientX - rect.left) / Math.max(1, rect.width), 0, 1);
      var dx = xNorm - pointerXNorm;
      pointerXNorm = xNorm;
      if (Math.abs(dx) > 0.002) {
        pointerSlosh = clamp(pointerSlosh + dx * 0.75, -0.25, 0.25);
        pointerRipple = Math.min(0.6, pointerRipple + Math.abs(dx));
      }
    }

    function resize() {
      var rect = vessel.getBoundingClientRect();
      var nextWidth = Math.max(1, Math.round(rect.width));
      var nextHeight = Math.max(1, Math.round(rect.height));
      var nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nextWidth === width && nextHeight === height && nextDpr === dpr) return;

      updateScrollTargets();
      if (!width) {
        fillLevel = targetFill;
        backFillLevel = targetFill;
      }
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderFrame(time);
    }

    function computeWaveY(x, baseY, slope, amp, freq, phase, secondaryFreq, secondaryPhase) {
      var centered = x - width * 0.5;
      var primary = Math.sin(x * freq + phase) * amp;
      var secondary = Math.cos(x * secondaryFreq - secondaryPhase) * (amp * 0.42);
      var ripple = 0;
      if (pointerRipple > 0.01) {
        var dist = Math.abs(x / width - pointerXNorm);
        ripple = Math.exp(-dist * 10) * Math.sin(dist * 34 - time * 5) * pointerRipple * 4;
      }
      return baseY + centered * slope + primary + secondary + ripple;
    }

    function drawWaveLayer(opts) {
      var segments = Math.max(48, Math.round(width / 18));
      var step = width / segments;
      var points = [];

      for (var i = 0; i <= segments; i++) {
        var x = i * step;
        var y = computeWaveY(
          x,
          opts.baseY,
          opts.slope,
          opts.amp,
          opts.freq,
          opts.phase,
          opts.secondaryFreq,
          opts.secondaryPhase
        );
        points.push({ x: x, y: y });
      }

      // Fill liquid body
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(points[0].x, points[0].y);
      for (var j = 1; j < points.length; j++) {
        ctx.lineTo(points[j].x, points[j].y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();

      var grad = ctx.createLinearGradient(0, opts.baseY - 40, 0, height);
      grad.addColorStop(0, opts.topColor);
      grad.addColorStop(0.55, opts.midColor);
      grad.addColorStop(1, opts.bottomColor);
      ctx.fillStyle = grad;
      ctx.fill();

      // Luminous specular meniscus line along the crest
      if (opts.meniscusColor) {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (var k = 1; k < points.length; k++) {
          ctx.lineTo(points[k].x, points[k].y);
        }
        ctx.strokeStyle = opts.meniscusColor;
        ctx.lineWidth = opts.meniscusWidth || 1.6;
        ctx.stroke();
      }
    }

    function drawBubbles(baseY, slope) {
      ctx.save();
      for (var i = 0; i < bubbles.length; i++) {
        var b = bubbles[i];
        var bx = (b.x + Math.sin(time * 0.9 + b.drift) * 0.012) * width;
        var surfaceAtX = baseY + (bx - width * 0.5) * slope + 14;
        var liquidHeight = Math.max(20, height - surfaceAtX);
        var by = height - b.y * liquidHeight;

        if (by > surfaceAtX + 6 && by < height - 8) {
          var fade = clamp((by - surfaceAtX) / 48, 0, 1);
          ctx.beginPath();
          ctx.arc(bx, by, b.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.28 * fade).toFixed(3) + ')';
          ctx.fill();
        }
      }
      ctx.restore();
    }

    function renderFrame(t) {
      ctx.clearRect(0, 0, width, height);

      var baseY = height * (1 - fillLevel);
      var backBaseY = height * (1 - backFillLevel);
      var slope = Math.tan(tiltAngle);
      var backSlope = Math.tan(backTiltAngle);
      var baseAmp = prefersReduced ? 3.5 : 4.5 + waveEnergy * 6.5;

      // Back wave (soft misty matcha green, slightly lagged in height & tilt)
      drawWaveLayer({
        baseY: backBaseY - 4,
        slope: backSlope * 0.9,
        amp: baseAmp * 0.85,
        freq: (Math.PI * 2) / Math.max(360, width * 0.72),
        phase: -t * 0.75 + 1.4,
        secondaryFreq: (Math.PI * 2) / Math.max(190, width * 0.34),
        secondaryPhase: t * 0.65,
        topColor: 'rgba(148, 174, 118, 0.2)',
        midColor: 'rgba(126, 154, 96, 0.25)',
        bottomColor: 'rgba(102, 132, 74, 0.3)',
        meniscusColor: 'rgba(128, 158, 96, 0.36)',
        meniscusWidth: 1.2
      });

      // Front wave (lush ceremonial matcha green + warm-cream specular crest)
      drawWaveLayer({
        baseY: baseY + 3,
        slope: slope,
        amp: baseAmp,
        freq: (Math.PI * 2) / Math.max(320, width * 0.62),
        phase: t * 1.05,
        secondaryFreq: (Math.PI * 2) / Math.max(170, width * 0.28),
        secondaryPhase: t * 0.85,
        topColor: 'rgba(134, 166, 102, 0.26)',
        midColor: 'rgba(112, 144, 82, 0.31)',
        bottomColor: 'rgba(88, 118, 62, 0.37)',
        meniscusColor: 'rgba(252, 253, 245, 0.82)',
        meniscusWidth: 1.8
      });

      drawBubbles(baseY, slope);

      if (pctEl) {
        pctEl.textContent = Math.round(fillLevel * 100) + '%';
      }
    }

    function tick(ts) {
      if (!inView || document.hidden || prefersReduced || userPaused) {
        rafId = 0;
        lastTs = 0;
        return;
      }
      var elapsed = lastTs ? (ts - lastTs) / 1000 : 0;
      lastTs = ts;
      var dt = Math.min(0.045, elapsed);
      time += dt;

      // A bounded velocity input prevents bursts of scroll events from stacking impulses.
      var currentScrollY = window.scrollY;
      var scrollDelta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      if (scrollDelta) updateScrollTargets();
      var scrollInput = clamp(scrollDelta / (Math.max(elapsed, 0.001) * 2000), -1, 1);
      var sloshTime = scrollInput ? 0.24 : 0.52;
      scrollSlosh += (scrollInput - scrollSlosh) * (1 - Math.exp(-dt / sloshTime));

      // Limit crest speed in CSS pixels so a taller mobile vessel stays as calm as desktop.
      var maxFillSpeed = Math.min(0.15, 120 / height);
      var fillAccel = (targetFill - fillLevel) * 4.8 - fillVel * 4.2;
      fillVel = clamp(fillVel + fillAccel * dt, -maxFillSpeed, maxFillSpeed);
      fillLevel = clamp(fillLevel + fillVel * dt, 0.18, 0.82);
      backFillLevel += (fillLevel - backFillLevel) * (1 - Math.exp(-dt / 0.3));

      // Scale tilt by the edge displacement to keep wide vessels from exaggerating it.
      var tiltLimit = Math.atan(Math.min(70 / width, 0.18));
      gyroTiltSmoothed += (gyroTiltTarget - gyroTiltSmoothed) * (1 - Math.exp(-dt / 0.35));
      pointerSlosh *= Math.exp(-dt / 0.42);
      var targetTilt = tiltLimit * clamp(scrollSlosh * 0.65 + gyroTiltSmoothed * 0.8 + pointerSlosh, -1, 1);
      var accel = (targetTilt - tiltAngle) * 7.5 - tiltVel * 3.3;
      tiltVel += accel * dt;
      tiltAngle = clamp(tiltAngle + tiltVel * dt, -tiltLimit, tiltLimit);
      backTiltAngle += (tiltAngle - backTiltAngle) * (1 - Math.exp(-dt / 0.34));

      // The crest builds after the input and subsides gradually as the water settles.
      var targetWaveEnergy = 0.28 + Math.min(0.65, Math.abs(scrollSlosh) * 0.56 + Math.abs(tiltVel) * 1.8 + pointerRipple * 0.2);
      waveEnergy += (targetWaveEnergy - waveEnergy) * (1 - Math.exp(-dt / 0.45));
      pointerRipple *= Math.exp(-dt / 0.6);

      // Advance subtle rising bubbles
      var bubbleBoost = 1 + waveEnergy * 0.7;
      for (var i = 0; i < bubbles.length; i++) {
        bubbles[i].y += bubbles[i].speed * bubbleBoost * dt;
        if (bubbles[i].y > 1) bubbles[i].y -= 1;
      }

      renderFrame(time);
      rafId = window.requestAnimationFrame(tick);
    }

    function start() {
      if (!prefersReduced && !userPaused && !rafId && inView && !document.hidden) {
        updateScrollTargets();
        lastScrollY = window.scrollY;
        lastTs = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        userPaused = !userPaused;
        toggleBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
        toggleBtn.setAttribute(
          'aria-label',
          isEnglish()
            ? (userPaused ? 'Play liquid animation' : 'Pause liquid animation')
            : (userPaused ? '播放水位動畫' : '暫停水位動畫')
        );
        if (userPaused) stop();
        else start();
      });
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          inView = entries[0].isIntersecting;
          if (inView) start();
          else stop();
        },
        { rootMargin: '160px 0px' }
      );
      observer.observe(vessel);
    } else {
      inView = true;
      start();
    }

    if (!prefersReduced) setupGyroscope();
    vessel.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else if (inView) start();
    });
    window.addEventListener('resize', resize, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(vessel);
    resize();
  }

  /* ========================================================================
     3. AGENTIC INSPECTION PLATFORM — request → reasoning → tools → pipeline
     Each finished tool call fills its own slot in the pipeline, so the
     viewer sees cause and result side by side.
     ======================================================================== */
  function initAgentDemo() {
    var stage = document.querySelector('[data-agent-demo]');
    if (!stage) return;

    var q = function (sel) { return stage.querySelector(sel); };
    var qa = function (sel) { return Array.prototype.slice.call(stage.querySelectorAll(sel)); };

    var composer = q('.wk-agent-composer');
    var composerText = q('[data-composer-text]');
    var composerSend = q('[data-composer-send]');
    var statusEl = q('[data-agent-status]');
    var statusText = q('[data-agent-status-text]');
    var toggleBtn = q('[data-agent-toggle]');
    var replayBtn = q('[data-agent-replay]');

    var stepUser = q('[data-step="user"]');
    var thinkEl = q('[data-step="think"]');
    var thinkLabel = q('[data-think-label]');
    var thinkShown = q('[data-think-shown]');
    var thinkRest = q('[data-think-rest]');
    var toolsEl = q('[data-step="tools"]');
    var pipeEl = q('[data-step="pipeline"]');
    var badge = q('[data-pipe-badge]');
    var badgeText = q('[data-pipe-badge-text]');
    var metricsEl = q('[data-pipe-metrics]');
    var tools = qa('[data-tool]');
    var nodes = qa('[data-pipe-node]');
    var links = qa('[data-pipe-link]');
    var counters = qa('[data-count]');
    var reportPane = q('[data-ab-pane]');
    var reportOpenBtn = q('[data-report-open]');
    var reportCloseBtns = qa('[data-report-close]');

    var AGENT_COPY = {
      'zh-TW': {
        prompt: '這批外殼有一些刮傷、凹痕跟髒污，幫我試試看能不能自動抓出來？',
        placeholder: (composerText && composerText.getAttribute('data-zh')) || '描述想檢測的瑕疵，並附帶 OK / NG 樣本...',
        thought: (thinkShown && thinkShown.getAttribute('data-zh')) || '樣本數偏少（20 OK / 15 NG）且為 4K+ 高解析影像，不適合直接訓練偵測模型。先以 ROI Align 對齊目標區域，再以 DuoAD 搭配 High-Resolution Optimization 進行免訓練檢測，於剩餘 27 張驗證 Recall 與誤漏報。'
      },
      en: {
        prompt: 'This housing batch has scratches, dents, and stains. Can you check if we can detect them automatically?',
        placeholder: (composerText && composerText.getAttribute('data-en')) || 'Describe target defects and attach OK / NG samples...',
        thought: (thinkShown && thinkShown.getAttribute('data-en')) || 'Small sample set (20 OK, 15 NG) at 4K+ resolution is too scarce for training a detector. Run ROI Align first, then evaluate training-free DuoAD with High-Resolution Optimization on the remaining 27 images to measure recall and false positives.'
      }
    };

    var promptStr = '';
    var placeholderStr = '';
    var thoughtStr = '';

    function syncCopy() {
      var copy = isEnglish() ? AGENT_COPY.en : AGENT_COPY['zh-TW'];
      promptStr = copy.prompt;
      placeholderStr = copy.placeholder;
      thoughtStr = copy.thought;
    }
    syncCopy();
    if (thinkShown) thinkShown.textContent = thoughtStr;
    if (composerText) composerText.textContent = placeholderStr;

    var timers = [];
    var rafId = 0;
    var inView = false;
    var userPaused = false;
    var hasStarted = false;

    function clearTimers() {
      for (var i = 0; i < timers.length; i++) window.clearTimeout(timers[i]);
      timers = [];
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
    }

    function schedule(fn, delay) {
      var id = window.setTimeout(function () {
        if (userPaused || document.hidden || prefersReduced) return;
        fn();
      }, delay);
      timers.push(id);
    }

    function setStatus(kind, text) {
      if (statusEl) statusEl.setAttribute('data-agent-status', kind);
      if (statusText) statusText.textContent = text;
    }

    function setThought(n) {
      if (!thinkShown || !thinkRest) return;
      thinkShown.textContent = thoughtStr.slice(0, n);
      thinkRest.textContent = thoughtStr.slice(n);
    }

    function setTool(el, state) {
      if (el) el.setAttribute('data-tool-state', state);
    }

    function lightNode(idx) {
      if (nodes[idx]) nodes[idx].classList.add('is-on');
      for (var i = 0; i < links.length; i++) {
        if (+links[i].getAttribute('data-pipe-link') === idx) links[i].classList.add('is-on');
      }
    }

    function formatCount(el, v) {
      var dec = +(el.getAttribute('data-decimals') || 0);
      return v.toFixed(dec) + (el.getAttribute('data-suffix') || '');
    }

    function countUp(duration) {
      var t0 = 0;
      function frame(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / duration);
        var e = 1 - Math.pow(1 - p, 3);
        for (var i = 0; i < counters.length; i++) {
          var c = counters[i];
          c.textContent = formatCount(c, +c.getAttribute('data-count') * e);
        }
        if (p < 1 && !userPaused) rafId = window.requestAnimationFrame(frame);
        else rafId = 0;
      }
      rafId = window.requestAnimationFrame(frame);
    }

    function setCountersFinal() {
      for (var i = 0; i < counters.length; i++) {
        counters[i].textContent = formatCount(counters[i], +counters[i].getAttribute('data-count'));
      }
    }

    function openReport(manual) {
      if (!reportPane) return;
      stage.classList.add('has-report');
      reportPane.setAttribute('aria-hidden', 'false');
      if (manual) {
        userPaused = true;
        syncToggle();
        clearTimers();
      }
    }

    function closeReport() {
      if (!reportPane) return;
      stage.classList.remove('has-report');
      reportPane.setAttribute('aria-hidden', 'true');
    }

    function showCompleteState() {
      clearTimers();
      closeReport();
      stage.classList.remove('is-exiting');
      stage.setAttribute('data-state', 'complete');
      setStatus('ready', 'Pipeline ready');
      if (composer) composer.classList.remove('is-beam-active', 'is-typing');
      if (composerText) composerText.textContent = placeholderStr;
      if (composerSend) composerSend.classList.remove('is-ready', 'is-sent');
      if (thinkEl) thinkEl.classList.remove('is-thinking');
      if (thinkLabel) thinkLabel.textContent = 'Thought · 1.6s';
      setThought(thoughtStr.length);
      tools.forEach(function (t) { t.removeAttribute('data-tool-state'); });
      nodes.forEach(function (n) { n.classList.add('is-on'); });
      links.forEach(function (l) { l.classList.add('is-on'); });
      if (badge) badge.removeAttribute('data-pipe-state');
      if (badgeText) badgeText.textContent = 'PoC Pipeline Ready';
      if (metricsEl) metricsEl.classList.add('is-visible');
      setCountersFinal();
    }

    function resetForRun() {
      clearTimers();
      closeReport();
      stage.classList.remove('is-exiting');
      stage.setAttribute('data-state', 'playing');
      qa('[data-step]').forEach(function (s) { s.classList.remove('is-visible'); });
      setStatus('idle', 'Composing…');
      if (thinkEl) thinkEl.classList.remove('is-thinking');
      if (thinkLabel) thinkLabel.textContent = 'Thinking';
      setThought(0);
      tools.forEach(function (t) { setTool(t, 'pending'); });
      nodes.forEach(function (n) { n.classList.remove('is-on'); });
      links.forEach(function (l) { l.classList.remove('is-on'); });
      if (badge) badge.setAttribute('data-pipe-state', 'building');
      if (badgeText) badgeText.textContent = 'Assembling pipeline…';
      if (metricsEl) metricsEl.classList.remove('is-visible');
      for (var i = 0; i < counters.length; i++) counters[i].textContent = formatCount(counters[i], 0);
      if (composer) composer.classList.add('is-beam-active', 'is-typing');
      if (composerText) composerText.textContent = '';
      if (composerSend) composerSend.classList.remove('is-ready', 'is-sent');
    }

    function reveal(el) {
      if (el) el.classList.add('is-visible');
    }

    function runCycle() {
      if (prefersReduced || userPaused || document.hidden) return;
      resetForRun();

      // Phase 1 — the request is typed into the composer
      var charIdx = 0;
      function typeNext() {
        charIdx += 1;
        if (composerText) composerText.textContent = promptStr.slice(0, charIdx);
        if (charIdx < promptStr.length) {
          schedule(typeNext, 42);
        } else {
          if (composerSend) composerSend.classList.add('is-ready');
          schedule(sendPrompt, 420);
        }
      }

      // Phase 2 — sent; the agent reasons and streams its plan
      function sendPrompt() {
        if (composerSend) {
          composerSend.classList.remove('is-ready');
          composerSend.classList.add('is-sent');
        }
        if (composer) composer.classList.remove('is-typing');
        if (composerText) composerText.textContent = placeholderStr;
        reveal(stepUser);

        schedule(function () {
          if (composerSend) composerSend.classList.remove('is-sent');
          setStatus('working', 'Thinking');
          if (thinkEl) thinkEl.classList.add('is-thinking');
          reveal(thinkEl);
          streamThought(0);
        }, 460);
      }

      function streamThought(n) {
        setThought(n);
        if (n < thoughtStr.length) {
          schedule(function () { streamThought(n + 3); }, 26);
        } else {
          schedule(planTools, 260);
        }
      }

      // Phase 3 — the plan appears as four pending calls and an empty pipeline
      function planTools() {
        if (thinkEl) thinkEl.classList.remove('is-thinking');
        if (thinkLabel) thinkLabel.textContent = 'Thought · 1.6s';
        setStatus('working', 'Planned 4 calls');
        reveal(toolsEl);
        schedule(function () { reveal(pipeEl); }, 160);
        schedule(function () { runTool(0); }, 820);
      }

      // Phase 4 — each call runs, finishes, and fills its pipeline slot
      function runTool(idx) {
        if (idx >= tools.length) {
          schedule(finish, 360);
          return;
        }
        var t = tools[idx];
        setStatus('working', 'Running ' + (idx + 1) + ' / ' + tools.length);
        setTool(t, 'running');

        schedule(function () {
          setTool(t, 'done');
          lightNode(+t.getAttribute('data-node'));
          schedule(function () { runTool(idx + 1); }, 300);
        }, 820);
      }

      // Phase 5 — pipeline ready, stop composer glow, pop out A/B test report, hold, loop
      function finish() {
        if (badge) badge.removeAttribute('data-pipe-state');
        if (badgeText) badgeText.textContent = 'PoC Pipeline Ready';
        if (metricsEl) metricsEl.classList.add('is-visible');
        if (composer) composer.classList.remove('is-beam-active', 'is-typing');
        setStatus('ready', 'Pipeline ready');
        countUp(900);

        schedule(function () {
          openReport(false);
        }, 1050);

        schedule(function () {
          closeReport();
          stage.classList.add('is-exiting');
          schedule(function () {
            if (inView && !userPaused && !prefersReduced) runCycle();
          }, 360);
        }, 7200);
      }

      schedule(typeNext, 380);
    }

    function syncToggle() {
      stage.setAttribute('data-paused', userPaused ? 'true' : 'false');
      if (!toggleBtn) return;
      toggleBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      toggleBtn.setAttribute(
        'aria-label',
        isEnglish()
          ? (userPaused ? 'Play agent demo' : 'Pause agent demo')
          : (userPaused ? '播放 Agent 編排演示' : '暫停 Agent 編排演示')
      );
    }

    window.addEventListener('works:langchange', function () {
      syncCopy();
      syncToggle();
      if (prefersReduced || userPaused || !inView) {
        showCompleteState();
      } else {
        runCycle();
      }
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        userPaused = !userPaused;
        syncToggle();
        if (userPaused) {
          // Settle on the finished result rather than freezing mid-step
          showCompleteState();
        } else if (!prefersReduced) {
          runCycle();
        }
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        userPaused = false;
        syncToggle();
        if (prefersReduced) showCompleteState();
        else runCycle();
      });
    }

    if (reportOpenBtn) {
      reportOpenBtn.addEventListener('click', function () {
        openReport(true);
      });
    }

    reportCloseBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeReport();
      });
    });

    if (prefersReduced) {
      showCompleteState();
      return;
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          inView = entries[0].isIntersecting;
          if (inView && !userPaused) {
            if (!hasStarted || timers.length === 0) {
              hasStarted = true;
              runCycle();
            }
          } else if (!inView) {
            showCompleteState();
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(stage);
    } else {
      inView = true;
      hasStarted = true;
      runCycle();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        showCompleteState();
      } else if (inView && !userPaused && !prefersReduced) {
        runCycle();
      }
    });
  }

  /* ========================================================================
     4. MDIM — Continuous End-to-End Diffusion Sequence + SGIM & Whole-Page Compare
     ======================================================================== */
  function initMdimDemo() {
    var stage = document.querySelector('[data-mdim-demo]');
    if (!stage) return;

    var q = function (sel) { return stage.querySelector(sel); };
    var qa = function (sel) { return Array.prototype.slice.call(stage.querySelectorAll(sel)); };

    var progressEl = q('[data-mdim-progress]');
    var replayBtn = q('[data-mdim-replay]');
    var toggleBtn = q('[data-mdim-toggle]');

    var modeTabs = qa('[data-mdim-mode]');
    var stageBtns = qa('[data-mdim-jump]');
    var frames = qa('[data-frame]');

    var sgimCompare = q('[data-mdim-sgim-compare]');
    var sgimRange = q('[data-mdim-sgim-range]');
    var wholeCompare = q('[data-mdim-whole-compare]');
    var wholeRange = q('[data-mdim-whole-range]');

    // Single unbroken forward timeline: Input -> Mask -> Stage 1 SGI (8) -> Stage 2 FRI+SVAE (6)
    var TIMELINE = [
      { layers: ['input'],          stage: 0, dur: 1100 },
      { layers: ['input', 'mask'],  stage: 0, dur: 1200 },
      { layers: ['s1-1'],           stage: 1, dur: 260 },
      { layers: ['s1-2'],           stage: 1, dur: 260 },
      { layers: ['s1-3'],           stage: 1, dur: 260 },
      { layers: ['s1-4'],           stage: 1, dur: 260 },
      { layers: ['s1-5'],           stage: 1, dur: 260 },
      { layers: ['s1-6'],           stage: 1, dur: 260 },
      { layers: ['s1-7'],           stage: 1, dur: 260 },
      { layers: ['s1-8'],           stage: 1, dur: 820 },
      { layers: ['s2-1'],           stage: 2, dur: 300 },
      { layers: ['s2-2'],           stage: 2, dur: 300 },
      { layers: ['s2-3'],           stage: 2, dur: 300 },
      { layers: ['s2-4'],           stage: 2, dur: 300 },
      { layers: ['s2-5'],           stage: 2, dur: 300 },
      { layers: ['s2-6'],           stage: 2, dur: 2600 }
    ];

    var STAGE_START_IDX = [0, 2, 10];

    var frameTimer = 0;
    var sgimRaf = 0;
    var wholeRaf = 0;
    var inView = false;
    var userPaused = false;
    var hasStarted = false;
    var wholeSwept = false;
    var sgimSwept = false;
    var mode = 'pipeline';
    var curIdx = 0;

    function clearPlayback() {
      if (frameTimer) window.clearTimeout(frameTimer);
      frameTimer = 0;
    }

    function setWipe(el, range, pct) {
      var clamped = Math.max(4, Math.min(96, pct));
      if (el) el.style.setProperty('--wipe', clamped.toFixed(2) + '%');
      if (range) range.value = String(Math.round(clamped));
    }

    function sweepWipe(el, range, from, to, duration, setRaf, onDone) {
      var t0 = 0;
      function tick(ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / duration);
        var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        setWipe(el, range, from + (to - from) * e);
        if (p < 1) {
          setRaf(window.requestAnimationFrame(tick));
        } else {
          setRaf(0);
          if (onDone) onDone();
        }
      }
      setRaf(window.requestAnimationFrame(tick));
    }

    function syncToggle() {
      stage.setAttribute('data-paused', userPaused ? 'true' : 'false');
      if (!toggleBtn) return;
      toggleBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      toggleBtn.setAttribute(
        'aria-label',
        isEnglish()
          ? (userPaused ? 'Play demo' : 'Pause demo')
          : (userPaused ? '播放演示' : '暫停演示')
      );
    }

    function renderFrame(idx) {
      curIdx = idx;
      var item = TIMELINE[idx];
      var keep = item.layers;

      for (var i = 0; i < frames.length; i++) {
        var el = frames[i];
        var key = el.getAttribute('data-frame');
        el.classList.toggle('is-active', keep.indexOf(key) !== -1);
      }

      if (progressEl) {
        var stageIdx = item.stage;
        var stageStart = STAGE_START_IDX[stageIdx] || 0;
        var stageEnd = stageIdx + 1 < STAGE_START_IDX.length ? STAGE_START_IDX[stageIdx + 1] : TIMELINE.length;
        var stageSpan = Math.max(1, stageEnd - stageStart);
        var inStage = (idx - stageStart + 1) / stageSpan;
        var frac = (stageIdx + inStage) / STAGE_START_IDX.length;
        progressEl.style.transform = 'scaleX(' + frac.toFixed(4) + ')';
      }

      for (var s = 0; s < stageBtns.length; s++) {
        var isCurrent = s === item.stage;
        stageBtns[s].classList.toggle('is-active', isCurrent);
        stageBtns[s].setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      }
    }

    function scheduleNext() {
      clearPlayback();
      if (prefersReduced || userPaused || document.hidden || mode !== 'pipeline' || !inView) return;
      stage.setAttribute('data-state', 'playing');
      var item = TIMELINE[curIdx];
      frameTimer = window.setTimeout(function () {
        if (userPaused || document.hidden || mode !== 'pipeline' || !inView) return;
        var next = (curIdx + 1) % TIMELINE.length;
        renderFrame(next);
        scheduleNext();
      }, item.dur);
    }

    function setMode(nextMode) {
      mode = nextMode;
      stage.setAttribute('data-mode', mode);
      modeTabs.forEach(function (tab) {
        var active = tab.getAttribute('data-mdim-mode') === mode;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (mode === 'sgim') {
        clearPlayback();
        if (sgimCompare) sgimCompare.classList.add('is-active');
        if (!sgimSwept && !prefersReduced) {
          sgimSwept = true;
          setWipe(sgimCompare, sgimRange, 76);
          sweepWipe(sgimCompare, sgimRange, 76, 24, 1200, function (id) { sgimRaf = id; }, function () {
            sweepWipe(sgimCompare, sgimRange, 24, 50, 750, function (id) { sgimRaf = id; });
          });
        }
      } else {
        if (sgimRaf) { window.cancelAnimationFrame(sgimRaf); sgimRaf = 0; }
        if (sgimCompare) sgimCompare.classList.remove('is-active');
        renderFrame(curIdx);
        if (!userPaused && !prefersReduced) scheduleNext();
      }
    }

    // Mode tabs (Continuous Pipeline vs High-Res SGIM Proof)
    modeTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setMode(tab.getAttribute('data-mdim-mode'));
      });
    });

    // Clickable 3-stage jump buttons
    stageBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var stg = +btn.getAttribute('data-mdim-jump');
        if (mode !== 'pipeline') setMode('pipeline');
        renderFrame(STAGE_START_IDX[stg] || 0);
        if (!userPaused && !prefersReduced) scheduleNext();
      });
    });

    function bindCompareSlider(el, range, cancelRaf) {
      if (!el || !range) return;

      function setFromClientX(clientX) {
        var rect = el.getBoundingClientRect();
        if (!rect.width) return;
        var pct = ((clientX - rect.left) / rect.width) * 100;
        setWipe(el, range, pct);
      }

      var dragging = false;
      range.addEventListener('pointerdown', function (e) {
        if (e.button && e.button !== 0) return;
        cancelRaf();
        dragging = true;
        if (typeof range.setPointerCapture === 'function') {
          try { range.setPointerCapture(e.pointerId); } catch (err) {}
        }
        setFromClientX(e.clientX);
      });

      range.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        setFromClientX(e.clientX);
      });

      function stopDrag(e) {
        if (!dragging) return;
        dragging = false;
        if (typeof range.releasePointerCapture === 'function') {
          try { range.releasePointerCapture(e.pointerId); } catch (err) {}
        }
      }

      range.addEventListener('pointerup', stopDrag);
      range.addEventListener('pointercancel', stopDrag);

      // Keep keyboard accessibility (ArrowLeft / ArrowRight) working smoothly
      range.addEventListener('input', function () {
        if (dragging) return;
        cancelRaf();
        setWipe(el, range, +range.value);
      });
    }

    // Interactive SGIM slider
    bindCompareSlider(sgimCompare, sgimRange, function () {
      if (sgimRaf) { window.cancelAnimationFrame(sgimRaf); sgimRaf = 0; }
    });

    // Interactive Whole-Page slider
    bindCompareSlider(wholeCompare, wholeRange, function () {
      if (wholeRaf) { window.cancelAnimationFrame(wholeRaf); wholeRaf = 0; }
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        userPaused = !userPaused;
        syncToggle();
        if (userPaused) {
          clearPlayback();
          stage.setAttribute('data-state', 'paused');
        } else {
          if (mode !== 'pipeline') setMode('pipeline');
          if (!prefersReduced) scheduleNext();
        }
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        userPaused = false;
        syncToggle();
        if (mode !== 'pipeline') setMode('pipeline');
        renderFrame(0);
        if (!prefersReduced) scheduleNext();
      });
    }

    if (prefersReduced) {
      userPaused = true;
      syncToggle();
      stage.setAttribute('data-state', 'paused');
      renderFrame(TIMELINE.length - 1);
      setWipe(wholeCompare, wholeRange, 50);
      return;
    }

    function runWholePageIntroSweep() {
      if (wholeSwept || prefersReduced) return;
      wholeSwept = true;
      setWipe(wholeCompare, wholeRange, 72);
      sweepWipe(wholeCompare, wholeRange, 72, 28, 1300, function (id) { wholeRaf = id; }, function () {
        sweepWipe(wholeCompare, wholeRange, 28, 50, 800, function (id) { wholeRaf = id; });
      });
    }

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          inView = entries[0].isIntersecting;
          if (inView) {
            runWholePageIntroSweep();
            if (!userPaused && mode === 'pipeline') {
              if (!hasStarted) {
                hasStarted = true;
                renderFrame(0);
              }
              scheduleNext();
            }
          } else {
            clearPlayback();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(stage);
    } else {
      inView = true;
      hasStarted = true;
      runWholePageIntroSweep();
      renderFrame(0);
      scheduleNext();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        clearPlayback();
      } else if (inView && !userPaused && mode === 'pipeline' && !prefersReduced) {
        scheduleNext();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initWeatherRadar();
      initExpenseBucket();
      initAgentDemo();
      initMdimDemo();
    });
  } else {
    initWeatherRadar();
    initExpenseBucket();
    initAgentDemo();
    initMdimDemo();
  }
})();
