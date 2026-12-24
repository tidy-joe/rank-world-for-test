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
    '.m-sqrt-body { display: inline-flex; align-items: center; align-self: stretch; border-top: 1.15px solid currentColor; padding: 0.06em 0.16em 0 0.06em; white-space: nowrap; font-family: ' + MATH_FONT + '; }',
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
    '.m-bigop { display: inline-flex; flex-direction: column; align-items: center; vertical-align: middle; margin: 0 0.1em; line-height: 1.02; text-align: center; font-family: ' + MATH_FONT + '; }',
    '.m-bigop-up, .m-bigop-lo { font-size: 0.68em; white-space: nowrap; }',
    '.m-bigop-op { font-size: 1.45em; line-height: 0.95; }',
    '.m-sup { font-size: 0.7em; line-height: 0; vertical-align: super; }',
    '.m-sub { font-size: 0.7em; line-height: 0; vertical-align: sub; }',
    '.m-blank { display: inline-block; width: 3.4em; height: 1em; border-bottom: 1.3px solid currentColor; vertical-align: -0.12em; margin: 0 0.15em; }'
  ].join('\n');

  const RE_LETTER = /^[A-Za-z]$/;
  const RE_WORD = /^[A-Za-z0-9_]$/;
  const RE_BLANK = /_{3,}/g;
  const RE_NBSP = /[\u00a0\u2004\u2005\u2006\u2007\u2008\u2009]/g;
  const FUNCS = { frac: 1, sqrt: 1, cases: 1, aligned: 1, boxed: 1, stack: 1, bigop: 1, vec: 1 };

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

  function renderMatrix(inner, isDet) {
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
    if (name === "frac") {
      const parts = splitTop(inner, ",");
      const num = parts[0] || "";
      const den = parts.length > 1 ? parts.slice(1).join(", ") : "";
      return '<span class="m-frac"><span class="m-frac-num">' + renderInline(num.trim()) + '</span><span class="m-frac-den">' + renderInline(den.trim()) + "</span></span>";
    }
    if (name === "sqrt") {
      return '<span class="m-sqrt">' + SVG_SQRT + '<span class="m-sqrt-body">' + renderInline(inner.trim()) + "</span></span>";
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

  return { format, parseNumeric, isNumericEqual, CSS };
})();
