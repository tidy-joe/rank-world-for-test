// 轻量数学/矩阵/公式排版渲染器（零外部依赖，离线可用）
// 块级：每行一个块（display(...) 整行 -> 居中公式行）；行内：矩阵、行列式、分式、根式、分段函数等
window.MathRender = (function () {
  const MATH_FONT = '"Cambria Math", "STIX Two Math", "Times New Roman", "Latin Modern Math", serif';

  const SVG_PAREN_L =
    '<svg class="m-mat-paren" viewBox="0 0 8 100" preserveAspectRatio="none" aria-hidden="true"><path d="M7.2 1 C2.6 12 2 28 2 50 C2 72 2.6 88 7.2 99" fill="none" stroke="currentColor" stroke-width="1.25" vector-effect="non-scaling-stroke"/></svg>';
  const SVG_PAREN_R =
    '<svg class="m-mat-paren" viewBox="0 0 8 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0.8 1 C5.4 12 6 28 6 50 C6 72 5.4 88 0.8 99" fill="none" stroke="currentColor" stroke-width="1.25" vector-effect="non-scaling-stroke"/></svg>';
  const SVG_BRACE_L =
    '<svg class="m-cases-brace" viewBox="0 0 12 100" preserveAspectRatio="none" aria-hidden="true"><path d="M11 1 C4.5 1 6.2 8 6.2 18 L6.2 38 C6.2 46 4.5 50 1 50 C4.5 50 6.2 54 6.2 62 L6.2 82 C6.2 92 4.5 99 11 99" fill="none" stroke="currentColor" stroke-width="1.25" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
  const SVG_SQRT =
    '<svg class="m-sqrt-sign" viewBox="0 0 14 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0.7 60 L3.6 53 L6.8 96 L13.3 3.5" fill="none" stroke="currentColor" stroke-width="1.15" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>';

  // 独立样式表（导出错题本 HTML 时也复用这份 CSS）
  const CSS = [
    '.mline { display: block; white-space: normal; }',
    '.mline-display { display: block; text-align: center; white-space: nowrap; overflow-x: auto; overflow-y: hidden; margin: 0.5em 0; padding: 0.1em 2px; line-height: 1.6; font-family: ' + MATH_FONT + '; }',
    '.m-mat, .m-det { display: inline-grid; grid-template-columns: auto auto auto; align-items: stretch; vertical-align: middle; margin: 0 0.14em; line-height: 1.25; max-width: 100%; }',
    '.m-mat-paren { display: block; width: 0.42em; min-width: 5px; align-self: stretch; overflow: visible; }',
    '.m-mat-grid { display: inline-grid; align-items: center; justify-items: center; align-self: center; column-gap: 0.62em; row-gap: 0.28em; padding: 0.1em 0.14em; font-family: ' + MATH_FONT + '; line-height: 1.3; text-align: center; }',
    '.m-mat-cell { white-space: nowrap; }',
    '.m-mat-aug { width: 0; border-left: 1.3px solid currentColor; margin: 0.05em 0.5em 0.05em 0.3em; }',
    '.m-det-bar { width: 1.3px; min-width: 1px; background: currentColor; margin: 0.04em 0; }',
    '.m-det .m-mat-grid { padding: 0.1em 0.3em; }',
    '.m-frac { display: inline-flex; flex-direction: column; align-items: stretch; vertical-align: middle; margin: 0 0.12em; line-height: 1.18; text-align: center; font-family: ' + MATH_FONT + '; }',
    '.m-frac-num { padding: 0 0.25em 0.06em; white-space: nowrap; }',
    '.m-frac-den { padding: 0.06em 0.25em 0; border-top: 1.15px solid currentColor; white-space: nowrap; }',
    '.m-sqrt { display: inline-grid; grid-template-columns: auto auto; align-items: stretch; vertical-align: middle; margin: 0 0.08em; line-height: 1.25; }',
    '.m-sqrt-sign { display: block; width: 0.46em; min-width: 6px; align-self: stretch; overflow: visible; }',
    '.m-sqrt-body { display: inline-block; border-top: 1.15px solid currentColor; padding: 0.06em 0.16em 0 0.06em; white-space: nowrap; font-family: ' + MATH_FONT + '; }',
    '.m-cases { display: inline-grid; grid-template-columns: auto auto; align-items: stretch; vertical-align: middle; margin: 0 0.12em; line-height: 1.35; }',
    '.m-cases-brace { display: block; width: 0.5em; min-width: 7px; align-self: stretch; overflow: visible; }',
    '.m-cases-rows { display: inline-flex; flex-direction: column; justify-content: center; row-gap: 0.22em; padding-left: 0.08em; text-align: left; font-family: ' + MATH_FONT + '; }',
    '.m-cases-row { white-space: nowrap; }',
    '.m-cases-cols { display: inline-grid; column-gap: 1.1em; align-items: baseline; }',
    '.m-aligned { display: inline-grid; row-gap: 0.2em; align-items: baseline; line-height: 1.45; font-family: ' + MATH_FONT + '; }',
    '.m-aligned > span { white-space: nowrap; }',
    '.m-aligned-r { text-align: right; justify-self: end; }',
    '.m-aligned-l { text-align: left; justify-self: start; padding-left: 0.35em; }',
    '.m-boxed { display: inline-block; border: 1.3px solid currentColor; border-radius: 3px; padding: 0.5px 6px 1.5px; margin: 0 0.1em; }',
    '.m-stack { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; row-gap: 0.12em; line-height: 1.4; text-align: center; font-family: ' + MATH_FONT + '; }',
    '.m-stack-row { white-space: nowrap; }',
    '.m-bigop { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 0.14em; line-height: 1.08; row-gap: 0.05em; text-align: center; font-family: ' + MATH_FONT + '; font-weight: 400; }',
    '.m-bigop-up, .m-bigop-lo { font-size: 0.72em; white-space: nowrap; font-weight: 500; }',
    '.m-bigop-op { font-size: 1.45em; line-height: 0.98; font-weight: 400; }',
    '.m-bigop-int { display: inline-flex; align-items: center; vertical-align: middle; margin: 0 0.18em 0 0.1em; font-family: ' + MATH_FONT + '; font-weight: 400; }',
    '.m-bigop-int-op { font-size: 1.85em; line-height: 0.92; font-weight: 400; }',
    '.m-bigop-int-lims { display: inline-flex; flex-direction: column; justify-content: space-between; align-items: flex-start; margin-left: 0.06em; row-gap: 0.34em; line-height: 1.05; }',
    '.m-bigop-int-up, .m-bigop-int-lo { font-size: 0.72em; font-weight: 500; white-space: nowrap; }',
    '.m-sup { font-size: 0.7em; line-height: 0; vertical-align: super; }',
    '.m-sub { font-size: 0.7em; line-height: 0; vertical-align: sub; }',
    '.m-blank { display: inline-block; width: 3.4em; height: 1em; border-bottom: 1.3px solid currentColor; vertical-align: -0.12em; margin: 0 0.15em; }',
    '.m-latex-inline { font-family: ' + MATH_FONT + '; font-size: 1.04em; }',
    '.m-xarrow { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 0.35em; line-height: 1.05; font-family: ' + MATH_FONT + '; }',
    '.m-xarrow-top, .m-xarrow-bot { font-size: 0.72em; white-space: nowrap; padding: 0 0.25em; }',
    '.m-xarrow-line { font-size: 1.15em; letter-spacing: -0.05em; line-height: 0.85; }',
    '.m-overline { text-decoration: overline; }',
    '.m-mat-brk-l { width: 0.32em; min-width: 4px; border-left: 1.5px solid currentColor; border-top: 1.5px solid currentColor; border-bottom: 1.5px solid currentColor; margin: 0.04em 0; }',
    '.m-mat-brk-r { width: 0.32em; min-width: 4px; border-right: 1.5px solid currentColor; border-top: 1.5px solid currentColor; border-bottom: 1.5px solid currentColor; margin: 0.04em 0; }',
    '.m-det-dbar { width: 3px; border-left: 1.2px solid currentColor; border-right: 1.2px solid currentColor; margin: 0.04em 0; }'
  ].join('\n');

  const RE_LETTER = /^[A-Za-z]$/;
  const RE_WORD = /^[A-Za-z0-9_]$/;
  const RE_BLANK = /_{3,}/g;
  const RE_NBSP = /[\u00a0\u2004\u2005\u2006\u2007\u2008\u2009]/g;
  const FUNCS = { frac: 1, sqrt: 1, root: 1, cases: 1, aligned: 1, boxed: 1, stack: 1, bigop: 1, vec: 1 };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function isWordChar(ch) {
    return ch !== undefined && RE_WORD.test(ch);
  }

  function findClose(s, open) {
    let depth = 0;
    for (let i = open; i < s.length; i++) {
      const ch = s[i];
      if (ch === "(") depth++;
      else if (ch === ")") {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }

  function findMatrixEnd(s, open) {
    let depth = 0;
    for (let i = open; i < s.length - 1; i++) {
      if (s[i] === "[" && s[i + 1] === "[") { depth++; i++; }
      else if (s[i] === "]" && s[i + 1] === "]") {
        depth--;
        if (depth === 0) return i;
        i++;
      }
    }
    return -1;
  }

  // 顶层分隔（忽略 ()、{}、[]、⟨⟩、[[ ]] 内部的分隔符）
  function splitTop(text, seps) {
    const out = [];
    let cur = "";
    let depth = 0;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === "[" && text[i + 1] === "[") { depth++; cur += "[["; i++; continue; }
      if (ch === "]" && text[i + 1] === "]" && depth > 0) { depth--; cur += "]]"; i++; continue; }
      if (ch === "(" || ch === "{" || ch === "[" || ch === "⟨") { depth++; cur += ch; continue; }
      if (ch === ")" || ch === "}" || ch === "]" || ch === "⟩") {
        if (depth > 0) depth--;
        cur += ch;
        continue;
      }
      if (depth === 0 && seps.indexOf(ch) !== -1) {
        out.push(cur);
        cur = "";
        continue;
      }
      cur += ch;
    }
    out.push(cur);
    return out;
  }

  function parseMatrixRow(row) {
    const cells = [];
    const augAfter = new Set();
    let cur = "";
    let depth = 0;
    for (let i = 0; i < row.length; i++) {
      const ch = row[i];
      if (ch === "[" && row[i + 1] === "[") { depth++; cur += "[["; i++; continue; }
      if (ch === "]" && row[i + 1] === "]" && depth > 0) { depth--; cur += "]]"; i++; continue; }
      if (ch === "(" || ch === "{" || ch === "[" || ch === "⟨") { depth++; cur += ch; continue; }
      if (ch === ")" || ch === "}" || ch === "]" || ch === "⟩") {
        if (depth > 0) depth--;
        cur += ch;
        continue;
      }
      if (depth === 0 && (ch === "," || ch === "¦")) {
        cells.push(cur.trim());
        cur = "";
        if (ch === "¦") augAfter.add(cells.length - 1);
        continue;
      }
      cur += ch;
    }
    cells.push(cur.trim());
    return { cells, augAfter };
  }

  // ==================== KaTeX 引擎桥接（离线本地 vendor/katex，提供教材级 LaTeX 排版） ====================
  const DSL_UNICODE_TO_TEX = {
    "−": "-", "×": "\\times ", "·": "\\cdot ", "⋅": "\\cdot ", "÷": "\\div ", "±": "\\pm ", "∓": "\\mp ",
    "≤": "\\le ", "≥": "\\ge ", "≠": "\\ne ", "≈": "\\approx ", "≡": "\\equiv ", "∼": "\\sim ",
    "∞": "\\infty ", "→": "\\to ", "←": "\\leftarrow ", "⇒": "\\Rightarrow ", "⟹": "\\Longrightarrow ",
    "⇔": "\\Leftrightarrow ", "∈": "\\in ", "∉": "\\notin ", "⊂": "\\subset ", "⊆": "\\subseteq ",
    "∪": "\\cup ", "∩": "\\cap ", "∅": "\\emptyset ", "∀": "\\forall ", "∃": "\\exists ",
    "∂": "\\partial ", "∇": "\\nabla ", "⋯": "\\cdots ", "…": "\\ldots ", "⋮": "\\vdots ", "⋱": "\\ddots ",
    "∫": "\\int ", "∬": "\\iint ", "∭": "\\iiint ", "∮": "\\oint ", "∑": "\\sum ", "∏": "\\prod ",
    "α": "\\alpha ", "β": "\\beta ", "γ": "\\gamma ", "δ": "\\delta ", "ε": "\\varepsilon ",
    "ζ": "\\zeta ", "η": "\\eta ", "θ": "\\theta ", "ι": "\\iota ", "κ": "\\kappa ",
    "λ": "\\lambda ", "μ": "\\mu ", "ν": "\\nu ", "ξ": "\\xi ", "π": "\\pi ", "ρ": "\\rho ",
    "σ": "\\sigma ", "τ": "\\tau ", "υ": "\\upsilon ", "φ": "\\varphi ", "χ": "\\chi ", "ψ": "\\psi ", "ω": "\\omega ",
    "Γ": "\\Gamma ", "Δ": "\\Delta ", "Θ": "\\Theta ", "Λ": "\\Lambda ", "Ξ": "\\Xi ",
    "Π": "\\Pi ", "Σ": "\\Sigma ", "Φ": "\\Phi ", "Ψ": "\\Psi ", "Ω": "\\Omega ",
    "ℝ": "\\mathbb{R}", "ℂ": "\\mathbb{C}", "ℕ": "\\mathbb{N}", "ℤ": "\\mathbb{Z}", "ℚ": "\\mathbb{Q}",
    "′": "'", "″": "''", "‴": "'''", "√": "\\surd ", "‖": "\\|", "⟨": "\\langle ", "⟩": "\\rangle ",
    "⁰": "^{0}", "¹": "^{1}", "²": "^{2}", "³": "^{3}", "⁴": "^{4}",
    "⁵": "^{5}", "⁶": "^{6}", "⁷": "^{7}", "⁸": "^{8}", "⁹": "^{9}", "ⁿ": "^{n}", "⁺": "^{+}", "⁻": "^{-}"
  };

  function hasKatex() {
    return !!(window.katex && typeof window.katex.renderToString === "function");
  }

  function sanitizeTexForKatex(tex) {
    let s = String(tex || "").trim();
    // Replace fill-in-the-blank underscores (___+) with a clean KaTeX underline box
    s = s.replace(/_{3,}/g, "\\underline{\\hspace{2.2em}}");
    // Normalize Unicode combining macron / precomposed bar letters (e.g. β̄, ᾱ)
    s = s.replace(/ᾱ/g, "\\bar{\\alpha}");
    s = s.replace(/([A-Za-z]|\\[a-zA-Z]+)\u0304/g, "\\bar{$1}");
    s = s.replace(/\u0304/g, "");
    // Merge illegal adjacent double subscripts/superscripts like x_{a}_{b} or r_{n}^{\alpha}_{-1}
    let prev;
    do {
      prev = s;
      s = s.replace(/_\{([^{}]*)\}\s*_\{([^{}]*)\}/g, "_{$1 $2}");
      s = s.replace(/\^\{([^{}]*)\}\s*\^\{([^{}]*)\}/g, "^{$1 $2}");
      s = s.replace(/_\{([^{}]*)\}(\^\{[^{}]*\})\s*_\{([^{}]*)\}/g, "_{$1 $3}$2");
    } while (s !== prev);
    // Balance stray unmatched braces { }
    let depth = 0;
    let out = "";
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === "\\" && i + 1 < s.length) {
        out += ch + s[i + 1];
        i++;
        continue;
      }
      if (ch === "{") { depth++; out += ch; }
      else if (ch === "}") {
        if (depth > 0) { depth--; out += ch; }
      } else {
        out += ch;
      }
    }
    while (depth > 0) { out += "}"; depth--; }
    return out;
  }

  function renderKatexSafe(tex, displayMode) {
    if (!hasKatex()) return null;
    try {
      const cleaned = sanitizeTexForKatex(tex);
      return window.katex.renderToString(cleaned, {
        displayMode: !!displayMode,
        throwOnError: false,
        strict: "ignore",
        trust: false
      });
    } catch {
      return null;
    }
  }

  function dslMatrixToLatex(inner, isDet) {
    const rowParts = splitTop(inner, ";").map(r => r.trim()).filter(Boolean);
    if (!rowParts.length) return isDet ? "||" : "";
    const parsed = rowParts.map(parseMatrixRow);
    const nCols = parsed.reduce((m, r) => Math.max(m, r.cells.length), 0);
    if (isDet && parsed.length === 1 && nCols === 1) {
      return "\\left|" + dslToLatex(parsed[0].cells[0] || "") + "\\right|";
    }
    const aug = new Set();
    parsed.forEach(r => r.augAfter.forEach(k => { if (k < nCols - 1) aug.add(k); }));
    const rowsTex = parsed.map(r => {
      const cells = [];
      for (let c = 0; c < nCols; c++) cells.push(dslToLatex(r.cells[c] || ""));
      return cells.join(" & ");
    }).join(" \\\\ ");
    if (aug.size > 0) {
      let colSpec = "";
      for (let c = 0; c < nCols; c++) {
        colSpec += "c";
        if (aug.has(c)) colSpec += "|";
      }
      const l = isDet ? "\\left|" : "\\left(";
      const ri = isDet ? "\\right|" : "\\right)";
      return l + "\\begin{array}{" + colSpec + "}" + rowsTex + "\\end{array}" + ri;
    }
    const env = isDet ? "vmatrix" : "pmatrix";
    return "\\begin{" + env + "}" + rowsTex + "\\end{" + env + "}";
  }

  function dslFuncToLatex(name, inner) {
    if (name === "frac") {
      const parts = splitTop(inner, ",");
      const num = parts[0] || "";
      const den = parts.length > 1 ? parts.slice(1).join(", ") : "";
      return "\\dfrac{" + dslToLatex(num.trim()) + "}{" + dslToLatex(den.trim()) + "}";
    }
    if (name === "sqrt") {
      return "\\sqrt{" + dslToLatex(inner.trim()) + "}";
    }
    if (name === "root") {
      const parts = splitTop(inner, ",");
      const idx = (parts[0] || "").trim();
      const rad = parts.length > 1 ? parts.slice(1).join(", ").trim() : "";
      return "\\sqrt[" + dslToLatex(idx) + "]{" + dslToLatex(rad) + "}";
    }
    if (name === "boxed") {
      return "\\boxed{" + dslToLatex(inner.trim()) + "}";
    }
    if (name === "stack") {
      const rows = splitTop(inner, ";").map(r => dslToLatex(r.trim())).filter(Boolean);
      return "\\substack{" + rows.join(" \\\\ ") + "}";
    }
    if (name === "cases") {
      const rows = splitTop(inner, ";").map(r => r.trim()).filter(Boolean);
      const rowsTex = rows.map(r => {
        const cells = splitTop(r, "¦").map(c => dslToLatex(c.trim()));
        return cells.join(" & ");
      }).join(" \\\\ ");
      return "\\begin{cases}" + rowsTex + "\\end{cases}";
    }
    if (name === "aligned") {
      const rows = splitTop(inner, ";").map(r => r.trim()).filter(Boolean);
      const rowsTex = rows.map(r => {
        const cells = splitTop(r, "&").map(c => dslToLatex(c.trim()));
        return cells.join(" & ");
      }).join(" \\\\ ");
      return "\\begin{aligned}" + rowsTex + "\\end{aligned}";
    }
    if (name === "bigop") {
      const parts = splitTop(inner, ",");
      const op = (parts[0] || "").trim();
      const lo = (parts[1] || "").trim();
      const up = (parts[2] || "").trim();
      const opMap = {
        "lim": "\\displaystyle\\lim",
        "∫": "\\displaystyle\\int",
        "∬": "\\displaystyle\\iint",
        "∭": "\\displaystyle\\iiint",
        "∮": "\\displaystyle\\oint",
        "∑": "\\displaystyle\\sum",
        "∏": "\\displaystyle\\prod"
      };
      let tex = opMap[op] || dslToLatex(op);
      if (lo) tex += "_{" + dslToLatex(lo) + "}";
      if (up) tex += "^{" + dslToLatex(up) + "}";
      return tex;
    }
    if (name === "vec") {
      const parts = splitTop(inner, ",").map(c => dslToLatex(c.trim()));
      return "(" + parts.join(", ") + ")^{\\mathsf{T}}";
    }
    return dslToLatex(inner);
  }

  function dslPlainToLatex(str) {
    let out = "";
    let i = 0;
    const n = str.length;
    while (i < n) {
      const ch = str[i];
      // 中文与中文标点用 \text{...} 包裹，避免 KaTeX 报字体警告或丢失间距
      if (/[\u4e00-\u9fa5，。．、；：（）“”‘’]/.test(ch)) {
        let j = i + 1;
        while (j < n && /[\u4e00-\u9fa5，。．、；：（）“”‘’\s]/.test(str[j])) j++;
        out += "\\text{" + str.slice(i, j).replace(/[{}]/g, "") + "}";
        i = j;
        continue;
      }
      if (ch in DSL_UNICODE_TO_TEX) {
        out += DSL_UNICODE_TO_TEX[ch];
        i++;
        continue;
      }
      if (ch === "%" || ch === "$" || ch === "#" || ch === "&") {
        out += "\\" + ch;
        i++;
        continue;
      }
      if (ch === "_" && str[i + 1] === "_" && str[i + 2] === "_") {
        let j = i + 3;
        while (j < n && str[j] === "_") j++;
        out += "\\underline{\\hspace{2.2em}}";
        i = j;
        continue;
      }
      out += ch;
      i++;
    }
    // 识别常见标准函数名（sin, cos, ln, tan, lim, exp 等）
    return out.replace(/\b(sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|sinh|cosh|tanh|ln|log|exp|det|dim|ker|rank|tr|diag|max|min|sup|inf|gcd)\b/g, "\\$1 ");
  }

  function dslToLatex(s) {
    let out = "";
    let buf = "";
    const flush = () => {
      if (buf) {
        out += dslPlainToLatex(buf);
        buf = "";
      }
    };
    const n = s.length;
    let i = 0;
    while (i < n) {
      const ch = s[i];
      if (ch === "[" && s[i + 1] === "[") {
        const end = findMatrixEnd(s, i);
        if (end !== -1) {
          flush();
          out += dslMatrixToLatex(s.slice(i + 2, end), false);
          i = end + 2;
          continue;
        }
      }
      if (ch === "d" && s.startsWith("det[[", i) && !isWordChar(s[i - 1])) {
        const open = i + 3;
        const end = findMatrixEnd(s, open);
        if (end !== -1) {
          flush();
          out += dslMatrixToLatex(s.slice(open + 2, end), true);
          i = end + 2;
          continue;
        }
      }
      if (RE_LETTER.test(ch) && !RE_LETTER.test(s[i - 1] || "") && s[i - 1] !== "_") {
        let j = i + 1;
        while (j < n && RE_LETTER.test(s[j])) j++;
        const name = s.slice(i, j);
        if (FUNCS[name] && s[j] === "(") {
          const end = findClose(s, j);
          if (end !== -1) {
            flush();
            out += dslFuncToLatex(name, s.slice(j + 1, end));
            i = end + 1;
            continue;
          }
        }
      }
      if ((ch === "_" || ch === "^") && s[i + 1] === "{") {
        let depth = 0;
        let j = i + 1;
        for (; j < n; j++) {
          if (s[j] === "{") depth++;
          else if (s[j] === "}") {
            depth--;
            if (depth === 0) break;
          }
        }
        if (j < n) {
          flush();
          out += ch + "{" + dslToLatex(s.slice(i + 2, j)) + "}";
          i = j + 1;
          continue;
        }
      }
      buf += ch;
      i++;
    }
    flush();
    return out;
  }

  function renderMatrix(inner, isDet) {
    if (hasKatex()) {
      const kHtml = renderKatexSafe(dslMatrixToLatex(inner, isDet), false);
      if (kHtml) return kHtml;
    }
    const rowParts = splitTop(inner, ";").map(r => r.trim()).filter(Boolean);
    if (!rowParts.length) return isDet ? "||" : "";
    const parsed = rowParts.map(parseMatrixRow);
    const nCols = parsed.reduce((m, r) => Math.max(m, r.cells.length), 0);
    if (isDet && parsed.length === 1 && nCols === 1) {
      return "|" + renderInline(parsed[0].cells[0] || "") + "|";
    }
    const aug = new Set();
    parsed.forEach(r => r.augAfter.forEach(k => { if (k < nCols - 1) aug.add(k); }));
    const cols = [];
    for (let c = 0; c < nCols; c++) {
      cols.push("auto");
      if (aug.has(c)) cols.push("auto");
    }
    let cellsHtml = "";
    parsed.forEach(r => {
      for (let c = 0; c < nCols; c++) {
        cellsHtml += '<span class="m-mat-cell">' + renderInline(r.cells[c] || "") + "</span>";
        if (aug.has(c)) cellsHtml += '<span class="m-mat-aug"></span>';
      }
    });
    const grid = '<span class="m-mat-grid" style="grid-template-columns:' + cols.join(" ") + '">' + cellsHtml + "</span>";
    if (isDet) {
      return '<span class="m-det"><span class="m-det-bar"></span>' + grid + '<span class="m-det-bar"></span></span>';
    }
    return '<span class="m-mat">' + SVG_PAREN_L + grid + SVG_PAREN_R + "</span>";
  }

  function renderFunc(name, inner) {
    if (hasKatex()) {
      const kHtml = renderKatexSafe(dslFuncToLatex(name, inner), false);
      if (kHtml) return kHtml;
    }
    if (name === "frac") {
      const parts = splitTop(inner, ",");
      const num = parts[0] || "";
      const den = parts.length > 1 ? parts.slice(1).join(", ") : "";
      return '<span class="m-frac"><span class="m-frac-num">' + renderInline(num.trim()) + '</span><span class="m-frac-den">' + renderInline(den.trim()) + "</span></span>";
    }
    if (name === "sqrt") {
      return '<span class="m-sqrt">' + SVG_SQRT + '<span class="m-sqrt-body">' + renderInline(inner.trim()) + "</span></span>";
    }
    if (name === "root") {
      const parts = splitTop(inner, ",");
      const idx = (parts[0] || "").trim();
      const rad = parts.length > 1 ? parts.slice(1).join(", ").trim() : "";
      return '<span class="m-sup">' + renderInline(idx) + '</span><span class="m-sqrt">' + SVG_SQRT + '<span class="m-sqrt-body">' + renderInline(rad) + "</span></span>";
    }
    if (name === "boxed") {
      return '<span class="m-boxed">' + renderInline(inner.trim()) + "</span>";
    }
    if (name === "stack") {
      const rows = splitTop(inner, ";").map(r => r.trim()).filter(Boolean);
      return '<span class="m-stack">' + rows.map(r => '<span class="m-stack-row">' + renderInline(r) + "</span>").join("") + "</span>";
    }
    if (name === "cases") {
      const rows = splitTop(inner, ";").map(r => r.trim()).filter(Boolean);
      let rowsHtml = "";
      rows.forEach(r => {
        const cells = splitTop(r, "¦").map(c => c.trim());
        const rowInner = cells.length > 1
          ? '<span class="m-cases-cols" style="grid-template-columns:repeat(' + cells.length + ',auto)">' + cells.map(c => "<span>" + renderInline(c) + "</span>").join("") + "</span>"
          : renderInline(cells[0] || "");
        rowsHtml += '<span class="m-cases-row">' + rowInner + "</span>";
      });
      return '<span class="m-cases">' + SVG_BRACE_L + '<span class="m-cases-rows">' + rowsHtml + "</span></span>";
    }
    if (name === "aligned") {
      const rows = splitTop(inner, ";").map(r => r.trim()).filter(Boolean);
      const parsed = rows.map(r => splitTop(r, "&").map(c => c.trim()));
      const nCols = parsed.reduce((m, r) => Math.max(m, r.length), 0);
      let cellsHtml = "";
      parsed.forEach(r => {
        for (let c = 0; c < nCols; c++) {
          const side = c % 2 === 0 ? "m-aligned-r" : "m-aligned-l";
          cellsHtml += '<span class="' + side + '">' + renderInline(r[c] || "") + "</span>";
        }
      });
      return '<span class="m-aligned" style="grid-template-columns:repeat(' + nCols + ',auto)">' + cellsHtml + "</span>";
    }
    if (name === "bigop") {
      const parts = splitTop(inner, ",");
      const op = (parts[0] || "").trim();
      const lo = (parts[1] || "").trim();
      const up = (parts[2] || "").trim();
      if (op === "∫" || op === "∬" || op === "∭" || op === "∮") {
        if (!lo && !up) return '<span class="m-bigop-int"><span class="m-bigop-int-op">' + renderInline(op) + "</span></span>";
        return '<span class="m-bigop-int">'
          + '<span class="m-bigop-int-op">' + renderInline(op) + "</span>"
          + '<span class="m-bigop-int-lims">'
          + '<span class="m-bigop-int-up">' + (up ? renderInline(up) : "&nbsp;") + "</span>"
          + '<span class="m-bigop-int-lo">' + (lo ? renderInline(lo) : "&nbsp;") + "</span>"
          + "</span></span>";
      }
      return '<span class="m-bigop">'
        + (up ? '<span class="m-bigop-up">' + renderInline(up) + "</span>" : "")
        + '<span class="m-bigop-op">' + renderInline(op) + "</span>"
        + (lo ? '<span class="m-bigop-lo">' + renderInline(lo) + "</span>" : "")
        + "</span>";
    }
    if (name === "vec") {
      const parts = splitTop(inner, ",").map(c => c.trim().replace(/-/g, "−"));
      return "(" + parts.map(p => renderInline(p)).join(", ") + ')<span class="m-sup">T</span>';
    }
    return "";
  }

  function renderPlain(t) {
    if (!t) return "";
    return escapeHtml(t).replace(RE_BLANK, '<span class="m-blank"></span>');
  }

  function isLegacyDet(inner) {
    if (inner.indexOf(";") === -1) return false;
    if (/[=∈{}&|]/.test(inner)) return false;
    const rows = inner.split(";");
    if (rows.length < 2) return false;
    let nCells = -1;
    let empty = 0;
    for (const r of rows) {
      const cells = r.split(",");
      if (nCells === -1) nCells = cells.length;
      else if (cells.length !== nCells) return false;
      for (const c of cells) if (!c.trim()) empty++;
    }
    return empty <= 1;
  }

  function renderText(raw) {
    const re = /\|([^|\n]+)\|/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(raw))) {
      if (!isLegacyDet(m[1])) continue;
      out += renderPlain(raw.slice(last, m.index)) + renderMatrix(m[1], true);
      last = m.index + m[0].length;
    }
    if (last < raw.length) out += renderPlain(raw.slice(last));
    return out;
  }

  function renderInline(s) {
    let out = "";
    let buf = "";
    const flush = () => {
      if (buf) {
        out += renderText(buf);
        buf = "";
      }
    };
    const n = s.length;
    let i = 0;
    while (i < n) {
      const ch = s[i];
      if (ch === "[" && s[i + 1] === "[") {
        const end = findMatrixEnd(s, i);
        if (end !== -1) {
          flush();
          out += renderMatrix(s.slice(i + 2, end), false);
          i = end + 2;
          continue;
        }
      }
      if (ch === "d" && s.startsWith("det[[", i) && !isWordChar(s[i - 1])) {
        const open = i + 3;
        const end = findMatrixEnd(s, open);
        if (end !== -1) {
          flush();
          out += renderMatrix(s.slice(open + 2, end), true);
          i = end + 2;
          continue;
        }
      }
      if (RE_LETTER.test(ch) && !RE_LETTER.test(s[i - 1] || "") && s[i - 1] !== "_") {
        let j = i + 1;
        while (j < n && RE_LETTER.test(s[j])) j++;
        const name = s.slice(i, j);
        if (FUNCS[name] && s[j] === "(") {
          const end = findClose(s, j);
          if (end !== -1) {
            flush();
            out += renderFunc(name, s.slice(j + 1, end));
            i = end + 1;
            continue;
          }
        }
      }
      if ((ch === "_" || ch === "^") && s[i + 1] === "{") {
        let depth = 0;
        let j = i + 1;
        for (; j < n; j++) {
          if (s[j] === "{") depth++;
          else if (s[j] === "}") {
            depth--;
            if (depth === 0) break;
          }
        }
        if (j < n) {
          flush();
          out += '<span class="' + (ch === "_" ? "m-sub" : "m-sup") + '">' + renderInline(s.slice(i + 2, j)) + "</span>";
          i = j + 1;
          continue;
        }
      }
      buf += ch;
      i++;
    }
    flush();
    return out;
  }

  function matchDisplayLine(line) {
    if (!line.startsWith("display(") || !line.endsWith(")")) return null;
    const inner = line.slice(8, -1);
    let depth = 0;
    for (let i = 0; i < inner.length; i++) {
      const ch = inner[i];
      if (ch === "(") depth++;
      else if (ch === ")") {
        depth--;
        if (depth < 0) return null;
      }
    }
    return depth === 0 ? inner : null;
  }

  function format(text) {
    if (text === null || text === undefined) return "";
    const s = String(text).replace(/\r\n?/g, "\n").replace(RE_NBSP, " ");
    if (s.indexOf("\n") === -1) {
      const line = s.trim();
      if (!line) return "";
      const inner = matchDisplayLine(line);
      if (inner !== null) return '<div class="mline mline-display">' + renderInline(inner) + "</div>";
      return renderInline(line);
    }
    let html = "";
    const lines = s.split("\n");
    for (let k = 0; k < lines.length; k++) {
      const line = lines[k].trim();
      if (!line) continue;
      const inner = matchDisplayLine(line);
      if (inner !== null) html += '<div class="mline mline-display">' + renderInline(inner) + "</div>";
      else html += '<div class="mline">' + renderInline(line) + "</div>";
    }
    return html;
  }

  // 解析数值/分数输入（支持整数、小数、分数如 -3/2）
  function parseNumeric(raw) {
    if (raw === null || raw === undefined) return NaN;
    const s = String(raw).trim().replace(/\s+/g, "").replace(/−/g, "-");
    if (!s) return NaN;
    if (/^[+-]?\d+(\.\d+)?\/[+-]?\d+(\.\d+)?$/.test(s)) {
      const [a, b] = s.split("/").map(Number);
      return b === 0 ? NaN : a / b;
    }
    return Number(s);
  }

  function isNumericEqual(userRaw, targetRaw) {
    const u = parseNumeric(userRaw);
    const t = parseNumeric(targetRaw);
    if (Number.isNaN(u) || Number.isNaN(t)) return false;
    return Math.abs(u - t) < 1e-4;
  }

  // ==================== 离线 LaTeX 公式渲染器（供 AI 回复里的 $$...$$ / $...$ / \begin{pmatrix} / \xrightarrow 等使用） ====================
  const LATEX_SYMBOLS = {
    alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε",
    zeta: "ζ", eta: "η", theta: "θ", vartheta: "ϑ", iota: "ι", kappa: "κ",
    lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π", varpi: "ϖ", rho: "ρ",
    varrho: "ϱ", sigma: "σ", varsigma: "ς", tau: "τ", upsilon: "υ", phi: "φ",
    varphi: "φ", chi: "χ", psi: "ψ", omega: "ω",
    Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Xi: "Ξ", Pi: "Π",
    Sigma: "Σ", Upsilon: "Υ", Phi: "Φ", Psi: "Ψ", Omega: "Ω",
    to: " → ", rightarrow: " → ", longrightarrow: " ⟶ ", leftarrow: " ← ",
    longleftarrow: " ⟵ ", leftrightarrow: " ↔ ", longleftrightarrow: " ⟷ ",
    Rightarrow: " ⇒ ", implies: " ⇒ ", Leftarrow: " ⇐ ", Leftrightarrow: " ⇔ ",
    iff: " ⇔ ", mapsto: " ↦ ", longmapsto: " ⟼ ",
    le: " ≤ ", leq: " ≤ ", ge: " ≥ ", geq: " ≥ ", ne: " ≠ ", neq: " ≠ ",
    approx: " ≈ ", equiv: " ≡ ", sim: " ∼ ", simeq: " ≃ ", cong: " ≅ ",
    propto: " ∝ ", ll: " ≪ ", gg: " ≫ ",
    in: " ∈ ", notin: " ∉ ", ni: " ∋ ", subset: " ⊂ ", subseteq: " ⊆ ",
    supset: " ⊃ ", supseteq: " ⊇ ", cup: " ∪ ", cap: " ∩ ", setminus: " ∖ ",
    emptyset: "∅", varnothing: "∅", forall: "∀", exists: "∃", nexists: "∄",
    neg: "¬", land: " ∧ ", lor: " ∨ ",
    times: " × ", cdot: " · ", pm: " ± ", mp: " ∓ ", div: " ÷ ", ast: "∗",
    star: "⋆", circ: " ∘ ", bullet: "•", oplus: " ⊕ ", otimes: " ⊗ ",
    perp: " ⊥ ", parallel: " ∥ ", angle: "∠", triangle: "△",
    infty: "∞", partial: "∂", nabla: "∇", prime: "′",
    dots: "…", ldots: "…", cdots: "⋯", vdots: "⋮", ddots: "⋱",
    sum: "∑", prod: "∏", int: "∫", iint: "∬", iiint: "∭", oint: "∮",
    langle: "⟨", rangle: "⟩", lfloor: "⌊", rfloor: "⌋", lceil: "⌈", rceil: "⌉",
    mid: " | ", colon: ":",
    lim: "lim", det: "det", dim: "dim", ker: "ker", rank: "rank", tr: "tr",
    span: "span", diag: "diag", exp: "exp", ln: "ln", log: "log",
    sin: "sin", cos: "cos", tan: "tan", cot: "cot", sec: "sec", csc: "csc",
    arcsin: "arcsin", arccos: "arccos", arctan: "arctan",
    max: "max", min: "min", sup: "sup", inf: "inf", arg: "arg", deg: "deg", gcd: "gcd",
    top: "ᵀ", bot: "⊥", ell: "ℓ", hbar: "ℏ", Re: "Re", Im: "Im",
    because: "∵", therefore: "∴"
  };

  const BLACKBOARD_MAP = { R: "ℝ", C: "ℂ", N: "ℕ", Z: "ℤ", Q: "ℚ", F: "𝔽", K: "𝕂", P: "ℙ", E: "𝔼" };

  function skipLatexSpaces(s, pos) {
    while (pos < s.length && (s[pos] === " " || s[pos] === "\t" || s[pos] === "\n")) pos++;
    return pos;
  }

  function readLatexGroup(s, pos) {
    pos = skipLatexSpaces(s, pos);
    if (pos >= s.length) return { content: "", next: pos };
    if (s[pos] === "{") {
      let depth = 0;
      let i = pos;
      for (; i < s.length; i++) {
        if (s[i] === "\\" && i + 1 < s.length) { i++; continue; }
        if (s[i] === "{") depth++;
        else if (s[i] === "}") {
          depth--;
          if (depth === 0) return { content: s.slice(pos + 1, i), next: i + 1 };
        }
      }
      return { content: s.slice(pos + 1), next: s.length };
    }
    if (s[pos] === "\\") {
      let j = pos + 1;
      if (j < s.length && /[A-Za-z]/.test(s[j])) {
        while (j < s.length && /[A-Za-z]/.test(s[j])) j++;
      } else if (j < s.length) {
        j++;
      }
      return { content: s.slice(pos, j), next: j };
    }
    return { content: s[pos], next: pos + 1 };
  }

  function readLatexOptional(s, pos) {
    const start = skipLatexSpaces(s, pos);
    if (s[start] !== "[") return { content: null, next: pos };
    let depth = 0;
    for (let i = start; i < s.length; i++) {
      if (s[i] === "\\" && i + 1 < s.length) { i++; continue; }
      if (s[i] === "[") depth++;
      else if (s[i] === "]") {
        depth--;
        if (depth === 0) return { content: s.slice(start + 1, i), next: i + 1 };
      }
    }
    return { content: null, next: pos };
  }

  function findEnvEnd(s, startPos, envName) {
    const beginTag = "\\begin{" + envName + "}";
    const endTag = "\\end{" + envName + "}";
    let depth = 1;
    let pos = startPos;
    while (pos < s.length) {
      const nb = s.indexOf(beginTag, pos);
      const ne = s.indexOf(endTag, pos);
      if (ne === -1) return { inner: s.slice(startPos), next: s.length };
      if (nb !== -1 && nb < ne) {
        depth++;
        pos = nb + beginTag.length;
      } else {
        depth--;
        if (depth === 0) return { inner: s.slice(startPos, ne), next: ne + endTag.length };
        pos = ne + endTag.length;
      }
    }
    return { inner: s.slice(startPos), next: s.length };
  }

  function splitLatexRows(body) {
    const rows = [];
    let cur = "";
    let depth = 0;
    let envDepth = 0;
    for (let i = 0; i < body.length; i++) {
      if (body.startsWith("\\begin{", i)) { envDepth++; cur += "\\begin{"; i += 6; continue; }
      if (body.startsWith("\\end{", i)) { if (envDepth > 0) envDepth--; cur += "\\end{"; i += 4; continue; }
      if (body[i] === "{") { depth++; cur += "{"; continue; }
      if (body[i] === "}") { if (depth > 0) depth--; cur += "}"; continue; }
      if (depth === 0 && envDepth === 0 && body[i] === "\\" && body[i + 1] === "\\") {
        rows.push(cur.trim());
        cur = "";
        i++;
        // 跳过可选行距参数如 \\[4pt]
        const opt = readLatexOptional(body, i + 1);
        if (opt.content !== null) i = opt.next - 1;
        continue;
      }
      cur += body[i];
    }
    if (cur.trim()) rows.push(cur.trim());
    return rows;
  }

  function splitLatexCols(row) {
    const cols = [];
    let cur = "";
    let depth = 0;
    let envDepth = 0;
    for (let i = 0; i < row.length; i++) {
      if (row.startsWith("\\begin{", i)) { envDepth++; cur += "\\begin{"; i += 6; continue; }
      if (row.startsWith("\\end{", i)) { if (envDepth > 0) envDepth--; cur += "\\end{"; i += 4; continue; }
      if (row[i] === "\\" && row[i + 1] === "&") { cur += "\\&"; i++; continue; }
      if (row[i] === "{") { depth++; cur += "{"; continue; }
      if (row[i] === "}") { if (depth > 0) depth--; cur += "}"; continue; }
      if (depth === 0 && envDepth === 0 && row[i] === "&") {
        cols.push(cur.trim());
        cur = "";
        continue;
      }
      cur += row[i];
    }
    cols.push(cur.trim());
    return cols;
  }

  function renderLatexEnv(envName, rawInner) {
    let body = rawInner;
    const augAfter = new Set();
    if (envName === "array") {
      const colSpec = readLatexGroup(body, 0);
      if (colSpec.next > 0) {
        body = body.slice(colSpec.next);
        let colIdx = -1;
        for (const ch of colSpec.content) {
          if (/[lcr]/.test(ch)) colIdx++;
          else if (ch === "|" && colIdx >= 0) augAfter.add(colIdx);
        }
      }
    }

    const rows = splitLatexRows(body).map(splitLatexCols);
    if (!rows.length) return "";

    if (envName === "cases" || envName === "dcases") {
      const rowsHtml = rows.map(cols => {
        if (cols.length > 1) {
          return '<span class="m-cases-row"><span class="m-cases-cols" style="grid-template-columns:repeat(' + cols.length + ',auto)">'
            + cols.map(c => "<span>" + renderLatex(c) + "</span>").join("")
            + "</span></span>";
        }
        return '<span class="m-cases-row">' + renderLatex(cols[0] || "") + "</span>";
      }).join("");
      return '<span class="m-cases">' + SVG_BRACE_L + '<span class="m-cases-rows">' + rowsHtml + "</span></span>";
    }

    if (envName === "aligned" || envName === "align" || envName === "align*" || envName === "split" || envName === "gather" || envName === "gather*") {
      const nCols = rows.reduce((m, r) => Math.max(m, r.length), 0);
      let cellsHtml = "";
      rows.forEach(r => {
        for (let c = 0; c < nCols; c++) {
          const side = nCols === 1 ? "m-aligned-l" : (c % 2 === 0 ? "m-aligned-r" : "m-aligned-l");
          cellsHtml += '<span class="' + side + '">' + renderLatex(r[c] || "") + "</span>";
        }
      });
      return '<span class="m-aligned" style="grid-template-columns:repeat(' + nCols + ',auto)">' + cellsHtml + "</span>";
    }

    // 各类矩阵 / 行列式 / 增广阵
    const nCols = rows.reduce((m, r) => Math.max(m, r.length), 0);
    const colTracks = [];
    for (let c = 0; c < nCols; c++) {
      colTracks.push("auto");
      if (augAfter.has(c) && c < nCols - 1) colTracks.push("auto");
    }
    let cellsHtml = "";
    rows.forEach(r => {
      for (let c = 0; c < nCols; c++) {
        cellsHtml += '<span class="m-mat-cell">' + renderLatex(r[c] || "") + "</span>";
        if (augAfter.has(c) && c < nCols - 1) cellsHtml += '<span class="m-mat-aug"></span>';
      }
    });
    const grid = '<span class="m-mat-grid" style="grid-template-columns:' + colTracks.join(" ") + '">' + cellsHtml + "</span>";

    if (envName === "vmatrix") {
      return '<span class="m-det"><span class="m-det-bar"></span>' + grid + '<span class="m-det-bar"></span></span>';
    }
    if (envName === "Vmatrix") {
      return '<span class="m-det"><span class="m-det-dbar"></span>' + grid + '<span class="m-det-dbar"></span></span>';
    }
    if (envName === "bmatrix") {
      return '<span class="m-mat"><span class="m-mat-brk-l"></span>' + grid + '<span class="m-mat-brk-r"></span></span>';
    }
    if (envName === "Bmatrix") {
      return '<span class="m-mat">' + SVG_BRACE_L + grid + '<span style="transform:scaleX(-1);display:inline-flex;">' + SVG_BRACE_L + "</span></span>";
    }
    if (envName === "matrix" || envName === "smallmatrix") {
      return '<span class="m-mat"><span></span>' + grid + "<span></span></span>";
    }
    // pmatrix / array 默认圆括号矩阵
    return '<span class="m-mat">' + SVG_PAREN_L + grid + SVG_PAREN_R + "</span>";
  }

  function renderLatex(expr) {
    if (!expr) return "";
    const s = String(expr).replace(/\r\n?/g, "\n").trim();
    let out = "";
    let i = 0;
    const n = s.length;

    while (i < n) {
      const ch = s[i];

      if (ch === "\\") {
        // 环境 \begin{...}...\end{...}
        if (s.startsWith("\\begin{", i)) {
          const envG = readLatexGroup(s, i + 6);
          const envName = envG.content.trim();
          const bodyRes = findEnvEnd(s, envG.next, envName);
          out += renderLatexEnv(envName, bodyRes.inner);
          i = bodyRes.next;
          continue;
        }

        // 转义单字符命令
        const nextCh = s[i + 1];
        if (nextCh && !/[A-Za-z]/.test(nextCh)) {
          if (nextCh === "{" || nextCh === "}" || nextCh === "%" || nextCh === "_" || nextCh === "&" || nextCh === "#" || nextCh === "$") {
            out += escapeHtml(nextCh);
          } else if (nextCh === "|") {
            out += "‖";
          } else if (nextCh === "\\" ) {
            out += "<br/>";
          } else if (nextCh === ";" || nextCh === ":" || nextCh === " ") {
            out += "&ensp;";
          } else if (nextCh === ",") {
            out += "&thinsp;";
          } else if (nextCh === "!") {
            // 负间距忽略
          } else {
            out += escapeHtml(nextCh);
          }
          i += 2;
          continue;
        }

        // 读取字母命令名
        let j = i + 1;
        while (j < n && /[A-Za-z]/.test(s[j])) j++;
        const cmd = s.slice(i + 1, j);
        i = j;

        if (!cmd) continue;

        if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac") {
          const num = readLatexGroup(s, i);
          const den = readLatexGroup(s, num.next);
          out += '<span class="m-frac"><span class="m-frac-num">' + renderLatex(num.content) + '</span><span class="m-frac-den">' + renderLatex(den.content) + "</span></span>";
          i = den.next;
          continue;
        }
        if (cmd === "sqrt") {
          const opt = readLatexOptional(s, i);
          const body = readLatexGroup(s, opt.next);
          const rootSup = opt.content ? '<span class="m-sup" style="margin-right:1px;">' + renderLatex(opt.content) + "</span>" : "";
          out += rootSup + '<span class="m-sqrt">' + SVG_SQRT + '<span class="m-sqrt-body">' + renderLatex(body.content) + "</span></span>";
          i = body.next;
          continue;
        }
        if (cmd === "boxed") {
          const g = readLatexGroup(s, i);
          out += '<span class="m-boxed">' + renderLatex(g.content) + "</span>";
          i = g.next;
          continue;
        }
        if (cmd === "xrightarrow" || cmd === "xleftarrow" || cmd === "xRightarrow" || cmd === "xleftrightarrow") {
          const bot = readLatexOptional(s, i);
          const top = readLatexGroup(s, bot.next);
          const arrowChar = cmd === "xleftarrow" ? "⟵" : cmd === "xRightarrow" ? "⟹" : cmd === "xleftrightarrow" ? "⟷" : "⟶";
          out += '<span class="m-xarrow">'
            + (top.content ? '<span class="m-xarrow-top">' + renderLatex(top.content) + "</span>" : "")
            + '<span class="m-xarrow-line">' + arrowChar + "</span>"
            + (bot.content ? '<span class="m-xarrow-bot">' + renderLatex(bot.content) + "</span>" : "")
            + "</span>";
          i = top.next;
          continue;
        }
        if (cmd === "overset" || cmd === "stackrel") {
          const top = readLatexGroup(s, i);
          const base = readLatexGroup(s, top.next);
          out += '<span class="m-xarrow"><span class="m-xarrow-top">' + renderLatex(top.content) + '</span><span class="m-xarrow-line">' + renderLatex(base.content) + "</span></span>";
          i = base.next;
          continue;
        }
        if (cmd === "underset") {
          const bot = readLatexGroup(s, i);
          const base = readLatexGroup(s, bot.next);
          out += '<span class="m-xarrow"><span class="m-xarrow-line">' + renderLatex(base.content) + '</span><span class="m-xarrow-bot">' + renderLatex(bot.content) + "</span></span>";
          i = base.next;
          continue;
        }
        if (cmd === "text" || cmd === "textrm" || cmd === "mathrm" || cmd === "operatorname" || cmd === "mbox") {
          const g = readLatexGroup(s, i);
          out += '<span style="font-style:normal;">' + escapeHtml(g.content) + "</span>";
          i = g.next;
          continue;
        }
        if (cmd === "mathbf" || cmd === "textbf" || cmd === "boldsymbol" || cmd === "bm") {
          const g = readLatexGroup(s, i);
          out += "<strong>" + renderLatex(g.content) + "</strong>";
          i = g.next;
          continue;
        }
        if (cmd === "mathbb") {
          const g = readLatexGroup(s, i);
          const key = g.content.trim();
          out += BLACKBOARD_MAP[key] || escapeHtml(key);
          i = g.next;
          continue;
        }
        if (cmd === "mathcal" || cmd === "mathfrak") {
          const g = readLatexGroup(s, i);
          out += "<em>" + escapeHtml(g.content) + "</em>";
          i = g.next;
          continue;
        }
        if (cmd === "overline" || cmd === "bar") {
          const g = readLatexGroup(s, i);
          out += '<span class="m-overline">' + renderLatex(g.content) + "</span>";
          i = g.next;
          continue;
        }
        if (cmd === "vec") {
          const g = readLatexGroup(s, i);
          out += "<strong>" + renderLatex(g.content) + "</strong>";
          i = g.next;
          continue;
        }
        if (cmd === "hat" || cmd === "widehat") {
          const g = readLatexGroup(s, i);
          out += renderLatex(g.content) + "\u0302";
          i = g.next;
          continue;
        }
        if (cmd === "tilde" || cmd === "widetilde") {
          const g = readLatexGroup(s, i);
          out += renderLatex(g.content) + "\u0303";
          i = g.next;
          continue;
        }
        if (cmd === "quad") { out += "&emsp;"; continue; }
        if (cmd === "qquad") { out += "&emsp;&emsp;"; continue; }
        if (cmd === "left" || cmd === "right") {
          const pos2 = skipLatexSpaces(s, i);
          if (pos2 < n) {
            if (s[pos2] === ".") { i = pos2 + 1; continue; }
            if (s[pos2] === "\\" && s[pos2 + 1] && !/[A-Za-z]/.test(s[pos2 + 1])) {
              const c2 = s[pos2 + 1];
              out += c2 === "|" ? "‖" : escapeHtml(c2);
              i = pos2 + 2;
              continue;
            }
            if (s[pos2] !== "\\") {
              out += escapeHtml(s[pos2]);
              i = pos2 + 1;
              continue;
            }
          }
          continue;
        }
        if (cmd === "big" || cmd === "Big" || cmd === "bigg" || cmd === "Bigg" || cmd === "bigl" || cmd === "bigr" || cmd === "Bigl" || cmd === "Bigr" || cmd === "displaystyle" || cmd === "textstyle" || cmd === "limits" || cmd === "nolimits") {
          continue;
        }
        if (cmd === "not") {
          const nxt = readLatexGroup(s, i);
          if (nxt.content === "=" || nxt.content === "\\equiv") out += nxt.content === "=" ? " ≠ " : " ≢ ";
          else if (nxt.content === "\\in") out += " ∉ ";
          else out += "¬" + renderLatex(nxt.content);
          i = nxt.next;
          continue;
        }
        if (cmd in LATEX_SYMBOLS) {
          out += LATEX_SYMBOLS[cmd];
          continue;
        }
        // 未收录命令直接以正体显示命令名，避免生硬反斜杠
        out += escapeHtml(cmd);
        continue;
      }

      if (ch === "^" || ch === "_") {
        const g = readLatexGroup(s, i + 1);
        out += '<span class="' + (ch === "_" ? "m-sub" : "m-sup") + '">' + renderLatex(g.content) + "</span>";
        i = g.next;
        continue;
      }

      if (ch === "{" || ch === "}") {
        i++;
        continue;
      }

      if (ch === "~") {
        out += "&nbsp;";
        i++;
        continue;
      }

      if (ch === "-") {
        out += "−";
        i++;
        continue;
      }

      out += escapeHtml(ch);
      i++;
    }
    return out;
  }

  function renderLatexInline(expr) {
    const kHtml = renderKatexSafe(expr, false);
    if (kHtml) return kHtml;
    return '<span class="m-latex-inline">' + renderLatex(expr) + "</span>";
  }

  function renderLatexDisplay(expr) {
    const kHtml = renderKatexSafe(expr, true);
    if (kHtml) return '<div class="mline mline-display m-katex-display">' + kHtml + "</div>";
    return '<div class="mline mline-display">' + renderLatex(expr) + "</div>";
  }

  return { format, renderLatex, renderLatexInline, renderLatexDisplay, parseNumeric, isNumericEqual, CSS };
})();
