/* The Works cover uses a continuous height field shared by WebGL and its static fallback. */
(() => {
  const hero = document.querySelector('.wk-hero');
  let canvas = hero?.querySelector('.wk-hero__canvas');
  if (!canvas) return;

  const intro = hero.querySelector('.wk-hero__intro');
  const pause = hero.querySelector('.wk-hero__pause');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const forcedColors = matchMedia('(forced-colors: active)');
  const brandToken = getComputedStyle(hero).getPropertyValue('--wk-brand').trim();
  const brand = /^#[\da-f]{6}$/i.test(brandToken) ? brandToken : '#a31616';
  const brandRgb = [1, 3, 5].map(index => parseInt(brand.slice(index, index + 2), 16) / 255);
  const camera = { y: 1.55, z: 2.2, pitch: 0.5, focal: 2.14 };
  const sinPitch = Math.sin(camera.pitch);
  const cosPitch = Math.cos(camera.pitch);
  const spacing = { x: 0.036, z: 0.04 };
  const heightScale = 0.7;
  const horizon = -7.6;
  const rows = 224;
  const ringDuration = 3.2;
  const hitOmega = 3.8;
  const shiftOmega = 2.6;
  const terrainOpacity = 0.78;
  const textFadeLimit = 0.11;
  const textFadeDistance = 92;
  const columnCount = width => width < 820 ? 170 : 340;

  const vertex = `
    precision highp float;
    attribute vec2 aCell; // precomputed (x, row * stepZ)
    uniform vec2 uSize;
    uniform vec4 uFrame; // flightZOffset, reliefZOffset, pixelRatio, growth
    uniform vec4 uCamera; // sideDrift, aspectFocal, scanSweep, scanAmp
    uniform vec4 uVeil;
    uniform vec4 uCards[4];
    uniform vec2 uCardY;
    uniform vec3 uPointer; // world hit x and z, strength
    uniform vec4 uRing; // world origin x and z, radius, amp
    uniform vec3 uBrand;
    varying mediump vec4 vInk;
    varying mediump float vInner;

    float relief(vec2 p) {
      vec2 q = p + 0.35 * vec2(sin(0.9 * p.y + 1.3), sin(0.8 * p.x + 2.1));
      float h = 0.42 * sin(0.55 * q.x + 0.3) * sin(0.47 * q.y + 1.7)
        + 0.26 * sin(1.13 * q.x - 0.71 * q.y + 2.2)
        + 0.2 * (1.0 - 2.0 * abs(sin(0.85 * q.x + 1.2 * q.y + 0.7)))
        + 0.12 * sin(2.17 * q.x + 1.63 * q.y + 0.5) * sin(1.31 * q.y - 0.8)
        + 0.07 * sin(4.1 * q.x - 3.3 * q.y + 1.1)
        + 0.04 * sin(7.9 * q.x + 6.7 * q.y + 3.0);
      return pow(clamp(0.5 * h + 0.5, 0.0, 1.0), 1.6);
    }

    void main() {
      const float horizon = ${horizon};
      const float focal = ${camera.focal};
      const float eyeY = ${camera.y};
      const float eyeZ = ${camera.z};
      const float pitchSin = ${sinPitch};
      const float pitchCos = ${cosPitch};

      float x = aCell.x;
      float z = uFrame.x + aCell.y;
      float progress = clamp((z - horizon) / 8.96, 0.0, 1.0);
      float edgeFog = smoothstep(0.0, 2.5, z - horizon) * (1.0 - smoothstep(0.94, 1.0, progress));

      // Early conservative cull before evaluating expensive multi-octave relief().
      float relX = x - uCamera.x;
      float relZ = z - eyeZ;
      float maxDepth = -relZ * pitchCos + eyeY * pitchSin;
      float clipX = relX * uCamera.y;
      float minVert = -eyeY * pitchCos - relZ * pitchSin;
      float maxVert = (1.3 - eyeY) * pitchCos - relZ * pitchSin;
      if (edgeFog < 0.002 || maxDepth <= 0.05
        || abs(clipX) > maxDepth * 1.06
        || minVert * focal > maxDepth * 1.08
        || maxVert * focal < -maxDepth * 1.08) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }

      float h = relief(vec2(x, aCell.y + uFrame.y));
      float rise = smoothstep(0.0, 0.31, uFrame.w - (1.0 - progress) * 0.87);

      vec2 world = vec2(x, z);
      float hover = 0.0;
      if (uPointer.z > 0.001) {
        vec2 offset = world - uPointer.xy;
        hover = uPointer.z * exp(-dot(offset, offset) * 2.6);
      }

      float ring = 0.0;
      if (uRing.w > 0.001) {
        float ringDistance = length(world - uRing.xy) - uRing.z;
        ring = uRing.w * exp(-5.0 * ringDistance * ringDistance);
      }

      float height = (h * 1.2 + hover * 0.32 + ring * 0.27) * ${heightScale} * rise;
      float relY = height - eyeY;
      float depth = -relZ * pitchCos - relY * pitchSin;
      float vertical = relY * pitchCos - relZ * pitchSin;
      vec2 clip = vec2(clipX, vertical * focal);

      if (depth <= 0.1 || abs(clip.x) > depth * 1.05 || abs(clip.y) > depth * 1.05) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }

      gl_Position = vec4(clip, 0.0, depth);
      float invDepth = 1.0 / depth;

      float contour = 1.0 - smoothstep(0.02, 0.16, abs(fract(11.0 * h) - 0.5));
      float scan = 0.0;
      if (uCamera.w > 0.001) {
        float dz = z - uCamera.z;
        if (abs(dz) < 0.85) scan = uCamera.w * exp(-13.0 * dz * dz);
      }

      vec2 screen = (clip * invDepth * vec2(0.5, -0.5) + 0.5) * uSize;
      vec2 beyond = max(max(uVeil.xy - screen, screen - uVeil.zw), 0.0);
      float readSpace = mix(${textFadeLimit}, 1.0, smoothstep(0.0, ${textFadeDistance}.0, length(beyond)));
      float distanceFog = min(1.0, 3.4 / pow(max(depth, 0.5), 1.3));
      float alpha = (0.34 + contour * 0.48 + scan * 0.4 + ring * 0.32)
        * edgeFog * distanceFog * readSpace;

      if (alpha < 0.004) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }

      float size = (1.35 + 5.6 * min(invDepth, 2.0)) * (1.0 + 0.25 * contour)
        + scan * 1.9 + ring * 1.7;
      float sharpSize = min(size, 9.0);

      // Analytical optical defocus strictly inside the frosted cards (zero spillover).
      float defocus = 0.0;
      if (screen.y >= uCardY.x && screen.y <= uCardY.y) {
        float maxInside = 0.0;
        for (int i = 0; i < 4; i++) {
          vec4 c = uCards[i];
          float inX = min(screen.x - c.x, c.z - screen.x);
          float inY = min(screen.y - c.y, c.w - screen.y);
          maxInside = max(maxInside, min(inX, inY));
        }
        defocus = smoothstep(0.0, 11.0, maxInside);
      }

      float blurredSize = min(sqrt(sharpSize * sharpSize + 300.0), 19.0);
      gl_PointSize = mix(sharpSize, blurredSize, defocus) * uFrame.z;
      vInner = mix(0.0676, 0.0, defocus);

      vec3 ink = mix(vec3(1.0), uBrand, 0.42 + 0.4 * h);
      ink = mix(ink, uBrand, 0.36 * contour + 0.49 * scan);
      if (ring > 0.001) {
        ink = mix(ink, mix(uBrand, vec3(1.0), 0.55), clamp(ring, 0.0, 1.0));
      }
      ink = mix(ink, vec3(1.0), 0.24 * defocus);
      alpha *= mix(1.0, 0.36, defocus);
      vInk = vec4(ink, min(alpha, 0.94) * ${terrainOpacity});
    }
  `;

  const fragment = `
    precision mediump float;
    varying mediump vec4 vInk;
    varying mediump float vInner;
    void main() {
      vec2 d = gl_PointCoord - 0.5;
      float r2 = dot(d, d);
      if (r2 > 0.25) discard;
      float edge = 1.0 - smoothstep(vInner, 0.25, r2);
      gl_FragColor = vec4(vInk.rgb, vInk.a * edge);
    }
  `;

  function relief(x, z) {
    const qx = x + 0.35 * Math.sin(0.9 * z + 1.3);
    const qz = z + 0.35 * Math.sin(0.8 * x + 2.1);
    const h = 0.42 * Math.sin(0.55 * qx + 0.3) * Math.sin(0.47 * qz + 1.7)
      + 0.26 * Math.sin(1.13 * qx - 0.71 * qz + 2.2)
      + 0.2 * (1 - 2 * Math.abs(Math.sin(0.85 * qx + 1.2 * qz + 0.7)))
      + 0.12 * Math.sin(2.17 * qx + 1.63 * qz + 0.5) * Math.sin(1.31 * qz - 0.8)
      + 0.07 * Math.sin(4.1 * qx - 3.3 * qz + 1.1)
      + 0.04 * Math.sin(7.9 * qx + 6.7 * qz + 3);
    return Math.min(1, Math.max(0, 0.5 * h + 0.5)) ** 1.6;
  }

  function buildProgram(gl) {
    const program = gl.createProgram();
    const shaders = [];
    try {
      for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
        const shader = gl.createShader(type);
        shaders.push(shader);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
        gl.attachShader(program, shader);
      }
      gl.bindAttribLocation(program, 0, 'aCell');
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
      return program;
    } catch (error) {
      gl.deleteProgram(program);
      throw error;
    } finally {
      shaders.forEach(shader => gl.deleteShader(shader));
    }
  }

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function webGLRenderer() {
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });
    if (!gl) return null;
    const program = buildProgram(gl);
    const cells = gl.createBuffer();
    const u = Object.fromEntries(['uSize', 'uFrame', 'uCamera', 'uVeil', 'uCards', 'uCardY', 'uPointer', 'uRing', 'uBrand']
      .map(name => [name, gl.getUniformLocation(program, name)]));
    let columns = 0;
    let aspectFocal = camera.focal;
    gl.useProgram(program);
    gl.uniform3fv(u.uBrand, brandRgb);
    gl.bindBuffer(gl.ARRAY_BUFFER, cells);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    // The browser composites the transparent canvas from premultiplied colors.
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    return {
      resize(width, height, veil, _ratio, cards, cardY) {
        const count = columnCount(width);
        if (columns !== count) {
          columns = count;
          const positions = new Float32Array(columns * rows * 2);
          const halfSpan = (columns - 1) * 0.5;
          let index = 0;
          for (let row = 0; row < rows; row++) {
            const rowZ = row * spacing.z;
            for (let col = 0; col < columns; col++) {
              positions[index++] = (col - halfSpan) * spacing.x;
              positions[index++] = rowZ;
            }
          }
          gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
        }
        aspectFocal = (height / width) * camera.focal;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(u.uSize, width, height);
        gl.uniform4fv(u.uVeil, veil);
        gl.uniform4fv(u.uCards, cards);
        gl.uniform2f(u.uCardY, cardY[0], cardY[1]);
      },
      draw(time, shift, ratio, growth, hit, strength, scanner, wave, age) {
        const flight = time * 0.092 / spacing.z;
        const flightFloor = Math.floor(flight);
        const zOffset = horizon + (flight - flightFloor) * spacing.z;
        const reliefZOffset = -flightFloor * spacing.z;

        let scanSweep = 0;
        let scanAmp = 0;
        if (scanner) {
          const scanPhase = (time / 11) % 1;
          scanSweep = 1.32 + (horizon - 1.32) * scanPhase;
          scanAmp = smoothstep(0, 0.12, scanPhase) * (1 - smoothstep(0.83, 1, scanPhase));
        }

        let ringRadius = 0;
        let ringAmp = 0;
        if (age >= 0 && age < ringDuration) {
          const ringLife = smoothstep(0, 0.18, age) * (1 - smoothstep(2.2, ringDuration, age));
          ringRadius = 1.65 * age;
          ringAmp = ringLife * Math.exp(-0.82 * age);
        }

        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform4f(u.uFrame, zOffset, reliefZOffset, ratio, growth);
        gl.uniform4f(u.uCamera, shift, aspectFocal, scanSweep, scanAmp);
        gl.uniform3f(u.uPointer, hit.x.value, hit.z.value, strength);
        gl.uniform4f(u.uRing, wave.x, wave.z, ringRadius, ringAmp);
        gl.drawArrays(gl.POINTS, 0, columns * rows);
      },
      destroy() {
        gl.deleteBuffer(cells);
        gl.deleteProgram(program);
      },
    };
  }

  function staticRenderer() {
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    return {
      resize(width, height, veil, ratio) {
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = brand;
        const columns = columnCount(width);
        for (let row = 0; row < rows; row += 3) {
          const z = horizon + row * spacing.z - camera.z;
          for (let col = 0; col < columns; col += 3) {
            const x = (col - (columns - 1) / 2) * spacing.x;
            const h = relief(x, row * spacing.z);
            const y = h * 1.2 * heightScale - camera.y;
            const depth = -z * cosPitch - y * sinPitch;
            const px = width / 2 + x * camera.focal / depth * height / 2;
            const py = height / 2 - (y * cosPitch - z * sinPitch) * camera.focal / depth * height / 2;
            if (px < 0 || px > width || py < 0 || py > height) continue;
            const edge = Math.hypot(Math.max(veil[0] - px, px - veil[2], 0), Math.max(veil[1] - py, py - veil[3], 0));
            const contour = Math.abs((11 * h) % 1 - 0.5) < 0.13;
            const fade = Math.min(1, edge / textFadeDistance);
            const coverage = textFadeLimit + (1 - textFadeLimit) * fade * fade * (3 - 2 * fade);
            const alpha = (contour ? 0.57 : 0.29) * terrainOpacity * coverage
              * Math.min(1, row * spacing.z / 2.5) * Math.min(1, 3.4 / depth ** 1.3);
            if (alpha < 0.01) continue;
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.arc(px, py, Math.min(2.6, 0.55 + 1.9 / depth), 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      },
      draw() {},
      destroy() {},
    };
  }

  let live;
  let renderer;
  try {
    renderer = webGLRenderer();
    live = !!renderer;
  } catch {
    const replacement = canvas.cloneNode();
    canvas.replaceWith(replacement);
    canvas = replacement;
  }
  if (!live) renderer = staticRenderer();
  if (!renderer) return;

  const events = new AbortController();
  const on = { signal: events.signal };
  const hit = { x: { value: 0, velocity: 0 }, z: { value: -4, velocity: 0 } };
  const shift = { value: 0, velocity: 0 };
  const wave = { x: 0, z: 0 };
  const pointerPos = { x: 0, y: 0 };
  const introText = intro.querySelectorAll('h1, p, a');
  const stepCards = hero.querySelectorAll('.wk-e2e-step');
  const cardRects = new Float32Array(16);
  const cardY = [1e5, -1e5];
  const textRange = document.createRange();
  let waveStart = -Infinity;
  let lastInput = performance.now();
  let pointer = null;
  let frame = 0, previous = 0, time = 0, width = 0, height = 0, ratio = 1, strength = 0, reach = 0;
  let heroLeft = 0, heroTop = 0, rectDirty = true;
  let visible = true, paused = false, needsLayout = true;

  function updateHeroOrigin() {
    const bounds = hero.getBoundingClientRect();
    heroLeft = bounds.left;
    heroTop = bounds.top;
    rectDirty = false;
  }

  function ray(x, y, cameraX = shift.value) {
    const rayX = (x / width * 2 - 1) * width / height / camera.focal;
    const rayY = (1 - y / height * 2) / camera.focal;
    const down = sinPitch - rayY * cosPitch;
    if (down < 0.01) return null;
    const distance = camera.y / down;
    return { x: cameraX + rayX * distance, z: camera.z + (-cosPitch - rayY * sinPitch) * distance };
  }

  function follow(state, target, elapsed, immediate, omega) {
    if (immediate) {
      state.value = target;
      state.velocity = 0;
      return;
    }
    // Critically damped spring: immediate onset with smooth, zero-overshoot glide.
    const offset = state.value - target;
    const decay = Math.exp(-omega * elapsed);
    const slope = state.velocity + omega * offset;
    state.value = target + (offset + slope * elapsed) * decay;
    state.velocity = (state.velocity - omega * slope * elapsed) * decay;
  }

  function layout() {
    const bounds = hero.getBoundingClientRect();
    const text = intro.getBoundingClientRect();
    heroLeft = bounds.left;
    heroTop = bounds.top;
    rectDirty = false;
    width = bounds.width;
    height = bounds.height;
    if (!width || !height) return false;
    reach = columnCount(width) * spacing.x * 0.5;
    ratio = Math.min(devicePixelRatio || 1, 1.75, Math.sqrt(1750000 / (width * height)));
    const pixelWidth = Math.max(1, Math.floor(width * ratio));
    const pixelHeight = Math.max(1, Math.floor(height * ratio));
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    let contentRight = text.left;
    for (const node of introText) {
      textRange.selectNodeContents(node);
      contentRight = Math.max(contentRight, textRange.getBoundingClientRect().right);
    }
    const veil = [text.left - bounds.left - 9, text.top - bounds.top - 8,
      contentRight - bounds.left + 12, text.bottom - bounds.top + 8];
    cardRects.fill(-9999);
    cardY[0] = 1e5;
    cardY[1] = -1e5;
    const cardCount = Math.min(stepCards.length, 4);
    for (let i = 0; i < cardCount; i++) {
      const rect = stepCards[i].getBoundingClientRect();
      const top = rect.top - bounds.top;
      const bottom = rect.bottom - bounds.top;
      const base = i * 4;
      cardRects[base] = rect.left - bounds.left;
      cardRects[base + 1] = top;
      cardRects[base + 2] = rect.right - bounds.left;
      cardRects[base + 3] = bottom;
      if (top < cardY[0]) cardY[0] = top;
      if (bottom > cardY[1]) cardY[1] = bottom;
    }
    renderer.resize(width, height, veil, ratio, cardRects, cardY);
    needsLayout = false;
    return true;
  }

  function queue() {
    if (!frame && !paused && visible && !document.hidden && !forcedColors.matches) frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    frame = 0;
    if (paused) return;
    const immediate = reduced.matches;
    const moving = live && !immediate;
    if (!needsLayout && moving && previous && now - previous < 29) {
      queue();
      return;
    }
    if (needsLayout && !layout()) return;
    const delta = previous ? Math.min((now - previous) / 1000, 0.075) : 0.033;
    previous = now;
    if (moving) time += delta;
    const idle = moving && now - lastInput > 4500;
    const sweep = idle ? { x: width * (0.66 + 0.19 * Math.sin(time * 0.26)),
      y: height * (0.42 + 0.13 * Math.sin(time * 0.31)) } : pointer;
    const drift = !immediate && sweep ? (sweep.x / width - 0.5) * 0.48 : 0;
    follow(shift, drift, delta, immediate, shiftOmega);
    const target = sweep ? ray(sweep.x, sweep.y, drift) : null;
    const power = target ? (idle ? 0.68 : 1) : 0;
    strength += (power - strength) * (immediate ? 1 : 1 - Math.exp(-4.2 * delta));
    if (target) {
      // Rays at the horizon can hit far past the visible rows.
      target.x = Math.max(-reach, Math.min(reach, target.x));
      target.z = Math.max(horizon, Math.min(horizon + rows * spacing.z, target.z));
      follow(hit.x, target.x, delta, immediate, hitOmega);
      follow(hit.z, target.z, delta, immediate, hitOmega);
    }
    const age = (now - waveStart) / 1000;
    renderer.draw(time, shift.value, ratio, moving ? Math.min(1.18, time * 0.5) : 1.18,
      hit, strength, moving ? 1 : 0, wave, age < ringDuration ? age : -1);
    if (moving || age < ringDuration || Math.abs(power - strength) > 0.01
      || Math.abs(drift - shift.value) > 0.005 || Math.abs(shift.velocity) > 0.01
      || (target && (Math.hypot(target.x - hit.x.value, target.z - hit.z.value) > 0.03
        || Math.hypot(hit.x.velocity, hit.z.velocity) > 0.05))) queue();
    else previous = 0;
  }

  function refresh() {
    needsLayout = true;
    rectDirty = true;
    queue();
  }

  function sync() {
    pause.hidden = !live || reduced.matches || forcedColors.matches;
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    queue();
  }

  if (live) hero.dataset.terrain = 'live';

  window.addEventListener('scroll', () => { rectDirty = true; }, { passive: true, signal: events.signal });
  hero.addEventListener('pointermove', event => {
    if (!live || paused || (event.pointerType !== 'mouse' && event.pointerType !== 'pen')) return;
    if (rectDirty) updateHeroOrigin();
    lastInput = performance.now();
    pointerPos.x = event.clientX - heroLeft;
    pointerPos.y = event.clientY - heroTop;
    pointer = pointerPos;
    queue();
  }, { passive: true, signal: events.signal });
  hero.addEventListener('pointerleave', () => {
    if (!live || paused) return;
    pointer = null;
    queue();
  }, on);
  hero.addEventListener('click', event => {
    if (!live || paused || !width || event.target.closest('a, button, .wk-hero__intro, .wk-e2e-step')) return;
    if (rectDirty) updateHeroOrigin();
    const target = ray(event.clientX - heroLeft, event.clientY - heroTop);
    if (!target) return;
    Object.assign(wave, target);
    waveStart = lastInput = performance.now();
    queue();
  }, on);

  pause.addEventListener('click', () => {
    paused = !paused;
    hero.toggleAttribute('data-paused', paused);
    if (paused) {
      hero.removeAttribute('data-enter');
      pointer = null;
      waveStart = -Infinity;
    }
    lastInput = performance.now();
    pause.setAttribute('aria-pressed', String(paused));
    sync();
  }, on);
  reduced.addEventListener('change', () => {
    if (reduced.matches) time = 0;
    sync();
  }, on);
  forcedColors.addEventListener('change', sync, on);
  document.addEventListener('visibilitychange', sync, on);
  canvas.addEventListener('webglcontextlost', () => {
    const replacement = canvas.cloneNode();
    canvas.replaceWith(replacement);
    canvas = replacement;
    live = false;
    delete hero.dataset.terrain;
    renderer = staticRenderer();
    refresh();
    sync();
  }, on);

  const sizeObserver = new ResizeObserver(refresh);
  sizeObserver.observe(hero);
  sizeObserver.observe(intro);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  visibilityObserver.observe(hero);
  document.fonts?.ready.then(() => { if (!events.signal.aborted) refresh(); });
  window.addEventListener('pagehide', event => {
    if (event.persisted) return;
    events.abort();
    sizeObserver.disconnect();
    visibilityObserver.disconnect();
    cancelAnimationFrame(frame);
    renderer.destroy();
  }, on);
  sync();
})();
