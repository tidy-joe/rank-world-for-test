// 第 4–6 章题库（12 关 × 4 题 = 48 题）
window.LINALG_QUESTIONS = window.LINALG_QUESTIONS || {};

Object.assign(window.LINALG_QUESTIONS, {
  // ==================== UNIT 4: 线性方程组与可逆性 ====================
  "4-1": [
    {
      id: "4-1-1",
      type: "matrix_fill",
      tag: "2×2 逆矩阵",
      prompt: "求矩阵 A = [[2, 1; 5, 3]] 的逆矩阵 A⁻¹。",
      rows: 2,
      cols: 2,
      template: [[null, null], [null, null]],
      answer: [[3, -1], [-5, 2]],
      hint: "det(A) = 2×3 - 1×5 = 1！主对角线互换，副对角线变号即可。",
      explanation: "det(A) = 1，故 A⁻¹ = [[3, -1; -5, 2]]。验算：[[2,1;5,3]][[3,-1;-5,2]] = [[1,0;0,1]]。"
    },
    {
      id: "4-1-2",
      type: "choice",
      tag: "可逆充要条件",
      prompt: "对 n 阶方阵 A，下列条件中不能推出「A 可逆」的是（ ）。",
      options: [
        "det(A) ≠ 0",
        "Ax = 0 只有零解",
        "A 的秩 r(A) = n",
        "A 的所有对角元均不为 0"
      ],
      answer: 3,
      hint: "想想矩阵 [[1, 1; 1, 1]]，它的对角元都不为 0，但它可逆吗？",
      explanation: "对角元全非零不能保证可逆，例如 [[1, 1; 1, 1]] 的行列式为 0，不可逆！"
    },
    {
      id: "4-1-3",
      type: "choice",
      tag: "矩阵方程技巧",
      prompt: "设方阵 A, B 满足 A + B = AB，则必有可逆矩阵（ ）。",
      options: ["A", "B", "A - E", "A + E"],
      answer: 2,
      hint: "把式子凑成因式分解：(A - E)(B - E) = ?",
      explanation: "AB - A - B + E = E ⇒ (A - E)(B - E) = E，故 A - E 可逆且逆矩阵为 B - E！（北邮 2025–2026 B 卷二题）"
    },
    {
      id: "4-1-4",
      type: "truefalse",
      tag: "逆的运算",
      prompt: "判断：若 A 和 B 均为同阶可逆方阵，则 (AB)⁻¹ = A⁻¹B⁻¹。",
      answer: false,
      hint: "用 (AB)(B⁻¹A⁻¹) 乘乘看，哪个顺序才能消成单位阵 E？",
      explanation: "错误！逆矩阵满足穿脱原则：(AB)⁻¹ = B⁻¹A⁻¹（先撤销 A，再撤销 B）。"
    }
  ],

  "4-2": [
    {
      id: "4-2-1",
      type: "numeric",
      tag: "基础解系维数",
      prompt: "已知 4×6 矩阵 A 的秩 r(A) = 3，则齐次线性方程组 Ax = 0 的基础解系中含有多少个线性无关的解向量？",
      placeholder: "输入整数",
      answer: "3",
      hint: "公式：解空间维数 = 未知数个数 n - 秩 r(A)（注意是列数 6，不是行数 4！）。",
      explanation: "未知数个数为列数 n = 6，故基础解系含 n - r(A) = 6 - 3 = 3 个向量。"
    },
    {
      id: "4-2-2",
      type: "choice",
      tag: "北邮期末真题",
      prompt: "设 A 为 m×n 矩阵，关于齐次线性方程组 Ax = 0，下列结论一定成立的是（ ）。",
      options: [
        "当 m ≥ n 时，方程组只有零解",
        "当 m < n 时，基础解系必含 n - m 个解向量",
        "若 A 有一个 n 阶子式不为零，则方程组只有零解",
        "若 A 所有的 n - 1 阶子式不为零，则方程组只有零解"
      ],
      answer: 2,
      hint: "A 有一个 n 阶非零子式意味着 r(A) 等于多少？",
      explanation: "有 n 阶非零子式 ⟹ r(A) = n（列满秩），因此 n - r(A) = 0，只有零解！（2025–2026 A 卷第 6 题）"
    },
    {
      id: "4-2-3",
      type: "matrix_fill",
      tag: "求非零解",
      prompt: "齐次方程 x₁ + 2x₂ = 0 的一个非零解，当取自由变量 x₂ = 1 时，vec(x₁, x₂) = ?",
      rows: 2,
      cols: 1,
      template: [[null], [1]],
      answer: [[-2], [1]],
      hint: "把 x₂ = 1 代入 x₁ + 2(1) = 0。",
      explanation: "x₁ = -2x₂ = -2，故基础解系为 (-2, 1)ᵀ。"
    },
    {
      id: "4-2-4",
      type: "truefalse",
      tag: "解空间封闭性",
      prompt: "判断：若 ξ₁, ξ₂ 都是齐次方程 Ax = 0 的解，则 3ξ₁ - 5ξ₂ 也一定是 Ax = 0 的解。",
      answer: true,
      hint: "算一算 A(3ξ₁ - 5ξ₂) = 3Aξ₁ - 5Aξ₂。",
      explanation: "正确！齐次方程的解集是一个线性子空间，对任意线性组合封闭。"
    }
  ],

  "4-3": [
    {
      id: "4-3-1",
      type: "choice",
      tag: "解的结构",
      prompt: "若 η₁, η₂ 都是非齐次线性方程组 Ax = b (b ≠ 0) 的解，则下列一定是齐次方程 Ax = 0 的解的是（ ）。",
      options: ["η₁ + η₂", "η₁ - η₂", "2η₁ - η₂", "η₁ + 2η₂"],
      answer: 1,
      hint: "计算 A(η₁ - η₂) = Aη₁ - Aη₂ = b - b = ?",
      explanation: "A(η₁ - η₂) = b - b = 0，所以任意两个特解之差必为齐次方程的解！"
    },
    {
      id: "4-3-2",
      type: "choice",
      tag: "有解判定（预像狙击）",
      prompt: "设 A = [[1, 2; 2, 4]]，问下列哪个目标向量 b 使得 Ax = b 有解？",
      options: ["vec(1, 3)", "vec(2, 5)", "vec(3, 6)", "vec(0, 1)"],
      answer: 2,
      hint: "A 的两列都满足「第 2 分量 = 2 × 第 1 分量」，b 必须落在列空间里！",
      explanation: "A 的列空间是直线 y = 2x，只有 (3, 6)ᵀ 满足 6 = 2×3，故只有 C 有解。"
    },
    {
      id: "4-3-3",
      type: "choice",
      tag: "北邮期末真题",
      prompt: "设 A, B 为 n 阶方阵，若 A 的列向量组可由 B 的列向量组线性表示，则一定有（ ）。",
      options: [
        "若 Ax = β 有解，则 Bx = β 有解",
        "若 Aᵀx = β 有解，则 Bᵀx = β 有解",
        "若 Bx = β 有解，则 Ax = β 有解",
        "若 Bᵀx = β 有解，则 Aᵀx = β 有解"
      ],
      answer: 0,
      hint: "A 的列可由 B 的列表示 ⟺ col(A) ⊆ col(B)！",
      explanation: "Ax = β 有解 ⟺ β ∈ col(A) ⊆ col(B) ⟺ Bx = β 有解！（2025–2026 B 卷第 8 题）"
    },
    {
      id: "4-3-4",
      type: "pair_match",
      tag: "解的个数速配",
      prompt: "对 m×n 方程组 Ax = b，将秩的条件与解的情况配对：",
      pairs: [
        { left: "r(A) < r(A|b)", right: "无解" },
        { left: "r(A) = r(A|b) = n", right: "有唯一解" },
        { left: "r(A) = r(A|b) < n", right: "有无穷多解" },
        { left: "A 为方阵且 det(A) ≠ 0", right: "对任意 b 均有唯一解 A⁻¹b" }
      ],
      hint: "增广矩阵秩变大说明常数列 b 跳出了列空间，导致矛盾方程 0 = 1！",
      explanation: "系数阵与增广阵同秩是有解的充要条件；秩等于未知数个数 n 时解唯一。"
    }
  ],

  "4-4": [
    {
      id: "4-4-1",
      type: "choice",
      tag: "Boss · 不可能性侦探",
      prompt: "委托人要求：「请构造一个 3×3 矩阵 A，使得 det(A) = 0，但对任意 b ∈ ℝ³ 方程 Ax = b 都有解。」这是否可能？为什么？",
      options: [
        "可能，只要取 A = E 即可",
        "不可能：det(A)=0 意味着 r(A)<3，列空间无法覆盖整个 ℝ³",
        "可能，只要让 A 的各行之和为 0",
        "不可能：因为只有对称矩阵才能让所有 b 有解"
      ],
      answer: 1,
      hint: "方阵的满秩、可逆、det≠0、列空间铺满全空间四件事完全等价！",
      explanation: "det(A) = 0 ⟹ r(A) < 3，列空间维数不足 3，必然存在 b ∉ col(A) 导致无解。"
    },
    {
      id: "4-4-2",
      type: "numeric",
      tag: "Boss · 预像瞄准",
      prompt: "已知矩阵 A = [[1, 2; 0, 1]]，目标向量 b = vec(5, 2)。求满足 Ax = b 的原像 x = (x₁, x₂)ᵀ 中 x₁ 的值。",
      placeholder: "输入整数",
      answer: "1",
      hint: "第二行直接给出 x₂ = 2，代回第一行 x₁ + 2x₂ = 5！",
      explanation: "由第二行得 x₂ = 2，代入第一行 x₁ + 4 = 5 ⇒ x₁ = 1。"
    },
    {
      id: "4-4-3",
      type: "choice",
      tag: "Boss · 线性组合为特解",
      prompt: "已知 η₁, η₂ 是非齐次方程组 Ax = b 的两个解，则下列组合中仍是 Ax = b 的解的是（ ）。",
      options: ["η₁ + η₂", "2η₁ - η₂", "2η₁ + η₂", "η₁ - η₂"],
      answer: 1,
      hint: "要求 A(c₁η₁ + c₂η₂) = (c₁ + c₂)b = b，系数之和必须等于 1！",
      explanation: "2 + (-1) = 1，故 A(2η₁ - η₂) = 2b - b = b，仍是特解！"
    },
    {
      id: "4-4-4",
      type: "truefalse",
      tag: "Boss · 唯一解与齐次解",
      prompt: "判断：若 Ax = b 有两个不同的解，则它一定有无穷多个解。",
      answer: true,
      hint: "两解之差是非零齐次解 ξ，那么 x₀ + kξ（k ∈ ℝ）全是解！",
      explanation: "正确！线性方程组的解数只可能是 0、1 或 ∞，绝不可能恰好有 2 个解。"
    }
  ],

  // ==================== UNIT 5: 核空间、像空间与投影 ====================
  "5-1": [
    {
      id: "5-1-1",
      type: "choice",
      tag: "核空间定义",
      prompt: "矩阵 A = [[1, -2; -2, 4]] 的核空间（零空间）ker(A) 是由哪个向量张成的？",
      options: ["vec(1, 2)", "vec(2, 1)", "vec(1, -2)", "仅零向量 vec(0, 0)"],
      answer: 1,
      hint: "把选项代入 Ax = 0 验证，哪个能让 x₁ - 2x₂ = 0？",
      explanation: "1×2 + (-2)×1 = 0 且 -2×2 + 4×1 = 0，故 ker(A) = Span{(2, 1)ᵀ}。"
    },
    {
      id: "5-1-2",
      type: "truefalse",
      tag: "差异的坟墓",
      prompt: "判断：如果两个不同的输入向量 x₁ ≠ x₂ 经过变换 A 后落到了同一个点（Ax₁ = Ax₂），那么它们的差 (x₁ - x₂) 一定位于 A 的核空间 ker(A) 中。",
      answer: true,
      hint: "把 Ax₁ = Ax₂ 移项合并！",
      explanation: "正确！A(x₁ - x₂) = Ax₁ - Ax₂ = 0，所以核空间正是「被抹平的差异」的集合。"
    },
    {
      id: "5-1-3",
      type: "choice",
      tag: "像空间（列空间）",
      prompt: "对于矩阵 A = [[1, 3; 2, 6; 0, 0]]，其像空间（列空间）im(A) 在 ℝ³ 中是（ ）。",
      options: [
        "整个三维空间 ℝ³",
        "xOy 平面",
        "沿方向 vec(1, 2, 0) 的一条直线",
        "零点 {0}"
      ],
      answer: 2,
      hint: "第 2 列是第 1 列的 3 倍，两列共线！",
      explanation: "两列成比例，列空间由 (1, 2, 0)ᵀ 张成，是 ℝ³ 中过原点的一条直线。"
    },
    {
      id: "5-1-4",
      type: "matrix_fill",
      tag: "零空间潜行",
      prompt: "摄像头测量矩阵 M = [[1, 1, 0; 0, 1, -1]]。若你沿方向 v = (1, v₂, v₃)ᵀ 潜行时摄像头读数不变（Mv = 0），填入 v₂, v₃。",
      rows: 3,
      cols: 1,
      template: [[1], [null], [null]],
      answer: [[1], [-1], [-1]],
      hint: "由第一行 1 + v₂ = 0 得 v₂；由第二行 v₂ - v₃ = 0 得 v₃。",
      explanation: "1 + v₂ = 0 ⇒ v₂ = -1；v₂ - v₃ = 0 ⇒ v₃ = -1。沿 (1, -1, -1)ᵀ 移动完全隐身！"
    }
  ],

  "5-2": [
    {
      id: "5-2-1",
      type: "numeric",
      tag: "秩-零化度定理",
      prompt: "设线性变换 T: ℝ⁵ → ℝ³ 对应的矩阵为 3×5 矩阵 A。若 T 的像空间铺满整个 ℝ³（即 r(A) = 3），求核空间 ker(A) 的维数。",
      placeholder: "输入整数",
      answer: "2",
      hint: "秩-零化度定理：dim(col A) + dim(ker A) = 列数 n。",
      explanation: "dim(ker A) = n - r(A) = 5 - 3 = 2。"
    },
    {
      id: "5-2-2",
      type: "choice",
      tag: "单射与核",
      prompt: "一个线性变换 T(x) = Ax 是单射（一对一，不会把不同输入映成同一输出）的充要条件是（ ）。",
      options: [
        "dim(ker A) = 1",
        "ker(A) = {0}（核空间只有零向量）",
        "A 必须是方阵",
        "im(A) = {0}"
      ],
      answer: 1,
      hint: "只要核里有非零向量 v，那么 A(x + v) = Ax，就会发生撞车！",
      explanation: "核只有零向量 ⟺ 没有任何非零差异被抹平 ⟺ 映射一对一（列满秩）。"
    },
    {
      id: "5-2-3",
      type: "truefalse",
      tag: "维度直觉",
      prompt: "判断：不存在从 ℝ⁴ 到 ℝ³ 的线性单射（一对一映射）。",
      answer: true,
      hint: "由秩-零化度定理，3×4 矩阵的秩最大只能是 3，那核的维数至少是多少？",
      explanation: "正确！r(A) ≤ 3 ⇒ dim(ker A) = 4 - r(A) ≥ 1，必然有非零向量被压成 0，无法一对一。"
    },
    {
      id: "5-2-4",
      type: "numeric",
      tag: "秩的求解",
      prompt: "设 4 阶矩阵 A 的核空间维数 dim(ker A) = 1，求 A 的秩 r(A)。",
      placeholder: "输入整数",
      answer: "3",
      hint: "r(A) + dim(ker A) = 4。",
      explanation: "由秩-零化度定理，r(A) = 4 - 1 = 3。"
    }
  ],

  "5-3": [
    {
      id: "5-3-1",
      type: "choice",
      tag: "投影算子定义",
      prompt: "下列哪个代数方程刻画了「投影矩阵 P」（投影一次和投影两次效果完全相同）？",
      options: ["P² = E", "P² = P", "P² = 0", "PᵀP = E"],
      answer: 1,
      hint: "已经落在投影面上的影子，再投影一次还在原地！",
      explanation: "P(Px) = Px 恒成立 ⟺ P² = P（幂等矩阵）。"
    },
    {
      id: "5-3-2",
      type: "matrix_fill",
      tag: "坐标轴投影",
      prompt: "写出将二维平面上任意点 (x, y)ᵀ 垂直投影到 x 轴上的 2×2 投影矩阵 P。",
      rows: 2,
      cols: 2,
      template: [[null, null], [null, null]],
      answer: [[1, 0], [0, 0]],
      hint: "x 分量保持不变，y 分量直接归零。",
      explanation: "P·(x, y)ᵀ = (x, 0)ᵀ，故 P = [[1, 0; 0, 0]]，满足 P² = P 且秩为 1。"
    },
    {
      id: "5-3-3",
      type: "choice",
      tag: "降秩信息丢失",
      prompt: "在信号传输链 y = B(Ax) 中，若第一站 A 把 3 维信号降秩压成了 1 维（r(A) = 1），无论第二站 B 设计得多精妙，最终输出 y 的信息维数 r(BA) 最多是（ ）。",
      options: ["3", "2", "1", "取决于 B 是否可逆"],
      answer: 2,
      hint: "矩阵乘法永远不会「凭空生出」已经丢失的维度：r(BA) ≤ min(r(B), r(A))。",
      explanation: "r(BA) ≤ r(A) = 1。降秩造成的信息丢失是不可逆的，后续任何线性变换都无法还原！"
    },
    {
      id: "5-3-4",
      type: "pair_match",
      tag: "算子特性速配",
      prompt: "将左侧特殊矩阵条件与右侧几何含义配对：",
      pairs: [
        { left: "P² = P", right: "投影算子（幂等）" },
        { left: "R² = E (R ≠ E)", right: "反射/对合算子（做两次复原）" },
        { left: "N² = 0 (N ≠ 0)", right: "幂零算子（做两次全归零）" },
        { left: "A = 0", right: "核为全空间（全体静止）" }
      ],
      hint: "想象把同一个动作连续做两次会发生什么！",
      explanation: "幂等=投影，对合=反射，幂零=有限步坍缩归零，零矩阵=全体归零。"
    }
  ],

  "5-4": [
    {
      id: "5-4-1",
      type: "choice",
      tag: "Boss · AB=0 秩不等式",
      prompt: "设 A, B 均为 4 阶非零方阵，且满足 AB = 0，则 r(A) + r(B) 一定满足（ ）。",
      options: ["r(A) + r(B) = 4", "r(A) + r(B) ≤ 4", "r(A) + r(B) ≥ 4", "r(A) = r(B) = 2"],
      answer: 1,
      hint: "AB = 0 说明 B 的每一列都落在 A 的核空间 ker(A) 里！",
      explanation: "col(B) ⊆ ker(A) ⇒ r(B) ≤ dim(ker A) = 4 - r(A) ⇒ r(A) + r(B) ≤ 4！"
    },
    {
      id: "5-4-2",
      type: "choice",
      tag: "Boss · 投影特征值",
      prompt: "对于任意满足 P² = P 的非零投影矩阵 P，它的特征值只可能是（ ）。",
      options: ["只能是 1", "0 或 1", "1 或 -1", "任意实数"],
      answer: 1,
      hint: "若 Pv = λv (v ≠ 0)，再左乘一次 P 得到 P²v = λ²v，对比 Pv = λv！",
      explanation: "λ²v = P²v = Pv = λv ⇒ (λ² - λ)v = 0 ⇒ λ = 0（核方向）或 λ = 1（投影面内的不动点方向）。"
    },
    {
      id: "5-4-3",
      type: "numeric",
      tag: "Boss · 像与核",
      prompt: "设 3×3 投影矩阵 P 的迹 tr(P) = 2（提示：投影矩阵的秩等于迹），求 ker(P) 的维数。",
      placeholder: "输入整数",
      answer: "1",
      hint: "r(P) = 2，用秩-零化度定理求 dim(ker P)。",
      explanation: "r(P) = 2 ⇒ dim(ker P) = 3 - 2 = 1。"
    },
    {
      id: "5-4-4",
      type: "truefalse",
      tag: "Boss · 立法者结论",
      prompt: "判断：如果一个 2×2 矩阵 A 满足「对所有向量 v ∈ ℝ² 都有 Av = 0」，那么 A 必须是零矩阵。",
      answer: true,
      hint: "把标准基 e₁, e₂ 代入 Av = 0，矩阵的两列分别是什么？",
      explanation: "正确！Ae₁ = 0 且 Ae₂ = 0 说明 A 的两列全为 0，即只有零算子能让全空间静止。"
    }
  ],

  // ==================== UNIT 6: 线性映射与可辨识性 ====================
  "6-1": [
    {
      id: "6-1-1",
      type: "choice",
      tag: "线性性检验",
      prompt: "下列映射 T: ℝ² → ℝ² 中，哪一个是线性映射？",
      options: [
        "T(x, y) = (x + 1, y)",
        "T(x, y) = (x², y)",
        "T(x, y) = (2x - y, 3y)",
        "T(x, y) = (|x|, y)"
      ],
      answer: 2,
      hint: "线性映射必须满足 T(0,0) = (0,0)，且不含平方、绝对值等非线性项。",
      explanation: "只有 (2x - y, 3y) 可写成矩阵 [[2, -1; 0, 3]]·(x, y)ᵀ，满足可加性与齐次性。"
    },
    {
      id: "6-1-2",
      type: "truefalse",
      tag: "原点不动",
      prompt: "判断：平移变换 T(x) = x + b（其中 b ≠ 0）不是线性映射。",
      answer: true,
      hint: "检查 T(0) 是否等于 0。",
      explanation: "正确！线性映射必把零向量映到零向量，而平移 T(0) = b ≠ 0，属于仿射变换而非线性变换。"
    },
    {
      id: "6-1-3",
      type: "choice",
      tag: "最少探针数",
      prompt: "要唯一确定一个未知的 3×3 线性变换黑箱 M，最少需要输入多少个线性无关的探针向量并观察其输出？",
      options: ["1 个", "2 个", "3 个", "9 个"],
      answer: 2,
      hint: "只要知道 ℝ³ 中一组基的像，整个矩阵就唯一确定了！",
      explanation: "ℝ³ 的基含 3 个线性无关向量，测出它们的输出即可完全还原 3×3 矩阵 M。"
    },
    {
      id: "6-1-4",
      type: "numeric",
      tag: "线性性预测",
      prompt: "已知线性映射 T 满足 T(vec(1, 0)) = vec(2, 1)，T(vec(0, 1)) = vec(-1, 3)。求 T(vec(3, 2)) 的第一分量。",
      placeholder: "输入整数",
      answer: "4",
      hint: "T(3e₁ + 2e₂) = 3T(e₁) + 2T(e₂)。",
      explanation: "3×(2, 1)ᵀ + 2×(-1, 3)ᵀ = (6 - 2, 3 + 6)ᵀ = (4, 9)ᵀ，第一分量为 4。"
    }
  ],

  "6-2": [
    {
      id: "6-2-1",
      type: "matrix_fill",
      tag: "黑箱破译",
      prompt: "某 2×2 黑箱矩阵 A 满足 A·vec(1, 0) = vec(3, -1)，A·vec(0, 1) = vec(2, 4)。还原矩阵 A。",
      rows: 2,
      cols: 2,
      template: [[null, null], [null, null]],
      answer: [[3, 2], [-1, 4]],
      hint: "Ae₁ 是第一列，Ae₂ 是第二列！",
      explanation: "标准基的像直接按列拼成矩阵：A = [[3, 2; -1, 4]]。"
    },
    {
      id: "6-2-2",
      type: "matrix_fill",
      tag: "非标准探针反推",
      prompt: "已知黑箱矩阵 A 满足 A·vec(1, 0) = vec(2, 1)，A·vec(1, 1) = vec(5, 3)。求矩阵 A。",
      rows: 2,
      cols: 2,
      template: [[null, null], [null, null]],
      answer: [[2, 3], [1, 2]],
      hint: "注意到 e₂ = (1,1)ᵀ - (1,0)ᵀ，用线性性把两个输出相减就得到 Ae₂！",
      explanation: "Ae₁ = (2, 1)ᵀ；Ae₂ = A(1,1)ᵀ - A(1,0)ᵀ = (5-2, 3-1)ᵀ = (3, 2)ᵀ，故 A = [[2, 3; 1, 2]]。"
    },
    {
      id: "6-2-3",
      type: "choice",
      tag: "一般反推公式",
      prompt: "若 2×2 矩阵 A 满足 Av₁ = w₁ 且 Av₂ = w₂，记 V = [v₁, v₂]（可逆），W = [w₁, w₂]，则 A =（ ）。",
      options: ["VW⁻¹", "WV⁻¹", "V⁻¹W", "W⁻¹V"],
      answer: 1,
      hint: "写成矩阵乘法形式 AV = W，两边同时右乘 V⁻¹！",
      explanation: "由 AV = W，两边右乘 V⁻¹ 得 A = WV⁻¹（注意矩阵乘法不可交换，必须右乘！）。"
    },
    {
      id: "6-2-4",
      type: "truefalse",
      tag: "探针冗余",
      prompt: "判断：若你已经测出 Av₁ = w₁，再输入 v₂ = 3v₁ 作为第二个探针，就能唯一确定 2×2 矩阵 A。",
      answer: false,
      hint: "因为线性性，A(3v₁) 必然等于 3w₁，这带来新信息了吗？",
      explanation: "错误！3v₁ 与 v₁ 线性相关，第二次探测完全冗余，无法确定其他方向上的映射行为。"
    }
  ],

  "6-3": [
    {
      id: "6-3-1",
      type: "choice",
      tag: "可辨识性判定",
      prompt: "你在实验里只观测到 A·vec(1, 2) = vec(3, 0) 和 A·vec(-2, -4) = vec(-6, 0)。问 2×2 矩阵 A 能否被唯一确定？",
      options: [
        "能，因为给了 2 组数据",
        "不能，因为两个输入向量线性相关，存在无穷多个符合观测的矩阵 A",
        "不能，因为这两组数据互相矛盾（无解）",
        "能，A 必为零矩阵"
      ],
      answer: 1,
      hint: "检查 (-2, -4) = -2·(1, 2)，输出 (-6, 0) = -2·(3, 0)，相容但只有 1 个独立方向！",
      explanation: "两组观测相容但线性相关，只约束了 1 个维度，还有 1 个自由维度无法辨识，故有无穷多解。"
    },
    {
      id: "6-3-2",
      type: "choice",
      tag: "矛盾观测检测",
      prompt: "某黑箱报告称：输入 vec(1, 1) 输出 vec(2, 0)，输入 vec(2, 2) 输出 vec(5, 0)。据此你可以断定（ ）。",
      options: [
        "该黑箱对应的矩阵不可逆",
        "该黑箱不是线性映射（或测量含噪声）",
        "该黑箱的行列式为 5",
        "需要第三个探针才能判断"
      ],
      answer: 1,
      hint: "线性映射必须满足 T(2v) = 2T(v)！",
      explanation: "若线性，则 T(2,2) 必等于 2T(1,1) = (4,0) ≠ (5,0)，因此必非严格线性映射！"
    },
    {
      id: "6-3-3",
      type: "truefalse",
      tag: "奇异矩阵可辨识吗",
      prompt: "判断：即使隐藏矩阵 A 是奇异的（det(A) = 0），只要输入的探针向量构成一组基，我们依然可以唯一反推出矩阵 A。",
      answer: true,
      hint: "公式 A = WV⁻¹ 只要求探针矩阵 V 可逆，不要求 A 可逆！",
      explanation: "正确！可辨识性取决于「探针 V 是否线性无关」，与黑箱 A 本身是否可逆无关（例如零矩阵也能用 e₁, e₂ 唯一测出）。"
    },
    {
      id: "6-3-4",
      type: "numeric",
      tag: "反推矩阵元素",
      prompt: "已知 2×2 矩阵 A 满足 A·vec(1, 1) = vec(4, 2) 且 A·vec(1, -1) = vec(0, 2)，求 A 左上角元素 a₁₁ 的值。",
      placeholder: "输入整数",
      answer: "2",
      hint: "把两式相加得 A·vec(2, 0) = vec(4, 4)，除以 2 即得 A·e₁！",
      explanation: "A(2,0)ᵀ = (4,4)ᵀ ⇒ Ae₁ = (2,2)ᵀ，故左上角元素 a₁₁ = 2。"
    }
  ],

  "6-4": [
    {
      id: "6-4-1",
      type: "choice",
      tag: "Boss · 影子取证",
      prompt: "已知未知矩阵 A 把 e₁ 映成 vec(1, 2)，把 e₂ 映成 vec(2, 4)。下列说法完全正确的是（ ）。",
      options: [
        "A 唯一确定，且 A 可逆",
        "A 唯一确定，且 A 是秩 1 矩阵，所有输出都落在直线 y = 2x 上",
        "A 不唯一，因为两个输出共线",
        "A 的核空间只有零向量"
      ],
      answer: 1,
      hint: "探针是标准基（线性无关），所以 A 唯一确定；但两个输出共线说明 A 降秩了！",
      explanation: "A = [[1, 2; 2, 4]] 唯一确定；列空间为直线 y = 2x，r(A) = 1，不可逆。"
    },
    {
      id: "6-4-2",
      type: "matrix_fill",
      tag: "Boss · 完整反推",
      prompt: "已知线性变换 T 满足 T(vec(1, 0)) = vec(0, 2) 和 T(vec(1, 1)) = vec(3, 5)。写出 T 的矩阵 A。",
      rows: 2,
      cols: 2,
      template: [[null, null], [null, null]],
      answer: [[0, 3], [2, 3]],
      hint: "第一列是 T(1,0) = (0,2)ᵀ；第二列是 T(1,1) - T(1,0) = (3,3)ᵀ。",
      explanation: "Ae₁ = (0, 2)ᵀ，Ae₂ = (3, 5)ᵀ - (0, 2)ᵀ = (3, 3)ᵀ，故 A = [[0, 3; 2, 3]]。"
    },
    {
      id: "6-4-3",
      type: "pair_match",
      tag: "Boss · 映射与性质",
      prompt: "将左侧探针观测结果与右侧结论配对：",
      pairs: [
        { left: "探针 V 满秩，输出 W 满秩", right: "A 唯一且可逆" },
        { left: "探针 V 满秩，输出 W 降秩", right: "A 唯一但奇异（det=0）" },
        { left: "探针 V 降秩，且观测相容", right: "A 不可唯一辨识（无穷多解）" },
        { left: "T(0) ≠ 0", right: "必不是线性映射" }
      ],
      hint: "分清「探针线性无关（决定唯一性）」与「输出线性无关（决定 A 可逆性）」！",
      explanation: "V 满秩保证 A 唯一；W 满秩（在 V 满秩前提下）保证 A 可逆。"
    },
    {
      id: "6-4-4",
      type: "numeric",
      tag: "Boss · 线性预测",
      prompt: "线性算子 T 满足 T(vec(1, 2)) = vec(5, 1)，T(vec(0, 1)) = vec(2, 0)。求 T(vec(1, 0)) 的第一分量。",
      placeholder: "输入整数",
      answer: "1",
      hint: "(1, 0) = (1, 2) - 2·(0, 1)。",
      explanation: "T(1,0) = T(1,2) - 2T(0,1) = (5,1) - (4,0) = (1,1)，第一分量为 1。"
    }
  ]
});
