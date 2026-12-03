/**
 * Reusable Interactive & Annotated SVG Chemistry Diagrams
 * Zero external dependencies. Supports Light & Dark themes via CSS variables.
 */
(function (global) {
  const esc = (s) => (global.PhysicsMath ? global.PhysicsMath.escapeHtml(s) : String(s));

  function formatSci(val, sig = 3) {
    if (!isFinite(val) || val === 0) return '0';
    const abs = Math.abs(val);
    if (abs >= 0.01 && abs < 1000) return val.toPrecision(sig);
    const exp = Math.floor(Math.log10(abs));
    const mant = val / Math.pow(10, exp);
    return `${mant.toFixed(sig - 1)} × 10^${exp}`;
  }

  function formatSciHtml(val, sig = 3) {
    if (!isFinite(val) || val === 0) return '0';
    const abs = Math.abs(val);
    if (abs >= 0.01 && abs < 1000) return Number(val.toPrecision(sig)).toString();
    const exp = Math.floor(Math.log10(abs));
    const mant = val / Math.pow(10, exp);
    return `${mant.toFixed(sig - 1)} × 10<sup>${exp}</sup>`;
  }

  // ---------------------------------------------------------------------------
  // 1. Interactive Arrhenius & Maxwell-Boltzmann Explorer
  // ---------------------------------------------------------------------------
  function mountArrheniusExplorer(container, spec) {
    const R = 8.31;
    let T = spec.initialT || 298;
    let Ea = spec.initialEa || 75; // kJ/mol
    let A = spec.initialA || 4.98e10;
    let molLabel = 'Medium (Example 1)';

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE SIMULATOR · MAXWELL–BOLTZMANN & ARRHENIUS</span>
            <h4 class="diagram-title">${esc(spec.title || 'How Temperature, Activation Energy & A Control k')}</h4>
          </div>
          <div class="sim-presets" data-presets>
            <button type="button" class="preset-chip" data-preset="ex1">Example 1 (298 K, 75 kJ)</button>
            <button type="button" class="preset-chip" data-preset="plus10">+10 K (308 K)</button>
            <button type="button" class="preset-chip" data-preset="cat">Catalyst (−15 kJ)</button>
          </div>
        </div>

        <div class="sim-svg-wrap" data-svg-wrap></div>

        <div class="sim-controls">
          <div class="sim-slider-row">
            <label for="arr-t-slider"><strong>Temperature, <em>T</em>:</strong> <span data-t-lbl>${T} K</span></label>
            <span class="diagram-hint">Drag to shift & flatten the Maxwell–Boltzmann curve</span>
          </div>
          <input id="arr-t-slider" type="range" class="sim-range" min="250" max="450" step="2" value="${T}" data-slider="T" />

          <div class="sim-slider-row" style="margin-top:10px;">
            <label for="arr-ea-slider"><strong>Activation Energy, <em>E</em><sub>a</sub>:</strong> <span data-ea-lbl>${Ea} kJ mol⁻¹</span></label>
            <span class="diagram-hint">Lower <em>E</em><sub>a</sub> (e.g. catalyst) moves the barrier left</span>
          </div>
          <input id="arr-ea-slider" type="range" class="sim-range" min="30" max="115" step="1" value="${Ea}" data-slider="Ea" />

          <div class="sim-slider-row" style="margin-top:10px;">
            <span><strong>Collision Geometry (<em>A</em>):</strong></span>
            <div class="sim-mode-pills" data-mol-pills>
              <button type="button" class="pill-btn" data-a="1e12" data-lbl="Simple atoms (H + H)">Simple Atoms</button>
              <button type="button" class="pill-btn active" data-a="4.98e10" data-lbl="Medium (Example 1)">Medium (Ex 1)</button>
              <button type="button" class="pill-btn" data-a="5e7" data-lbl="Large organic">Large Organic</button>
            </div>
          </div>

          <div class="sim-readout-grid" data-readouts></div>
        </div>
      </div>
    `;

    const svgWrap = container.querySelector('[data-svg-wrap]');
    const readouts = container.querySelector('[data-readouts]');
    const tSlider = container.querySelector('[data-slider="T"]');
    const eaSlider = container.querySelector('[data-slider="Ea"]');
    const tLbl = container.querySelector('[data-t-lbl]');
    const eaLbl = container.querySelector('[data-ea-lbl]');

    function mbCurvePoints(tempK, xMin, xMax, yBase, yScale) {
      // Visual kinetic energy curve scaled so Ea sits meaningfully in the tail:
      // Use scaled energy u = E / (k_eff * T) where peak shifts linearly with T
      const pts = [];
      const steps = 120;
      const eMax = 125; // kJ/mol axis max
      // Peak energy ~ 18 kJ/mol at 298 K (exaggerated relative to RT = 2.48 kJ/mol so the tail at Ea is clearly visible to students!)
      const scaleT = (tempK / 298) * 20;
      for (let i = 0; i <= steps; i++) {
        const E = (i / steps) * eMax;
        const u = E / scaleT;
        // 2D-like Maxwell-Boltzmann shape normalized by area ~ 1/scaleT
        const pdf = (2.15 / scaleT) * Math.sqrt(Math.max(0, u)) * Math.exp(-u);
        const px = xMin + (E / eMax) * (xMax - xMin);
        const py = yBase - pdf * yScale;
        pts.push({ E, px, py });
      }
      return pts;
    }

    function render() {
      tLbl.textContent = `${T} K (${(T - 273).toFixed(0)} °C)`;
      eaLbl.textContent = `${Ea.toFixed(1)} kJ mol⁻¹`;

      const expArg = (Ea * 1000) / (R * T);
      const frac = Math.exp(-expArg);
      const kVal = A * frac;

      const W = 640;
      const H = 250;
      const xMin = 58;
      const xMax = 612;
      const yBase = 208;
      const yScale = 3650;
      const eMax = 125;

      const refPts = mbCurvePoints(298, xMin, xMax, yBase, yScale);
      const curPts = mbCurvePoints(T, xMin, xMax, yBase, yScale);

      const toPath = (pts) =>
        pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ');

      // Shaded tail for E >= Ea
      const eaX = xMin + (Ea / eMax) * (xMax - xMin);
      const tailPts = curPts.filter((p) => p.E >= Ea);
      // Interpolate exact point at Ea
      const scaleT = (T / 298) * 20;
      const uEa = Ea / scaleT;
      const pdfEa = (2.15 / scaleT) * Math.sqrt(Math.max(0, uEa)) * Math.exp(-uEa);
      const eaY = yBase - pdfEa * yScale;

      let tailPath = `M${eaX.toFixed(1)},${yBase} L${eaX.toFixed(1)},${eaY.toFixed(1)} `;
      tailPath += tailPts.map((p) => `L${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ');
      tailPath += ` L${xMax},${yBase} Z`;

      const showRef = Math.abs(T - 298) >= 4;

      svgWrap.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" class="physics-svg" role="img" aria-label="Maxwell-Boltzmann distribution and Arrhenius fraction">
          <rect x="0" y="0" width="${W}" height="${H}" class="svg-sky-bg" />

          <!-- Grid lines -->
          <line x1="${xMin}" y1="${yBase}" x2="${xMax}" y2="${yBase}" stroke="var(--svg-ink)" stroke-width="1.6" />
          <line x1="${xMin}" y1="24" x2="${xMin}" y2="${yBase}" stroke="var(--svg-ink)" stroke-width="1.6" />

          ${showRef ? `<path d="${toPath(refPts)}" fill="none" stroke="var(--svg-muted)" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.65" />` : ''}

          <!-- Shaded reactive area (E >= Ea) -->
          <path d="${tailPath}" fill="rgba(16, 185, 129, 0.34)" />

          <!-- Main curve -->
          <path d="${toPath(curPts)}" fill="none" stroke="#2563eb" stroke-width="2.6" />

          <!-- Ea vertical threshold -->
          <line x1="${eaX.toFixed(1)}" y1="28" x2="${eaX.toFixed(1)}" y2="${yBase}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4" />
          <rect x="${Math.min(eaX - 42, xMax - 95).toFixed(1)}" y="14" width="88" height="22" rx="6" fill="var(--danger-bg)" stroke="var(--danger)" stroke-width="1" />
          <text x="${(Math.min(eaX - 42, xMax - 95) + 44).toFixed(1)}" y="29" text-anchor="middle" fill="var(--danger)" font-size="11.5" font-weight="800">Eₐ = ${Ea} kJ/mol</text>

          <!-- Shaded label -->
          <text x="${Math.min(eaX + 10, xMax - 125).toFixed(1)}" y="${Math.max(eaY - 12, 62).toFixed(1)}" fill="var(--hl)" font-size="11.5" font-weight="800">Area ∝ e^(−Eₐ/RT)</text>
          <text x="${Math.min(eaX + 10, xMax - 125).toFixed(1)}" y="${Math.max(eaY + 2, 76).toFixed(1)}" fill="var(--svg-muted)" font-size="10.5">Collisions with E ≥ Eₐ</text>

          ${showRef ? `<text x="${xMin + 12}" y="42" class="svg-note">Dashed: T = 298 K reference</text>` : ''}

          <!-- Axis labels -->
          <text x="${(xMin + xMax) / 2}" y="236" text-anchor="middle" class="svg-body-label">Collision Kinetic Energy, E (illustrative scale)</text>
          <text x="20" y="118" text-anchor="middle" transform="rotate(-90 20 118)" class="svg-body-label">Number of Collisions</text>
        </svg>
      `;

      const oneInN = frac > 0 ? 1 / frac : Infinity;

      readouts.innerHTML = `
        <div class="readout-box">
          <span class="readout-label">Exponent Eₐ / RT</span>
          <span class="readout-val">${expArg.toFixed(2)}</span>
        </div>
        <div class="readout-box">
          <span class="readout-label">Energy Fraction e^(−Eₐ/RT)</span>
          <span class="readout-val">${formatSciHtml(frac, 3)}</span>
          <span style="font-size:10.5px;color:var(--text-subtle);">≈ 1 in ${formatSciHtml(oneInN, 2)} collisions</span>
        </div>
        <div class="readout-box">
          <span class="readout-label">Arrhenius Factor A (${esc(molLabel)})</span>
          <span class="readout-val">${formatSciHtml(A, 3)}</span>
        </div>
        <div class="readout-box accent">
          <span class="readout-label">Rate Constant k = A·e^(−Eₐ/RT)</span>
          <span class="readout-val">${formatSciHtml(kVal, 3)}</span>
        </div>
      `;
    }

    tSlider.addEventListener('input', () => {
      T = Number(tSlider.value);
      render();
    });
    eaSlider.addEventListener('input', () => {
      Ea = Number(eaSlider.value);
      render();
    });

    container.querySelectorAll('[data-mol-pills] .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-mol-pills] .pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        A = Number(btn.dataset.a);
        molLabel = btn.dataset.lbl;
        render();
      });
    });

    container.querySelectorAll('[data-presets] .preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (chip.dataset.preset === 'ex1') {
          T = 298;
          Ea = 75;
          A = 4.98e10;
          molLabel = 'Medium (Example 1)';
        } else if (chip.dataset.preset === 'plus10') {
          T = 308;
        } else if (chip.dataset.preset === 'cat') {
          Ea = Math.max(30, Ea - 15);
        }
        tSlider.value = String(T);
        eaSlider.value = String(Ea);
        render();
      });
    });

    render();
  }

  // ---------------------------------------------------------------------------
  // 2. Interactive Collision Orientation Diagram (NO + O3 & H + H)
  // ---------------------------------------------------------------------------
  function mountCollisionOrientation(container, spec) {
    let mode = 'good'; // 'good' | 'bad' | 'spherical'

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE MODEL · STERIC ORIENTATION & ARRHENIUS FACTOR A</span>
            <h4 class="diagram-title">${esc(spec.title || 'Why Geometry Controls the Arrhenius Factor A')}</h4>
          </div>
          <div class="sim-mode-pills" data-orient-pills>
            <button type="button" class="pill-btn active" data-mode="good">NO + O₃ (Correct)</button>
            <button type="button" class="pill-btn" data-mode="bad">NO + O₃ (Wrong End)</button>
            <button type="button" class="pill-btn" data-mode="spherical">H + H (Spherical)</button>
          </div>
        </div>
        <div class="sim-svg-wrap" data-svg-wrap></div>
        <div class="hr-inspector" data-caption></div>
      </div>
    `;

    const svgWrap = container.querySelector('[data-svg-wrap]');
    const caption = container.querySelector('[data-caption]');

    function render() {
      if (mode === 'good') {
        svgWrap.innerHTML = `
          <svg viewBox="0 0 640 220" class="physics-svg" role="img" aria-label="Favourable collision between NO and O3">
            <rect x="0" y="0" width="640" height="220" class="svg-sky-bg" />
            <text x="155" y="28" text-anchor="middle" class="svg-body-label">Before Collision (E ≥ Eₐ)</text>
            <text x="485" y="28" text-anchor="middle" fill="var(--hl)" font-size="12.5" font-weight="800">✓ Effective Collision → Products!</text>

            <!-- Divider -->
            <line x1="320" y1="18" x2="320" y2="202" class="svg-dashed-axis" />

            <!-- LEFT: O3 approaching N of NO -->
            <!-- O3 bent molecule -->
            <line x1="78" y1="115" x2="112" y2="85" stroke="var(--svg-ink)" stroke-width="4" />
            <line x1="112" y1="85" x2="146" y2="115" stroke="var(--svg-ink)" stroke-width="4" />
            <circle cx="78" cy="115" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <circle cx="112" cy="85" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <circle cx="146" cy="115" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <text x="78" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="112" y="90" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="146" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="112" y="156" text-anchor="middle" class="svg-note">O₃ (ozone)</text>

            <!-- Approach arrows -->
            <line x1="170" y1="115" x2="206" y2="115" stroke="#10b981" stroke-width="3" />
            <polygon points="212,115 201,109 201,121" fill="#10b981" />

            <!-- NO molecule with N facing left -->
            <line x1="234" y1="115" x2="274" y2="115" stroke="var(--svg-ink)" stroke-width="5" />
            <circle cx="234" cy="115" r="18" fill="#2563eb" stroke="#1e3a8a" stroke-width="2" />
            <circle cx="274" cy="115" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <text x="234" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">N</text>
            <text x="274" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="254" y="156" text-anchor="middle" class="svg-note">NO (N end exposed)</text>

            <!-- Highlight zone -->
            <ellipse cx="190" cy="115" rx="28" ry="22" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="4 3" />
            <text x="190" y="178" text-anchor="middle" fill="var(--hl)" font-size="11" font-weight="700">O transfers to N</text>

            <!-- RIGHT: O2 + NO2 products -->
            <!-- O2 -->
            <line x1="378" y1="115" x2="414" y2="115" stroke="var(--svg-ink)" stroke-width="5" />
            <circle cx="378" cy="115" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <circle cx="414" cy="115" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <text x="378" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="414" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="396" y="156" text-anchor="middle" class="svg-note">O₂</text>

            <!-- NO2 bent -->
            <line x1="510" y1="115" x2="546" y2="85" stroke="#10b981" stroke-width="5" />
            <line x1="546" y1="85" x2="582" y2="115" stroke="var(--svg-ink)" stroke-width="4" />
            <circle cx="510" cy="115" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <circle cx="546" cy="85" r="18" fill="#2563eb" stroke="#1e3a8a" stroke-width="2" />
            <circle cx="582" cy="115" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <text x="510" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="546" y="90" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">N</text>
            <text x="582" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="546" y="156" text-anchor="middle" class="svg-note">NO₂ (new N–O bond)</text>
          </svg>
        `;
        caption.innerHTML = '<strong>Favourable Geometry:</strong> In <code>NO + O₃ → NO₂ + O₂</code>, an O atom from O₃ directly contacts the <strong>N atom</strong> of NO, allowing the new N–O bond to form and the O–O₂ bond to break simultaneously.';
      } else if (mode === 'bad') {
        svgWrap.innerHTML = `
          <svg viewBox="0 0 640 220" class="physics-svg" role="img" aria-label="Unfavourable collision between NO and O3">
            <rect x="0" y="0" width="640" height="220" class="svg-sky-bg" />
            <text x="155" y="28" text-anchor="middle" class="svg-body-label">Before Collision (Even if E ≥ Eₐ!)</text>
            <text x="485" y="28" text-anchor="middle" fill="var(--danger)" font-size="12.5" font-weight="800">✗ Ineffective — Particles Bounce Off</text>
            <line x1="320" y1="18" x2="320" y2="202" class="svg-dashed-axis" />

            <!-- LEFT: O3 hits O end of NO -->
            <line x1="78" y1="115" x2="112" y2="85" stroke="var(--svg-ink)" stroke-width="4" />
            <line x1="112" y1="85" x2="146" y2="115" stroke="var(--svg-ink)" stroke-width="4" />
            <circle cx="78" cy="115" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <circle cx="112" cy="85" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <circle cx="146" cy="115" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <text x="78" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="112" y="90" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="146" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>

            <line x1="170" y1="115" x2="206" y2="115" stroke="#dc2626" stroke-width="3" />
            <polygon points="212,115 201,109 201,121" fill="#dc2626" />

            <!-- NO reversed: O facing left, N shielded on right -->
            <line x1="234" y1="115" x2="274" y2="115" stroke="var(--svg-ink)" stroke-width="5" />
            <circle cx="234" cy="115" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <circle cx="274" cy="115" r="18" fill="#2563eb" stroke="#1e3a8a" stroke-width="2" />
            <text x="234" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">O</text>
            <text x="274" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="13">N</text>
            <text x="254" y="156" text-anchor="middle" class="svg-note">O end blocks N atom!</text>

            <text x="190" y="92" text-anchor="middle" fill="var(--danger)" font-size="18" font-weight="900">✕</text>
            <text x="190" y="178" text-anchor="middle" fill="var(--danger)" font-size="11" font-weight="700">Cannot form N–O bond</text>

            <!-- RIGHT: Unchanged reactants bouncing apart -->
            <line x1="362" y1="115" x2="394" y2="85" stroke="var(--svg-ink)" stroke-width="4" />
            <line x1="394" y1="85" x2="426" y2="115" stroke="var(--svg-ink)" stroke-width="4" />
            <circle cx="362" cy="115" r="17" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <circle cx="394" cy="85" r="17" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <circle cx="426" cy="115" r="17" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <text x="362" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="12">O</text>
            <text x="394" y="90" text-anchor="middle" fill="#fff" font-weight="800" font-size="12">O</text>
            <text x="426" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="12">O</text>

            <!-- Bounce arrows -->
            <line x1="468" y1="115" x2="446" y2="115" stroke="#dc2626" stroke-width="2.5" />
            <polygon points="440,115 449,110 449,120" fill="#dc2626" />
            <line x1="484" y1="115" x2="506" y2="115" stroke="#dc2626" stroke-width="2.5" />
            <polygon points="512,115 503,110 503,120" fill="#dc2626" />

            <line x1="534" y1="115" x2="574" y2="115" stroke="var(--svg-ink)" stroke-width="5" />
            <circle cx="534" cy="115" r="17" fill="#ef4444" stroke="#991b1b" stroke-width="2" />
            <circle cx="574" cy="115" r="17" fill="#2563eb" stroke="#1e3a8a" stroke-width="2" />
            <text x="534" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="12">O</text>
            <text x="574" y="120" text-anchor="middle" fill="#fff" font-weight="800" font-size="12">N</text>
            <text x="480" y="160" text-anchor="middle" class="svg-note">Unchanged reactants rebound → lowers A</text>
          </svg>
        `;
        caption.innerHTML = '<strong>Unfavourable Geometry:</strong> When O₃ hits the <strong>O end</strong> of NO, the N atom cannot reach the incoming O atom. Even with plenty of kinetic energy (<em>E</em> ≥ <em>E</em><sub>a</sub>), no reaction occurs — reducing the steric fraction inside <strong><em>A</em></strong>.';
      } else {
        svgWrap.innerHTML = `
          <svg viewBox="0 0 640 220" class="physics-svg" role="img" aria-label="Spherical symmetry in H + H collision">
            <rect x="0" y="0" width="640" height="220" class="svg-sky-bg" />
            <text x="170" y="28" text-anchor="middle" class="svg-body-label">Spherical Atoms: H + H</text>
            <text x="480" y="28" text-anchor="middle" fill="var(--hl)" font-size="12.5" font-weight="800">✓ Almost Any Angle Works → Very High A</text>
            <line x1="320" y1="18" x2="320" y2="202" class="svg-dashed-axis" />

            <!-- Central H atom with multiple incoming trajectories -->
            <circle cx="170" cy="118" r="24" fill="#0d9488" stroke="#115e59" stroke-width="2.5" />
            <text x="170" y="124" text-anchor="middle" fill="#fff" font-weight="800" font-size="16">H</text>

            <!-- Incoming arrows from 4 angles -->
            <g stroke="#10b981" stroke-width="2.5">
              <line x1="78" y1="74" x2="138" y2="102" />
              <line x1="78" y1="162" x2="138" y2="134" />
              <line x1="262" y1="74" x2="202" y2="102" />
              <line x1="262" y1="162" x2="202" y2="134" />
            </g>
            <circle cx="66" cy="68" r="14" fill="#14b8a6" stroke="#115e59" stroke-width="2" />
            <text x="66" y="73" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">H</text>
            <circle cx="66" cy="168" r="14" fill="#14b8a6" stroke="#115e59" stroke-width="2" />
            <text x="66" y="173" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">H</text>
            <circle cx="274" cy="68" r="14" fill="#14b8a6" stroke="#115e59" stroke-width="2" />
            <text x="274" y="73" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">H</text>
            <circle cx="274" cy="168" r="14" fill="#14b8a6" stroke="#115e59" stroke-width="2" />
            <text x="274" y="173" text-anchor="middle" fill="#fff" font-weight="800" font-size="11">H</text>
            <text x="170" y="188" text-anchor="middle" class="svg-note">360° reactive surface — no "wrong side"</text>

            <!-- Right: H2 + comparison bar -->
            <line x1="455" y1="92" x2="495" y2="92" stroke="var(--svg-ink)" stroke-width="6" />
            <circle cx="455" cy="92" r="20" fill="#0d9488" stroke="#115e59" stroke-width="2" />
            <circle cx="495" cy="92" r="20" fill="#0d9488" stroke="#115e59" stroke-width="2" />
            <text x="455" y="98" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">H</text>
            <text x="495" y="98" text-anchor="middle" fill="#fff" font-weight="800" font-size="14">H</text>

            <!-- Comparison meter -->
            <text x="355" y="148" class="svg-body-label">Relative Steric Factor:</text>
            <rect x="355" y="158" width="240" height="12" rx="6" fill="var(--border)" />
            <rect x="355" y="158" width="232" height="12" rx="6" fill="#10b981" />
            <text x="355" y="186" class="svg-note">H + H: steric factor ≈ 1 (nearly every orientation reacts)</text>
          </svg>
        `;
        caption.innerHTML = '<strong>Simple Spherical Particles (<code>H + H → H₂</code>):</strong> Because single atoms are spherical, <strong>every collision angle is geometrically favourable</strong> (and light H atoms move fast, colliding frequently), giving a dramatically larger <strong><em>A</em></strong> than two large organic molecules.';
      }
    }

    container.querySelectorAll('[data-orient-pills] .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-orient-pills] .pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        mode = btn.dataset.mode;
        render();
      });
    });

    render();
  }

  // ---------------------------------------------------------------------------
  // 3. Interactive Arrhenius Linear Graph (ln k vs 1/T) + Zoom Out to 1/T = 0
  // ---------------------------------------------------------------------------
  function mountArrheniusPlot(container, spec) {
    const pts = spec.points || [];
    const gradient = spec.gradient; // e.g. -12040
    const intercept = spec.intercept; // e.g. 29.26
    const units = spec.units || 's⁻¹';
    const extrap = spec.extrapolation || null; // { T, invT, lnk, k }

    let viewMode = 'zoomed'; // 'zoomed' | 'origin'
    let showSlope = true;
    let showExtrap = false;

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE ARRHENIUS PLOT · ln k AGAINST 1/T</span>
            <h4 class="diagram-title">${esc(spec.title || 'Linear Arrhenius Graph')}</h4>
          </div>
          <div class="sim-mode-pills" data-plot-pills>
            <button type="button" class="pill-btn active" data-view="zoomed">Data Window</button>
            <button type="button" class="pill-btn" data-view="origin">Zoom Out to 1/T = 0</button>
            ${extrap ? `<button type="button" class="pill-btn" data-toggle-extrap="1">+ 350 K Extrapolation</button>` : ''}
          </div>
        </div>

        <div class="sim-svg-wrap" data-svg-wrap></div>

        <div class="hr-inspector" data-inspector>
          Click any plotted point to inspect its exact <em>T</em>, <em>k</em>, 1/<em>T</em>, and ln <em>k</em> values — or click <strong>Zoom Out to 1/T = 0</strong> to see why the y-intercept cannot be read off the data graph!
        </div>
      </div>
    `;

    const svgWrap = container.querySelector('[data-svg-wrap]');
    const inspector = container.querySelector('[data-inspector]');

    function render() {
      const W = 640;
      const H = 310;
      const padL = 68;
      const padR = 28;
      const padT = 26;
      const padB = 52;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;

      // X values in units of 10^-3 K^-1
      const xs = pts.map((p) => p.invT * 1000);
      const ys = pts.map((p) => p.lnk);
      if (showExtrap && extrap) {
        xs.push(extrap.invT * 1000);
        ys.push(extrap.lnk);
      }

      let xMin, xMax, yMin, yMax;
      if (viewMode === 'origin') {
        xMin = 0;
        xMax = Math.ceil((Math.max(...xs) + 0.2) * 2) / 2;
        yMin = Math.floor((Math.min(...ys) - 2) / 5) * 5;
        yMax = Math.ceil((intercept + 4) / 5) * 5;
      } else {
        xMin = Math.floor((Math.min(...xs) - 0.06) * 20) / 20;
        xMax = Math.ceil((Math.max(...xs) + 0.06) * 20) / 20;
        yMin = Math.floor(Math.min(...ys) - 0.8);
        yMax = Math.ceil(Math.max(...ys) + 0.8);
      }

      const mapX = (xVal) => padL + ((xVal - xMin) / (xMax - xMin)) * plotW;
      const mapY = (yVal) => padT + ((yMax - yVal) / (yMax - yMin)) * plotH;

      // Grid ticks
      const xTicks = [];
      const xStep = viewMode === 'origin' ? 0.5 : 0.1;
      for (let xv = Math.ceil(xMin / xStep) * xStep; xv <= xMax + 1e-6; xv += xStep) {
        xTicks.push(Number(xv.toFixed(2)));
      }
      const yTicks = [];
      const yStep = viewMode === 'origin' ? 10 : 1;
      for (let yv = Math.ceil(yMin / yStep) * yStep; yv <= yMax + 1e-6; yv += yStep) {
        yTicks.push(Number(yv.toFixed(1)));
      }

      const gridSvg =
        xTicks
          .map(
            (xv) => `
          <line x1="${mapX(xv).toFixed(1)}" y1="${padT}" x2="${mapX(xv).toFixed(1)}" y2="${padT + plotH}" stroke="var(--border)" stroke-width="1" />
          <text x="${mapX(xv).toFixed(1)}" y="${padT + plotH + 18}" text-anchor="middle" class="svg-note">${xv.toFixed(1)}</text>
        `
          )
          .join('') +
        yTicks
          .map(
            (yv) => `
          <line x1="${padL}" y1="${mapY(yv).toFixed(1)}" x2="${padL + plotW}" y2="${mapY(yv).toFixed(1)}" stroke="var(--border)" stroke-width="1" />
          <text x="${padL - 8}" y="${(mapY(yv) + 4).toFixed(1)}" text-anchor="end" class="svg-note">${yv}</text>
        `
          )
          .join('');

      // Best-fit line across measured range (or all the way to x=0 in origin mode)
      const dataXMin = Math.min(...pts.map((p) => p.invT * 1000));
      const dataXMax = Math.max(...pts.map((p) => p.invT * 1000));
      const lineStartX = viewMode === 'origin' ? 0 : Math.max(xMin, dataXMin - 0.04);
      const lineEndX = Math.min(xMax, dataXMax + 0.04);
      const yAt = (xMilli) => intercept + gradient * (xMilli * 1e-3);

      let bestFitSvg = '';
      if (viewMode === 'origin') {
        // Dashed extrapolation from 0 to dataXMin, solid over data
        bestFitSvg = `
          <line x1="${mapX(0).toFixed(1)}" y1="${mapY(yAt(0)).toFixed(1)}" x2="${mapX(dataXMin).toFixed(1)}" y2="${mapY(yAt(dataXMin)).toFixed(1)}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4" />
          <line x1="${mapX(dataXMin).toFixed(1)}" y1="${mapY(yAt(dataXMin)).toFixed(1)}" x2="${mapX(dataXMax).toFixed(1)}" y2="${mapY(yAt(dataXMax)).toFixed(1)}" stroke="#dc2626" stroke-width="3" />
          <!-- True y-intercept callout -->
          <circle cx="${mapX(0).toFixed(1)}" cy="${mapY(intercept).toFixed(1)}" r="6" fill="#7c3aed" stroke="#fff" stroke-width="2" />
          <rect x="${(mapX(0) + 12).toFixed(1)}" y="${(mapY(intercept) - 14).toFixed(1)}" width="185" height="36" rx="7" fill="var(--solidify-bg)" stroke="var(--solidify)" stroke-width="1.2" />
          <text x="${(mapX(0) + 20).toFixed(1)}" y="${(mapY(intercept) + 1).toFixed(1)}" fill="var(--solidify)" font-size="11.5" font-weight="800">True y-intercept at 1/T = 0</text>
          <text x="${(mapX(0) + 20).toFixed(1)}" y="${(mapY(intercept) + 15).toFixed(1)}" fill="var(--svg-ink)" font-size="11" font-weight="700">ln A = ${intercept.toFixed(2)}  (c = y − mx)</text>
          <!-- Highlight tiny data window box -->
          <rect x="${(mapX(dataXMin) - 8).toFixed(1)}" y="${(mapY(Math.max(...pts.map((p) => p.lnk))) - 8).toFixed(1)}" width="${(mapX(dataXMax) - mapX(dataXMin) + 16).toFixed(1)}" height="${(mapY(Math.min(...pts.map((p) => p.lnk))) - mapY(Math.max(...pts.map((p) => p.lnk))) + 16).toFixed(1)}" rx="6" fill="rgba(37,99,235,0.10)" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3" />
          <text x="${mapX((dataXMin + dataXMax) / 2).toFixed(1)}" y="${(mapY(Math.max(...pts.map((p) => p.lnk))) - 14).toFixed(1)}" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700">Measured data window</text>
        `;
      } else {
        bestFitSvg = `
          <line x1="${mapX(lineStartX).toFixed(1)}" y1="${mapY(yAt(lineStartX)).toFixed(1)}" x2="${mapX(lineEndX).toFixed(1)}" y2="${mapY(yAt(lineEndX)).toFixed(1)}" stroke="#dc2626" stroke-width="2.5" />
        `;
      }

      // Slope triangle in zoomed view between first and last point
      let slopeSvg = '';
      if (viewMode === 'zoomed' && showSlope && pts.length >= 2) {
        const pHigh = pts[pts.length - 1]; // highest T -> smallest 1/T, highest ln k
        const pLow = pts[0]; // lowest T -> largest 1/T, lowest ln k
        const x1 = mapX(pHigh.invT * 1000);
        const y1 = mapY(pHigh.lnk);
        const x2 = mapX(pLow.invT * 1000);
        const y2 = mapY(pLow.lnk);
        const dy = (pHigh.lnk - pLow.lnk).toFixed(2);
        const dx = ((pHigh.invT - pLow.invT) * 1e4).toFixed(2);
        slopeSvg = `
          <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3" />
          <line x1="${x1.toFixed(1)}" y1="${y2.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3" />
          <text x="${(x1 - 8).toFixed(1)}" y="${((y1 + y2) / 2).toFixed(1)}" text-anchor="end" fill="var(--hl)" font-size="11" font-weight="700">Δy = +${dy}</text>
          <text x="${((x1 + x2) / 2).toFixed(1)}" y="${(y2 + 15).toFixed(1)}" text-anchor="middle" fill="var(--hl)" font-size="11" font-weight="700">Δx = ${dx} × 10⁻⁴ K⁻¹</text>
          <rect x="${(padL + plotW - 210).toFixed(1)}" y="${(padT + 8).toFixed(1)}" width="198" height="26" rx="6" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="${(padL + plotW - 111).toFixed(1)}" y="${(padT + 25).toFixed(1)}" text-anchor="middle" fill="var(--svg-ink)" font-size="11.5" font-weight="700">gradient = ${formatSci(gradient, 3)} K</text>
        `;
      }

      // Optional extrapolation point
      let extrapSvg = '';
      if (showExtrap && extrap) {
        const exX = mapX(extrap.invT * 1000);
        const exY = mapY(extrap.lnk);
        const nearX = mapX(dataXMin);
        const nearY = mapY(yAt(dataXMin));
        extrapSvg = `
          <line x1="${exX.toFixed(1)}" y1="${exY.toFixed(1)}" x2="${nearX.toFixed(1)}" y2="${nearY.toFixed(1)}" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="5 4" />
          <circle cx="${exX.toFixed(1)}" cy="${exY.toFixed(1)}" r="6.5" fill="#7c3aed" stroke="#fff" stroke-width="2" />
          <text x="${(exX + 10).toFixed(1)}" y="${(exY + 4).toFixed(1)}" fill="var(--solidify)" font-size="11.5" font-weight="800">Extrapolated: ${extrap.T} K (ln k = ${extrap.lnk.toFixed(2)})</text>
        `;
      }

      // Data points
      const pointsSvg = pts
        .map(
          (p, i) => `
        <g class="arr-pt-node" data-idx="${i}" style="cursor:pointer;">
          <circle cx="${mapX(p.invT * 1000).toFixed(1)}" cy="${mapY(p.lnk).toFixed(1)}" r="${viewMode === 'origin' ? 4 : 6.5}" fill="#2563eb" stroke="#fff" stroke-width="2" />
          ${viewMode === 'zoomed' ? `<text x="${(mapX(p.invT * 1000) + 9).toFixed(1)}" y="${(mapY(p.lnk) - 7).toFixed(1)}" class="svg-note">${p.T} K</text>` : ''}
        </g>
      `
        )
        .join('');

      // Warning banner in zoomed view on left axis
      const axisWarn =
        viewMode === 'zoomed'
          ? `<text x="${padL + 6}" y="${padT + plotH - 8}" fill="var(--danger)" font-size="10.5" font-weight="700">⚠ Left axis is at 1/T = ${xMin.toFixed(2)}×10⁻³, NOT 0!</text>`
          : '';

      svgWrap.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" class="physics-svg" role="img" aria-label="Arrhenius plot of ln k against 1/T">
          <rect x="0" y="0" width="${W}" height="${H}" class="svg-sky-bg" />
          ${gridSvg}
          <!-- Axes -->
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="var(--svg-ink)" stroke-width="1.8" />
          <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="var(--svg-ink)" stroke-width="1.8" />
          ${bestFitSvg}
          ${slopeSvg}
          ${extrapSvg}
          ${pointsSvg}
          ${axisWarn}
          <!-- Axis labels -->
          <text x="${padL + plotW / 2}" y="${H - 10}" text-anchor="middle" class="svg-body-label">(1 / T) / 10⁻³ K⁻¹</text>
          <text x="20" y="${padT + plotH / 2}" text-anchor="middle" transform="rotate(-90 20 ${padT + plotH / 2})" class="svg-body-label">ln k</text>
        </svg>
      `;

      svgWrap.querySelectorAll('.arr-pt-node').forEach((node) => {
        node.addEventListener('click', () => {
          const p = pts[Number(node.dataset.idx)];
          inspector.innerHTML = `<strong>T = ${p.T} K</strong> → <em>k</em> = ${formatSciHtml(p.k, 3)} ${esc(units)} &nbsp;|&nbsp; 1/<em>T</em> = ${(p.invT * 1000).toFixed(3)} × 10<sup>−3</sup> K<sup>−1</sup> &nbsp;|&nbsp; ln <em>k</em> = <strong>${p.lnk.toFixed(3)}</strong>`;
        });
      });
    }

    container.querySelectorAll('[data-plot-pills] [data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('[data-plot-pills] [data-view]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        viewMode = btn.dataset.view;
        if (viewMode === 'origin') {
          inspector.innerHTML = `<strong>Origin View (1/T = 0):</strong> Notice how tiny the measured data window is! The line must extend all the way to 1/<em>T</em> = 0 to reach the true <em>y</em>-intercept (ln <em>A</em> = ${intercept.toFixed(2)}). Always calculate <em>c</em> = <em>y</em> − <em>mx</em> algebraically!`;
        } else {
          inspector.innerHTML = `<strong>Data Window:</strong> Click any blue data point to inspect its coordinates, or compare the green slope triangle (gradient = −<em>E</em><sub>a</sub>/<em>R</em>).`;
        }
        render();
      });
    });

    const extrapBtn = container.querySelector('[data-toggle-extrap]');
    if (extrapBtn) {
      extrapBtn.addEventListener('click', () => {
        showExtrap = !showExtrap;
        extrapBtn.classList.toggle('active', showExtrap);
        if (showExtrap) {
          inspector.innerHTML = `<strong>350 K Extrapolation:</strong> 1/350 = 2.857 × 10<sup>−3</sup> K<sup>−1</sup> lies <em>outside</em> the measured 290–330 K range, so predicting <em>k</em> = ${extrap.k} ${esc(units)} assumes the straight line (constant <em>E</em><sub>a</sub> and <em>A</em>) continues unchanged.`;
        }
        render();
      });
    }

    render();
  }

  // ---------------------------------------------------------------------------
  // 4. Dual Arrhenius Comparison Diagram (for Generated HL Check)
  // ---------------------------------------------------------------------------
  function mountDualArrheniusCompare(container, spec) {
    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">IB HL GRAPH ANALYSIS · COMPARING TWO REACTIONS</span>
            <h4 class="diagram-title">${esc(spec.title || 'Comparing Activation Energy & Arrhenius Factor from Two Lines')}</h4>
          </div>
        </div>
        <div class="sim-svg-wrap">
          <svg viewBox="0 0 640 245" class="physics-svg" role="img" aria-label="Comparison of Reaction X and Reaction Y on an Arrhenius plot">
            <rect x="0" y="0" width="640" height="245" class="svg-sky-bg" />
            <!-- Axes starting at 1/T = 0 -->
            <line x1="72" y1="24" x2="72" y2="198" stroke="var(--svg-ink)" stroke-width="1.8" />
            <line x1="72" y1="198" x2="590" y2="198" stroke="var(--svg-ink)" stroke-width="1.8" />

            <!-- Origin marker -->
            <text x="72" y="216" text-anchor="middle" class="svg-body-label">0</text>
            <text x="330" y="232" text-anchor="middle" class="svg-body-label">1 / T  (starting at 0)</text>
            <text x="24" y="112" text-anchor="middle" transform="rotate(-90 24 112)" class="svg-body-label">ln k</text>

            <!-- Reaction X: Higher y-intercept (y=42) AND steeper negative slope -> drops to y=184 at x=540 -->
            <line x1="72" y1="42" x2="540" y2="184" stroke="#2563eb" stroke-width="3" />
            <circle cx="72" cy="42" r="5" fill="#2563eb" />
            <text x="84" y="46" fill="#2563eb" font-size="12" font-weight="800">ln Aₓ (higher intercept)</text>
            <text x="485" y="160" fill="#2563eb" font-size="13" font-weight="800">Reaction X</text>

            <!-- Reaction Y: Lower y-intercept (y=96) AND shallower negative slope -> drops to y=156 at x=540 -->
            <line x1="72" y1="96" x2="540" y2="156" stroke="#d97706" stroke-width="3" stroke-dasharray="7 4" />
            <circle cx="72" cy="96" r="5" fill="#d97706" />
            <text x="84" y="100" fill="#d97706" font-size="12" font-weight="800">ln Aᵧ (lower intercept)</text>
            <text x="485" y="138" fill="#d97706" font-size="13" font-weight="800">Reaction Y</text>

            <!-- Intersection annotation -->
            <circle cx="350" cy="131" r="4.5" fill="var(--svg-ink)" />
            <text x="350" y="118" text-anchor="middle" class="svg-note">Same k at this T</text>
          </svg>
        </div>
      </div>
    `;
  }

  function mount(container, spec) {
    if (!spec || !spec.type) return;
    switch (spec.type) {
      case 'arrhenius-explorer':
        mountArrheniusExplorer(container, spec);
        break;
      case 'collision-orientation':
        mountCollisionOrientation(container, spec);
        break;
      case 'arrhenius-plot-interactive':
        mountArrheniusPlot(container, spec);
        break;
      case 'dual-arrhenius-compare':
        mountDualArrheniusCompare(container, spec);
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
