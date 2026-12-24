// 矩阵之下 · 题目内嵌交互可视化引擎 + 项目 Demo 插件容器
// 1) VizCanvasWidget: 6 模式轻量交互画布（向量运算 / 矩阵变换与核 / 特征值 / 正交化 / SVD / 二次型），自动提取题干数据
// 2) VizQuestionPanel: 答题卡内嵌可视化插件抽屉（同步画布 + 关联 Demo 插件 iframe 双标签）
// 3) openDemoModal: 全屏/宽屏内嵌模态窗，随时启动 37 个玩法 Demo + Rank World v6/v7
window.LinalgVizWidget = (function () {
  const REG = window.LINALG_VIZ_PLUGINS;

  const MODES = [
    { id: "vectors",   label: "🧭 向量与张成" },
    { id: "transform", label: "🔮 矩阵与行列式" },
    { id: "eigen",     label: "⚡ 特征值/向量" },
    { id: "ortho",     label: "📐 正交与投影" },
    { id: "svd",       label: "🌀 SVD 椭圆" },
    { id: "quad",      label: "⛰️ 二次型地形" }
  ];

  const PRESETS = {
    vectors: [
      { label: "正交", u: [2, 1], v: [-1, 2] },
      { label: "共线(相关)", u: [1, 2], v: [-1.5, -3] },
      { label: "钝角", u: [2, 1], v: [-2, 1] }
    ],
    transform: [
      { label: "剪切", M: [1, 1, 0, 1] },
      { label: "旋转90°", M: [0, -1, 1, 0] },
      { label: "降秩投影", M: [1, 1, 1, 1] },
      { label: "翻转(det<0)", M: [1, 0, 0, -1.5] }
    ],
    eigen: [
      { label: "两实特征", M: [2, 1, 1, 2] },
      { label: "纯旋转(复根)", M: [0, -1, 1, 0] },
      { label: "剪切(重根)", M: [1, 1.5, 0, 1] }
    ],
    ortho: [
      { label: "斜交基", u: [2.5, 0.5], v: [1.5, 2.2] },
      { label: "近平行", u: [2.5, 1], v: [2, 1.3] }
    ],
    svd: [
      { label: "拉伸旋转", M: [2, 1, -0.5, 1.2] },
      { label: "病态(κ大)", M: [2, 1.85, 1, 1] },
      { label: "奇异(σ₂=0)", M: [1.5, 1.5, 1, 1] }
    ],
    quad: [
      { label: "正定碗", Q: [2, 0.5, 1.5] },
      { label: "不定马鞍", Q: [1.5, 0.4, -1.5] },
      { label: "半正定槽", Q: [1, 1, 1] },
      { label: "负定倒碗", Q: [-1.5, 0.3, -2] }
    ]
  };

  function fmt(n) {
    if (!Number.isFinite(n)) return "∞";
    const r = Math.abs(n) < 1e-4 ? 0 : n;
    return Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/\.?0+$/, "");
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  // ==================== 1. 轻量 HiDPI 交互画布 ====================
  function createCanvasWidget(mountEl, initialConfig) {
    const state = {
      mode: initialConfig.mode || "transform",
      u: initialConfig.u ? [...initialConfig.u] : [2, 1],
      v: initialConfig.v ? [...initialConfig.v] : [-1, 2],
      M: initialConfig.M ? [...initialConfig.M] : [1.5, 0.8, 0.4, 1.2], // [a, b, c, d]
      probe: [1.6, 1.0],
      Q: initialConfig.Q ? [...initialConfig.Q] : [2, 0.6, 1.5], // ax^2 + 2bxy + cy^2
      extracted: initialConfig.extracted || null,
      dragging: null
    };

    mountEl.innerHTML = `
      <div class="viz-widget-wrap">
        <div class="viz-mode-tabs"></div>
        <div class="viz-canvas-grid">
          <div class="viz-canvas-box">
            <canvas class="viz-canvas"></canvas>
            <div class="viz-canvas-hint">💡 可直接拖动彩色端点实时观察变化</div>
          </div>
          <div class="viz-side-panel">
            <div class="viz-readout-box"></div>
            <div class="viz-sliders-box"></div>
            <div class="viz-presets-box"></div>
          </div>
        </div>
      </div>
    `;

    const tabsEl = mountEl.querySelector(".viz-mode-tabs");
    const canvas = mountEl.querySelector(".viz-canvas");
    const readoutEl = mountEl.querySelector(".viz-readout-box");
    const slidersEl = mountEl.querySelector(".viz-sliders-box");
    const presetsEl = mountEl.querySelector(".viz-presets-box");
    const ctx = canvas.getContext("2d");

    let W = 380, H = 260, SCALE = 38, OX = 190, OY = 130;

    function resizeCanvas() {
      const box = canvas.parentElement;
      const rect = box.getBoundingClientRect();
      W = Math.max(280, Math.floor(rect.width || 380));
      H = 260;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      OX = W / 2;
      OY = H / 2;
      // 根据当前数据幅度自适应缩放，防止大坐标跑出画布
      const maxCoord = Math.max(
        3.2,
        Math.abs(state.u[0]), Math.abs(state.u[1]),
        Math.abs(state.v[0]), Math.abs(state.v[1]),
        Math.abs(state.M[0]), Math.abs(state.M[1]),
        Math.abs(state.M[2]), Math.abs(state.M[3]),
        Math.abs(state.u[0] + state.v[0]), Math.abs(state.u[1] + state.v[1])
      );
      SCALE = Math.min(W, H) / (Math.min(maxCoord, 12) * 2.35);
      draw();
    }

    function toScreen(x, y) {
      return [OX + x * SCALE, OY - y * SCALE];
    }
    function toWorld(sx, sy) {
      return [(sx - OX) / SCALE, (OY - sy) / SCALE];
    }

    function drawArrow(x1, y1, x2, y2, color, width = 2.6, label = "") {
      const [sx1, sy1] = toScreen(x1, y1);
      const [sx2, sy2] = toScreen(x2, y2);
      const dx = sx2 - sx1, dy = sy2 - sy1;
      const len = Math.hypot(dx, dy);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(sx1, sy1);
      ctx.lineTo(sx2, sy2);
      ctx.stroke();
      if (len > 6) {
        const ang = Math.atan2(dy, dx);
        const hs = 9;
        ctx.beginPath();
        ctx.moveTo(sx2, sy2);
        ctx.lineTo(sx2 - hs * Math.cos(ang - 0.42), sy2 - hs * Math.sin(ang - 0.42));
        ctx.lineTo(sx2 - hs * Math.cos(ang + 0.42), sy2 - hs * Math.sin(ang + 0.42));
        ctx.closePath();
        ctx.fill();
      }
      if (label) {
        ctx.font = "700 12px ui-monospace, system-ui, sans-serif";
        ctx.fillText(label, sx2 + 7, sy2 - 6);
      }
      ctx.restore();
    }

    function drawHandle(x, y, color) {
      const [sx, sy] = toScreen(x, y);
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(sx, sy, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function drawBaseGrid() {
      ctx.fillStyle = "#fafbff";
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.strokeStyle = "#e8edf7";
      ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i++) {
        const [vx] = toScreen(i, 0);
        ctx.beginPath(); ctx.moveTo(vx, 0); ctx.lineTo(vx, H); ctx.stroke();
        const [, hy] = toScreen(0, i);
        ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
      }
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, OY); ctx.lineTo(W, OY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(OX, 0); ctx.lineTo(OX, H); ctx.stroke();
      ctx.restore();
    }

    function drawTransformedGrid(M) {
      const [a, b, c, d] = M;
      ctx.save();
      ctx.strokeStyle = "rgba(77, 107, 254, 0.22)";
      ctx.lineWidth = 1.1;
      for (let i = -5; i <= 5; i++) {
        let [x1, y1] = toScreen(a * i + b * -5, c * i + d * -5);
        let [x2, y2] = toScreen(a * i + b * 5, c * i + d * 5);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

        [x1, y1] = toScreen(a * -5 + b * i, c * -5 + d * i);
        [x2, y2] = toScreen(a * 5 + b * i, c * 5 + d * i);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
      ctx.restore();
    }

    function computeSVD2x2(M) {
      const [a, b, c, d] = M;
      // M M^T = [[p, q], [q, r]]
      const p = a * a + b * b;
      const r = c * c + d * d;
      const q = a * c + b * d;
      const tr = p + r;
      const diff = Math.hypot(p - r, 2 * q);
      const l1 = Math.max(0, (tr + diff) / 2);
      const l2 = Math.max(0, (tr - diff) / 2);
      const s1 = Math.sqrt(l1);
      const s2 = Math.sqrt(l2);
      const theta = 0.5 * Math.atan2(2 * q, p - r);
      const u1 = [Math.cos(theta), Math.sin(theta)];
      const u2 = [-Math.sin(theta), Math.cos(theta)];
      return { s1, s2, u1, u2, kappa: s2 > 1e-4 ? s1 / s2 : Infinity };
    }

    function computeEigen2x2(M) {
      const [a, b, c, d] = M;
      const tr = a + d;
      const det = a * d - b * c;
      const disc = tr * tr - 4 * det;
      if (disc < -1e-6) {
        return { complex: true, re: tr / 2, im: Math.sqrt(-disc) / 2, tr, det };
      }
      const sq = Math.sqrt(Math.max(0, disc));
      const l1 = (tr + sq) / 2;
      const l2 = (tr - sq) / 2;
      function vecFor(lam) {
        if (Math.abs(b) > 1e-4 || Math.abs(a - lam) > 1e-4) {
          const vx = b, vy = lam - a;
          const n = Math.hypot(vx, vy);
          if (n > 1e-4) return [vx / n, vy / n];
        }
        if (Math.abs(c) > 1e-4 || Math.abs(d - lam) > 1e-4) {
          const vx = lam - d, vy = c;
          const n = Math.hypot(vx, vy);
          if (n > 1e-4) return [vx / n, vy / n];
        }
        return [1, 0];
      }
      return { complex: false, l1, l2, v1: vecFor(l1), v2: vecFor(l2), tr, det };
    }

    function draw() {
      drawBaseGrid();

      if (state.mode === "vectors") {
        const [ux, uy] = state.u;
        const [vx, vy] = state.v;
        const sx = ux + vx, sy = uy + vy;
        // 平行四边形
        ctx.save();
        ctx.fillStyle = "rgba(88, 204, 2, 0.12)";
        ctx.strokeStyle = "rgba(88, 204, 2, 0.45)";
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(...toScreen(0, 0));
        ctx.lineTo(...toScreen(ux, uy));
        ctx.lineTo(...toScreen(sx, sy));
        ctx.lineTo(...toScreen(vx, vy));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        drawArrow(0, 0, ux, uy, "#e11d48", 2.8, `u(${fmt(ux)},${fmt(uy)})`);
        drawArrow(0, 0, vx, vy, "#2563eb", 2.8, `v(${fmt(vx)},${fmt(vy)})`);
        drawArrow(0, 0, sx, sy, "#16a34a", 2.4, "u+v");
        drawHandle(ux, uy, "#e11d48");
        drawHandle(vx, vy, "#2563eb");

        const dot = ux * vx + uy * vy;
        const cross = ux * vy - uy * vx;
        const nu = Math.hypot(ux, uy), nv = Math.hypot(vx, vy);
        const deg = nu > 1e-4 && nv > 1e-4
          ? (Math.acos(clamp(dot / (nu * nv), -1, 1)) * 180 / Math.PI)
          : 0;
        const spanText = Math.abs(cross) < 0.08 ? "1 维（共线 / 线性相关）" : "2 维（张成 ℝ² / 线性无关）";
        readoutEl.innerHTML = `
          <div><span>u + v</span><strong>(${fmt(sx)}, ${fmt(sy)})ᵀ</strong></div>
          <div><span>点积 u·v</span><strong>${fmt(dot)}</strong></div>
          <div><span>夹角 θ</span><strong>${deg.toFixed(1)}°</strong></div>
          <div><span>Span{u,v}</span><strong>${spanText}</strong></div>
        `;
      } else if (state.mode === "transform") {
        const [a, b, c, d] = state.M;
        const det = a * d - b * c;
        const tr = a + d;
        const rank = Math.abs(det) > 0.04 ? 2 : (Math.hypot(a, b, c, d) > 0.04 ? 1 : 0);

        drawTransformedGrid(state.M);

        // 单位正方形像
        ctx.save();
        ctx.fillStyle = det >= 0 ? "rgba(22, 163, 74, 0.16)" : "rgba(225, 29, 72, 0.16)";
        ctx.strokeStyle = det >= 0 ? "#16a34a" : "#e11d48";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(...toScreen(0, 0));
        ctx.lineTo(...toScreen(a, c));
        ctx.lineTo(...toScreen(a + b, c + d));
        ctx.lineTo(...toScreen(b, d));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 若降秩为 1，画出核空间虚线
        if (rank === 1) {
          let kx = -b, ky = a;
          if (Math.hypot(kx, ky) < 1e-4) { kx = -d; ky = c; }
          const kn = Math.hypot(kx, ky) || 1;
          kx /= kn; ky /= kn;
          ctx.save();
          ctx.strokeStyle = "#f59e0b";
          ctx.lineWidth = 2.2;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.moveTo(...toScreen(-kx * 5, -ky * 5));
          ctx.lineTo(...toScreen(kx * 5, ky * 5));
          ctx.stroke();
          ctx.restore();
        }

        drawArrow(0, 0, a, c, "#e11d48", 3, `Ae₁(${fmt(a)},${fmt(c)})`);
        drawArrow(0, 0, b, d, "#2563eb", 3, `Ae₂(${fmt(b)},${fmt(d)})`);
        drawHandle(a, c, "#e11d48");
        drawHandle(b, d, "#2563eb");

        readoutEl.innerHTML = `
          <div><span>det(A)</span><strong style="color:${det < 0 ? "#e11d48" : Math.abs(det) < 0.04 ? "#d97706" : "#16a34a"}">${fmt(det)}</strong></div>
          <div><span>秩 r(A)</span><strong>${rank}（dim ker = ${2 - rank}）</strong></div>
          <div><span>迹 tr(A)</span><strong>${fmt(tr)}</strong></div>
          <div><span>可逆性</span><strong>${rank === 2 ? "✓ 可逆" : "✕ 奇异降维"}</strong></div>
        `;
      } else if (state.mode === "eigen") {
        const [a, b, c, d] = state.M;
        const eig = computeEigen2x2(state.M);
        drawTransformedGrid(state.M);

        // 画出实特征方向
        if (!eig.complex) {
          [[eig.v1, "#16a34a"], [eig.v2, "#9333ea"]].forEach(([ev, col]) => {
            ctx.save();
            ctx.strokeStyle = col;
            ctx.globalAlpha = 0.45;
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 5]);
            ctx.beginPath();
            ctx.moveTo(...toScreen(-ev[0] * 5, -ev[1] * 5));
            ctx.lineTo(...toScreen(ev[0] * 5, ev[1] * 5));
            ctx.stroke();
            ctx.restore();
          });
        }

        const [px, py] = state.probe;
        const apx = a * px + b * py;
        const apy = c * px + d * py;
        const pn = Math.hypot(px, py) || 1;
        const apn = Math.hypot(apx, apy);
        const cross = Math.abs(px * apy - py * apx) / (pn * (apn || 1));
        const isAligned = cross < 0.07 && apn > 0.05;

        drawArrow(0, 0, px, py, "#2563eb", 2.8, "v");
        drawArrow(0, 0, apx, apy, isAligned ? "#eab308" : "#e11d48", 3, isAligned ? "Av ∥ v!" : "Av");
        drawHandle(px, py, "#2563eb");

        const lamStr = eig.complex
          ? `${fmt(eig.re)} ± ${fmt(eig.im)}i（无实特征轨）`
          : `λ₁=${fmt(eig.l1)}, λ₂=${fmt(eig.l2)}`;
        readoutEl.innerHTML = `
          <div><span>特征值</span><strong>${lamStr}</strong></div>
          <div><span>tr / det</span><strong>${fmt(eig.tr)} / ${fmt(eig.det)}</strong></div>
          <div><span>探针状态</span><strong style="color:${isAligned ? "#ca8a04" : "#475569"}">${isAligned ? "✨ 命中特征方向！" : "拖动蓝色 v 找共线"}</strong></div>
        `;
      } else if (state.mode === "ortho") {
        const [ux, uy] = state.u;
        const [vx, vy] = state.v;
        const uu = ux * ux + uy * uy || 1e-6;
        const coef = (vx * ux + vy * uy) / uu;
        const px = coef * ux, py = coef * uy;
        const rx = vx - px, ry = vy - py;

        // 投影虚线
        ctx.save();
        ctx.strokeStyle = "#94a3b8";
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(...toScreen(vx, vy));
        ctx.lineTo(...toScreen(px, py));
        ctx.stroke();
        ctx.restore();

        drawArrow(0, 0, ux, uy, "#2563eb", 2.8, "u");
        drawArrow(0, 0, vx, vy, "#94a3b8", 2.2, "v");
        drawArrow(0, 0, px, py, "#f59e0b", 2.6, "proj");
        drawArrow(0, 0, rx, ry, "#16a34a", 3, "v⊥ (残差)");
        drawHandle(ux, uy, "#2563eb");
        drawHandle(vx, vy, "#64748b");

        const checkDot = ux * rx + uy * ry;
        readoutEl.innerHTML = `
          <div><span>投影系数</span><strong>${fmt(coef)}</strong></div>
          <div><span>正交残差 v⊥</span><strong>(${fmt(rx)}, ${fmt(ry)})ᵀ</strong></div>
          <div><span>验证 u·v⊥</span><strong style="color:#16a34a">${fmt(checkDot)}（垂直）</strong></div>
        `;
      } else if (state.mode === "svd") {
        const [a, b, c, d] = state.M;
        const svd = computeSVD2x2(state.M);

        // 单位圆
        ctx.save();
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(OX, OY, SCALE, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // 变换后的椭圆
        ctx.save();
        ctx.fillStyle = "rgba(255, 107, 157, 0.14)";
        ctx.strokeStyle = "#ec4899";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 72; i++) {
          const t = (i / 72) * Math.PI * 2;
          const cx = Math.cos(t), cy = Math.sin(t);
          const [sx, sy] = toScreen(a * cx + b * cy, c * cx + d * cy);
          if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 奇异半轴
        drawArrow(0, 0, svd.s1 * svd.u1[0], svd.s1 * svd.u1[1], "#e11d48", 2.8, `σ₁=${fmt(svd.s1)}`);
        if (svd.s2 > 0.03) {
          drawArrow(0, 0, svd.s2 * svd.u2[0], svd.s2 * svd.u2[1], "#2563eb", 2.6, `σ₂=${fmt(svd.s2)}`);
        }
        drawHandle(a, c, "#e11d48");
        drawHandle(b, d, "#2563eb");

        readoutEl.innerHTML = `
          <div><span>奇异值 σ₁, σ₂</span><strong>${fmt(svd.s1)}, ${fmt(svd.s2)}</strong></div>
          <div><span>条件数 κ(A)</span><strong style="color:${svd.kappa > 8 ? "#e11d48" : "#16a34a"}">${fmt(svd.kappa)}</strong></div>
          <div><span>状态</span><strong>${svd.s2 < 0.04 ? "椭圆塌成线段(降秩)" : "满秩椭圆"}</strong></div>
        `;
      } else if (state.mode === "quad") {
        const [qa, qb, qc] = state.Q;
        // 轻量热力等高线网格
        const step = 6;
        for (let py = 0; py < H; py += step) {
          for (let px = 0; px < W; px += step) {
            const [wx, wy] = toWorld(px + step / 2, py + step / 2);
            const val = qa * wx * wx + 2 * qb * wx * wy + qc * wy * wy;
            const norm = Math.tanh(val / 6);
            if (Math.abs(val % 1.5) < 0.14) {
              ctx.fillStyle = "rgba(30, 41, 59, 0.25)";
            } else if (norm >= 0) {
              ctx.fillStyle = `rgba(22, 163, 74, ${(0.06 + norm * 0.26).toFixed(2)})`;
            } else {
              ctx.fillStyle = `rgba(225, 29, 72, ${(0.06 + (-norm) * 0.26).toFixed(2)})`;
            }
            ctx.fillRect(px, py, step, step);
          }
        }
        // 坐标轴叠加
        ctx.strokeStyle = "rgba(15, 23, 42, 0.3)";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(0, OY); ctx.lineTo(W, OY); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(OX, 0); ctx.lineTo(OX, H); ctx.stroke();

        const [tx, ty] = state.probe;
        const qVal = qa * tx * tx + 2 * qb * tx * ty + qc * ty * ty;
        drawArrow(0, 0, tx, ty, "#1e293b", 2.4, `q=${fmt(qVal)}`);
        drawHandle(tx, ty, "#1e293b");

        const d1 = qa;
        const d2 = qa * qc - qb * qb;
        let kind = "半定 / 退化槽";
        if (d1 > 1e-4 && d2 > 1e-4) kind = "正定（向上开口碗）";
        else if (d1 < -1e-4 && d2 > 1e-4) kind = "负定（向下倒碗）";
        else if (d2 < -1e-4) kind = "不定（马鞍面）";

        readoutEl.innerHTML = `
          <div><span>q(x,y)</span><strong>${fmt(qa)}x² + ${fmt(2 * qb)}xy + ${fmt(qc)}y²</strong></div>
          <div><span>顺序主子式</span><strong>Δ₁=${fmt(d1)}, Δ₂=${fmt(d2)}</strong></div>
          <div><span>定性判定</span><strong style="color:#4f46e5">${kind}</strong></div>
        `;
      }
    }

    function renderControls() {
      // 模式 Tabs
      tabsEl.innerHTML = MODES.map(m =>
        `<button type="button" class="viz-mode-btn ${m.id === state.mode ? "active" : ""}" data-mode="${m.id}">${m.label}</button>`
      ).join("");
      tabsEl.querySelectorAll(".viz-mode-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          state.mode = btn.dataset.mode;
          renderControls();
          draw();
        });
      });

      // 滑块区
      let sliders = [];
      if (state.mode === "vectors" || state.mode === "ortho") {
        sliders = [
          { k: "u0", label: "uₓ", val: state.u[0], set: v => { state.u[0] = v; } },
          { k: "u1", label: "uᵧ", val: state.u[1], set: v => { state.u[1] = v; } },
          { k: "v0", label: "vₓ", val: state.v[0], set: v => { state.v[0] = v; } },
          { k: "v1", label: "vᵧ", val: state.v[1], set: v => { state.v[1] = v; } }
        ];
      } else if (state.mode === "quad") {
        sliders = [
          { k: "qa", label: "a (x²)", val: state.Q[0], set: v => { state.Q[0] = v; } },
          { k: "qb", label: "b (xy)", val: state.Q[1], set: v => { state.Q[1] = v; } },
          { k: "qc", label: "c (y²)", val: state.Q[2], set: v => { state.Q[2] = v; } }
        ];
      } else {
        sliders = [
          { k: "a", label: "a (1,1)", val: state.M[0], set: v => { state.M[0] = v; } },
          { k: "b", label: "b (1,2)", val: state.M[1], set: v => { state.M[1] = v; } },
          { k: "c", label: "c (2,1)", val: state.M[2], set: v => { state.M[2] = v; } },
          { k: "d", label: "d (2,2)", val: state.M[3], set: v => { state.M[3] = v; } }
        ];
      }

      slidersEl.innerHTML = sliders.map((s, idx) => `
        <label class="viz-slider-row">
          <span>${s.label}</span>
          <input type="range" min="-3" max="3" step="0.1" value="${clamp(s.val, -3, 3)}" data-sidx="${idx}" />
          <strong data-sval="${idx}">${fmt(s.val)}</strong>
        </label>
      `).join("");

      slidersEl.querySelectorAll("input[type=range]").forEach(inp => {
        inp.addEventListener("input", () => {
          const i = Number(inp.dataset.sidx);
          const v = Number(inp.value);
          sliders[i].set(v);
          const lbl = slidersEl.querySelector(`[data-sval="${i}"]`);
          if (lbl) lbl.textContent = fmt(v);
          draw();
        });
      });

      // 预设按钮
      const list = PRESETS[state.mode] || [];
      const resetBtnHtml = state.extracted && state.extracted.hasExtracted
        ? `<button type="button" class="viz-preset-chip primary" data-reset-q="1">🔄 还原题干数据</button>`
        : "";
      presetsEl.innerHTML = resetBtnHtml + list.map((p, idx) =>
        `<button type="button" class="viz-preset-chip" data-pidx="${idx}">${p.label}</button>`
      ).join("");

      const resetBtn = presetsEl.querySelector("[data-reset-q]");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          if (state.extracted.matrix) state.M = [...state.extracted.matrix];
          if (state.extracted.vectors[0]) state.u = [...state.extracted.vectors[0]];
          if (state.extracted.vectors[1]) state.v = [...state.extracted.vectors[1]];
          if (state.extracted.quadCoeffs) state.Q = [...state.extracted.quadCoeffs];
          renderControls();
          draw();
        });
      }
      presetsEl.querySelectorAll("[data-pidx]").forEach(btn => {
        btn.addEventListener("click", () => {
          const p = list[Number(btn.dataset.pidx)];
          if (p.u) state.u = [...p.u];
          if (p.v) state.v = [...p.v];
          if (p.M) state.M = [...p.M];
          if (p.Q) state.Q = [...p.Q];
          renderControls();
          draw();
        });
      });
    }

    // 画布拖拽交互
    function getHandles() {
      if (state.mode === "vectors" || state.mode === "ortho") {
        return [
          { id: "u", get: () => state.u, set: (x, y) => { state.u = [x, y]; } },
          { id: "v", get: () => state.v, set: (x, y) => { state.v = [x, y]; } }
        ];
      }
      if (state.mode === "eigen" || state.mode === "quad") {
        return [
          { id: "probe", get: () => state.probe, set: (x, y) => { state.probe = [x, y]; } }
        ];
      }
      return [
        { id: "col1", get: () => [state.M[0], state.M[2]], set: (x, y) => { state.M[0] = x; state.M[2] = y; } },
        { id: "col2", get: () => [state.M[1], state.M[3]], set: (x, y) => { state.M[1] = x; state.M[3] = y; } }
      ];
    }

    function pointerPos(e) {
      const rect = canvas.getBoundingClientRect();
      const cx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const cy = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      return [cx, cy];
    }

    function onDown(e) {
      const [sx, sy] = pointerPos(e);
      const handles = getHandles();
      for (const h of handles) {
        const [hx, hy] = toScreen(...h.get());
        if (Math.hypot(sx - hx, sy - hy) <= 18) {
          state.dragging = h;
          e.preventDefault();
          return;
        }
      }
    }

    function onMove(e) {
      if (!state.dragging) return;
      e.preventDefault();
      const [sx, sy] = pointerPos(e);
      let [wx, wy] = toWorld(sx, sy);
      wx = Math.round(clamp(wx, -3.5, 3.5) * 4) / 4;
      wy = Math.round(clamp(wy, -3.5, 3.5) * 4) / 4;
      state.dragging.set(wx, wy);
      renderControls();
      draw();
    }

    function onUp() {
      state.dragging = null;
    }

    canvas.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    canvas.addEventListener("touchstart", onDown, { passive: false });
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onUp);

    renderControls();
    requestAnimationFrame(resizeCanvas);

    return {
      resize: resizeCanvas,
      destroy() {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        window.removeEventListener("touchmove", onMove);
        window.removeEventListener("touchend", onUp);
      }
    };
  }

  // ==================== 2. 答题卡内嵌可视化抽屉 ====================
  let activeInlineWidget = null;
  let currentPanelCtx = null;

  function mountQuestionDrawer(drawerEl, opts) {
    if (!drawerEl || !REG) return;
    if (activeInlineWidget) {
      activeInlineWidget.destroy();
      activeInlineWidget = null;
    }

    const { levelId, question, kpItem } = opts;
    const resolved = REG.resolveForQuestion(levelId, question, kpItem);
    const extracted = REG.extractMathFromQuestion(question);
    const demos = resolved.demos || [];
    const firstDemo = demos[0] || REG.PLUGINS[0];

    currentPanelCtx = {
      activeTab: "canvas",
      activeDemoId: firstDemo ? firstDemo.id : null,
      demos,
      resolved,
      extracted
    };

    const badgeText = extracted.hasExtracted
      ? "✨ 已自动载入本题向量/矩阵"
      : "🧪 交互直觉沙盒";

    drawerEl.innerHTML = `
      <div class="viz-drawer-head">
        <div class="viz-drawer-tabs">
          <button type="button" class="viz-tab-btn active" data-viz-tab="canvas">📐 题目同步画布</button>
          <button type="button" class="viz-tab-btn" data-viz-tab="demo">🎮 关联玩法插件 (${demos.length})</button>
        </div>
        <div class="viz-drawer-right">
          <span class="viz-sync-pill">${badgeText}</span>
          ${firstDemo ? `<button type="button" class="viz-popout-btn" id="vizDrawerPopoutBtn" title="在宽屏窗口打开当前玩法插件">⛶ 全屏实验</button>` : ""}
        </div>
      </div>
      <div class="viz-drawer-pane" id="vizPaneCanvas"></div>
      <div class="viz-drawer-pane hidden" id="vizPaneDemo">
        <div class="viz-demo-switcher" id="vizInlineDemoSwitcher"></div>
        <div class="viz-inline-frame-wrap">
          <iframe class="viz-inline-iframe" id="vizInlineIframe" title="线性代数可视化插件"></iframe>
        </div>
      </div>
    `;

    const paneCanvas = drawerEl.querySelector("#vizPaneCanvas");
    const paneDemo = drawerEl.querySelector("#vizPaneDemo");
    const switcherEl = drawerEl.querySelector("#vizInlineDemoSwitcher");
    const iframeEl = drawerEl.querySelector("#vizInlineIframe");

    // 初始化画布
    activeInlineWidget = createCanvasWidget(paneCanvas, {
      mode: resolved.mode,
      u: extracted.vectors[0] || null,
      v: extracted.vectors[1] || null,
      M: extracted.matrix || null,
      Q: extracted.quadCoeffs || null,
      extracted
    });

    function renderInlineDemoSwitcher() {
      switcherEl.innerHTML = demos.map(d => {
        const pr = REG.getPluginProgress(d.id);
        const active = d.id === currentPanelCtx.activeDemoId ? "active" : "";
        return `<button type="button" class="viz-demo-pill ${active}" data-demo-id="${d.id}">
          <span>${pr.cleared ? "✓ " : ""}${d.id} ${d.title}</span>
          <small>${d.kp}</small>
        </button>`;
      }).join("");
      switcherEl.querySelectorAll(".viz-demo-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          currentPanelCtx.activeDemoId = btn.dataset.demoId;
          renderInlineDemoSwitcher();
          iframeEl.src = REG.getUrl(currentPanelCtx.activeDemoId);
        });
      });
    }

    renderInlineDemoSwitcher();

    // 切换画布 / 玩法插件
    drawerEl.querySelectorAll(".viz-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.vizTab;
        currentPanelCtx.activeTab = tab;
        drawerEl.querySelectorAll(".viz-tab-btn").forEach(b => b.classList.toggle("active", b === btn));
        if (tab === "canvas") {
          paneCanvas.classList.remove("hidden");
          paneDemo.classList.add("hidden");
          if (activeInlineWidget) activeInlineWidget.resize();
        } else {
          paneCanvas.classList.add("hidden");
          paneDemo.classList.remove("hidden");
          if (currentPanelCtx.activeDemoId && !iframeEl.getAttribute("src")) {
            iframeEl.src = REG.getUrl(currentPanelCtx.activeDemoId);
          }
        }
      });
    });

    const popoutBtn = drawerEl.querySelector("#vizDrawerPopoutBtn");
    if (popoutBtn) {
      popoutBtn.addEventListener("click", () => {
        openDemoModal(
          currentPanelCtx.activeDemoId || firstDemo.id,
          demos.map(d => d.id),
          question ? `当前题目关联插件` : "可视化实验",
          {
            mode: resolved.mode,
            u: extracted.vectors[0] || null,
            v: extracted.vectors[1] || null,
            M: extracted.matrix || null,
            Q: extracted.quadCoeffs || null,
            extracted
          }
        );
      });
    }
  }

  function resizeInline() {
    if (activeInlineWidget) activeInlineWidget.resize();
  }

  // ==================== 3. 独立内嵌插件模态窗 ====================
  let modalOnCloseCallback = null;
  let activeModalCanvasWidget = null;

  function openDemoModal(pluginId, siblingIds = [], contextTitle = "", canvasOpts = null) {
    if (!REG) return;
    const plugin = REG.PLUGIN_MAP[pluginId] || REG.PLUGINS[0];
    if (!plugin) return;

    const modal = document.getElementById("vizDemoModal");
    if (!modal) return;

    if (activeModalCanvasWidget) {
      activeModalCanvasWidget.destroy();
      activeModalCanvasWidget = null;
    }

    const ids = siblingIds && siblingIds.length
      ? [...new Set([plugin.id, ...siblingIds])].filter(id => REG.PLUGIN_MAP[id])
      : [plugin.id];

    const titleEl = document.getElementById("vizModalTitle");
    const subEl = document.getElementById("vizModalSub");
    const switcherEl = document.getElementById("vizModalSwitcher");
    const frameWrap = document.getElementById("vizModalFrameWrap");
    const canvasWrap = document.getElementById("vizModalCanvasWrap");
    const iframeEl = document.getElementById("vizModalIframe");
    const extLink = document.getElementById("vizModalExtLink");
    const modeTabs = document.getElementById("vizModalModeTabs");

    function setModalTab(tab) {
      if (modeTabs) {
        modeTabs.querySelectorAll("[data-modal-tab]").forEach(b => {
          b.classList.toggle("active", b.dataset.modalTab === tab);
        });
      }
      if (tab === "canvas" && canvasWrap && frameWrap) {
        frameWrap.classList.add("hidden");
        if (switcherEl) switcherEl.classList.add("hidden");
        canvasWrap.classList.remove("hidden");
        if (!activeModalCanvasWidget) {
          const fallbackMode = (canvasOpts && canvasOpts.mode) || "transform";
          activeModalCanvasWidget = createCanvasWidget(canvasWrap, Object.assign({ mode: fallbackMode }, canvasOpts || {}));
        } else {
          activeModalCanvasWidget.resize();
        }
      } else if (frameWrap && canvasWrap) {
        canvasWrap.classList.add("hidden");
        frameWrap.classList.remove("hidden");
        if (switcherEl && ids.length > 1) switcherEl.classList.remove("hidden");
      }
    }

    if (modeTabs) {
      modeTabs.querySelectorAll("[data-modal-tab]").forEach(btn => {
        btn.onclick = () => setModalTab(btn.dataset.modalTab);
      });
    }

    function loadPlugin(id) {
      const p = REG.PLUGIN_MAP[id];
      if (!p) return;
      const url = REG.getUrl(p);
      titleEl.textContent = `🎨 ${p.id === "rw-v6" || p.id === "rw-v7" ? "" : "Demo " + p.id + " · "}${p.title}`;
      subEl.textContent = `${p.kp} · ${p.verb}${contextTitle ? " ｜ " + contextTitle : ""}`;
      iframeEl.src = url;
      if (extLink) extLink.href = url;

      if (ids.length > 1) {
        switcherEl.classList.remove("hidden");
        switcherEl.innerHTML = ids.map(sid => {
          const sp = REG.PLUGIN_MAP[sid];
          return `<button type="button" class="viz-demo-pill ${sid === id ? "active" : ""}" data-sid="${sid}">${sp.id} ${sp.title}</button>`;
        }).join("");
        switcherEl.querySelectorAll("[data-sid]").forEach(btn => {
          btn.addEventListener("click", () => loadPlugin(btn.dataset.sid));
        });
      } else {
        switcherEl.classList.add("hidden");
        switcherEl.innerHTML = "";
      }
    }

    setModalTab("demo");
    loadPlugin(plugin.id);
    modal.classList.remove("hidden");
  }

  function closeDemoModal() {
    const modal = document.getElementById("vizDemoModal");
    const iframeEl = document.getElementById("vizModalIframe");
    const canvasWrap = document.getElementById("vizModalCanvasWrap");
    if (activeModalCanvasWidget) {
      activeModalCanvasWidget.destroy();
      activeModalCanvasWidget = null;
    }
    if (canvasWrap) canvasWrap.innerHTML = "";
    if (modal) modal.classList.add("hidden");
    if (iframeEl) iframeEl.removeAttribute("src");
    if (typeof modalOnCloseCallback === "function") {
      modalOnCloseCallback();
    }
  }

  function setOnModalClose(cb) {
    modalOnCloseCallback = cb;
  }

  return {
    createCanvasWidget,
    mountQuestionDrawer,
    resizeInline,
    openDemoModal,
    closeDemoModal,
    setOnModalClose
  };
})();
