// 数学分析模式（分析之下）第 1–2 章天梯题库（8 关 × 4 题 = 32 题）
window.MATHAN_QUESTIONS = window.MATHAN_QUESTIONS || {};

Object.assign(window.MATHAN_QUESTIONS, {
  // ==================== 第 1 章 极限与连续 ====================
  "1-1": [
    {
      id: "1-1-1",
      type: "choice",
      tag: "极限定义辨析",
      prompt: "数列 {a_{n}} 收敛于 a 的 ε–N 定义是：对任意给定的 ε > 0，存在正整数 N，使得当 n > N 时恒有 |a_{n} − a| < ε。下列说法正确的是（ ）。",
      options: [
        "ε 只能取很小的正数（如 ε < 0.01），定义才成立",
        "N 依赖于 ε：ε 越小，所需的 N 通常越大，且 ε 给定后 N 不唯一",
        "N 必须与 ε 无关，只由数列本身决定",
        "只要对 ε = 0.1 能找到 N，就能说明数列收敛于 a"
      ],
      answer: 1,
      hint: "注意定义中量词的顺序：先任意给定 ε，再寻找 N。",
      explanation: "定义中 ε 是任意正数，不能限定为很小的数；N 随 ε 变化，ε 越小 N 通常越大，且 N 不唯一（取更大的正整数也可以）。只验证某一个 ε 不能保证收敛，必须对所有 ε > 0 都成立。因此正确选项为第二项。"
    },
    {
      id: "1-1-2",
      type: "truefalse",
      tag: "极限性质辨析",
      prompt: "判断：若数列 {a_{n}} 收敛，则数列 {|a_{n}|} 也收敛；反之，若数列 {|a_{n}|} 收敛，则数列 {a_{n}} 也收敛。",
      answer: false,
      hint: "想一想摆动数列，例如 a_{n} = (−1)^{n}。",
      explanation: "前半句正确：由 ||a_{n}| − |a|| ≤ |a_{n} − a| 可知 {a_{n}} 收敛时 {|a_{n}|} 也收敛。后半句错误：取 a_{n} = (−1)^{n}，则 |a_{n}| ≡ 1 收敛，但 {a_{n}} 在 1 与 −1 之间摆动，发散。整个命题为假。"
    },
    {
      id: "1-1-3",
      type: "numeric",
      tag: "ε–N 语言",
      prompt: "用 ε–N 语言证明 bigop(lim, n→∞) frac(2n + 1, n) = 2 时，若给定 ε = 0.1，则按定义只需取最小正整数 N = ____，就能保证当 n > N 时恒有 |frac(2n + 1, n) − 2| < ε。",
      placeholder: "输入整数",
      answer: "10",
      hint: "先化简 |frac(2n + 1, n) − 2| = frac(1, n)，再解不等式 frac(1, n) < 0.1。",
      explanation: "因为 |frac(2n + 1, n) − 2| = |frac(1, n)| = frac(1, n)，要使 frac(1, n) < frac(1, 10)，需 n > 10。因此取 N = 10 即可保证 n > N 时不等式成立；若取 N = 9，则 n = 10 时误差恰为 0.1，不满足严格小于。故最小正整数 N = 10。"
    },
    {
      id: "1-1-4",
      type: "matrix_fill",
      tag: "数列极限计算",
      prompt: "根据数列极限的基本结论与四则运算法则，填出表中各数列的极限值：",
      rows: 5,
      cols: 2,
      template: [
        ["数列", "极限"],
        ["(2n + 1)/n", null],
        ["1/2^n", null],
        ["(3n^2 + n)/(n^2 - n)", null],
        ["(n + 1)/(n + 2)", null]
      ],
      answer: [[0, 0], [0, 2], [0, 0], [0, 3], [0, 1]],
      hint: "分子分母同除以最高次幂；注意 frac(1, 2^{n}) 随 n 增大趋于 0。",
      explanation: "frac(2n + 1, n) = 2 + frac(1, n) → 2；frac(1, 2^{n}) → 0；frac(3n^{2} + n, n^{2} − n) = frac(3 + frac(1, n), 1 − frac(1, n)) → frac(3, 1) = 3；frac(n + 1, n + 2) = frac(1 + frac(1, n), 1 + frac(2, n)) → 1。"
    }
  ],

  "1-2": [
    {
      id: "1-2-1",
      type: "choice",
      tag: "等价无穷小",
      prompt: "当 x → 0 时，下列无穷小中与 1 − cos x 等价的是（ ）。",
      options: ["x", "x^{2}", "frac(x^{2}, 2)", "frac(x^{3}, 2)"],
      answer: 2,
      hint: "回忆半角公式 1 − cos x = 2 sin^{2} frac(x, 2)。",
      explanation: "由 1 − cos x = 2 sin^{2} frac(x, 2)，当 x → 0 时 sin frac(x, 2) ~ frac(x, 2)，故 1 − cos x ~ 2 × frac(x^{2}, 4) = frac(x^{2}, 2)。因此选第三项。"
    },
    {
      id: "1-2-2",
      type: "choice",
      tag: "等价无穷小求极限",
      prompt: "求极限 bigop(lim, x→0) frac(tan x − sin x, x^{3}) = （ ）。",
      options: ["0", "frac(1, 2)", "1", "2"],
      answer: 1,
      hint: "提出公因式：tan x − sin x = tan x·(1 − cos x)。",
      explanation: "tan x − sin x = tan x(1 − cos x)。当 x → 0 时 tan x ~ x，1 − cos x ~ frac(x^{2}, 2)，故 tan x − sin x ~ frac(x^{3}, 2)，原极限 = frac(1, 2)。因此选第二项。"
    },
    {
      id: "1-2-3",
      type: "truefalse",
      tag: "等价替换法则",
      prompt: "判断：在求 x → 0 的极限时，等价无穷小只能在乘除因子中整体替换；加减项一般不能随意替换，例如把 tan x − sin x 替换成 x − x = 0 会得到错误结果。",
      answer: true,
      hint: "替换的依据是等价无穷小之比的极限为 1，这只对乘除因子成立。",
      explanation: "正确。等价无穷小替换本质上是乘除因子的替换；而 tan x − sin x = tan x(1 − cos x) ~ frac(x^{3}, 2)，并不是 0。在加减项中直接替换会丢掉决定极限的高阶项，从而得出错误结果。"
    },
    {
      id: "1-2-4",
      type: "matrix_fill",
      tag: "等价无穷小表",
      prompt: "当 x → 0 时，下列无穷小都与 c·x^{n} 等价（其中 1 − cos x 对应 c·x^{2}）。填出表中系数 c 的值：",
      rows: 5,
      cols: 3,
      template: [
        ["无穷小 (x → 0)", "等价形式", "系数 c"],
        ["sin 2x", "c·x", null],
        ["tan 3x", "c·x", null],
        ["1 − cos x", "c·x^2", null],
        ["ln(1 + 4x)", "c·x", null]
      ],
      answer: [[0, 0, 0], [0, 0, 2], [0, 0, 3], [0, 0, 0.5], [0, 0, 4]],
      hint: "x → 0 时：sin u ~ u，tan u ~ u，1 − cos u ~ frac(u^{2}, 2)，ln(1 + u) ~ u。",
      explanation: "x → 0 时：sin 2x ~ 2x，故 c = 2；tan 3x ~ 3x，故 c = 3；1 − cos x ~ frac(x^{2}, 2)，故 c = frac(1, 2) = 0.5；ln(1 + 4x) ~ 4x，故 c = 4。"
    }
  ],

  "1-3": [
    {
      id: "1-3-1",
      type: "choice",
      tag: "间断点分类",
      prompt: "函数 f(x) = frac(x^{2} − 1, x^{2} − 3x + 2) 在 x = 1 处的间断点类型是（ ）。",
      options: ["可去间断点", "跳跃间断点", "无穷间断点", "振荡间断点"],
      answer: 0,
      hint: "先因式分解：x^{2} − 1 = (x − 1)(x + 1)，x^{2} − 3x + 2 = (x − 1)(x − 2)。",
      explanation: "当 x ≠ 1, 2 时，f(x) = frac((x − 1)(x + 1), (x − 1)(x − 2)) = frac(x + 1, x − 2)。当 x → 1 时 f(x) → frac(2, −1) = −2，极限存在但 f 在 x = 1 处无定义，故 x = 1 是可去间断点（第一类）。选第一项。"
    },
    {
      id: "1-3-2",
      type: "choice",
      tag: "分段函数连续",
      prompt: "设函数 f(x) = cases(frac(sin 3x, x) ¦ x ≠ 0; a ¦ x = 0) 在 x = 0 处连续，则常数 a = （ ）。",
      options: ["0", "1", "3", "frac(1, 3)"],
      answer: 2,
      hint: "连续要求函数值 a 等于 x → 0 时的函数极限。",
      explanation: "bigop(lim, x→0) frac(sin 3x, x) = bigop(lim, x→0) frac(sin 3x, 3x) × 3 = 3。由 f 在 x = 0 处连续，a = f(0) = bigop(lim, x→0) f(x) = 3，选第三项。"
    },
    {
      id: "1-3-3",
      type: "truefalse",
      tag: "局部保号性",
      prompt: "判断：若函数 f 在点 x_{0} 处连续，且 f(x_{0}) > 0，则必存在 δ > 0，使得当 |x − x_{0}| < δ 时恒有 f(x) > 0。",
      answer: true,
      hint: "取 ε = frac(f(x_{0}), 2)，用连续性的 ε–δ 定义。",
      explanation: "正确（局部保号性）。由 f 在 x_{0} 处连续，对 ε = frac(f(x_{0}), 2) > 0，存在 δ > 0，当 |x − x_{0}| < δ 时 |f(x) − f(x_{0})| < frac(f(x_{0}), 2)，从而 f(x) > frac(f(x_{0}), 2) > 0。"
    },
    {
      id: "1-3-4",
      type: "pair_match",
      tag: "间断点辨析",
      prompt: "将左侧函数在指定点处的间断点类型与右侧描述配对：",
      pairs: [
        { left: "f(x) = frac(x^{2} − 1, x − 1) 在 x = 1 处", right: "可去间断点（极限为 2）" },
        { left: "f(x) = frac(1, x − 1) 在 x = 1 处", right: "无穷间断点（第二类）" },
        { left: "f(x) = frac(|x − 1|, x − 1) 在 x = 1 处", right: "跳跃间断点（第一类）" },
        { left: "f(x) = sin frac(1, x) 在 x = 0 处", right: "振荡间断点（第二类）" }
      ],
      hint: "先看左右极限是否都存在：都存在是第一类（相等为可去、不等为跳跃），否则看是无穷大还是不停振荡。",
      explanation: "frac(x^{2} − 1, x − 1) = x + 1 → 2（x → 1），极限存在但该点无定义，是可去间断点；frac(1, x − 1) 当 x → 1 时趋于无穷，是无穷间断点；frac(|x − 1|, x − 1) 的左右极限分别为 1 与 −1，是跳跃间断点；sin frac(1, x) 当 x → 0 时在 −1 与 1 之间无限振荡，是振荡间断点。"
    }
  ],

  "1-4": [
    {
      id: "1-4-1",
      type: "numeric",
      tag: "等价无穷小综合",
      prompt: "求极限 bigop(lim, x→0) frac(ln(1 + x^{2}), 1 − cos x) = ____。",
      placeholder: "输入整数或分数",
      answer: "2",
      hint: "分子用 ln(1 + u) ~ u（u = x^{2}），分母用 1 − cos x ~ frac(x^{2}, 2)。",
      explanation: "当 x → 0 时，ln(1 + x^{2}) ~ x^{2}，1 − cos x ~ frac(x^{2}, 2)，故原极限 = bigop(lim, x→0) frac(x^{2}, frac(x^{2}, 2)) = 2。"
    },
    {
      id: "1-4-2",
      type: "matrix_fill",
      tag: "极限综合计算",
      prompt: "计算下列极限并填出表中的极限值（括号内已注明自变量的趋向）：",
      rows: 5,
      cols: 2,
      template: [
        ["极限", "值"],
        ["sin 3x / sin 2x（x→0）", null],
        ["(x^2 - 3x + 2)/(x - 1)（x→1）", null],
        ["(2x^2 + x)/(x^2 - 1)（x→∞）", null],
        ["(1 - cos x)/(x sin x)（x→0）", null]
      ],
      answer: [[0, 0], [0, 1.5], [0, -1], [0, 2], [0, 0.5]],
      hint: "分别选用等价无穷小替换、因式分解约去零因子、抓最高次项、等价替换加重要极限。",
      explanation: "frac(sin 3x, sin 2x) ~ frac(3x, 2x) → frac(3, 2) = 1.5；frac(x^{2} − 3x + 2, x − 1) = frac((x − 1)(x − 2), x − 1) = x − 2 → −1；frac(2x^{2} + x, x^{2} − 1) = frac(2 + frac(1, x), 1 − frac(1, x^{2})) → 2；frac(1 − cos x, x sin x) = frac(1 − cos x, x^{2})·frac(x, sin x) → frac(1, 2) × 1 = frac(1, 2) = 0.5。"
    },
    {
      id: "1-4-3",
      type: "choice",
      tag: "重要极限应用",
      prompt: "求极限 bigop(lim, x→0) (1 + 3x)^{frac(2, x)} = （ ）。",
      options: ["e^{3}", "e^{6}", "e^{2}", "6"],
      answer: 1,
      hint: "凑第二重要极限 bigop(lim, u→0) (1 + u)^{frac(1, u)} = e，这里 u = 3x。",
      explanation: "(1 + 3x)^{frac(2, x)} = [(1 + 3x)^{frac(1, 3x)}]^{6}。当 x → 0 时 3x → 0，方括号内趋于 e，故原极限为 e^{6}，选第二项。"
    },
    {
      id: "1-4-4",
      type: "truefalse",
      tag: "零点存在定理",
      prompt: "判断：若函数 f 在闭区间 [a, b] 上连续，且 f(a)·f(b) < 0，则方程 f(x) = 0 在开区间 (a, b) 内至少有一个实根。",
      answer: true,
      hint: "f(a) 与 f(b) 异号，0 严格介于两者之间，用介值定理或零点定理。",
      explanation: "正确（零点存在定理）。由 f(a)·f(b) < 0 知 f(a) 与 f(b) 异号，0 严格介于 f(a) 与 f(b) 之间；由闭区间上连续函数的介值定理，存在 ξ ∈ (a, b) 使 f(ξ) = 0，即 f(x) = 0 在 (a, b) 内至少有一个实根。"
    }
  ],

  // ==================== 第 2 章 导数与微分 ====================
  "2-1": [
    {
      id: "2-1-1",
      type: "choice",
      tag: "可导与连续",
      prompt: "设函数 f 在点 x_{0} 处可导，则 f 在点 x_{0} 处必连续；但连续未必可导。因此，f 在 x_{0} 处可导是 f 在 x_{0} 处连续的（ ）。",
      options: ["充分不必要条件", "必要不充分条件", "充分必要条件", "既不充分也不必要条件"],
      answer: 0,
      hint: "可导能推出连续，但 f(x) = |x| 在 x = 0 处连续却不可导。",
      explanation: "可导 ⇒ 连续，故可导是连续的充分条件；而 f(x) = |x| 在 x = 0 处连续，但左右导数分别为 −1 与 1，不可导，说明可导不是必要条件。因此是充分不必要条件，选第一项。"
    },
    {
      id: "2-1-2",
      type: "choice",
      tag: "导数定义",
      prompt: "已知 f′(x_{0}) = 2，则 bigop(lim, h→0) frac(f(x_{0} + 3h) − f(x_{0}), h) = （ ）。",
      options: ["2", "3", "6", "frac(2, 3)"],
      answer: 2,
      hint: "把分子分母凑成导数的定义形式：分母也要配成 3h。",
      explanation: "frac(f(x_{0} + 3h) − f(x_{0}), h) = 3 × frac(f(x_{0} + 3h) − f(x_{0}), 3h)。令 Δx = 3h → 0，后一因子趋于 f′(x_{0}) = 2，故极限为 3 × 2 = 6，选第三项。"
    },
    {
      id: "2-1-3",
      type: "truefalse",
      tag: "可导性判断",
      prompt: "判断：若函数 f 在点 x_{0} 处连续，则 f 在点 x_{0} 处一定可导。",
      answer: false,
      hint: "想一想带尖角的曲线，例如 f(x) = |x| 在 x = 0 处。",
      explanation: "错误。连续只保证极限等于函数值，不保证差商的极限存在。反例：f(x) = |x| 在 x = 0 处连续，但 bigop(lim, h→0^{+}) frac(|h| − 0, h) = 1，bigop(lim, h→0^{−}) frac(|h| − 0, h) = −1，左右导数不相等，故 f 在 x = 0 处不可导。"
    },
    {
      id: "2-1-4",
      type: "numeric",
      tag: "切线斜率",
      prompt: "用导数定义求曲线 y = frac(1, x) 在点 (2, frac(1, 2)) 处的切线斜率 k = ____。",
      placeholder: "输入分数或小数",
      answer: "-1/4",
      hint: "k = f′(2) = bigop(lim, h→0) frac(frac(1, 2 + h) − frac(1, 2), h)，通分后约去 h。",
      explanation: "f′(2) = bigop(lim, h→0) frac(frac(1, 2 + h) − frac(1, 2), h) = bigop(lim, h→0) frac(2 − (2 + h), 2h(2 + h)) = bigop(lim, h→0) frac(−1, 2(2 + h)) = −frac(1, 4)。故切线斜率 k = −frac(1, 4)。"
    }
  ],

  "2-2": [
    {
      id: "2-2-1",
      type: "choice",
      tag: "复合函数求导",
      prompt: "函数 y = sin(2x + 1) 的导数为（ ）。",
      options: ["cos(2x + 1)", "2cos(2x + 1)", "−2cos(2x + 1)", "2sin(2x + 1)"],
      answer: 1,
      hint: "外层是 sin u，内层是 u = 2x + 1，用链式法则。",
      explanation: "令 u = 2x + 1，则 y = sin u，y′ = cos u·u′ = cos(2x + 1) × 2 = 2cos(2x + 1)，选第二项。"
    },
    {
      id: "2-2-2",
      type: "choice",
      tag: "对数复合求导",
      prompt: "函数 y = ln(cos x) 的导数为（ ）。",
      options: ["tan x", "−tan x", "frac(1, cos x)", "−frac(1, cos x)"],
      answer: 1,
      hint: "外层是 ln u，内层 u = cos x，注意 (cos x)′ = −sin x。",
      explanation: "y′ = frac(1, cos x)·(cos x)′ = frac(−sin x, cos x) = −tan x，选第二项。"
    },
    {
      id: "2-2-3",
      type: "numeric",
      tag: "链式法则",
      prompt: "设 y = (2x + 1)^{3}，则 y′(0) = ____。",
      placeholder: "输入整数",
      answer: "6",
      hint: "先对整体 (2x + 1)^{3} 用幂函数求导，再乘以内层导数 2。",
      explanation: "y′ = 3(2x + 1)^{2} × (2x + 1)′ = 6(2x + 1)^{2}，代入 x = 0 得 y′(0) = 6 × 1 = 6。"
    },
    {
      id: "2-2-4",
      type: "matrix_fill",
      tag: "导数公式表",
      prompt: "利用基本求导公式、乘积法则与链式法则，填出下列函数在指定点处的导数值：",
      rows: 5,
      cols: 3,
      template: [
        ["f(x)", "x₀", "f′(x₀)"],
        ["x^3 + 2x", "1", null],
        ["e^(2x)", "0", null],
        ["x ln x", "1", null],
        ["x/(x + 1)", "1", null]
      ],
      answer: [[0, 0, 0], [0, 0, 5], [0, 0, 2], [0, 0, 1], [0, 0, 0.25]],
      hint: "注意 (e^{2x})′ = 2e^{2x}，(x ln x)′ = ln x + 1，frac(x, x + 1) 的导数为 frac(1, (x + 1)^{2})。",
      explanation: "(x^{3} + 2x)′ = 3x^{2} + 2，在 x = 1 处为 5；(e^{2x})′ = 2e^{2x}，在 x = 0 处为 2；(x ln x)′ = ln x + 1，在 x = 1 处为 1；frac(x, x + 1) = 1 − frac(1, x + 1)，导数为 frac(1, (x + 1)^{2})，在 x = 1 处为 frac(1, 4) = 0.25。"
    }
  ],

  "2-3": [
    {
      id: "2-3-1",
      type: "choice",
      tag: "隐函数切线",
      prompt: "设 y = y(x) 由方程 x^{2} + xy + y^{2} = 3 确定，则曲线在点 (1, 1) 处的切线斜率为（ ）。",
      options: ["−1", "1", "−frac(1, 2)", "2"],
      answer: 0,
      hint: "两边对 x 求导，把 y 看成 x 的函数，再代入 x = 1, y = 1。",
      explanation: "两边对 x 求导：2x + y + x y′ + 2y y′ = 0。代入 x = 1, y = 1 得 2 + 1 + y′ + 2y′ = 0，即 3 + 3y′ = 0，解得 y′ = −1，选第一项。"
    },
    {
      id: "2-3-2",
      type: "choice",
      tag: "参数方程求导",
      prompt: "设参数方程 x = t^{2} + 1, y = t^{3} − t，则 frac(dy, dx) = （ ）。",
      options: [
        "frac(3t^{2} − 1, 2t)",
        "frac(3t^{2}, 2t)",
        "frac(2t, 3t^{2} − 1)",
        "frac(3t^{2} − 1, 2)"
      ],
      answer: 0,
      hint: "frac(dy, dx) = frac(y′(t), x′(t))，分别对 t 求导再相除。",
      explanation: "x′(t) = 2t，y′(t) = 3t^{2} − 1，故 frac(dy, dx) = frac(y′(t), x′(t)) = frac(3t^{2} − 1, 2t)，选第一项。"
    },
    {
      id: "2-3-3",
      type: "numeric",
      tag: "参数方程斜率",
      prompt: "曲线由参数方程 x = t^{3} + t, y = t^{2} + 1 给出，则 t = 2 对应点处的切线斜率 k = ____。",
      placeholder: "输入整数或分数",
      answer: "4/13",
      hint: "先求 frac(dy, dx) = frac(2t, 3t^{2} + 1)，再把 t = 2 代入。",
      explanation: "x′(t) = 3t^{2} + 1，y′(t) = 2t，故 k = frac(dy, dx) = frac(2t, 3t^{2} + 1)。代入 t = 2 得 k = frac(4, 12 + 1) = frac(4, 13)。"
    },
    {
      id: "2-3-4",
      type: "pair_match",
      tag: "求导公式配对",
      prompt: "将左侧的求导情境与右侧对应的导数公式配对：",
      pairs: [
        { left: "方程 F(x, y) = 0 确定的隐函数 y(x)", right: "frac(dy, dx) = −frac(F_{x}, F_{y})" },
        { left: "参数方程 x = x(t), y = y(t) 的一阶导数", right: "frac(dy, dx) = frac(y′(t), x′(t))" },
        { left: "参数方程的二阶导数 frac(d^{2}y, dx^{2})", right: "frac(y″(t)x′(t) − x″(t)y′(t), (x′(t))^{3})" },
        { left: "反函数 x = φ(y) 的导数 frac(dy, dx)", right: "frac(1, φ′(y))" }
      ],
      hint: "隐函数用偏导之比再加负号；参数方程一阶导数是 y′ 比 x′，二阶还要再除以一次 x′。",
      explanation: "F(x, y) = 0 两边对 x 求导得 F_{x} + F_{y}y′ = 0，故 y′ = −frac(F_{x}, F_{y})；参数方程一阶导数为 frac(y′(t), x′(t))，二阶导数为 frac(1, x′(t)) × frac(d, dt)(frac(y′(t), x′(t))) = frac(y″x′ − x″y′, (x′)^{3})；反函数由 frac(dy, dx)·frac(dx, dy) = 1 得 frac(dy, dx) = frac(1, φ′(y))。"
    }
  ],

  "2-4": [
    {
      id: "2-4-1",
      type: "numeric",
      tag: "隐函数求导",
      prompt: "设 y = y(x) 由方程 x^{2} + xy + y^{2} = 7 确定，求曲线在点 (2, 1) 处的切线斜率 k = ____。",
      placeholder: "输入整数或分数",
      answer: "-5/4",
      hint: "先两边对 x 求导得 2x + y + x y′ + 2y y′ = 0，再代入 (2, 1)。",
      explanation: "点 (2, 1) 满足 4 + 2 + 1 = 7。两边对 x 求导：2x + y + x y′ + 2y y′ = 0，代入 x = 2, y = 1 得 4 + 1 + 2k + 2k = 0，即 5 + 4k = 0，解得 k = −frac(5, 4)。"
    },
    {
      id: "2-4-2",
      type: "numeric",
      tag: "参数方程二阶导",
      prompt: "设参数方程 x = t^{2} + 2t, y = t^{3}，求 t = 1 处的二阶导数 frac(d^{2}y, dx^{2}) = ____。",
      placeholder: "输入整数或分数",
      answer: "9/32",
      hint: "先求 frac(dy, dx) = frac(3t^{2}, 2t + 2)，再对 t 求导并除以 x′(t) = 2t + 2。",
      explanation: "x′(t) = 2t + 2，y′(t) = 3t^{2}，故 frac(dy, dx) = frac(3t^{2}, 2t + 2)。于是 frac(d^{2}y, dx^{2}) = frac(1, 2t + 2) × frac(d, dt)(frac(3t^{2}, 2t + 2)) = frac(1, 2t + 2) × frac(6t(t + 2), 4(t + 1)^{2}) = frac(3t(t + 2), 4(t + 1)^{3})，代入 t = 1 得 frac(3 × 1 × 3, 4 × 8) = frac(9, 32)。"
    },
    {
      id: "2-4-3",
      type: "choice",
      tag: "微分概念",
      prompt: "设 y = f(x) 在点 x 处可导，Δx 为自变量增量，则函数的微分 dy = （ ）。",
      options: ["f′(x)", "f′(x) d x", "f′(x)Δx + o(Δx)", "frac(Δy, Δx)"],
      answer: 1,
      hint: "微分是函数增量的线性主部：Δy = f′(x)Δx + o(Δx)，而 dy = f′(x) d x。",
      explanation: "由可导与可微的关系，Δy = f′(x)Δx + o(Δx)，其线性主部即微分 dy = f′(x) d x（其中 d x = Δx）。第三项是 Δy 的展开式，第一项是导数，第四项是差商，均不是 dy，选第二项。"
    },
    {
      id: "2-4-4",
      type: "pair_match",
      tag: "求导方法综合",
      prompt: "将左侧的函数与右侧最合适的求导方法或结果配对：",
      pairs: [
        { left: "y = x^{sin x}（x > 0）", right: "幂指函数：两边取对数后按隐函数求导（对数求导法）" },
        { left: "y = sin(x^{2})", right: "复合函数：链式法则得 y′ = 2x cos(x^{2})" },
        { left: "x^{2} + y^{2} = 25 确定的 y(x)", right: "隐函数：y′ = −frac(x, y)" },
        { left: "x = t^{2} + 1, y = t^{3} − t", right: "参数方程：frac(dy, dx) = frac(3t^{2} − 1, 2t)" }
      ],
      hint: "看表达式的结构：底数和指数都含 x 用对数求导；一个整体套另一个函数用链式法则。",
      explanation: "y = x^{sin x} 是幂指函数，两边取对数得 ln y = sin x·ln x，再按隐函数求导；y = sin(x^{2}) 是复合函数，y′ = cos(x^{2}) × 2x；x^{2} + y^{2} = 25 两边求导得 2x + 2y y′ = 0，即 y′ = −frac(x, y)；参数方程由 frac(y′(t), x′(t)) 得 frac(3t^{2} − 1, 2t)。"
    }
  ]
});
