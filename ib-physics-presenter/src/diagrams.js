/**
 * Reusable Interactive & Annotated SVG Physics Diagrams
 * Works 100% offline and CSP-safe inside Antigravity artifacts and browsers.
 */
(function (global) {
  const esc = (s) => (global.PhysicsMath ? global.PhysicsMath.escapeHtml(s) : String(s));

  function mountParallaxInteractive(container, config) {
    const state = {
      distancePc: (config && config.initialDistancePc) || 10,
      month: 'both', // 'jan' | 'jul' | 'both'
    };

    container.innerHTML = `
      <div class="diagram-card parallax-sim">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE SIMULATOR</span>
            <h4 class="diagram-title">${esc((config && config.title) || 'Stellar Parallax & the Six-Month Shift (2p)')}</h4>
          </div>
          <div class="sim-mode-pills" role="group" aria-label="Observation month">
            <button type="button" class="pill-btn" data-month="jan">January</button>
            <button type="button" class="pill-btn active" data-month="both">Jan + Jul (2p)</button>
            <button type="button" class="pill-btn" data-month="jul">July</button>
          </div>
        </div>

        <div class="sim-svg-wrap">
          <svg viewBox="0 0 640 310" class="physics-svg" role="img" aria-label="Interactive stellar parallax diagram"></svg>
        </div>

        <div class="sim-controls">
          <div class="sim-slider-row">
            <label for="parallax-dist-slider">
              Distance to near star <strong class="sim-dist-label">10.0 pc</strong>
            </label>
            <div class="sim-presets">
              <button type="button" class="preset-chip" data-pc="1.3">Proxima (1.3 pc)</button>
              <button type="button" class="preset-chip" data-pc="7.6">Vega (7.6 pc)</button>
              <button type="button" class="preset-chip" data-pc="22.2">Star T (22.2 pc)</button>
              <button type="button" class="preset-chip" data-pc="100">Ground Limit (100 pc)</button>
            </div>
          </div>
          <input id="parallax-dist-slider" type="range" min="1.3" max="125" step="0.1" value="${state.distancePc}" class="sim-range" />

          <div class="sim-readout-grid">
            <div class="readout-box">
              <span class="readout-label">Parallax angle p = 1/d</span>
              <span class="readout-val" data-field="p">0.100"</span>
            </div>
            <div class="readout-box accent">
              <span class="readout-label">6-month total shift 2p</span>
              <span class="readout-val" data-field="twoP">0.200"</span>
            </div>
            <div class="readout-box">
              <span class="readout-label">Distance in light years</span>
              <span class="readout-val" data-field="ly">32.6 ly</span>
            </div>
            <div class="readout-box">
              <span class="readout-label">Ground telescope (≥ 0.01")</span>
              <span class="readout-val" data-field="detect">Measurable</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const svg = container.querySelector('svg');
    const slider = container.querySelector('#parallax-dist-slider');
    const distLabel = container.querySelector('.sim-dist-label');
    const fP = container.querySelector('[data-field="p"]');
    const f2P = container.querySelector('[data-field="twoP"]');
    const fLy = container.querySelector('[data-field="ly"]');
    const fDetect = container.querySelector('[data-field="detect"]');

    function draw() {
      const d = state.distancePc;
      const p = 1 / d;
      const twoP = 2 * p;
      const ly = d * 3.26;
      const groundOk = p >= 0.01;

      distLabel.textContent = `${d.toFixed(1)} pc`;
      fP.textContent = `${p >= 0.1 ? p.toFixed(3) : p.toFixed(4)}"`;
      f2P.textContent = `${twoP >= 0.1 ? twoP.toFixed(3) : twoP.toFixed(4)}"`;
      fLy.textContent = `${ly.toFixed(1)} ly`;
      fDetect.textContent = groundOk ? '✓ Measurable' : '✗ Too small (Needs Gaia)';
      fDetect.className = `readout-val ${groundOk ? 'status-ok' : 'status-warn'}`;

      // Map distance (1.3..125 pc) nonlinearly to star Y coordinate (closer star = lower Y = wider angle)
      const norm = (Math.log10(d) - Math.log10(1.3)) / (Math.log10(125) - Math.log10(1.3));
      const starY = 188 - norm * 96; // 188 (very close) -> 92 (very far)
      const starX = 320;
      const sunX = 320, sunY = 258;
      const earthJanX = 200, earthJulX = 440, earthY = 258;
      const bgY = 36;

      // Project sightlines from Earth Jan and Earth Jul through star up to bgY
      const projJanX = earthJanX + ((starX - earthJanX) * (bgY - earthY)) / (starY - earthY);
      const projJulX = earthJulX + ((starX - earthJulX) * (bgY - earthY)) / (starY - earthY);

      const showJan = state.month === 'jan' || state.month === 'both';
      const showJul = state.month === 'jul' || state.month === 'both';

      // Background stars
      const bgStars = [65, 118, 175, 232, 286, 355, 412, 468, 525, 578];
      const bgStarsSvg = bgStars
        .map((x, idx) => `<circle cx="${x}" cy="${24 + (idx % 3) * 8}" r="${idx % 2 ? 2.2 : 1.6}" class="svg-bg-star"/>`)
        .join('');

      // Apparent projection markers on background sky
      const janApparent = showJan
        ? `<circle cx="${projJanX.toFixed(1)}" cy="${bgY}" r="5" fill="#3b82f6" opacity="0.9"/>
           <text x="${projJanX.toFixed(1)}" y="${bgY - 10}" text-anchor="middle" class="svg-label-jan">Jan position</text>`
        : '';
      const julApparent = showJul
        ? `<circle cx="${projJulX.toFixed(1)}" cy="${bgY}" r="5" fill="#f97316" opacity="0.9"/>
           <text x="${projJulX.toFixed(1)}" y="${bgY - 10}" text-anchor="middle" class="svg-label-jul">Jul position</text>`
        : '';

      const shiftBracket =
        showJan && showJul
          ? `<line x1="${projJulX.toFixed(1)}" y1="${bgY + 11}" x2="${projJanX.toFixed(1)}" y2="${bgY + 11}" stroke="#a855f7" stroke-width="2" stroke-dasharray="4 3"/>
             <text x="320" y="${bgY + 25}" text-anchor="middle" class="svg-label-purple">Total 6-month shift = 2p</text>`
          : '';

      const arcRadius = 32;
      const angleRad = Math.atan2(earthJulX - starX, sunY - starY);
      const arcX1 = starX;
      const arcY1 = starY + arcRadius;
      const arcX2 = starX + arcRadius * Math.sin(angleRad);
      const arcY2 = starY + arcRadius * Math.cos(angleRad);

      svg.innerHTML = `
        <rect x="0" y="0" width="640" height="310" rx="12" class="svg-sky-bg"/>
        <text x="16" y="20" class="svg-note">not to scale</text>
        <text x="624" y="20" text-anchor="end" class="svg-note">distant background stars</text>
        ${bgStarsSvg}
        <line x1="28" y1="${bgY}" x2="612" y2="${bgY}" class="svg-horizon-line"/>

        <!-- Sightlines -->
        ${showJan ? `<line x1="${earthJanX}" y1="${earthY}" x2="${projJanX.toFixed(1)}" y2="${bgY}" stroke="#3b82f6" stroke-width="2.2"/>` : ''}
        ${showJul ? `<line x1="${earthJulX}" y1="${earthY}" x2="${projJulX.toFixed(1)}" y2="${bgY}" stroke="#f97316" stroke-width="2.2"/>` : ''}

        <!-- Sun-Star baseline -->
        <line x1="${sunX}" y1="${sunY}" x2="${starX}" y2="${starY}" class="svg-dashed-axis"/>

        <!-- Parallax angle p arc -->
        ${showJul ? `<path d="M ${arcX1} ${arcY1} A ${arcRadius} ${arcRadius} 0 0 0 ${arcX2.toFixed(1)} ${arcY2.toFixed(1)}" fill="none" stroke="#10b981" stroke-width="2.2"/>
          <text x="${(starX + 18).toFixed(1)}" y="${(starY + 46).toFixed(1)}" class="svg-label-p">p</text>` : ''}

        ${janApparent}
        ${julApparent}
        ${shiftBracket}

        <!-- Orbit ellipse -->
        <ellipse cx="${sunX}" cy="${sunY}" rx="120" ry="22" fill="none" class="svg-orbit"/>
        <line x1="${sunX}" y1="${sunY}" x2="${earthJulX}" y2="${earthY}" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="${(sunX + earthJulX) / 2}" y="${sunY - 6}" text-anchor="middle" class="svg-label-unit">1 AU</text>

        <!-- 2 AU baseline -->
        <line x1="${earthJanX}" y1="294" x2="${earthJulX}" y2="294" stroke="#64748b" stroke-width="1.5"/>
        <line x1="${earthJanX}" y1="288" x2="${earthJanX}" y2="300" stroke="#64748b" stroke-width="1.5"/>
        <line x1="${earthJulX}" y1="288" x2="${earthJulX}" y2="300" stroke="#64748b" stroke-width="1.5"/>
        <text x="320" y="299" text-anchor="middle" class="svg-label-unit-bg">2 AU</text>

        <!-- Sun -->
        <circle cx="${sunX}" cy="${sunY}" r="13" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
        <text x="${sunX}" y="${sunY + 28}" text-anchor="middle" class="svg-body-label">Sun</text>

        <!-- Earth Jan & Jul -->
        <circle cx="${earthJanX}" cy="${earthY}" r="8" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2" opacity="${showJan ? 1 : 0.35}"/>
        <text x="${earthJanX - 14}" y="${earthY + 4}" text-anchor="end" class="svg-label-jan">Earth (Jan)</text>

        <circle cx="${earthJulX}" cy="${earthY}" r="8" fill="#f97316" stroke="#c2410c" stroke-width="2" opacity="${showJul ? 1 : 0.35}"/>
        <text x="${earthJulX + 14}" y="${earthY + 4}" text-anchor="start" class="svg-label-jul">Earth (Jul)</text>

        <!-- Nearby Star -->
        <polygon points="${starX},${starY - 10} ${starX + 3},${starY - 3} ${starX + 10},${starY - 3} ${starX + 4.5},${starY + 2} ${starX + 6.5},${starY + 9} ${starX},${starY + 5} ${starX - 6.5},${starY + 9} ${starX - 4.5},${starY + 2} ${starX - 10},${starY - 3} ${starX - 3},${starY - 3}" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>
        <text x="${starX + 14}" y="${starY + 4}" class="svg-star-label">Near Star</text>
      `;
    }

    slider.addEventListener('input', () => {
      state.distancePc = parseFloat(slider.value);
      draw();
    });

    container.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.month = btn.dataset.month;
        draw();
      });
    });

    container.querySelectorAll('.preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const pc = parseFloat(chip.dataset.pc);
        state.distancePc = pc;
        slider.value = pc;
        draw();
      });
    });

    draw();
  }

  function mountAngleReference(container, config) {
    const leftAngle = (config && config.leftAngle) || '0.012"';
    const rightAngle = (config && config.rightAngle) || '0.034"';
    const starName = (config && config.starName) || 'Star W';

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">FIGURE FROM PDF</span>
            <h4 class="diagram-title">${esc((config && config.title) || `Directions to ${starName} vs. Distant Reference Star`)}</h4>
          </div>
        </div>
        <div class="sim-svg-wrap">
          <svg viewBox="0 0 560 270" class="physics-svg" role="img" aria-label="Asymmetric parallax diagram for ${esc(starName)}">
            <rect x="0" y="0" width="560" height="270" rx="12" class="svg-sky-bg"/>
            <text x="16" y="22" class="svg-note">not to scale</text>
            <text x="280" y="26" text-anchor="middle" class="svg-body-label">to a distant reference star (parallel rays)</text>

            <!-- Parallel reference arrows -->
            <line x1="170" y1="216" x2="170" y2="42" stroke="#64748b" stroke-width="2"/>
            <polygon points="170,36 165,48 175,48" fill="#64748b"/>

            <line x1="390" y1="216" x2="390" y2="42" stroke="#64748b" stroke-width="2"/>
            <polygon points="390,36 385,48 395,48" fill="#64748b"/>

            <!-- Lines to Star W (shifted slightly left of center to show asymmetric angles) -->
            <line x1="170" y1="216" x2="225" y2="62" stroke="#f97316" stroke-width="2.4"/>
            <line x1="390" y1="216" x2="225" y2="62" stroke="#3b82f6" stroke-width="2.4"/>

            <!-- Angle arcs -->
            <path d="M 170 158 A 58 58 0 0 1 190 161" fill="none" stroke="#f97316" stroke-width="2"/>
            <text x="148" y="138" text-anchor="end" class="svg-label-jul">${esc(leftAngle)}</text>
            <text x="148" y="153" text-anchor="end" class="svg-note">(right of ref)</text>

            <path d="M 390 150 A 66 66 0 0 0 342 171" fill="none" stroke="#3b82f6" stroke-width="2"/>
            <text x="412" y="138" text-anchor="start" class="svg-label-jan">${esc(rightAngle)}</text>
            <text x="412" y="153" text-anchor="start" class="svg-note">(left of ref)</text>

            <!-- Baseline -->
            <line x1="170" y1="216" x2="390" y2="216" class="svg-dashed-axis"/>
            <circle cx="280" cy="216" r="13" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
            <text x="280" y="247" text-anchor="middle" class="svg-body-label">Sun</text>

            <circle cx="170" cy="216" r="8" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
            <text x="170" y="243" text-anchor="middle" class="svg-label-jul">Earth in July</text>

            <circle cx="390" cy="216" r="8" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
            <text x="390" y="243" text-anchor="middle" class="svg-label-jan">Earth in January</text>

            <!-- Star W -->
            <polygon points="225,52 228,59 235,59 229.5,64 231.5,71 225,67 218.5,71 220.5,64 215,59 222,59" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>
            <text x="242" y="66" class="svg-star-label">${esc(starName)}</text>
          </svg>
        </div>
      </div>
    `;
  }

  function mountNumberLineShift(container, config) {
    const leftVal = (config && config.leftVal) || -0.029;
    const rightVal = (config && config.rightVal) || 0.047;
    const leftLabel = (config && config.leftLabel) || 'Pair in January';
    const rightLabel = (config && config.rightLabel) || 'Pair in July';

    // Map -0.04 .. +0.06 to x = 70 .. 510
    const mapX = (v) => 70 + ((v - -0.04) / 0.1) * 440;
    const xJan = mapX(leftVal);
    const xJul = mapX(rightVal);
    const xZero = mapX(0);

    const ticks = [-0.04, -0.02, 0, 0.02, 0.04, 0.06];
    const ticksSvg = ticks
      .map((t) => {
        const x = mapX(t);
        const lbl = t === 0 ? '0' : t > 0 ? `+${t.toFixed(2)}` : t.toFixed(2);
        return `
          <line x1="${x}" y1="126" x2="${x}" y2="142" stroke="#64748b" stroke-width="2"/>
          <text x="${x}" y="160" text-anchor="middle" class="svg-body-label">${lbl}</text>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">FIGURE 4 · ANGULAR SCALE</span>
            <h4 class="diagram-title">${esc((config && config.title) || 'Apparent Position of Binary Pair P & Q Against Distant Star')}</h4>
          </div>
        </div>
        <div class="sim-svg-wrap">
          <svg viewBox="0 0 580 195" class="physics-svg" role="img" aria-label="Angular shift number line">
            <rect x="0" y="0" width="580" height="195" rx="12" class="svg-sky-bg"/>

            <!-- Distant reference star at 0 -->
            <text x="${xZero}" y="26" text-anchor="middle" class="svg-body-label">distant reference star</text>
            <polygon points="${xZero},36 ${xZero + 3},43 ${xZero + 10},43 ${xZero + 4.5},48 ${xZero + 6.5},55 ${xZero},51 ${xZero - 6.5},55 ${xZero - 4.5},48 ${xZero - 10},43 ${xZero - 3},43" fill="#fbbf24" stroke="#b45309" stroke-width="1.4"/>
            <line x1="${xZero}" y1="58" x2="${xZero}" y2="134" class="svg-dashed-axis"/>

            <!-- Axis -->
            <line x1="70" y1="134" x2="510" y2="134" stroke="#64748b" stroke-width="2.5"/>
            ${ticksSvg}

            <!-- January point -->
            <line x1="${xJan}" y1="92" x2="${xJan}" y2="134" stroke="#3b82f6" stroke-width="2"/>
            <circle cx="${xJan}" cy="134" r="6.5" fill="#3b82f6"/>
            <text x="${xJan}" y="72" text-anchor="middle" class="svg-label-jan">${esc(leftLabel)}</text>
            <text x="${xJan}" y="87" text-anchor="middle" class="svg-label-jan">${leftVal.toFixed(3)}"</text>

            <!-- July point -->
            <line x1="${xJul}" y1="92" x2="${xJul}" y2="134" stroke="#f97316" stroke-width="2"/>
            <circle cx="${xJul}" cy="134" r="6.5" fill="#f97316"/>
            <text x="${xJul}" y="72" text-anchor="middle" class="svg-label-jul">${esc(rightLabel)}</text>
            <text x="${xJul}" y="87" text-anchor="middle" class="svg-label-jul">+${rightVal.toFixed(3)}"</text>

            <text x="290" y="183" text-anchor="middle" class="svg-note">angle / arc-seconds</text>
          </svg>
        </div>
      </div>
    `;
  }

  function mountHRDiagram(container, config) {
    const stars = (config && config.stars) || [
      { name: 'Sun', T: 5800, L: 1, region: 'Main Sequence', color: '#facc15', note: 'Reference: 1 L☉, 5800 K, 1 R☉' },
      { name: 'Star T', T: 6900, L: 6.8, region: 'Main Sequence', color: '#38bdf8', note: 'Hotter & slightly larger (1.8 R☉)' },
      { name: 'Vega', T: 9600, L: 54, region: 'Main Sequence', color: '#60a5fa', note: 'Main sequence, ~3 M☉' },
      { name: 'β Ori (Rigel)', T: 11000, L: 40000, region: 'Blue Supergiant', color: '#818cf8', note: '21× Vega radius at similar T' },
      { name: 'Star K', T: 4400, L: 25, region: 'Red Giant', color: '#f97316', note: 'Cooler (4400 K) yet luminous → large R' },
      { name: 'Star Q', T: 11600, L: 0.0024, region: 'White Dwarf', color: '#e2e8f0', note: 'Hot, tiny radius, very dim' }
    ];

    // Map log10(T) reversed: 25000 K (left, x=80) -> 2800 K (right, x=540)
    const mapT = (T) => {
      const hi = Math.log10(25000);
      const lo = Math.log10(2800);
      return 80 + ((hi - Math.log10(T)) / (hi - lo)) * 460;
    };
    // Map log10(L): 10^6 (top, y=36) -> 10^-4 (bottom, y=246)
    const mapL = (L) => {
      const hi = 6;
      const lo = -4;
      return 36 + ((hi - Math.log10(L)) / (hi - lo)) * 210;
    };

    const pointsSvg = stars
      .map((st, idx) => {
        const x = mapT(st.T).toFixed(1);
        const y = mapL(st.L).toFixed(1);
        return `
          <g class="hr-star-node" data-idx="${idx}" style="cursor:pointer;">
            <circle cx="${x}" cy="${y}" r="11" fill="${st.color}" opacity="0.22"/>
            <circle cx="${x}" cy="${y}" r="5.5" fill="${st.color}" stroke="#0f172a" stroke-width="1.5"/>
            <text x="${Number(x) + 9}" y="${Number(y) + 4}" class="svg-star-label">${esc(st.name)}</text>
          </g>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE HR DIAGRAM</span>
            <h4 class="diagram-title">${esc((config && config.title) || 'Where This Lesson’s Stars Sit on the HR Diagram')}</h4>
          </div>
          <span class="diagram-hint">Click any star to inspect L, T & region</span>
        </div>
        <div class="sim-svg-wrap">
          <svg viewBox="0 0 600 290" class="physics-svg" role="img" aria-label="Hertzsprung-Russell diagram">
            <rect x="0" y="0" width="600" height="290" rx="12" class="svg-sky-bg"/>

            <!-- Region bands -->
            <path d="M 92 48 C 190 100, 310 155, 515 230 L 490 242 C 290 172, 175 118, 82 68 Z" fill="#38bdf8" opacity="0.14"/>
            <text x="270" y="168" transform="rotate(24 270 168)" class="svg-region-lbl">Main Sequence</text>

            <ellipse cx="445" cy="112" rx="76" ry="30" fill="#f97316" opacity="0.16"/>
            <text x="445" y="116" text-anchor="middle" class="svg-region-lbl">Red Giants</text>

            <ellipse cx="320" cy="54" rx="180" ry="20" fill="#a855f7" opacity="0.15"/>
            <text x="320" y="58" text-anchor="middle" class="svg-region-lbl">Supergiants</text>

            <ellipse cx="195" cy="222" rx="78" ry="20" fill="#94a3b8" opacity="0.2"/>
            <text x="195" y="226" text-anchor="middle" class="svg-region-lbl">White Dwarfs</text>

            <!-- Axes -->
            <line x1="72" y1="26" x2="72" y2="252" stroke="#64748b" stroke-width="2"/>
            <line x1="72" y1="252" x2="556" y2="252" stroke="#64748b" stroke-width="2"/>

            <!-- Axis labels -->
            <text x="314" y="278" text-anchor="middle" class="svg-body-label">← Hotter · Surface Temperature T / K · Cooler →</text>
            <text x="22" y="142" text-anchor="middle" transform="rotate(-90 22 142)" class="svg-body-label">Luminosity (L / L☉)</text>

            <!-- Ticks -->
            <text x="${mapT(20000).toFixed(0)}" y="266" text-anchor="middle" class="svg-note">20 000</text>
            <text x="${mapT(10000).toFixed(0)}" y="266" text-anchor="middle" class="svg-note">10 000</text>
            <text x="${mapT(5800).toFixed(0)}" y="266" text-anchor="middle" class="svg-note">5800</text>
            <text x="${mapT(3000).toFixed(0)}" y="266" text-anchor="middle" class="svg-note">3000</text>

            <text x="64" y="${mapL(1e4).toFixed(0)}" text-anchor="end" class="svg-note">10⁴</text>
            <text x="64" y="${mapL(1).toFixed(0)}" text-anchor="end" class="svg-note">1</text>
            <text x="64" y="${mapL(1e-3).toFixed(0)}" text-anchor="end" class="svg-note">10⁻³</text>

            ${pointsSvg}
          </svg>
        </div>
        <div class="hr-inspector" data-inspector>
          Click a star above to see how its temperature and luminosity determine its radius and HR region.
        </div>
      </div>
    `;

    const inspector = container.querySelector('[data-inspector]');
    container.querySelectorAll('.hr-star-node').forEach((node) => {
      node.addEventListener('click', () => {
        const st = stars[Number(node.dataset.idx)];
        inspector.innerHTML = `<strong>${esc(st.name)}</strong> (${esc(st.region)}) — T = ${st.T.toLocaleString()} K, L = ${st.L} L☉. ${esc(st.note)}`;
      });
    });
  }

  function mount(container, spec) {
    if (!spec || !spec.type) return;
    switch (spec.type) {
      case 'parallax-interactive':
        mountParallaxInteractive(container, spec);
        break;
      case 'angle-reference':
        mountAngleReference(container, spec);
        break;
      case 'number-line-shift':
        mountNumberLineShift(container, spec);
        break;
      case 'hr-diagram':
        mountHRDiagram(container, spec);
        break;
      case 'generic-svg':
        container.innerHTML = `
          <div class="diagram-card">
            ${spec.title ? `<div class="diagram-header"><h4 class="diagram-title">${esc(spec.title)}</h4></div>` : ''}
            <div class="sim-svg-wrap">${spec.svg || ''}</div>
          </div>`;
        break;
      default:
        break;
    }
  }

  global.PhysicsDiagrams = { mount };
})(window);
