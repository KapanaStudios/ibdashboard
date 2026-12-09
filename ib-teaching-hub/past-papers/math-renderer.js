/**
 * Zero-dependency, CSP-safe Physics & Chemistry LaTeX Math Renderer
 * Parses inline $...$ and display $$...$$ LaTeX expressions into handwritten-style
 * typographic HTML (stacked fractions, fractional exponents, radicals, vectors, Greek).
 */
(function (global) {
  const SYMBOLS = {
    '\\times': '×',
    '\\cdot': '·',
    '\\div': '÷',
    '\\pm': '±',
    '\\mp': '∓',
    '\\approx': '≈',
    '\\sim': '~',
    '\\propto': '∝',
    '\\equiv': '≡',
    '\\neq': '≠',
    '\\ne': '≠',
    '\\le': '≤',
    '\\leq': '≤',
    '\\ge': '≥',
    '\\geq': '≥',
    '\\gg': '≫',
    '\\ll': '≪',
    '\\to': '→',
    '\\rightarrow': '→',
    '\\leftarrow': '←',
    '\\leftrightarrow': '↔',
    '\\rightleftharpoons': '⇌',
    '\\Rightarrow': '⇒',
    '\\implies': '⇒',
    '\\dots': '…',
    '\\ldots': '…',
    '\\lfloor': '⌊',
    '\\rfloor': '⌋',
    '\\Leftarrow': '⇐',
    '\\Leftrightarrow': '⇔',
    '\\uparrow': '↑',
    '\\downarrow': '↓',
    '\\perp': '⊥',
    '\\parallel': '∥',
    '\\angle': '∠',
    '\\odot': '☉',
    '\\hbar': 'ℏ',
    '\\partial': '∂',
    '\\nabla': '∇',
    '\\int': '∫',
    '\\sum': '∑',
    '\\prod': '∏',
    '\\alpha': 'α',
    '\\beta': 'β',
    '\\gamma': 'γ',
    '\\Gamma': 'Γ',
    '\\delta': 'δ',
    '\\Delta': 'Δ',
    '\\epsilon': 'ε',
    '\\varepsilon': 'ε',
    '\\zeta': 'ζ',
    '\\eta': 'η',
    '\\theta': 'θ',
    '\\Theta': 'Θ',
    '\\kappa': 'κ',
    '\\lambda': 'λ',
    '\\Lambda': 'Λ',
    '\\mu': 'μ',
    '\\nu': 'ν',
    '\\pi': 'π',
    '\\Pi': 'Π',
    '\\rho': 'ρ',
    '\\sigma': 'σ',
    '\\Sigma': 'Σ',
    '\\tau': 'τ',
    '\\phi': 'φ',
    '\\varphi': 'φ',
    '\\Phi': 'Φ',
    '\\chi': 'χ',
    '\\psi': 'ψ',
    '\\Psi': 'Ψ',
    '\\omega': 'ω',
    '\\Omega': 'Ω',
    '\\infty': '∞',
    '\\degree': '°',
    '\\textdegree': '°',
    '\\circ': '°',
    '\\,': '\u2009',
    '\\:': '\u2005',
    '\\;': '\u2004',
    '\\!': '',
    '\\ ': '\u00A0',
    '\\quad': '\u2003',
    '\\qquad': '\u2003\u2003',
    '\\%': '%'
  };

  const MATH_FUNCTIONS = new Set([
    '\\ln', '\\log', '\\exp', '\\sin', '\\cos', '\\tan', '\\csc', '\\sec', '\\cot',
    '\\arcsin', '\\arccos', '\\arctan', '\\sinh', '\\cosh', '\\tanh', '\\lim',
    '\\max', '\\min', '\\det', '\\deg'
  ]);

  // Known upright words if typed bare in math mode (everything else like RT, mx, mv italicizes per-variable)
  const UPRIGHT_BARE_WORDS = new Set([
    'sin', 'cos', 'tan', 'ln', 'log', 'exp', 'lim', 'max', 'min', 'det',
    'pc', 'ly', 'AU', 'mol', 'kJ', 'Hz', 'MeV', 'eV', 'nm', 'cm', 'mm', 'km', 'kg', 'Pa', 'atm', 'dm'
  ]);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readGroup(src, idx) {
    while (idx < src.length && src[idx] === ' ') idx++;
    if (idx >= src.length) return { content: '', next: idx };
    if (src[idx] === '{') {
      let depth = 0;
      let start = idx + 1;
      let i = idx;
      for (; i < src.length; i++) {
        if (src[i] === '\\' && i + 1 < src.length) {
          i++;
          continue;
        }
        if (src[i] === '{') depth++;
        else if (src[i] === '}') {
          depth--;
          if (depth === 0) {
            return { content: src.slice(start, i), next: i + 1 };
          }
        }
      }
      return { content: src.slice(start), next: src.length };
    }
    if (src[idx] === '\\') {
      let m = src.slice(idx).match(/^\\[a-zA-Z]+|^\\./);
      if (m) return { content: m[0], next: idx + m[0].length };
    }
    return { content: src[idx], next: idx + 1 };
  }

  function renderExpr(expr) {
    let out = '';
    let i = 0;
    const len = expr.length;

    while (i < len) {
      const ch = expr[i];

      if (ch === '\\') {
        const cmdMatch = expr.slice(i).match(/^\\([a-zA-Z]+|[^a-zA-Z])/);
        if (!cmdMatch) {
          out += '\\';
          i++;
          continue;
        }
        const fullCmd = cmdMatch[0];
        i += fullCmd.length;

        if (fullCmd === '\\frac' || fullCmd === '\\dfrac' || fullCmd === '\\tfrac') {
          const num = readGroup(expr, i);
          const den = readGroup(expr, num.next);
          i = den.next;
          out += `<span class="math-frac"><span class="math-num">${renderExpr(num.content)}</span><span class="math-den">${renderExpr(den.content)}</span></span>`;
        } else if (fullCmd === '\\sqrt') {
          let rootIdx = '';
          if (expr[i] === '[') {
            const close = expr.indexOf(']', i);
            if (close !== -1) {
              rootIdx = expr.slice(i + 1, close);
              i = close + 1;
            }
          }
          const inner = readGroup(expr, i);
          i = inner.next;
          const idxHtml = rootIdx ? `<sup class="math-root-idx">${escapeHtml(rootIdx)}</sup>` : '';
          out += `<span class="math-sqrt">${idxHtml}<span class="math-rad">√</span><span class="math-radicand">${renderExpr(inner.content)}</span></span>`;
        } else if (fullCmd === '\\text' || fullCmd === '\\mathrm' || fullCmd === '\\unit' || fullCmd === '\\operatorname') {
          const grp = readGroup(expr, i);
          i = grp.next;
          const cleaned = grp.content.replace(/\\%/g, '%');
          out += `<span class="math-text">${escapeHtml(cleaned)}</span>`;
        } else if (fullCmd === '\\mathbf' || fullCmd === '\\boldsymbol') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<strong class="math-bold">${renderExpr(grp.content)}</strong>`;
        } else if (fullCmd === '\\vec') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-accent math-vec">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\bar' || fullCmd === '\\overline') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-accent math-bar">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\hat') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-accent math-hat">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\displaystyle' || fullCmd === '\\textstyle') {
          continue;
        } else if (fullCmd === '\\left' || fullCmd === '\\right') {
          while (i < len && expr[i] === ' ') i++;
          if (i < len) {
            let d = expr[i];
            if (d === '\\' && i + 1 < len) {
              const delimiter = readGroup(expr, i);
              d = SYMBOLS[delimiter.content] ?? delimiter.content.slice(1);
              i = delimiter.next;
            } else {
              i++;
            }
            if (d !== '.') {
              out += `<span class="math-delim">${escapeHtml(d)}</span>`;
            }
          }
        } else if (MATH_FUNCTIONS.has(fullCmd)) {
          out += `<span class="math-fn">${escapeHtml(fullCmd.slice(1))}</span>`;
        } else if (SYMBOLS[fullCmd] !== undefined) {
          out += `<span class="math-op">${SYMBOLS[fullCmd]}</span>`;
        } else {
          out += `<span class="math-text">${escapeHtml(fullCmd.slice(1))}</span>`;
        }
        continue;
      }

      if (ch === '^') {
        const grp = readGroup(expr, i + 1);
        i = grp.next;
        const innerHtml = renderExpr(grp.content);
        const hasFrac = innerHtml.indexOf('math-frac') !== -1;
        out += `<sup class="math-sup${hasFrac ? ' math-sup-tall' : ''}">${innerHtml}</sup>`;
        continue;
      }

      if (ch === '_') {
        const grp = readGroup(expr, i + 1);
        i = grp.next;
        out += `<sub class="math-sub">${renderExpr(grp.content)}</sub>`;
        continue;
      }

      if (ch === '{') {
        const grp = readGroup(expr, i);
        i = grp.next;
        out += renderExpr(grp.content);
        continue;
      }

      if (ch === '=' || ch === '+' || ch === '-' || ch === '<' || ch === '>') {
        const sym = ch === '-' ? '−' : escapeHtml(ch);
        // Tighter unary minus at start of group/exponent or after '(' or '='
        const prev = expr.slice(0, i).trim();
        const isUnary = ch === '-' && (prev === '' || /[(=,+\-*/^_]$/.test(prev));
        out += isUnary ? `<span class="math-op">${sym}</span>` : `<span class="math-op"> ${sym} </span>`;
        i++;
        continue;
      }

      if (/[a-zA-Z]/.test(ch)) {
        let j = i;
        while (j < len && /[a-zA-Z]/.test(expr[j])) j++;
        const word = expr.slice(i, j);
        if (UPRIGHT_BARE_WORDS.has(word)) {
          out += `<span class="math-fn">${escapeHtml(word)}</span>`;
        } else {
          // Italicize each math variable cleanly (e.g. RT, mx, mv)
          for (let k = 0; k < word.length; k++) {
            out += `<var class="math-var">${word[k]}</var>`;
          }
        }
        i = j;
        continue;
      }

      out += escapeHtml(ch);
      i++;
    }

    return out;
  }

  function renderInline(latex) {
    return `<span class="math-inline">${renderExpr(latex)}</span>`;
  }

  function renderBlock(latex) {
    return `<div class="math-block">${renderExpr(latex)}</div>`;
  }

  /**
   * Processes rich text containing $$...$$ display math, $...$ inline math,
   * **bold**, and `code` into safe HTML.
   */
  function formatRichText(text) {
    if (!text) return '';
    const tokens = [];
    let s = String(text);

    // Extract display math $$...$$
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
      const id = `@@MATH_${tokens.length}@@`;
      tokens.push(renderBlock(expr.trim()));
      return id;
    });

    // Extract inline math $...$
    s = s.replace(/\$([^$\n]+?)\$/g, (_, expr) => {
      const id = `@@MATH_${tokens.length}@@`;
      tokens.push(renderInline(expr.trim()));
      return id;
    });

    s = escapeHtml(s);

    // Bold **...** and inline code `...`
    s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/`([^`]+?)`/g, '<code class="inline-code">$1</code>');
    s = s.replace(/\n/g, '<br/>');

    // Restore math tokens
    s = s.replace(/@@MATH_(\d+)@@/g, (_, idx) => tokens[Number(idx)]);
    return s;
  }

  global.PhysicsMath = {
    renderExpr,
    renderInline,
    renderBlock,
    formatRichText,
    escapeHtml
  };
})(window);
