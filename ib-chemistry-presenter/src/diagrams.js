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

  // ---------------------------------------------------------------------------
  // 5. R3.1 Interactive pH / pOH & Kw(T) Formula Explorer
  // ---------------------------------------------------------------------------
  function mountPhKwExplorer(container, spec) {
    // Thermodynamic Kw(T) anchors (deg C -> Kw)
    const KW_TABLE = [
      { t: 0, kw: 1.14e-15 },
      { t: 10, kw: 2.93e-15 },
      { t: 25, kw: 1.00e-14 },
      { t: 37, kw: 2.40e-14 },
      { t: 50, kw: 5.48e-14 },
      { t: 75, kw: 1.99e-13 },
      { t: 100, kw: 5.13e-13 }
    ];

    function kwAtTemp(tempC) {
      if (tempC <= KW_TABLE[0].t) return KW_TABLE[0].kw;
      if (tempC >= KW_TABLE[KW_TABLE.length - 1].t) return KW_TABLE[KW_TABLE.length - 1].kw;
      for (let i = 0; i < KW_TABLE.length - 1; i++) {
        const a = KW_TABLE[i];
        const b = KW_TABLE[i + 1];
        if (tempC >= a.t && tempC <= b.t) {
          const frac = (tempC - a.t) / (b.t - a.t);
          // Log-linear interpolation matches van't Hoff behavior closely
          const logKw = Math.log10(a.kw) + frac * (Math.log10(b.kw) - Math.log10(a.kw));
          return Math.pow(10, logKw);
        }
      }
      return 1e-14;
    }

    let tempC = spec.initialTempC !== undefined ? spec.initialTempC : 25;
    let ph = spec.initialPh !== undefined ? spec.initialPh : 7.0;
    let lockNeutral = !!spec.initialNeutral;

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE FORMULA LAB · pH, pOH &amp; K<sub>w</sub>(T)</span>
            <h4 class="diagram-title">${esc(spec.title || 'Why [H⁺] and [OH⁻] Act Like a Seesaw — Even When Temperature Changes')}</h4>
          </div>
          <div class="sim-presets" data-presets>
            <button type="button" class="preset-chip" data-preset="water25">Pure H₂O (25 °C)</button>
            <button type="button" class="preset-chip" data-preset="water37">Body Temp (37 °C)</button>
            <button type="button" class="preset-chip" data-preset="water50">Hot H₂O (50 °C)</button>
            <button type="button" class="preset-chip" data-preset="ph3">Acid (pH 3.0)</button>
            <button type="button" class="preset-chip" data-preset="ph5">Diluted (pH 5.0)</button>
          </div>
        </div>
        <div class="sim-svg-wrap" data-svg-wrap></div>
        <div class="sim-controls">
          <div class="sim-slider-row">
            <label><strong>pH:</strong> <span data-ph-lbl>${ph.toFixed(2)}</span></label>
            <span class="diagram-hint">Each +1 pH unit lowers [H⁺] by 10× and raises [OH⁻] by 10×</span>
          </div>
          <input type="range" class="sim-range" min="1" max="13" step="0.1" value="${ph}" data-slider="ph" />

          <div class="sim-slider-row" style="margin-top:10px;">
            <label><strong>Temperature, <em>T</em>:</strong> <span data-t-lbl>${tempC} °C</span></label>
            <span class="diagram-hint">Water autoionization is endothermic: higher <em>T</em> shifts equilibrium right → <em>K</em><sub>w</sub> ↑</span>
          </div>
          <input type="range" class="sim-range" min="0" max="100" step="1" value="${tempC}" data-slider="T" />

          <div class="sim-readout-grid" data-readouts></div>
        </div>
      </div>
    `;

    const svgWrap = container.querySelector('[data-svg-wrap]');
    const readouts = container.querySelector('[data-readouts]');
    const phSlider = container.querySelector('[data-slider="ph"]');
    const tSlider = container.querySelector('[data-slider="T"]');
    const phLbl = container.querySelector('[data-ph-lbl]');
    const tLbl = container.querySelector('[data-t-lbl]');

    function render() {
      const kw = kwAtTemp(tempC);
      const pkw = -Math.log10(kw);
      const neutralPh = pkw / 2;
      if (lockNeutral) {
        ph = neutralPh;
        phSlider.value = ph.toFixed(2);
      }
      const poh = pkw - ph;
      const hConc = Math.pow(10, -ph);
      const ohConc = Math.pow(10, -poh);

      let status = 'NEUTRAL ([H⁺] = [OH⁻])';
      let statusColor = 'var(--ok)';
      if (ph < neutralPh - 0.04) {
        status = 'ACIDIC ([H⁺] > [OH⁻])';
        statusColor = 'var(--danger)';
      } else if (ph > neutralPh + 0.04) {
        status = 'BASIC / ALKALINE ([OH⁻] > [H⁺])';
        statusColor = 'var(--accent)';
      }

      phLbl.textContent = ph.toFixed(2);
      tLbl.textContent = `${tempC} °C (${tempC + 273} K)`;

      // Log-scale bar heights (map pH 0..14 -> bar height 120..12)
      const hBar = Math.max(10, Math.min(126, ((14 - ph) / 14) * 126));
      const ohBar = Math.max(10, Math.min(126, ((14 - poh) / 14) * 126));
      const tiltDeg = Math.max(-16, Math.min(16, (ph - neutralPh) * 3.0));

      // pH ruler marker position (0..14 across x=60..580)
      const phX = 60 + (Math.max(0, Math.min(14, ph)) / 14) * 520;
      const neutX = 60 + (Math.max(0, Math.min(14, neutralPh)) / 14) * 520;

      svgWrap.innerHTML = `
        <svg viewBox="0 0 640 230" class="physics-svg" role="img" aria-label="pH and Kw inverse concentration seesaw">
          <rect x="0" y="0" width="640" height="230" fill="var(--svg-sky)" />

          <!-- Status pill -->
          <rect x="175" y="10" width="290" height="26" rx="13" fill="var(--surface)" stroke="${statusColor}" stroke-width="1.5" />
          <text x="320" y="27" text-anchor="middle" fill="${statusColor}" font-size="11.5" font-weight="800">${status}</text>

          <!-- Seesaw balance for [H+] vs [OH-] -->
          <g transform="translate(320, 140)">
            <polygon points="-14,22 14,22 0,0" fill="var(--svg-muted)" opacity="0.65" />
            <g transform="rotate(${tiltDeg.toFixed(1)})">
              <line x1="-175" y1="0" x2="175" y2="0" stroke="var(--svg-ink)" stroke-width="3.5" stroke-linecap="round" />
              <!-- Left pan: [H+] -->
              <rect x="-155" y="${(-hBar).toFixed(1)}" width="74" height="${hBar.toFixed(1)}" rx="5" fill="var(--danger)" opacity="0.82" />
              <text x="-118" y="${(-hBar - 7).toFixed(1)}" text-anchor="middle" fill="var(--svg-ink)" font-size="11.5" font-weight="800">[H⁺]</text>
              <!-- Right pan: [OH-] -->
              <rect x="81" y="${(-ohBar).toFixed(1)}" width="74" height="${ohBar.toFixed(1)}" rx="5" fill="var(--accent)" opacity="0.82" />
              <text x="118" y="${(-ohBar - 7).toFixed(1)}" text-anchor="middle" fill="var(--svg-ink)" font-size="11.5" font-weight="800">[OH⁻]</text>
            </g>
          </g>

          <!-- pH Number Line with moving Neutral Point -->
          <line x1="60" y1="196" x2="580" y2="196" stroke="var(--svg-ink)" stroke-width="2" />
          ${[0, 2, 4, 6, 7, 8, 10, 12, 14]
            .map((n) => {
              const x = 60 + (n / 14) * 520;
              return `<line x1="${x.toFixed(1)}" y1="191" x2="${x.toFixed(1)}" y2="201" stroke="var(--svg-muted)" stroke-width="1.2" />
                      <text x="${x.toFixed(1)}" y="216" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">${n}</text>`;
            })
            .join('')}

          <!-- Neutral point marker at pKw / 2 -->
          <line x1="${neutX.toFixed(1)}" y1="176" x2="${neutX.toFixed(1)}" y2="202" stroke="var(--ok)" stroke-width="2" stroke-dasharray="3 2" />
          <text x="${neutX.toFixed(1)}" y="172" text-anchor="middle" fill="var(--ok)" font-size="10" font-weight="800">Neutral = ${neutralPh.toFixed(2)}</text>

          <!-- Current pH marker -->
          <circle cx="${phX.toFixed(1)}" cy="196" r="6.5" fill="${statusColor}" stroke="var(--surface)" stroke-width="2" />
        </svg>
      `;

      readouts.innerHTML = `
        <div class="sim-readout"><span class="ro-label">[H⁺] = 10⁻ᵖᴴ</span><span class="ro-val">${formatSciHtml(hConc, 3)} mol dm⁻³</span></div>
        <div class="sim-readout"><span class="ro-label">[OH⁻] = K_w / [H⁺]</span><span class="ro-val">${formatSciHtml(ohConc, 3)} mol dm⁻³</span></div>
        <div class="sim-readout"><span class="ro-label">pOH = pK_w − pH</span><span class="ro-val">${poh.toFixed(2)}</span></div>
        <div class="sim-readout"><span class="ro-label">K_w (${tempC} °C) · pK_w</span><span class="ro-val">${formatSciHtml(kw, 3)} · ${pkw.toFixed(2)}</span></div>
      `;
    }

    phSlider.addEventListener('input', () => {
      lockNeutral = false;
      ph = Number(phSlider.value);
      render();
    });
    tSlider.addEventListener('input', () => {
      tempC = Number(tSlider.value);
      render();
    });
    container.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        if (p === 'water25') { tempC = 25; lockNeutral = true; }
        else if (p === 'water37') { tempC = 37; lockNeutral = true; }
        else if (p === 'water50') { tempC = 50; lockNeutral = true; }
        else if (p === 'ph3') { tempC = 25; lockNeutral = false; ph = 3.0; phSlider.value = '3.0'; }
        else if (p === 'ph5') { tempC = 25; lockNeutral = false; ph = 5.0; phSlider.value = '5.0'; }
        tSlider.value = String(tempC);
        render();
      });
    });

    render();
  }

  // ---------------------------------------------------------------------------
  // 6. R3.1 Strong vs. Weak & Concentrated Particle Lab
  // ---------------------------------------------------------------------------
  function mountStrongWeakLab(container, spec) {
    let isStrong = true;
    let conc = 0.10; // mol dm^-3
    const KA_WEAK = 1.74e-5; // CH3COOH

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE PARTICLE LAB · STRONG vs. WEAK &amp; CONCENTRATED</span>
            <h4 class="diagram-title">${esc(spec.title || 'Dissociation Extent (Strength) vs. Moles per dm³ (Concentration)')}</h4>
          </div>
          <div class="sim-presets" data-presets>
            <button type="button" class="preset-chip" data-preset="eq-strong">0.10 M HCl (Strong)</button>
            <button type="button" class="preset-chip" data-preset="eq-weak">0.10 M CH₃COOH (Weak)</button>
            <button type="button" class="preset-chip" data-preset="dil-strong">0.01 M HCl (Dilute Strong)</button>
            <button type="button" class="preset-chip" data-preset="conc-weak">1.00 M CH₃COOH (Conc. Weak)</button>
          </div>
        </div>
        <div class="sim-svg-wrap" data-svg-wrap></div>
        <div class="sim-controls">
          <div class="sim-slider-row">
            <span><strong>Acid Type:</strong></span>
            <div class="sim-mode-pills">
              <button type="button" class="pill-btn active" data-type="strong">Strong Acid (HCl → H⁺ + Cl⁻)</button>
              <button type="button" class="pill-btn" data-type="weak">Weak Acid (CH₃COOH ⇌ H⁺ + CH₃COO⁻)</button>
            </div>
          </div>
          <div class="sim-slider-row" style="margin-top:10px;">
            <label><strong>Concentration:</strong> <span data-c-lbl>0.10 mol dm⁻³</span></label>
            <span class="diagram-hint">Notice: 0.01 M HCl has a LOWER pH than 1.00 M CH₃COOH!</span>
          </div>
          <input type="range" class="sim-range" min="-2" max="0" step="0.05" value="-1" data-slider="logc" />
          <div class="sim-readout-grid" data-readouts></div>
        </div>
      </div>
    `;

    const svgWrap = container.querySelector('[data-svg-wrap]');
    const readouts = container.querySelector('[data-readouts]');
    const cSlider = container.querySelector('[data-slider="logc"]');
    const cLbl = container.querySelector('[data-c-lbl]');
    const typeBtns = container.querySelectorAll('[data-type]');

    function render() {
      const hConc = isStrong ? conc : (-KA_WEAK + Math.sqrt(KA_WEAK * KA_WEAK + 4 * KA_WEAK * conc)) / 2;
      const pctIon = (hConc / conc) * 100;
      const ph = -Math.log10(hConc);
      const condPct = Math.min(100, Math.max(4, (Math.log10(hConc) + 4) / 4 * 100));
      const ratePct = condPct;

      cLbl.textContent = `${conc.toFixed(conc < 0.1 ? 3 : 2)} mol dm⁻³`;
      typeBtns.forEach((b) => b.classList.toggle('active', (b.dataset.type === 'strong') === isStrong));

      // Deterministic particle layout (6 to 24 molecules depending on concentration)
      const totalMols = Math.max(6, Math.min(24, Math.round(6 + ((Math.log10(conc) + 2) / 2) * 18)));
      const dissociated = isStrong ? totalMols : Math.max(1, Math.round(totalMols * Math.max(0.05, pctIon / 100)));

      let particlesSvg = '';
      for (let i = 0; i < totalMols; i++) {
        const col = i % 6;
        const row = Math.floor(i / 6);
        const cx = 48 + col * 42 + ((row % 2) * 12);
        const cy = 48 + row * 40;
        if (i < dissociated) {
          // Dissociated H+ and A-
          particlesSvg += `
            <circle cx="${cx - 10}" cy="${cy - 4}" r="6.5" fill="var(--danger)" />
            <text x="${cx - 10}" y="${cy - 1}" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="800">H⁺</text>
            <circle cx="${cx + 10}" cy="${cy + 5}" r="8.5" fill="var(--accent)" />
            <text x="${cx + 10}" y="${cy + 8}" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="800">A⁻</text>
          `;
        } else {
          // Intact HA molecule
          particlesSvg += `
            <rect x="${cx - 14}" y="${cy - 9}" width="28" height="18" rx="9" fill="var(--surface)" stroke="var(--svg-muted)" stroke-width="1.6" />
            <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" fill="var(--svg-ink)" font-size="8.5" font-weight="700">HA</text>
          `;
        }
      }

      svgWrap.innerHTML = `
        <svg viewBox="0 0 640 220" class="physics-svg" role="img" aria-label="Particle model of strong vs weak acid">
          <rect x="0" y="0" width="640" height="220" fill="var(--svg-sky)" />

          <!-- Beaker / Particle Box -->
          <rect x="20" y="18" width="290" height="184" rx="10" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5" />
          <text x="165" y="13" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5" font-weight="700">PARTICLE VIEW (${isStrong ? '100% IONIZED' : `${pctIon.toFixed(1)}% IONIZED`})</text>
          ${particlesSvg}

          <!-- Right Panel: 3 Experimental Distinguishing Tests -->
          <text x="335" y="34" fill="var(--svg-ink)" font-size="12" font-weight="800">3 Experimental Tests (Depend on [H⁺] &amp; [ions])</text>

          <!-- 1. Electrical Conductivity -->
          <text x="335" y="62" fill="var(--svg-muted)" font-size="11" font-weight="700">1. Electrical Conductivity</text>
          <rect x="335" y="69" width="275" height="16" rx="8" fill="var(--surface)" stroke="var(--border)" />
          <rect x="335" y="69" width="${(2.75 * condPct).toFixed(1)}" height="16" rx="8" fill="var(--accent)" />

          <!-- 2. Rate of Reaction with Mg / CaCO3 -->
          <text x="335" y="112" fill="var(--svg-muted)" font-size="11" font-weight="700">2. Rate with Mg(s) or CaCO₃(s) (Effervescence)</text>
          <rect x="335" y="119" width="275" height="16" rx="8" fill="var(--surface)" stroke="var(--border)" />
          <rect x="335" y="119" width="${(2.75 * ratePct).toFixed(1)}" height="16" rx="8" fill="var(--warn)" />

          <!-- 3. pH Meter -->
          <text x="335" y="162" fill="var(--svg-muted)" font-size="11" font-weight="700">3. pH Meter Reading (Lower = More [H⁺])</text>
          <rect x="335" y="169" width="120" height="32" rx="6" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.6" />
          <text x="395" y="190" text-anchor="middle" fill="var(--danger)" font-size="15" font-weight="800">pH ${ph.toFixed(2)}</text>
          <text x="468" y="189" fill="var(--svg-muted)" font-size="11">[H⁺] = ${formatSci(hConc, 2)} M</text>
        </svg>
      `;

      readouts.innerHTML = `
        <div class="sim-readout"><span class="ro-label">Dissociation</span><span class="ro-val">${isStrong ? '100% (→)' : `${pctIon.toFixed(2)}% (⇌)`}</span></div>
        <div class="sim-readout"><span class="ro-label">[H⁺]</span><span class="ro-val">${formatSciHtml(hConc, 3)} mol dm⁻³</span></div>
        <div class="sim-readout"><span class="ro-label">pH</span><span class="ro-val">${ph.toFixed(2)}</span></div>
        <div class="sim-readout"><span class="ro-label">Conductivity</span><span class="ro-val">${condPct > 65 ? 'High' : condPct > 35 ? 'Moderate' : 'Low'}</span></div>
      `;
    }

    typeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        isStrong = btn.dataset.type === 'strong';
        render();
      });
    });
    cSlider.addEventListener('input', () => {
      conc = Math.pow(10, Number(cSlider.value));
      render();
    });
    container.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        if (p === 'eq-strong') { isStrong = true; conc = 0.10; cSlider.value = '-1'; }
        else if (p === 'eq-weak') { isStrong = false; conc = 0.10; cSlider.value = '-1'; }
        else if (p === 'dil-strong') { isStrong = true; conc = 0.01; cSlider.value = '-2'; }
        else if (p === 'conc-weak') { isStrong = false; conc = 1.00; cSlider.value = '0'; }
        render();
      });
    });

    render();
  }

  // ---------------------------------------------------------------------------
  // 7. R3.1 Ka / Kb & Conjugate Pair Seesaw (HL)
  // ---------------------------------------------------------------------------
  function mountKaKbSeesaw(container, spec) {
    const ACIDS = [
      { id: 'hf', label: 'HF / F⁻', pka: 3.17 },
      { id: 'hcooh', label: 'HCOOH / HCOO⁻', pka: 3.75 },
      { id: 'ch3cooh', label: 'CH₃COOH / CH₃COO⁻', pka: 4.76 },
      { id: 'hcn', label: 'HCN / CN⁻', pka: 9.21 },
      { id: 'nh4', label: 'NH₄⁺ / NH₃', pka: 9.25 }
    ];

    let pka = spec.initialPka !== undefined ? spec.initialPka : 4.76;
    let pairLabel = 'CH₃COOH / CH₃COO⁻';

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE HL MODEL · K<sub>a</sub> × K<sub>b</sub> = K<sub>w</sub></span>
            <h4 class="diagram-title">${esc(spec.title || 'Why a Weaker Acid Always Has a Stronger Conjugate Base')}</h4>
          </div>
          <div class="sim-presets">
            ${ACIDS.map((a) => `<button type="button" class="preset-chip" data-pka="${a.pka}" data-lbl="${esc(a.label)}">${esc(a.label)}</button>`).join('')}
          </div>
        </div>
        <div class="sim-svg-wrap" data-svg-wrap></div>
        <div class="sim-controls">
          <div class="sim-slider-row">
            <label><strong>Acid p<em>K</em><sub>a</sub>:</strong> <span data-pka-lbl>${pka.toFixed(2)}</span> (${esc(pairLabel)})</label>
            <span class="diagram-hint">Watch p<em>K</em><sub>a</sub> + p<em>K</em><sub>b</sub> = 14.00 stay locked at 298 K</span>
          </div>
          <input type="range" class="sim-range" min="1.5" max="11.5" step="0.05" value="${pka}" data-slider="pka" />
          <div class="sim-readout-grid" data-readouts></div>
        </div>
      </div>
    `;

    const svgWrap = container.querySelector('[data-svg-wrap]');
    const readouts = container.querySelector('[data-readouts]');
    const slider = container.querySelector('[data-slider="pka"]');
    const pkaLbl = container.querySelector('[data-pka-lbl]');

    function render() {
      const pkb = 14.0 - pka;
      const ka = Math.pow(10, -pka);
      const kb = Math.pow(10, -pkb);
      // For a 0.10 M acid solution: [H+] ≈ sqrt(Ka * 0.10)
      const hConc = (-ka + Math.sqrt(ka * ka + 4 * ka * 0.10)) / 2;
      const pct = (hConc / 0.10) * 100;

      // Strength bars (lower pK = stronger = taller bar)
      const acidStrength = Math.max(8, Math.min(100, ((12 - pka) / 11) * 100));
      const baseStrength = Math.max(8, Math.min(100, ((12 - pkb) / 11) * 100));

      pkaLbl.textContent = `${pka.toFixed(2)} — ${pairLabel}`;

      svgWrap.innerHTML = `
        <svg viewBox="0 0 640 215" class="physics-svg" role="img" aria-label="Conjugate acid-base strength seesaw">
          <rect x="0" y="0" width="640" height="215" fill="var(--svg-sky)" />

          <!-- Top equation banner -->
          <text x="320" y="25" text-anchor="middle" fill="var(--svg-ink)" font-size="13" font-weight="800">pKₐ (${pka.toFixed(2)})  +  pK_b (${pkb.toFixed(2)})  =  14.00</text>

          <!-- Left column: Acid HA -->
          <rect x="44" y="42" width="246" height="154" rx="10" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.4" />
          <text x="167" y="64" text-anchor="middle" fill="var(--danger)" font-size="12.5" font-weight="800">Acid (HA) Strength</text>
          <text x="167" y="82" text-anchor="middle" fill="var(--svg-muted)" font-size="11">Kₐ = [H⁺][A⁻] / [HA]</text>
          <rect x="68" y="96" width="198" height="20" rx="10" fill="var(--svg-sky)" stroke="var(--border)" />
          <rect x="68" y="96" width="${(1.98 * acidStrength).toFixed(1)}" height="20" rx="10" fill="var(--danger)" />
          <text x="167" y="140" text-anchor="middle" fill="var(--svg-ink)" font-size="12" font-weight="700">pKₐ = ${pka.toFixed(2)}  (${pka < 4.5 ? 'Stronger weak acid' : pka > 8 ? 'Very weak acid' : 'Moderate weak acid'})</text>
          <text x="167" y="160" text-anchor="middle" fill="var(--svg-muted)" font-size="11">In 0.10 M HA: ${pct < 0.1 ? pct.toExponential(1) : pct.toFixed(2)}% dissociated</text>
          <text x="167" y="179" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">Smaller pKₐ → larger numerator [H⁺][A⁻]</text>

          <!-- Center link arrow -->
          <text x="320" y="114" text-anchor="middle" fill="var(--svg-ink)" font-size="18" font-weight="800">⇄</text>
          <text x="320" y="134" text-anchor="middle" fill="var(--svg-muted)" font-size="10" font-weight="700">Conjugate</text>
          <text x="320" y="147" text-anchor="middle" fill="var(--svg-muted)" font-size="10" font-weight="700">Pair</text>

          <!-- Right column: Conjugate Base A- -->
          <rect x="350" y="42" width="246" height="154" rx="10" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.4" />
          <text x="473" y="64" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="800">Conjugate Base (A⁻) Strength</text>
          <text x="473" y="82" text-anchor="middle" fill="var(--svg-muted)" font-size="11">K_b = K_w / Kₐ</text>
          <rect x="374" y="96" width="198" height="20" rx="10" fill="var(--svg-sky)" stroke="var(--border)" />
          <rect x="374" y="96" width="${(1.98 * baseStrength).toFixed(1)}" height="20" rx="10" fill="var(--accent)" />
          <text x="473" y="140" text-anchor="middle" fill="var(--svg-ink)" font-size="12" font-weight="700">pK_b = ${pkb.toFixed(2)}  (${pkb < 5 ? 'Stronger conj. base' : pkb > 9.5 ? 'Very weak conj. base' : 'Moderate conj. base'})</text>
          <text x="473" y="160" text-anchor="middle" fill="var(--svg-muted)" font-size="11">Hydrolyses H₂O ${pkb < 7 ? 'readily (basic salt!)' : 'barely'}</text>
          <text x="473" y="179" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">Dividing K_w by small Kₐ gives larger K_b</text>
        </svg>
      `;

      readouts.innerHTML = `
        <div class="sim-readout"><span class="ro-label">Kₐ = 10⁻ᵖᴷᵃ</span><span class="ro-val">${formatSciHtml(ka, 3)}</span></div>
        <div class="sim-readout"><span class="ro-label">pKₐ</span><span class="ro-val">${pka.toFixed(2)}</span></div>
        <div class="sim-readout"><span class="ro-label">K_b = K_w / Kₐ</span><span class="ro-val">${formatSciHtml(kb, 3)}</span></div>
        <div class="sim-readout"><span class="ro-label">pK_b = 14 − pKₐ</span><span class="ro-val">${pkb.toFixed(2)}</span></div>
      `;
    }

    slider.addEventListener('input', () => {
      pka = Number(slider.value);
      pairLabel = 'Custom HA / A⁻';
      render();
    });
    container.querySelectorAll('[data-pka]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pka = Number(btn.dataset.pka);
        pairLabel = btn.dataset.lbl;
        slider.value = String(pka);
        render();
      });
    });

    render();
  }

  // ---------------------------------------------------------------------------
  // 8. R3.1 Salt Hydrolysis Predictor (HL)
  // ---------------------------------------------------------------------------
  function mountSaltHydrolysisLab(container, spec) {
    const SALTS = [
      {
        id: 'nacl',
        formula: 'NaCl',
        cation: 'Na⁺ (from strong base NaOH)',
        anion: 'Cl⁻ (from strong acid HCl)',
        hydrolyses: 'Neither ion hydrolyses water',
        equation: 'Na⁺(aq) + Cl⁻(aq) + H₂O(l) → no proton transfer',
        outcome: 'NEUTRAL (pH = 7)',
        color: 'var(--ok)',
        why: 'Both ions are conjugates of strong parents, so their Kₐ and K_b are negligibly small.'
      },
      {
        id: 'ch3coona',
        formula: 'CH₃COONa',
        cation: 'Na⁺ (from strong base NaOH — spectator)',
        anion: 'CH₃COO⁻ (conjugate base of weak acid CH₃COOH)',
        hydrolyses: 'Anion hydrolyses water → releases OH⁻',
        equation: 'CH₃COO⁻(aq) + H₂O(l) ⇌ CH₃COOH(aq) + OH⁻(aq)',
        outcome: 'BASIC (pH > 7)',
        color: 'var(--accent)',
        why: 'Weak parent acid → appreciable conjugate base CH₃COO⁻ abstracts H⁺ from water.'
      },
      {
        id: 'na2co3',
        formula: 'Na₂CO₃',
        cation: 'Na⁺ (from strong base NaOH — spectator)',
        anion: 'CO₃²⁻ (conjugate base of weak acid HCO₃⁻)',
        hydrolyses: 'Anion hydrolyses water → releases OH⁻',
        equation: 'CO₃²⁻(aq) + H₂O(l) ⇌ HCO₃⁻(aq) + OH⁻(aq)',
        outcome: 'BASIC (pH > 7)',
        color: 'var(--accent)',
        why: 'CO₃²⁻ is a strong enough conjugate base to accept H⁺ from water, raising pH well above 7.'
      },
      {
        id: 'nh4cl',
        formula: 'NH₄Cl',
        cation: 'NH₄⁺ (conjugate acid of weak base NH₃)',
        anion: 'Cl⁻ (from strong acid HCl — spectator)',
        hydrolyses: 'Cation hydrolyses water → releases H₃O⁺',
        equation: 'NH₄⁺(aq) + H₂O(l) ⇌ NH₃(aq) + H₃O⁺(aq)',
        outcome: 'ACIDIC (pH < 7)',
        color: 'var(--danger)',
        why: 'Weak parent base NH₃ → its conjugate acid NH₄⁺ donates H⁺ to water.'
      },
      {
        id: 'fecl3',
        formula: 'FeCl₃ / AlCl₃',
        cation: '[Fe(H₂O)₆]³⁺ (small, high-charge 3+ metal ion)',
        anion: 'Cl⁻ (from strong acid HCl — spectator)',
        hydrolyses: 'Hydrated 3+ cation polarizes O–H bonds → releases H⁺',
        equation: '[Fe(H₂O)₆]³⁺(aq) ⇌ [Fe(H₂O)₅(OH)]²⁺(aq) + H⁺(aq)',
        outcome: 'ACIDIC (pH < 7)',
        color: 'var(--danger)',
        why: 'High charge density of Fe³⁺/Al³⁺ pulls electron density from coordinated H₂O, weakening O–H bonds so a proton dissociates.'
      },
      {
        id: 'nh4ch3coo',
        formula: 'NH₄CH₃COO',
        cation: 'NH₄⁺ (from weak base NH₃, pKₐ = 9.25)',
        anion: 'CH₃COO⁻ (from weak acid CH₃COOH, pK_b = 9.24)',
        hydrolyses: 'BOTH ions hydrolyse water',
        equation: 'Compare Kₐ(cation) vs. K_b(anion)',
        outcome: 'DEPENDS ON Kₐ vs K_b (here ≈ 7)',
        color: 'var(--solid)',
        why: 'If Kₐ(cation) > K_b(anion) → acidic; if K_b(anion) > Kₐ(cation) → basic. Cannot generalize without data!'
      }
    ];

    let activeId = 'ch3coona';

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE HL PREDICTOR · SALT HYDROLYSIS</span>
            <h4 class="diagram-title">${esc(spec.title || 'Trace Each Ion Back to Its Parent Acid & Base')}</h4>
          </div>
          <div class="sim-presets">
            ${SALTS.map((s) => `<button type="button" class="preset-chip" data-salt="${s.id}">${esc(s.formula)}</button>`).join('')}
          </div>
        </div>
        <div class="sim-svg-wrap" data-svg-wrap></div>
        <div class="sim-controls">
          <div class="sim-readout-grid" data-readouts></div>
        </div>
      </div>
    `;

    const svgWrap = container.querySelector('[data-svg-wrap]');
    const readouts = container.querySelector('[data-readouts]');

    function render() {
      const s = SALTS.find((x) => x.id === activeId) || SALTS[0];
      container.querySelectorAll('[data-salt]').forEach((b) => {
        b.classList.toggle('active', b.dataset.salt === s.id);
      });

      svgWrap.innerHTML = `
        <svg viewBox="0 0 640 205" class="physics-svg" role="img" aria-label="Salt hydrolysis pathway for ${esc(s.formula)}">
          <rect x="0" y="0" width="640" height="205" fill="var(--svg-sky)" />

          <!-- Salt box -->
          <rect x="235" y="12" width="170" height="36" rx="8" fill="var(--surface)" stroke="${s.color}" stroke-width="1.8" />
          <text x="320" y="35" text-anchor="middle" fill="var(--svg-ink)" font-size="14" font-weight="800">${esc(s.formula)}(aq)</text>

          <!-- Split arrows -->
          <line x1="275" y1="48" x2="170" y2="70" stroke="var(--svg-muted)" stroke-width="1.5" />
          <line x1="365" y1="48" x2="470" y2="70" stroke="var(--svg-muted)" stroke-width="1.5" />

          <!-- Cation box -->
          <rect x="24" y="70" width="286" height="44" rx="8" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="167" y="88" text-anchor="middle" fill="var(--svg-muted)" font-size="10" font-weight="700">CATION (FROM PARENT BASE)</text>
          <text x="167" y="105" text-anchor="middle" fill="var(--svg-ink)" font-size="11.5" font-weight="700">${esc(s.cation)}</text>

          <!-- Anion box -->
          <rect x="330" y="70" width="286" height="44" rx="8" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="473" y="88" text-anchor="middle" fill="var(--svg-muted)" font-size="10" font-weight="700">ANION (FROM PARENT ACID)</text>
          <text x="473" y="105" text-anchor="middle" fill="var(--svg-ink)" font-size="11.5" font-weight="700">${esc(s.anion)}</text>

          <!-- Hydrolysis equilibrium box -->
          <rect x="24" y="128" width="592" height="64" rx="8" fill="var(--surface)" stroke="${s.color}" stroke-width="1.6" />
          <text x="320" y="147" text-anchor="middle" fill="${s.color}" font-size="11.5" font-weight="800">${esc(s.outcome)}  ·  ${esc(s.hydrolyses)}</text>
          <text x="320" y="172" text-anchor="middle" fill="var(--svg-ink)" font-size="13" font-weight="700">${esc(s.equation)}</text>
        </svg>
      `;

      readouts.innerHTML = `
        <div class="sim-readout" style="grid-column:1 / -1;"><span class="ro-label">Why? (From Kₐ × K_b = K_w)</span><span class="ro-val" style="font-size:13px;font-weight:500;">${esc(s.why)}</span></div>
      `;
    }

    container.querySelectorAll('[data-salt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.salt;
        render();
      });
    });

    render();
  }

  // ---------------------------------------------------------------------------
  // 9. R3.1 Interactive 4-Curve Titration & Indicator Matcher (SL + HL)
  // ---------------------------------------------------------------------------
  function mountTitrationCurveExplorer(container, spec) {
    const INDICATORS = [
      { id: 'none', name: 'No Indicator', low: 0, high: 0, pkin: 0, cLow: '', cHigh: '' },
      { id: 'mo', name: 'Methyl orange (3.1–4.4)', low: 3.1, high: 4.4, pkin: 3.7, cLow: 'Red', cHigh: 'Yellow' },
      { id: 'bcg', name: 'Bromocresol green (3.8–5.4)', low: 3.8, high: 5.4, pkin: 4.7, cLow: 'Yellow', cHigh: 'Blue' },
      { id: 'btb', name: 'Bromothymol blue (6.0–7.6)', low: 6.0, high: 7.6, pkin: 7.0, cLow: 'Yellow', cHigh: 'Blue' },
      { id: 'phph', name: 'Phenolphthalein (8.3–10.0)', low: 8.3, high: 10.0, pkin: 9.3, cLow: 'Colourless', cHigh: 'Pink' }
    ];

    const CURVES = {
      sasb: {
        label: 'Strong Acid + Strong Base (HCl + NaOH)',
        xLabel: 'Volume of 0.10 M NaOH added (cm³)',
        eqPh: 7.0,
        vertLow: 3.0,
        vertHigh: 11.0,
        hasHalfEq: false,
        pka: null,
        calcPh(v) {
          const va = 25, ca = 0.10, cb = 0.10;
          if (Math.abs(v - 25) < 0.05) return 7.0;
          if (v < 25) {
            const h = (ca * va - cb * v) / (va + v);
            return -Math.log10(Math.max(1e-7, h));
          }
          const oh = (cb * v - ca * va) / (va + v);
          return 14 + Math.log10(Math.max(1e-7, oh));
        }
      },
      wasb: {
        label: 'Weak Acid + Strong Base (CH₃COOH + NaOH)',
        xLabel: 'Volume of 0.10 M NaOH added (cm³)',
        eqPh: 8.72,
        vertLow: 7.0,
        vertHigh: 10.5,
        hasHalfEq: true,
        pka: 4.76,
        calcPh(v) {
          const ka = 1.74e-5, va = 25, ca = 0.10, cb = 0.10;
          if (v <= 0.01) return -Math.log10(Math.sqrt(ka * ca));
          if (v < 24.85) {
            const nA = cb * v;
            const nHA = ca * va - nA;
            return 4.76 + Math.log10(nA / nHA);
          }
          if (Math.abs(v - 25) <= 0.15) {
            const cSalt = (ca * va) / (va + 25);
            const kb = 1e-14 / ka;
            const oh = Math.sqrt(kb * cSalt);
            return 14 + Math.log10(oh);
          }
          const oh = (cb * v - ca * va) / (va + v);
          return 14 + Math.log10(Math.max(1e-7, oh));
        }
      },
      sawb: {
        label: 'Weak Base + Strong Acid (NH₃ + HCl)',
        xLabel: 'Volume of 0.10 M HCl added (cm³)',
        eqPh: 5.28,
        vertLow: 3.5,
        vertHigh: 7.0,
        hasHalfEq: true,
        pka: 9.25,
        calcPh(v) {
          const kb = 1.78e-5, vb = 25, cb = 0.10, ca = 0.10;
          if (v <= 0.01) return 14 + Math.log10(Math.sqrt(kb * cb));
          if (v < 24.85) {
            const nBH = ca * v;
            const nB = cb * vb - nBH;
            const poh = 4.75 + Math.log10(nBH / nB);
            return 14 - poh;
          }
          if (Math.abs(v - 25) <= 0.15) {
            const cSalt = (cb * vb) / (vb + 25);
            const ka = 1e-14 / kb;
            const h = Math.sqrt(ka * cSalt);
            return -Math.log10(h);
          }
          const h = (ca * v - cb * vb) / (vb + v);
          return -Math.log10(Math.max(1e-7, h));
        }
      },
      wawb: {
        label: 'Weak Acid + Weak Base (CH₃COOH + NH₃)',
        xLabel: 'Volume of 0.10 M NH₃ added (cm³)',
        eqPh: 7.0,
        vertLow: 6.4,
        vertHigh: 7.6,
        hasHalfEq: true,
        pka: 4.76,
        calcPh(v) {
          const ka = 1.74e-5, va = 25, ca = 0.10, cb = 0.10;
          if (v <= 0.01) return -Math.log10(Math.sqrt(ka * ca));
          if (v < 24.4) {
            const nA = cb * v;
            const nHA = ca * va - nA;
            return 4.76 + Math.log10(nA / nHA);
          }
          if (v <= 25.6) {
            return 7.0 + (v - 25) * 1.1;
          }
          const nExcess = cb * (v - 25);
          const nNH4 = ca * va;
          const poh = 4.75 + Math.log10(nNH4 / nExcess);
          return Math.min(10.8, 14 - poh);
        }
      }
    };

    let curveKey = spec.initialCurve || 'wasb';
    let indKey = spec.initialIndicator || 'phph';
    let vol = spec.initialVol !== undefined ? spec.initialVol : 12.5;

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE TITRATION &amp; INDICATOR LAB</span>
            <h4 class="diagram-title">${esc(spec.title || 'Explore All 4 Titration Curves, Half-Equivalence & Indicator Choice')}</h4>
          </div>
          <div class="sim-presets">
            <button type="button" class="preset-chip" data-curve="sasb">SA + SB</button>
            <button type="button" class="preset-chip" data-curve="wasb">WA + SB</button>
            <button type="button" class="preset-chip" data-curve="sawb">WB + SA</button>
            <button type="button" class="preset-chip" data-curve="wawb">WA + WB</button>
          </div>
        </div>
        <div class="sim-svg-wrap" data-svg-wrap></div>
        <div class="sim-controls">
          <div class="sim-slider-row">
            <label><strong>Titrant Volume Added, <em>V</em>:</strong> <span data-v-lbl>${vol.toFixed(1)} cm³</span></label>
            <div style="display:flex;gap:6px;">
              <button type="button" class="preset-chip" data-jump-v="12.5">Half-Eq (12.5 cm³)</button>
              <button type="button" class="preset-chip" data-jump-v="25.0">Equivalence (25.0 cm³)</button>
            </div>
          </div>
          <input type="range" class="sim-range" min="0" max="50" step="0.5" value="${vol}" data-slider="vol" />

          <div class="sim-slider-row" style="margin-top:10px;">
            <span><strong>Overlay IB Data Booklet Indicator:</strong></span>
            <div class="sim-mode-pills">
              ${INDICATORS.map((ind) => `<button type="button" class="pill-btn" data-ind="${ind.id}">${esc(ind.name)}</button>`).join('')}
            </div>
          </div>

          <div class="sim-readout-grid" data-readouts></div>
        </div>
      </div>
    `;

    const svgWrap = container.querySelector('[data-svg-wrap]');
    const readouts = container.querySelector('[data-readouts]');
    const vSlider = container.querySelector('[data-slider="vol"]');
    const vLbl = container.querySelector('[data-v-lbl]');

    function render() {
      const c = CURVES[curveKey];
      const ind = INDICATORS.find((x) => x.id === indKey) || INDICATORS[0];
      const curPh = c.calcPh(vol);

      vLbl.textContent = `${vol.toFixed(1)} cm³`;
      container.querySelectorAll('[data-curve]').forEach((b) => b.classList.toggle('active', b.dataset.curve === curveKey));
      container.querySelectorAll('[data-ind]').forEach((b) => b.classList.toggle('active', b.dataset.ind === indKey));

      const xMin = 58, xMax = 590, yTop = 24, yBot = 204;
      const vx = (v) => xMin + (v / 50) * (xMax - xMin);
      const py = (p) => yBot - (Math.max(0, Math.min(14, p)) / 14) * (yBot - yTop);

      // Build smooth curve path
      const pts = [];
      for (let v = 0; v <= 50; v += 0.25) {
        pts.push(`${v === 0 ? 'M' : 'L'}${vx(v).toFixed(1)},${py(c.calcPh(v)).toFixed(1)}`);
      }
      const pathD = pts.join(' ');

      // Indicator band & validity check
      let indBandSvg = '';
      let indVerdict = 'Select an indicator above';
      if (ind.id !== 'none') {
        const yHi = py(ind.high);
        const yLo = py(ind.low);
        const isValid = curveKey !== 'wawb' && ind.low >= c.vertLow - 0.1 && ind.high <= c.vertHigh + 0.1;
        const bandColor = isValid ? 'var(--ok)' : 'var(--danger)';
        indBandSvg = `
          <rect x="${xMin}" y="${yHi.toFixed(1)}" width="${xMax - xMin}" height="${(yLo - yHi).toFixed(1)}" fill="${bandColor}" opacity="0.16" />
          <line x1="${xMin}" y1="${py(ind.pkin).toFixed(1)}" x2="${xMax}" y2="${py(ind.pkin).toFixed(1)}" stroke="${bandColor}" stroke-width="1.2" stroke-dasharray="4 3" />
          <text x="${xMax - 6}" y="${(yHi + 12).toFixed(1)}" text-anchor="end" fill="${bandColor}" font-size="10.5" font-weight="800">${esc(ind.name)} — ${isValid ? 'VALID' : 'NOT SUITABLE'}</text>
        `;
        indVerdict = isValid
          ? `VALID: ${ind.low}–${ind.high} fits inside the steep jump (${c.vertLow}–${c.vertHigh})`
          : curveKey === 'wawb'
          ? 'NO indicator works: WA+WB has no sharp vertical jump!'
          : `INVALID: ${ind.low}–${ind.high} misses the vertical jump (${c.vertLow}–${c.vertHigh})`;
      }

      // Buffer zone shading for weak curves
      const bufferSvg = c.hasHalfEq
        ? `<rect x="${vx(4).toFixed(1)}" y="${yTop}" width="${(vx(21) - vx(4)).toFixed(1)}" height="${yBot - yTop}" fill="var(--solid)" opacity="0.07" />
           <text x="${vx(12.5).toFixed(1)}" y="${yTop + 13}" text-anchor="middle" fill="var(--solid)" font-size="10" font-weight="700">Buffer Region</text>
           <circle cx="${vx(12.5).toFixed(1)}" cy="${py(c.pka).toFixed(1)}" r="4.5" fill="var(--solid)" />
           <text x="${(vx(12.5) + 8).toFixed(1)}" y="${(py(c.pka) + 14).toFixed(1)}" fill="var(--solid)" font-size="10" font-weight="800">Half-Eq: pH = pKₐ (${c.pka.toFixed(2)})</text>`
        : '';

      svgWrap.innerHTML = `
        <svg viewBox="0 0 640 245" class="physics-svg" role="img" aria-label="${esc(c.label)}">
          <rect x="0" y="0" width="640" height="245" fill="var(--svg-sky)" />

          ${bufferSvg}
          ${indBandSvg}

          <!-- Axes -->
          <line x1="${xMin}" y1="${yBot}" x2="${xMax}" y2="${yBot}" stroke="var(--svg-ink)" stroke-width="1.6" />
          <line x1="${xMin}" y1="${yTop}" x2="${xMin}" y2="${yBot}" stroke="var(--svg-ink)" stroke-width="1.6" />

          <!-- Horizontal pH 7 guide -->
          <line x1="${xMin}" y1="${py(7).toFixed(1)}" x2="${xMax}" y2="${py(7).toFixed(1)}" stroke="var(--svg-muted)" stroke-width="1" stroke-dasharray="3 3" opacity="0.55" />

          ${[0, 2, 4, 6, 7, 8, 10, 12, 14]
            .map((n) => `<text x="${xMin - 8}" y="${(py(n) + 3.5).toFixed(1)}" text-anchor="end" fill="var(--svg-muted)" font-size="9.5">${n}</text>`)
            .join('')}
          ${[0, 12.5, 25, 37.5, 50]
            .map((v) => `<text x="${vx(v).toFixed(1)}" y="${yBot + 15}" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">${v}</text>`)
            .join('')}

          <text x="324" y="236" text-anchor="middle" fill="var(--svg-ink)" font-size="11" font-weight="700">${esc(c.xLabel)}</text>
          <text x="18" y="114" text-anchor="middle" transform="rotate(-90 18 114)" fill="var(--svg-ink)" font-size="11" font-weight="700">pH</text>

          <!-- Curve -->
          <path d="${pathD}" fill="none" stroke="var(--accent)" stroke-width="2.6" />

          <!-- Equivalence point marker -->
          <circle cx="${vx(25).toFixed(1)}" cy="${py(c.eqPh).toFixed(1)}" r="5" fill="var(--danger)" />
          <text x="${(vx(25) + 8).toFixed(1)}" y="${(py(c.eqPh) + 4).toFixed(1)}" fill="var(--danger)" font-size="10.5" font-weight="800">Eq. pt (pH ${c.eqPh.toFixed(1)})</text>

          <!-- Live cursor -->
          <line x1="${vx(vol).toFixed(1)}" y1="${yTop}" x2="${vx(vol).toFixed(1)}" y2="${yBot}" stroke="var(--svg-ink)" stroke-width="1" stroke-dasharray="2 2" opacity="0.5" />
          <circle cx="${vx(vol).toFixed(1)}" cy="${py(curPh).toFixed(1)}" r="6" fill="var(--warn)" stroke="var(--surface)" stroke-width="2" />
        </svg>
      `;

      readouts.innerHTML = `
        <div class="sim-readout"><span class="ro-label">Current pH at V = ${vol.toFixed(1)} cm³</span><span class="ro-val">${curPh.toFixed(2)}</span></div>
        <div class="sim-readout"><span class="ro-label">Equivalence pH</span><span class="ro-val">${c.eqPh.toFixed(2)}</span></div>
        <div class="sim-readout" style="grid-column:span 2;"><span class="ro-label">Indicator Verdict</span><span class="ro-val" style="font-size:12.5px;">${esc(indVerdict)}</span></div>
      `;
    }

    container.querySelectorAll('[data-curve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        curveKey = btn.dataset.curve;
        render();
      });
    });
    container.querySelectorAll('[data-ind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        indKey = btn.dataset.ind;
        render();
      });
    });
    vSlider.addEventListener('input', () => {
      vol = Number(vSlider.value);
      render();
    });
    container.querySelectorAll('[data-jump-v]').forEach((btn) => {
      btn.addEventListener('click', () => {
        vol = Number(btn.dataset.jumpV);
        vSlider.value = String(vol);
        render();
      });
    });

    render();
  }

  // ---------------------------------------------------------------------------
  // 10. R3.1 Buffer & Henderson-Hasselbalch Ratio Lab (HL)
  // ---------------------------------------------------------------------------
  function mountBufferHhLab(container, spec) {
    const PKA = 4.76; // CH3COOH
    let nHA = 0.50;
    let nA = 0.50;
    let volDm3 = 1.0;
    let lastEvent = 'Initial equimolar buffer: [A⁻] = [HA] → log(1) = 0 → pH = pKₐ = 4.76';

    container.innerHTML = `
      <div class="diagram-card">
        <div class="diagram-header">
          <div>
            <span class="diagram-kicker">INTERACTIVE HL BUFFER LAB · HENDERSON–HASSELBALCH</span>
            <h4 class="diagram-title">${esc(spec.title || 'Why Buffers Resist pH Change — And Why Dilution Cancels V')}</h4>
          </div>
          <div class="sim-presets">
            <button type="button" class="preset-chip" data-act="addH">+0.05 mol H⁺</button>
            <button type="button" class="preset-chip" data-act="addOH">+0.05 mol OH⁻</button>
            <button type="button" class="preset-chip" data-act="dil2">Dilute 2×</button>
            <button type="button" class="preset-chip" data-act="dil10">Dilute 10×</button>
            <button type="button" class="preset-chip" data-act="reset">Reset (1:1)</button>
          </div>
        </div>
        <div class="sim-svg-wrap" data-svg-wrap></div>
        <div class="sim-controls">
          <div class="sim-readout-grid" data-readouts></div>
        </div>
      </div>
    `;

    const svgWrap = container.querySelector('[data-svg-wrap]');
    const readouts = container.querySelector('[data-readouts]');

    function render() {
      const cHA = nHA / volDm3;
      const cA = nA / volDm3;
      const broken = nHA <= 0.005 || nA <= 0.005;
      const ratio = nA / Math.max(0.001, nHA);
      const ph = broken ? (nHA <= 0.005 ? 12.0 : 2.0) : PKA + Math.log10(ratio);

      const haHeight = Math.max(8, Math.min(115, (nHA / 1.0) * 115));
      const aHeight = Math.max(8, Math.min(115, (nA / 1.0) * 115));

      svgWrap.innerHTML = `
        <svg viewBox="0 0 640 215" class="physics-svg" role="img" aria-label="Buffer mole bars and Henderson-Hasselbalch equation">
          <rect x="0" y="0" width="640" height="215" fill="var(--svg-sky)" />

          <!-- Left: Mole reservoirs -->
          <text x="155" y="24" text-anchor="middle" fill="var(--svg-ink)" font-size="12" font-weight="800">Buffer Reservoirs (V = ${volDm3.toFixed(1)} dm³)</text>
          <line x1="45" y1="168" x2="265" y2="168" stroke="var(--svg-ink)" stroke-width="1.6" />

          <rect x="72" y="${(168 - haHeight).toFixed(1)}" width="64" height="${haHeight.toFixed(1)}" rx="6" fill="var(--danger)" opacity="0.85" />
          <text x="104" y="${(162 - haHeight).toFixed(1)}" text-anchor="middle" fill="var(--svg-ink)" font-size="11.5" font-weight="800">${nHA.toFixed(2)} mol</text>
          <text x="104" y="186" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-weight="700">CH₃COOH (HA)</text>

          <rect x="174" y="${(168 - aHeight).toFixed(1)}" width="64" height="${aHeight.toFixed(1)}" rx="6" fill="var(--accent)" opacity="0.85" />
          <text x="206" y="${(162 - aHeight).toFixed(1)}" text-anchor="middle" fill="var(--svg-ink)" font-size="11.5" font-weight="800">${nA.toFixed(2)} mol</text>
          <text x="206" y="186" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-weight="700">CH₃COO⁻ (A⁻)</text>

          <!-- Right: Live Henderson-Hasselbalch derivation -->
          <rect x="295" y="22" width="322" height="172" rx="10" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="456" y="46" text-anchor="middle" fill="var(--accent)" font-size="12" font-weight="800">LIVE HENDERSON–HASSELBALCH</text>
          <text x="456" y="76" text-anchor="middle" fill="var(--svg-ink)" font-size="13" font-weight="700">pH = 4.76 + log₁₀( [${cA.toFixed(3)}] / [${cHA.toFixed(3)}] )</text>
          <text x="456" y="102" text-anchor="middle" fill="var(--svg-muted)" font-size="11.5">= 4.76 + log₁₀( ${nA.toFixed(2)}/${volDm3.toFixed(0)} ÷ ${nHA.toFixed(2)}/${volDm3.toFixed(0)} )  ← V cancels!</text>
          <text x="456" y="128" text-anchor="middle" fill="var(--svg-muted)" font-size="11.5">= 4.76 + (${broken ? 'buffer exhausted' : Math.log10(ratio).toFixed(2)})</text>
          <rect x="372" y="142" width="168" height="36" rx="8" fill="${broken ? 'var(--danger-bg)' : 'var(--ok-bg)'}" stroke="${broken ? 'var(--danger)' : 'var(--ok)'}" stroke-width="1.5" />
          <text x="456" y="165" text-anchor="middle" fill="${broken ? 'var(--danger)' : 'var(--ok)'}" font-size="16" font-weight="800">pH = ${ph.toFixed(2)}</text>
        </svg>
      `;

      readouts.innerHTML = `
        <div class="sim-readout"><span class="ro-label">Ratio [A⁻] / [HA]</span><span class="ro-val">${ratio.toFixed(2)}</span></div>
        <div class="sim-readout"><span class="ro-label">Volume, V</span><span class="ro-val">${volDm3.toFixed(1)} dm³</span></div>
        <div class="sim-readout" style="grid-column:span 2;"><span class="ro-label">What Just Happened</span><span class="ro-val" style="font-size:12.5px;font-weight:500;">${esc(lastEvent)}</span></div>
      `;
    }

    container.querySelectorAll('[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.act;
        if (act === 'addH') {
          const delta = Math.min(0.05, nA);
          nA = Math.max(0, +(nA - delta).toFixed(2));
          nHA = +(nHA + delta).toFixed(2);
          lastEvent = 'Added 0.05 mol H⁺: A⁻ + H⁺ → HA absorbs it! (In pure water, 0.05 M H⁺ would crash pH to 1.30!)';
        } else if (act === 'addOH') {
          const delta = Math.min(0.05, nHA);
          nHA = Math.max(0, +(nHA - delta).toFixed(2));
          nA = +(nA + delta).toFixed(2);
          lastEvent = 'Added 0.05 mol OH⁻: HA + OH⁻ → A⁻ + H₂O absorbs it! (In pure water, pH would spike to 12.70!)';
        } else if (act === 'dil2') {
          volDm3 = Math.min(20, +(volDm3 * 2).toFixed(1));
          lastEvent = `Diluted to ${volDm3.toFixed(1)} dm³: BOTH [A⁻] and [HA] halved, so their ratio and pH are UNCHANGED (only capacity drops).`;
        } else if (act === 'dil10') {
          volDm3 = Math.min(20, +(volDm3 * 10).toFixed(1));
          lastEvent = `Diluted to ${volDm3.toFixed(1)} dm³: V cancels in [A⁻]/[HA], so pH is IDENTICAL!`;
        } else if (act === 'reset') {
          nHA = 0.50; nA = 0.50; volDm3 = 1.0;
          lastEvent = 'Reset to 1:1 equimolar buffer: [A⁻] = [HA] → pH = pKₐ = 4.76 (maximum buffer capacity).';
        }
        render();
      });
    });

    render();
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
      case 'ph-kw-explorer':
        mountPhKwExplorer(container, spec);
        break;
      case 'strong-weak-lab':
        mountStrongWeakLab(container, spec);
        break;
      case 'ka-kb-seesaw':
        mountKaKbSeesaw(container, spec);
        break;
      case 'salt-hydrolysis-lab':
        mountSaltHydrolysisLab(container, spec);
        break;
      case 'titration-curve-explorer':
        mountTitrationCurveExplorer(container, spec);
        break;
      case 'buffer-hh-lab':
        mountBufferHhLab(container, spec);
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
