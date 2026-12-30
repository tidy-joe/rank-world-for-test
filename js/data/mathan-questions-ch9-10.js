// 第 9–10 章题库：曲线与曲面积分 / 无穷级数（8 关 × 4 题 = 32 题）
window.MATHAN_QUESTIONS = window.MATHAN_QUESTIONS || {};

Object.assign(window.MATHAN_QUESTIONS, {
  // ==================== UNIT 9: 曲线与曲面积分 ====================
  "9-1": [
    {
      id: "9-1-1",
      type: "choice",
      tag: "圆上第一型积分",
      prompt: "设 C 为圆周 x^{2} + y^{2} = 4，则第一型曲线积分 ∮_{C} (x^{2} + y^{2}) ds 的值为（ ）。",
      options: ["16π", "8π", "4π", "2π"],
      answer: 0,
      hint: "在 C 上 x^{2} + y^{2} 恒等于半径的平方，先把它提到积分号外，再乘弧长。",
      explanation: "C 上恒有 x^{2} + y^{2} = 4，而该圆周的弧长 L = 2π·2 = 4π，故原积分 = 4L = 4 × 4π = 16π。"
    },
    {
      id: "9-1-2",
      type: "numeric",
      tag: "线段参数化",
      prompt: "设 C 为从原点 O(0, 0) 到点 A(3, 4) 的直线段，求第一型曲线积分 ∫_{C} x ds 的值。",
      placeholder: "输入整数或最简分数",
      answer: "15/2",
      hint: "把线段参数化为 x = 3t，y = 4t（0 ≤ t ≤ 1），弧长微元 ds = sqrt(3^{2} + 4^{2}) dt = 5 dt。",
      explanation: "取参数 t ∈ [0, 1]，x = 3t，y = 4t，ds = sqrt(3^{2} + 4^{2}) dt = 5 dt，于是 ∫_{C} x ds = bigop(∫, 0, 1) 3t·5 dt = 15 × frac(1, 2) = frac(15, 2)。"
    },
    {
      id: "9-1-3",
      type: "truefalse",
      tag: "方向无关性",
      prompt: "判断：第一型曲线积分 ∫_{C} f(x, y) ds 的积分值与曲线 C 的方向无关；特别地，当 f ≡ 1 时它等于曲线 C 的弧长。",
      answer: true,
      hint: "第一型曲线积分是对弧长微元 ds 求和的，ds 永远取正值，与曲线从哪一端走到哪一端无关。",
      explanation: "正确！第一型曲线积分是沿弧长的积分，ds > 0，交换曲线起点与终点不会改变积分值；当 f ≡ 1 时，∫_{C} ds 正是曲线 C 的弧长。"
    },
    {
      id: "9-1-4",
      type: "matrix_fill",
      tag: "第一型积分表",
      prompt: "完成下表：对每条曲线 C，填入它的弧长 L 以及第一型曲线积分 ∫_{C} 2y ds 的值。",
      rows: 5,
      cols: 3,
      template: [
        ["曲线 C", "弧长 L", "∫ 2y ds（沿 C）"],
        ["从 (0, 0) 到 (4, 3) 的线段", null, null],
        ["竖直线段 x = 1，0 ≤ y ≤ 6", null, null],
        ["水平线段 y = 2，0 ≤ x ≤ 5", null, null],
        ["线段 y = 0，-3 ≤ x ≤ 3", null, null]
      ],
      answer: [
        [0, 0, 0],
        [0, 5, 15],
        [0, 6, 36],
        [0, 5, 20],
        [0, 6, 0]
      ],
      hint: "先看 ds：水平或竖直线段 ds 就是 dx 或 dy；线段 (0, 0) 到 (4, 3) 用 3-4-5 直角三角形的斜边可得 ds = 5 dt。",
      explanation: "① 参数化 (4t, 3t)，ds = 5 dt，弧长 5，∫_{C} 2y ds = bigop(∫, 0, 1) 6t·5 dt = 15；② x = 1，ds = dy，弧长 6，∫_{C} 2y ds = bigop(∫, 0, 6) 2y dy = 36；③ y = 2，ds = dx，弧长 5，∫_{C} 2y ds = 4 × 5 = 20；④ y = 0 时被积函数恒为 0，积分为 0，弧长 6。"
    }
  ],

  "9-2": [
    {
      id: "9-2-1",
      type: "choice",
      tag: "格林公式算环路",
      prompt: "设 L 为圆周 x^{2} + y^{2} = 4，取逆时针方向，则第二型曲线积分 ∮_{L} (x dy - y dx) = （ ）。",
      options: ["8π", "4π", "2π", "0"],
      answer: 0,
      hint: "写成标准形式 ∮_{L} P dx + Q dy，则 P = -y、Q = x，用格林公式后 ∂Q/∂x - ∂P/∂y = 2，结果是区域面积的 2 倍。",
      explanation: "P = -y，Q = x，∂Q/∂x - ∂P/∂y = 1 - (-1) = 2。由格林公式，原积分 = ∬_{D} 2 dxdy = 2 × π·2^{2} = 8π。"
    },
    {
      id: "9-2-2",
      type: "choice",
      tag: "路径无关四等价",
      prompt: "设 D 为单连通区域，P、Q 在 D 内具有连续的一阶偏导数。则下列条件中，与「∫_{C} P dx + Q dy 在 D 内与路径无关」不等价的是（ ）。",
      options: [
        "∂P/∂y = ∂Q/∂x 在 D 内恒成立",
        "沿 D 内任意闭曲线 C 的积分 ∮_{C} P dx + Q dy = 0",
        "P dx + Q dy 是 D 内某函数 u(x, y) 的全微分",
        "∂P/∂x = ∂Q/∂y 在 D 内恒成立"
      ],
      answer: 3,
      hint: "四个等价条件（路径无关、闭路积分为零、全微分、交叉偏导数相等）中，偏导数相等指的是 ∂P/∂y = ∂Q/∂x，注意交叉对应。",
      explanation: "在单连通区域内，路径无关 ⇔ 沿任一闭曲线积分为零 ⇔ P dx + Q dy 为全微分 ⇔ ∂P/∂y = ∂Q/∂x。选项 D 把交叉偏导数写成了 ∂P/∂x = ∂Q/∂y，并不等价，故选 D。"
    },
    {
      id: "9-2-3",
      type: "numeric",
      tag: "格林公式降维",
      prompt: "设 L 为矩形区域 0 ≤ x ≤ 2，0 ≤ y ≤ 1 的边界，取逆时针方向，求 ∮_{L} y^{2} dx + x^{2} dy 的值。",
      placeholder: "输入整数",
      answer: "2",
      hint: "不必沿四条边硬算！令 P = y^{2}、Q = x^{2}，用格林公式化为二重积分 ∬_{D} (2x - 2y) dxdy 更省力。",
      explanation: "P = y^{2}，Q = x^{2}，∂Q/∂x - ∂P/∂y = 2x - 2y。由格林公式，原积分 = ∬_{D} (2x - 2y) dxdy，其中 ∬_{D} 2x dxdy = 4，∬_{D} 2y dxdy = 2，故结果为 4 - 2 = 2。"
    },
    {
      id: "9-2-4",
      type: "pair_match",
      tag: "格林公式配对",
      prompt: "将左侧的曲线积分情境与右侧的结果或性质配对：",
      pairs: [
        { left: "∮_{L} dx + dy，L 为单位圆周取正向", right: "0（P = 1，Q = 1，∂Q/∂x - ∂P/∂y = 0）" },
        { left: "∮_{L} x dy，L 为正方形 [0, 1] × [0, 1] 的边界取正向", right: "1（∂Q/∂x - ∂P/∂y = 1，等于区域面积）" },
        { left: "把曲线 L 的方向反向后的 ∫_{L} P dx + Q dy", right: "积分值变为原来的相反数" },
        { left: "L 为平面区域 D 的正向边界", right: "沿 L 前进时区域 D 始终位于左侧" }
      ],
      hint: "先用 ∂Q/∂x - ∂P/∂y 判断哪些闭路积分是 0 或等于面积，再回忆第二型曲线积分与方向的关系。",
      explanation: "① P = Q = 1 时 ∂Q/∂x - ∂P/∂y = 0，闭路积分为 0；② 对 x dy 有 P = 0、Q = x，∂Q/∂x - ∂P/∂y = 1，积分等于正方形面积 1；③ 第二型曲线积分对方向敏感，反向变号；④ 正向边界就是逆时针方向，区域始终在左侧。"
    }
  ],

  "9-3": [
    {
      id: "9-3-1",
      type: "choice",
      tag: "球面第一型积分",
      prompt: "设 S 为球面 x^{2} + y^{2} + z^{2} = 1，则第一型曲面积分 ∬_{S} (x^{2} + y^{2} + z^{2}) dS = （ ）。",
      options: ["4π", "2π", "frac(4π, 3)", "π"],
      answer: 0,
      hint: "在球面 S 上 x^{2} + y^{2} + z^{2} 恒等于 1，把它提到积分号外，剩下的 ∬_{S} dS 就是球面面积。",
      explanation: "S 上恒有 x^{2} + y^{2} + z^{2} = 1，故原积分 = ∬_{S} 1 dS = 4π × 1^{2} = 4π（半径为 1 的球面面积）。"
    },
    {
      id: "9-3-2",
      type: "choice",
      tag: "曲面面积微元",
      prompt: "设曲面 S 由方程 z = z(x, y) 给出，其在 xOy 平面上的投影区域为 D_{xy}，则 ∬_{S} f(x, y, z) dS 化为二重积分的公式是（ ）。",
      options: [
        "∬_{D_{xy}} f(x, y, z(x, y)) sqrt(1 + z_{x}^{2} + z_{y}^{2}) dxdy",
        "∬_{D_{xy}} f(x, y, z(x, y)) dxdy",
        "∬_{D_{xy}} f(x, y, z(x, y)) sqrt(1 - z_{x}^{2} - z_{y}^{2}) dxdy",
        "∬_{D_{xy}} f(x, y, z(x, y)) (z_{x}^{2} + z_{y}^{2}) dxdy"
      ],
      answer: 0,
      hint: "面积微元 dS 比投影面积微元 dxdy 大，要乘上法向量与 z 轴夹角余弦的倒数 sqrt(1 + z_{x}^{2} + z_{y}^{2})。",
      explanation: "曲面 z = z(x, y) 的面积微元为 dS = sqrt(1 + z_{x}^{2} + z_{y}^{2}) dxdy，因此第一型曲面积分按投影化为 ∬_{D_{xy}} f(x, y, z(x, y)) sqrt(1 + z_{x}^{2} + z_{y}^{2}) dxdy，选 A。"
    },
    {
      id: "9-3-3",
      type: "truefalse",
      tag: "曲面积分对称性",
      prompt: "判断：若曲面 S 关于 xOy 平面对称，且 f(x, y, z) 关于 z 为奇函数（即 f(x, y, -z) = -f(x, y, z)），则第一型曲面积分 ∬_{S} f(x, y, z) dS = 0。",
      answer: true,
      hint: "把 S 分成关于 xOy 平面对称的两块，两块上的面积微元相同，而被积函数值互为相反数。",
      explanation: "正确！设 S 由对称的两部分 S_{1} 与 S_{2} 组成，两部分的 dS 完全相同；f 关于 z 为奇函数使对称点处函数值互为相反数，两部分积分相加为 0（第一型曲面积分与侧无关，可直接使用对称性）。"
    },
    {
      id: "9-3-4",
      type: "matrix_fill",
      tag: "曲面积分计算表",
      prompt: "完成下表：对每个平面片 S，填入它的面积以及第一型曲面积分 ∬_{S} z dS 的值（投影区域均为相应的 xOy 平面矩形）。",
      rows: 5,
      cols: 3,
      template: [
        ["曲面 S", "面积", "∬ z dS"],
        ["平面 z = 2，0 ≤ x ≤ 1，0 ≤ y ≤ 3", null, null],
        ["平面 z = 2x + 2y + 1，0 ≤ x ≤ 1，0 ≤ y ≤ 1", null, null],
        ["平面 z = 2x + 2y + 1，0 ≤ x ≤ 1，0 ≤ y ≤ 2", null, null],
        ["平面 3y + 4z = 12，0 ≤ x ≤ 2，0 ≤ y ≤ 4", null, null]
      ],
      answer: [
        [0, 0, 0],
        [0, 3, 6],
        [0, 3, 9],
        [0, 6, 24],
        [0, 10, 15]
      ],
      hint: "先算面积微元 dS 与投影面积 dxdy 的倍数 sqrt(1 + z_{x}^{2} + z_{y}^{2})，再在矩形投影上做二重积分。",
      explanation: "① z = 2 时 dS = dxdy，面积 1 × 3 = 3，∬_{S} z dS = 2 × 3 = 6；② z = 2x + 2y + 1，z_{x} = z_{y} = 2，dS = 3 dxdy，面积 3，而 ∬_{D} (2x + 2y + 1) dxdy = 3，故 ∬_{S} z dS = 3 × 3 = 9；③ 投影扩大为 1 × 2，面积 6，∬_{D} (2x + 2y + 1) dxdy = 8，故 ∬_{S} z dS = 3 × 8 = 24；④ z = 3 - frac(3y, 4)，z_{x} = 0，z_{y} = -frac(3, 4)，dS = frac(5, 4) dxdy，面积 frac(5, 4) × 2 × 4 = 10，∬_{S} z dS = frac(5, 4) × 2 × 6 = 15。"
    }
  ],

  "9-4": [
    {
      id: "9-4-1",
      type: "choice",
      tag: "高斯公式求通量",
      prompt: "设 Σ 为球面 x^{2} + y^{2} + z^{2} = 1 的外侧，则第二型曲面积分 ∬_{Σ} x dy dz + y dz dx + z dx dy = （ ）。",
      options: ["4π", "12π", "frac(4π, 3)", "0"],
      answer: 0,
      hint: "这是高斯公式的标准形式：P = x、Q = y、R = z 的散度 ∂P/∂x + ∂Q/∂y + ∂R/∂z = 3，化成球体上的三重积分。",
      explanation: "由高斯公式，原积分 = ∭_{Ω} (1 + 1 + 1) dV = 3 × frac(4, 3)π·1^{3} = 4π。"
    },
    {
      id: "9-4-2",
      type: "numeric",
      tag: "高斯公式长方体",
      prompt: "设 Σ 为长方体 0 ≤ x ≤ 2，0 ≤ y ≤ 1，0 ≤ z ≤ 1 的表面外侧，求第二型曲面积分 ∬_{Σ} (x^{2} + yz) dy dz + (y^{2} + zx) dz dx + (z^{2} + xy) dx dy 的值。",
      placeholder: "输入整数",
      answer: "8",
      hint: "散度只对同变量求偏导：∂(x^{2} + yz)/∂x = 2x，同理得 2y 与 2z，再用高斯公式化为三重积分。",
      explanation: "P = x^{2} + yz，Q = y^{2} + zx，R = z^{2} + xy，散度 ∂P/∂x + ∂Q/∂y + ∂R/∂z = 2x + 2y + 2z。由高斯公式，原积分 = ∭_{Ω} 2(x + y + z) dV，其中 ∭_{Ω} x dV = 2，∭_{Ω} y dV = 1，∭_{Ω} z dV = 1，故结果为 2 × (2 + 1 + 1) = 8。"
    },
    {
      id: "9-4-3",
      type: "numeric",
      tag: "斯托克斯公式",
      prompt: "设 Γ 为平面 x + y + z = 1 与三个坐标面围成的三角形的边界，取方向为从 A(1, 0, 0) 经 B(0, 1, 0) 到 C(0, 0, 1) 再回到 A，求 ∮_{Γ} y dx + z dy + x dz 的值。",
      placeholder: "输入整数或最简分数",
      answer: "-3/2",
      hint: "用斯托克斯公式：旋度 rot F = (-1, -1, -1)，Γ 所张平面片按右手法则取法向量 (1, 1, 1) 方向，先求单位法向量与三角形面积。",
      explanation: "P = y，Q = z，R = x，旋度 rot F = (∂R/∂y - ∂Q/∂z, ∂P/∂z - ∂R/∂x, ∂Q/∂x - ∂P/∂y) = (-1, -1, -1)。Γ 的方向按右手法则对应平面 x + y + z = 1 的法向量 (1, 1, 1)，单位法向量 n = frac(1, sqrt(3))(1, 1, 1)，故 rot F·n = -sqrt(3)。三角形面积 S = frac(sqrt(3), 4)(sqrt(2))^{2} = frac(sqrt(3), 2)。由斯托克斯公式，原积分 = -sqrt(3) × frac(sqrt(3), 2) = -frac(3, 2)。"
    },
    {
      id: "9-4-4",
      type: "pair_match",
      tag: "三大公式总览",
      prompt: "将左侧的积分情境与右侧应使用的公式或结论配对：",
      pairs: [
        { left: "闭曲面 Σ 取外侧的 ∬_{Σ} P dy dz + Q dz dx + R dx dy", right: "高斯公式：化为 ∭_{Ω} (∂P/∂x + ∂Q/∂y + ∂R/∂z) dV" },
        { left: "空间闭曲线 Γ 上的 ∮_{Γ} P dx + Q dy + R dz", right: "斯托克斯公式：化为旋度在曲面法向量上的投影的曲面积分" },
        { left: "平面闭曲线 L 取正向的 ∮_{L} P dx + Q dy", right: "格林公式：化为 ∬_{D} (∂Q/∂x - ∂P/∂y) dxdy" },
        { left: "P dx + Q dy + R dz 是某函数的全微分", right: "沿任意路径的积分只与起点、终点有关（路径无关）" }
      ],
      hint: "按平面闭路、空间闭路、闭曲面三个层次记忆：分别对应格林、斯托克斯、高斯三大公式。",
      explanation: "格林公式把平面闭曲线积分化为二重积分；斯托克斯公式把空间闭曲线积分化为曲面积分；高斯公式把闭曲面（外侧）积分化为三重积分；全微分场是保守场，积分与路径无关。"
    }
  ],

  // ==================== UNIT 10: 无穷级数 ====================
  "10-1": [
    {
      id: "10-1-1",
      type: "choice",
      tag: "裂项相消求和",
      prompt: "数项级数 bigop(∑, n=1, ∞) frac(1, n(n + 1)) 的和为（ ）。",
      options: ["1", "frac(1, 2)", "2", "∞（发散）"],
      answer: 0,
      hint: "裂项相消：frac(1, n(n + 1)) = frac(1, n) - frac(1, n + 1)，写出前 N 项和，看中间消去后剩下哪几项。",
      explanation: "frac(1, n(n + 1)) = frac(1, n) - frac(1, n + 1)，故部分和 S_{N} = 1 - frac(1, N + 1)，令 N → ∞ 得 S_{N} → 1，级数收敛且和为 1。"
    },
    {
      id: "10-1-2",
      type: "truefalse",
      tag: "收敛必要条件",
      prompt: "判断：对正项级数 bigop(∑, n=1, ∞) a_{n}，条件 lim_{n→∞} a_{n} = 0 是它收敛的充分条件。",
      answer: false,
      hint: "lim a_{n} = 0 只是收敛的必要条件，回忆调和级数 ∑ frac(1, n) 的敛散性。",
      explanation: "错误！lim_{n→∞} a_{n} = 0 只是级数收敛的必要条件而非充分条件。例如调和级数 ∑ frac(1, n) 满足通项趋于 0，但它发散。"
    },
    {
      id: "10-1-3",
      type: "numeric",
      tag: "拆项等比求和",
      prompt: "求数项级数 bigop(∑, n=0, ∞) frac(2^{n} + 3^{n}, 6^{n}) 的和。",
      placeholder: "输入整数或最简分数",
      answer: "7/2",
      hint: "先把通项拆成两个等比数列：frac(2^{n}, 6^{n}) = frac(1, 3^{n})，frac(3^{n}, 6^{n}) = frac(1, 2^{n})，分别求和再相加。",
      explanation: "frac(2^{n} + 3^{n}, 6^{n}) = frac(1, 3^{n}) + frac(1, 2^{n})。两个等比级数的公比分别为 frac(1, 3) 与 frac(1, 2)，和分别为 frac(1, 1 - frac(1, 3)) = frac(3, 2) 与 frac(1, 1 - frac(1, 2)) = 2，故原级数和为 frac(3, 2) + 2 = frac(7, 2)。"
    },
    {
      id: "10-1-4",
      type: "matrix_fill",
      tag: "正项级数审敛表",
      prompt: "判断下列数项级数的敛散性并完成表格：收敛填 1，发散填 0。",
      rows: 6,
      cols: 2,
      template: [
        ["级数", "敛散性（收敛填 1，发散填 0）"],
        ["∑ 1/n²", null],
        ["∑ 1/n（调和级数）", null],
        ["∑ 1/√n", null],
        ["∑ (5/4)ⁿ", null],
        ["∑ (2/5)ⁿ", null]
      ],
      answer: [
        [0, 0],
        [0, 1],
        [0, 0],
        [0, 0],
        [0, 0],
        [0, 1]
      ],
      hint: "p 级数 ∑ 1/n^{p} 在 p > 1 时收敛、p ≤ 1 时发散；几何级数 ∑ q^{n} 在 |q| < 1 时收敛、|q| ≥ 1 时发散。",
      explanation: "① p = 2 > 1，收敛，填 1；② 调和级数 p = 1，发散，填 0；③ p = frac(1, 2) ≤ 1，发散，填 0；④ 公比 q = frac(5, 4) > 1，发散，填 0；⑤ 公比 q = frac(2, 5)，|q| < 1，收敛，填 1。"
    }
  ],

  "10-2": [
    {
      id: "10-2-1",
      type: "choice",
      tag: "莱布尼茨判别法",
      prompt: "交错级数 bigop(∑, n=1, ∞) (-1)^{n-1} a_{n}（其中 a_{n} > 0）满足下列哪组条件时，可由莱布尼茨判别法直接断定其收敛？（ ）",
      options: [
        "lim_{n→∞} a_{n} = 0",
        "数列 {a_{n}} 单调递减",
        "数列 {a_{n}} 单调递减且 lim_{n→∞} a_{n} = 0",
        "数列 {a_{n}} 单调递增且 lim_{n→∞} a_{n} = 0"
      ],
      answer: 2,
      hint: "莱布尼茨判别法有两个条件：数列 {a_{n}} 单调递减，且 lim_{n→∞} a_{n} = 0，缺一不可。",
      explanation: "莱布尼茨判别法：若 {a_{n}} 单调递减且 lim_{n→∞} a_{n} = 0，则交错级数 ∑ (-1)^{n-1} a_{n} 收敛，且余项绝对值不超过 a_{n+1}。仅有 a_{n} → 0 不能保证单调性，故选 C。"
    },
    {
      id: "10-2-2",
      type: "choice",
      tag: "条件收敛判断",
      prompt: "下列级数中，条件收敛的是（ ）。",
      options: [
        "bigop(∑, n=1, ∞) frac((-1)^{n-1}, n^{2})",
        "bigop(∑, n=1, ∞) frac((-1)^{n-1}, n)",
        "bigop(∑, n=1, ∞) frac((-1)^{n-1}, n^{frac(3, 2)})",
        "bigop(∑, n=1, ∞) frac((-1)^{n-1}, 2^{n})"
      ],
      answer: 1,
      hint: "条件收敛 = 本身收敛但取绝对值后发散。先看哪个级数取绝对值后变成了发散的调和级数。",
      explanation: "四个级数取绝对值后分别是 p = 2、p = 1、p = frac(3, 2) 的 p 级数与公比为 frac(1, 2) 的几何级数，只有 p = 1 的调和级数发散；而交错级数 ∑ frac((-1)^{n-1}, n) 由莱布尼茨判别法收敛，故它条件收敛，其余三个都绝对收敛。"
    },
    {
      id: "10-2-3",
      type: "truefalse",
      tag: "绝对收敛辨析",
      prompt: "判断：若级数 bigop(∑, n=1, ∞) a_{n} 绝对收敛，则它必收敛；但若 ∑ a_{n} 收敛，则它一定绝对收敛。",
      answer: false,
      hint: "绝对收敛 ⇒ 收敛永远成立；反过来，想想交错调和级数 ∑ frac((-1)^{n-1}, n)。",
      explanation: "错误！绝对收敛必收敛（由 0 ≤ a_{n} + |a_{n}| ≤ 2|a_{n}| 及比较判别法可得），但收敛不一定绝对收敛：例如 ∑ frac((-1)^{n-1}, n) 收敛，取绝对值后却是发散的调和级数，属于条件收敛。"
    },
    {
      id: "10-2-4",
      type: "pair_match",
      tag: "级数敛散配对",
      prompt: "将左侧的级数与其右侧合适的审敛法及敛散性结论配对：",
      pairs: [
        { left: "bigop(∑, n=1, ∞) (-1)^{n-1} frac(1, n)", right: "莱布尼茨判别法：条件收敛" },
        { left: "bigop(∑, n=1, ∞) frac((-1)^{n-1}, n^{2})", right: "p 级数判别法：绝对收敛" },
        { left: "bigop(∑, n=1, ∞) frac(n, 2n + 1)", right: "收敛必要条件：发散（通项不趋于 0）" },
        { left: "bigop(∑, n=1, ∞) (-1)^{n-1} frac(2^{n}, n!)", right: "比值判别法：绝对收敛" }
      ],
      hint: "先看通项是否趋于 0，再对取绝对值后的正项级数选用 p 级数或比值判别法，最后对交错级数用莱布尼茨判别法。",
      explanation: "① ∑ frac((-1)^{n-1}, n) 由莱布尼茨判别法收敛，但取绝对值后为调和级数（发散），故条件收敛；② 取绝对值后为 p = 2 的 p 级数，收敛，故绝对收敛；③ 通项 frac(n, 2n + 1) → frac(1, 2) ≠ 0，级数发散；④ 取绝对值后相邻项比值 frac(2, n + 1) → 0 < 1，由比值判别法知绝对收敛。"
    }
  ],

  "10-3": [
    {
      id: "10-3-1",
      type: "choice",
      tag: "幂级数收敛域",
      prompt: "幂级数 bigop(∑, n=1, ∞) frac(x^{n}, n) 的收敛域是（ ）。",
      options: ["[-1, 1)", "(-1, 1)", "[-1, 1]", "(-1, 1]"],
      answer: 0,
      hint: "收敛半径 R = 1，再分别检查端点 x = 1（调和级数）与 x = -1（交错调和级数）是否收敛。",
      explanation: "由 lim_{n→∞} |frac(a_{n+1}, a_{n})| = lim_{n→∞} frac(n, n + 1) = 1 得收敛半径 R = 1。端点处：x = 1 时级数为 ∑ frac(1, n)，发散；x = -1 时为 ∑ frac((-1)^{n}, n)，由莱布尼茨判别法收敛。故收敛域为 [-1, 1)。"
    },
    {
      id: "10-3-2",
      type: "choice",
      tag: "幂级数求和函数",
      prompt: "在收敛区间 (-1, 1) 内，幂级数 bigop(∑, n=0, ∞) (n + 1)x^{n} 的和函数为（ ）。",
      options: [
        "frac(1, (1 - x)^{2})",
        "frac(1, 1 - x)",
        "frac(x, (1 - x)^{2})",
        "frac(1, (1 + x)^{2})"
      ],
      answer: 0,
      hint: "先回忆等比级数 bigop(∑, n=0, ∞) x^{n} = frac(1, 1 - x)，而 ∑ (n + 1)x^{n} 正好是 ∑ x^{n+1} 逐项求导的结果。",
      explanation: "当 |x| < 1 时，bigop(∑, n=0, ∞) x^{n+1} = frac(x, 1 - x)，两边逐项求导得 bigop(∑, n=0, ∞) (n + 1)x^{n} = frac(1, (1 - x)^{2})，选 A。"
    },
    {
      id: "10-3-3",
      type: "numeric",
      tag: "逐项求导求和",
      prompt: "利用幂级数逐项求导，求数项级数 bigop(∑, n=1, ∞) n (frac(1, 3))^{n} 的和。",
      placeholder: "输入整数或最简分数",
      answer: "3/4",
      hint: "先求幂级数 bigop(∑, n=1, ∞) n x^{n} 的和函数：在 ∑ x^{n} = frac(x, 1 - x) 两边求导得 ∑ n x^{n-1} = frac(1, (1 - x)^{2})，再乘 x 并代入 x = frac(1, 3)。",
      explanation: "bigop(∑, n=1, ∞) x^{n} = frac(x, 1 - x)（|x| < 1），逐项求导得 bigop(∑, n=1, ∞) n x^{n-1} = frac(1, (1 - x)^{2})，两边乘 x 得 bigop(∑, n=1, ∞) n x^{n} = frac(x, (1 - x)^{2})。代入 x = frac(1, 3)：frac(frac(1, 3), (frac(2, 3))^{2}) = frac(1, 3) × frac(9, 4) = frac(3, 4)。"
    },
    {
      id: "10-3-4",
      type: "truefalse",
      tag: "收敛半径端点",
      prompt: "判断：若幂级数 bigop(∑, n=0, ∞) a_{n} x^{n} 在 x = 3 处条件收敛，则该幂级数的收敛半径 R = 3。",
      answer: true,
      hint: "在收敛区间内部幂级数绝对收敛，在收敛区间外部发散；x = 3 只是条件收敛，说明 3 恰好落在收敛域的端点上。",
      explanation: "正确！由阿贝尔定理，幂级数在 |x| < R 内绝对收敛、在 |x| > R 发散。x = 3 处只是条件收敛而非绝对收敛，故不可能有 R > 3；又级数在 x = 3 收敛说明 R ≥ 3；因此 R = 3，且 x = 3 是收敛域的一个端点。"
    }
  ],

  "10-4": [
    {
      id: "10-4-1",
      type: "choice",
      tag: "麦克劳林展开",
      prompt: "函数 f(x) = ln(1 + x) 的麦克劳林级数展开式为（ ）。",
      options: [
        "bigop(∑, n=1, ∞) (-1)^{n-1} frac(x^{n}, n)，-1 < x ≤ 1",
        "bigop(∑, n=1, ∞) (-1)^{n-1} frac(x^{n}, n!)，-∞ < x < +∞",
        "bigop(∑, n=1, ∞) frac(x^{n}, n)，-1 ≤ x < 1",
        "bigop(∑, n=0, ∞) (-1)^{n} frac(x^{n}, n + 1)，-1 < x ≤ 1"
      ],
      answer: 0,
      hint: "从 frac(1, 1 + x) = ∑ (-1)^{n} x^{n} 出发逐项积分，或直接记住 ln(1 + x) = x - frac(x^{2}, 2) + frac(x^{3}, 3) - …。",
      explanation: "frac(1, 1 + x) = bigop(∑, n=0, ∞) (-1)^{n} x^{n}（|x| < 1），逐项积分得 ln(1 + x) = bigop(∑, n=1, ∞) (-1)^{n-1} frac(x^{n}, n)，收敛域为 -1 < x ≤ 1。选项 B 多了阶乘，C 缺少交错符号，D 从 n = 0 开始且无交错符号，均错误。"
    },
    {
      id: "10-4-2",
      type: "choice",
      tag: "傅里叶间断点",
      prompt: "设 f(x) 是以 2π 为周期的函数，在 (-π, π) 上 f(x) = x，则其傅里叶级数在 x = π 处收敛于（ ）。",
      options: ["0", "π", "frac(π, 2)", "-π"],
      answer: 0,
      hint: "x = π 是周期延拓的间断点：左极限 f(π⁻) = π，右极限 f(-π⁺) = -π，狄利克雷定理说此处收敛于左右极限的平均值。",
      explanation: "在 x = π 处，周期延拓的左右极限分别为 f(π⁻) = π 与 f(-π⁺) = -π，由狄利克雷收敛定理，傅里叶级数在该点收敛于 frac(f(π⁻) + f(-π⁺), 2) = frac(π - π, 2) = 0。"
    },
    {
      id: "10-4-3",
      type: "numeric",
      tag: "麦克劳林系数",
      prompt: "求函数 f(x) = e^{-2x} 的麦克劳林展开式中 x^{3} 项的系数。",
      placeholder: "输入整数或最简分数",
      answer: "-4/3",
      hint: "套用 e^{t} = bigop(∑, n=0, ∞) frac(t^{n}, n!)，把 t 换成 -2x，再取 n = 3 的那一项。",
      explanation: "由 e^{t} = bigop(∑, n=0, ∞) frac(t^{n}, n!)，令 t = -2x 得 e^{-2x} = bigop(∑, n=0, ∞) frac((-2)^{n}, n!) x^{n}。取 n = 3，x^{3} 项系数为 frac((-2)^{3}, 3!) = -frac(8, 6) = -frac(4, 3)。"
    },
    {
      id: "10-4-4",
      type: "matrix_fill",
      tag: "麦克劳林系数表",
      prompt: "完成常见麦克劳林展开的系数表：对每个函数，填入其展开式中 x、x²、x³ 项的系数。",
      rows: 5,
      cols: 4,
      template: [
        ["函数 f(x)", "x 项系数", "x² 项系数", "x³ 项系数"],
        ["exp(2x)", null, null, null],
        ["sin x", null, null, null],
        ["ln(1 + x)", null, null, null],
        ["1/(1 - 2x)", null, null, null]
      ],
      answer: [
        [0, 0, 0, 0],
        [0, 2, 2, 4 / 3],
        [0, 1, 0, -1 / 6],
        [0, 1, -1 / 2, 1 / 3],
        [0, 2, 4, 8]
      ],
      hint: "分别套用 e^{t}、sin x、ln(1 + x)、frac(1, 1 - t) 的标准展开，取对应次幂的系数，注意阶乘与交错符号。",
      explanation: "exp(2x) = 1 + 2x + 2x^{2} + frac(4, 3)x^{3} + …；sin x = x - frac(1, 6)x^{3} + …；ln(1 + x) = x - frac(1, 2)x^{2} + frac(1, 3)x^{3} - …；frac(1, 1 - 2x) = 1 + 2x + 4x^{2} + 8x^{3} + …。故表格依次填入：(2, 2, frac(4, 3))、(1, 0, -frac(1, 6))、(1, -frac(1, 2), frac(1, 3))、(2, 4, 8)。"
    }
  ]
});
