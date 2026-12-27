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
    '\\Rightleftharpoons': '⇌',
    '\\rightleftharpoons': '⇌',
    '\\Rightarrow': '⇒',
    '\\implies': '⇒',
    '\\dots': '…',
    '\\ldots': '…',
    '\\cdots': '⋯',
    '\\vdots': '⋮',
    '\\ddots': '⋱',
    '\\lfloor': '⌊',
    '\\rfloor': '⌋',
    '\\lceil': '⌈',
    '\\rceil': '⌉',
    '\\langle': '⟨',
    '\\rangle': '⟩',
    '\\Leftarrow': '⇐',
    '\\Leftrightarrow': '⇔',
    '\\iff': '⇔',
    '\\mapsto': '↦',
    '\\uparrow': '↑',
    '\\downarrow': '↓',
    '\\perp': '⊥',
    '\\parallel': '∥',
    '\\mid': '∣',
    '\\in': '∈',
    '\\notin': '∉',
    '\\subset': '⊂',
    '\\subseteq': '⊆',
    '\\supset': '⊃',
    '\\supseteq': '⊇',
    '\\cup': '∪',
    '\\cap': '∩',
    '\\emptyset': '∅',
    '\\varnothing': '∅',
    '\\forall': '∀',
    '\\exists': '∃',
    '\\therefore': '∴',
    '\\because': '∵',
    '\\gtrsim': '≳',
    '\\lesssim': '≲',
    '\\oplus': '⊕',
    '\\ominus': '⊖',
    '\\prime': '′',
    '\\ell': 'ℓ',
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
    '\\%': '%',
    '\\$': '$',
    '\\{': '{',
    '\\}': '}',
    '\\|': '‖',
    '\\bullet': '•',
    '\\triangle': '△',
    '\\lvert': '|',
    '\\rvert': '|',
    '\\setminus': '∖'
  };

  const BLACKBOARD_BOLD = {
    R: 'ℝ',
    N: 'ℕ',
    Z: 'ℤ',
    Q: 'ℚ',
    C: 'ℂ',
    P: 'ℙ',
    E: '𝔼',
    H: 'ℍ'
  };

  const MATH_FUNCTIONS = new Set([
    '\\ln', '\\log', '\\exp', '\\sin', '\\cos', '\\tan', '\\csc', '\\sec', '\\cot',
    '\\arcsin', '\\arccos', '\\arctan', '\\sinh', '\\cosh', '\\tanh', '\\lim',
    '\\max', '\\min', '\\det', '\\deg', '\\arg', '\\cis', '\\Re', '\\Im', '\\Pr',
    '\\gcd', '\\lcm', '\\mod', '\\Var', '\\Cov'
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

  function cleanTextContent(str) {
    return str.replace(/\\([%${}_&])/g, '$1');
  }

  function findMatchingEnd(src, startIdx, envName) {
    const beginTag = `\\begin{${envName}}`;
    const endTag = `\\end{${envName}}`;
    let depth = 1;
    let i = startIdx;
    while (i < src.length) {
      if (src.startsWith(beginTag, i)) {
        depth++;
        i += beginTag.length;
      } else if (src.startsWith(endTag, i)) {
        depth--;
        if (depth === 0) {
          return { body: src.slice(startIdx, i), next: i + endTag.length };
        }
        i += endTag.length;
      } else {
        i++;
      }
    }
    return { body: src.slice(startIdx), next: src.length };
  }

  function splitEnvRows(body) {
    const rows = [];
    let currentRow = [];
    let start = 0;
    let braceDepth = 0;
    let envDepth = 0;
    let i = 0;
    while (i < body.length) {
      if (body.startsWith('\\begin{', i)) {
        envDepth++;
        i += 7;
        continue;
      }
      if (body.startsWith('\\end{', i)) {
        if (envDepth > 0) envDepth--;
        i += 5;
        continue;
      }
      if (body[i] === '\\' && i + 1 < body.length) {
        if (body[i + 1] === '\\' && braceDepth === 0 && envDepth === 0) {
          currentRow.push(body.slice(start, i).trim());
          rows.push(currentRow);
          currentRow = [];
          i += 2;
          // Skip optional spacing like \\[4pt]
          if (body[i] === '[') {
            const close = body.indexOf(']', i);
            if (close !== -1) i = close + 1;
          }
          start = i;
          continue;
        }
        i += 2;
        continue;
      }
      if (body[i] === '{') braceDepth++;
      else if (body[i] === '}' && braceDepth > 0) braceDepth--;
      else if (body[i] === '&' && braceDepth === 0 && envDepth === 0) {
        currentRow.push(body.slice(start, i).trim());
        start = i + 1;
      }
      i++;
    }
    const tail = body.slice(start).trim();
    if (tail !== '' || currentRow.length > 0) {
      currentRow.push(tail);
      rows.push(currentRow);
    }
    return rows;
  }

  function splitTopLevelChoose(expr) {
    let braceDepth = 0;
    let envDepth = 0;
    for (let i = 0; i < expr.length; i++) {
      if (expr.startsWith('\\begin{', i)) {
        envDepth++;
        i += 6;
        continue;
      }
      if (expr.startsWith('\\end{', i)) {
        if (envDepth > 0) envDepth--;
        i += 4;
        continue;
      }
      if (expr[i] === '{') {
        braceDepth++;
        continue;
      }
      if (expr[i] === '}' && braceDepth > 0) {
        braceDepth--;
        continue;
      }
      if (
        braceDepth === 0 &&
        envDepth === 0 &&
        expr.startsWith('\\choose', i) &&
        (i + 7 >= expr.length || !/[a-zA-Z]/.test(expr[i + 7]))
      ) {
        return { top: expr.slice(0, i).trim(), bot: expr.slice(i + 7).trim() };
      }
      if (expr[i] === '\\' && i + 1 < expr.length) {
        i++;
      }
    }
    return null;
  }

  function renderBinom(topExpr, botExpr) {
    return `<span class="math-binom"><span class="math-delim-tall">(</span><span class="math-binom-stack"><span class="math-binom-top">${renderExpr(topExpr)}</span><span class="math-binom-bot">${renderExpr(botExpr)}</span></span><span class="math-delim-tall">)</span></span>`;
  }

  const MATRIX_DELIMS = {
    pmatrix: ['(', ')'],
    bmatrix: ['[', ']'],
    vmatrix: ['|', '|'],
    Bmatrix: ['{', '}'],
    Vmatrix: ['‖', '‖'],
    matrix: ['', ''],
    array: ['', '']
  };

  function renderEnvironment(envName, body) {
    let cleanBody = body;
    if (envName === 'array') {
      const spec = readGroup(cleanBody, 0);
      cleanBody = cleanBody.slice(spec.next);
    }
    const rows = splitEnvRows(cleanBody);
    const rowsHtml = rows
      .map((cells) => `<span class="math-matrix-row">${cells.map((c) => `<span class="math-matrix-cell">${renderExpr(c)}</span>`).join('')}</span>`)
      .join('');

    if (envName === 'cases') {
      return `<span class="math-cases-wrap"><span class="math-delim-tall math-brace-tall">{</span><span class="math-cases">${rowsHtml}</span></span>`;
    }
    if (envName === 'aligned' || envName === 'align' || envName === 'align*') {
      return `<span class="math-aligned">${rowsHtml}</span>`;
    }
    const delims = MATRIX_DELIMS[envName];
    if (delims) {
      const left = delims[0] ? `<span class="math-delim-tall">${escapeHtml(delims[0])}</span>` : '';
      const right = delims[1] ? `<span class="math-delim-tall">${escapeHtml(delims[1])}</span>` : '';
      return `<span class="math-matrix-wrap">${left}<span class="math-matrix">${rowsHtml}</span>${right}</span>`;
    }
    return `<span class="math-matrix">${rowsHtml}</span>`;
  }

  function renderExpr(expr) {
    const chooseSplit = splitTopLevelChoose(expr);
    if (chooseSplit) {
      return renderBinom(chooseSplit.top, chooseSplit.bot);
    }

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

        if (fullCmd === '\\begin') {
          const envGrp = readGroup(expr, i);
          const envName = envGrp.content.trim();
          const match = findMatchingEnd(expr, envGrp.next, envName);
          i = match.next;
          out += renderEnvironment(envName, match.body);
        } else if (fullCmd === '\\frac' || fullCmd === '\\dfrac' || fullCmd === '\\tfrac') {
          const num = readGroup(expr, i);
          const den = readGroup(expr, num.next);
          i = den.next;
          out += `<span class="math-frac"><span class="math-num">${renderExpr(num.content)}</span><span class="math-den">${renderExpr(den.content)}</span></span>`;
        } else if (fullCmd === '\\binom' || fullCmd === '\\dbinom' || fullCmd === '\\tbinom') {
          const top = readGroup(expr, i);
          const bot = readGroup(expr, top.next);
          i = bot.next;
          out += renderBinom(top.content, bot.content);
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
        } else if (fullCmd === '\\mathbb') {
          const grp = readGroup(expr, i);
          i = grp.next;
          const chars = grp.content.trim();
          let bb = '';
          for (let k = 0; k < chars.length; k++) {
            bb += BLACKBOARD_BOLD[chars[k]] ?? escapeHtml(chars[k]);
          }
          out += `<span class="math-bb">${bb}</span>`;
        } else if (fullCmd === '\\text' || fullCmd === '\\mathrm' || fullCmd === '\\unit' || fullCmd === '\\operatorname' || fullCmd === '\\textsf') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-text">${escapeHtml(cleanTextContent(grp.content))}</span>`;
        } else if (fullCmd === '\\textbf') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<strong class="math-bold math-text">${escapeHtml(cleanTextContent(grp.content))}</strong>`;
        } else if (fullCmd === '\\textit') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<em class="math-italic-text">${escapeHtml(cleanTextContent(grp.content))}</em>`;
        } else if (fullCmd === '\\texttt') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<code class="inline-code">${escapeHtml(cleanTextContent(grp.content))}</code>`;
        } else if (fullCmd === '\\mathbf' || fullCmd === '\\boldsymbol') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<strong class="math-bold">${renderExpr(grp.content)}</strong>`;
        } else if (fullCmd === '\\vec') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-accent math-vec">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\overrightarrow') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-overrightarrow">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\bar' || fullCmd === '\\overline') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-accent math-bar">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\hat') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-accent math-hat">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\widehat') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-accent math-widehat">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\dot') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-accent math-dot">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\ddot') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-accent math-ddot">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\tilde' || fullCmd === '\\widetilde') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-accent math-tilde">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\displaystyle' || fullCmd === '\\textstyle' || fullCmd === '\\limits') {
          continue;
        } else if (fullCmd === '\\underline') {
          const grp = readGroup(expr, i);
          i = grp.next;
          out += `<span class="math-underline">${renderExpr(grp.content)}</span>`;
        } else if (fullCmd === '\\hspace') {
          const grp = readGroup(expr, i);
          i = grp.next;
          const rawLen = grp.content.trim();
          const safeLen = /^-?\d+(?:\.\d+)?(?:em|ex|px|rem|ch|pt)$/.test(rawLen) ? rawLen : '1em';
          out += `<span class="math-hspace" style="display:inline-block;width:${safeLen}"></span>`;
        } else if (fullCmd === '\\xrightarrow' || fullCmd === '\\xleftarrow' || fullCmd === '\\xrightleftharpoons') {
          let below = '';
          if (expr[i] === '[') {
            const close = expr.indexOf(']', i);
            if (close !== -1) {
              below = expr.slice(i + 1, close);
              i = close + 1;
            }
          }
          const above = readGroup(expr, i);
          i = above.next;
          const glyph = fullCmd === '\\xleftarrow' ? '←' : (fullCmd === '\\xrightleftharpoons' ? '⇌' : '→');
          out += `<span class="math-xarrow"><span class="math-xarrow-top">${renderExpr(above.content)}</span><span class="math-xarrow-mid">${glyph}</span>${below ? `<span class="math-xarrow-bot">${renderExpr(below)}</span>` : ''}</span>`;
        } else if (fullCmd === '\\underset') {
          const annotation = readGroup(expr, i);
          const base = readGroup(expr, annotation.next);
          i = base.next;
          out += `<span class="math-stack"><span class="math-stack-base">${renderExpr(base.content)}</span><span class="math-stack-sub">${renderExpr(annotation.content)}</span></span>`;
        } else if (fullCmd === '\\overset') {
          const annotation = readGroup(expr, i);
          const base = readGroup(expr, annotation.next);
          i = base.next;
          out += `<span class="math-stack"><span class="math-stack-sup">${renderExpr(annotation.content)}</span><span class="math-stack-base">${renderExpr(base.content)}</span></span>`;
        } else if (fullCmd === '\\left' || fullCmd === '\\right' || fullCmd === '\\bigl' || fullCmd === '\\bigr' || fullCmd === '\\big' || fullCmd === '\\Big') {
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
    let cleaned = String(latex ?? '').trim();
    if (cleaned.startsWith('$$') && cleaned.endsWith('$$') && cleaned.length >= 4 && cleaned.indexOf('$$', 2) === cleaned.length - 2) {
      cleaned = cleaned.slice(2, -2).trim();
    }
    return `<div class="math-block">${renderExpr(cleaned)}</div>`;
  }

  function formatInlineFormatting(str) {
    let s = str;
    s = s.replace(/\*\*([^*]+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^\s*\n](?:[^*\n]*?[^\s*\n])?)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/`([^`]+?)`/g, '<code class="inline-code">$1</code>');
    return s;
  }

  function parsePipeRow(line) {
    let trimmed = line.trim();
    if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
    if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
    return trimmed.split('|').map((c) => c.trim());
  }

  function isPipeSeparator(line) {
    const trimmed = line.trim();
    if (!trimmed.includes('|') || !trimmed.includes('-')) return false;
    const cells = parsePipeRow(trimmed);
    return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c));
  }

  function renderMarkdownTables(escapedStr) {
    const lines = escapedStr.split('\n');
    const out = [];
    let i = 0;
    while (i < lines.length) {
      if (
        i + 1 < lines.length &&
        lines[i].includes('|') &&
        isPipeSeparator(lines[i + 1])
      ) {
        const headers = parsePipeRow(lines[i]);
        const sepCells = parsePipeRow(lines[i + 1]);
        const colCount = Math.max(headers.length, sepCells.length);
        const bodyRows = [];
        let j = i + 2;
        while (j < lines.length && lines[j].trim().includes('|') && !isPipeSeparator(lines[j])) {
          const row = parsePipeRow(lines[j]);
          while (row.length < colCount) row.push('');
          bodyRows.push(row.slice(0, colCount));
          j++;
        }
        while (headers.length < colCount) headers.push('');
        const headHtml = headers
          .slice(0, colCount)
          .map((h) => `<th>${formatInlineFormatting(h)}</th>`)
          .join('');
        const rowsHtml = bodyRows
          .map((r) => `<tr>${r.map((c) => `<td>${formatInlineFormatting(c)}</td>`).join('')}</tr>`)
          .join('');
        out.push(
          `<div class="practice-table"><table class="rules-table"><thead><tr>${headHtml}</tr></thead><tbody>${rowsHtml}</tbody></table></div>`
        );
        i = j;
        continue;
      }
      out.push(lines[i]);
      i++;
    }
    return out.join('\n');
  }

  /**
   * Processes rich text containing $$...$$ display math, $...$ inline math,
   * Markdown pipe tables, **bold**, *italic*, and `code` into safe HTML.
   */
  function formatRichText(text) {
    if (!text) return '';
    const tokens = [];
    let s = String(text).replace(/\\\$/g, '@@ESC_DOLLAR@@');

    // Extract display math $$...$$
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
      const id = `@@MATH_${tokens.length}@@`;
      tokens.push(renderBlock(expr.replace(/@@ESC_DOLLAR@@/g, '\\$').trim()));
      return id;
    });

    // Extract inline math $...$
    s = s.replace(/\$([^$\n]+?)\$/g, (_, expr) => {
      const id = `@@MATH_${tokens.length}@@`;
      tokens.push(renderInline(expr.replace(/@@ESC_DOLLAR@@/g, '\\$').trim()));
      return id;
    });

    s = escapeHtml(s).replace(/@@ESC_DOLLAR@@/g, '$');

    // Extract Markdown pipe tables before converting newlines to <br/>
    const tableTokens = [];
    s = renderMarkdownTables(s).replace(
      /<div class="practice-table">[\s\S]*?<\/div>/g,
      (tblHtml) => {
        const id = `@@TABLE_${tableTokens.length}@@`;
        tableTokens.push(tblHtml);
        return id;
      }
    );

    // Bold **...**, italic *...*, and inline code `...`
    s = formatInlineFormatting(s);
    s = s.replace(/\n/g, '<br/>');

    // Remove redundant <br/> immediately adjacent to block tables
    s = s.replace(/(?:<br\/>)+(@@TABLE_\d+@@)/g, '$1');
    s = s.replace(/(@@TABLE_\d+@@)(?:<br\/>)+/g, '$1');

    // Restore table and math tokens
    s = s.replace(/@@TABLE_(\d+)@@/g, (_, idx) => tableTokens[Number(idx)]);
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
