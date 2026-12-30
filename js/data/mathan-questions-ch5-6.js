// 第 5–6 章题库（8 关 × 4 题 = 32 题）：定积分与反常积分、常微分方程
window.MATHAN_QUESTIONS = window.MATHAN_QUESTIONS || {};

Object.assign(window.MATHAN_QUESTIONS, {
  // ==================== UNIT 5: 定积分与反常积分 ====================
  "5-1": [
    {
      id: "5-1-1",
      type: "choice",
      tag: "定积分定义",
      prompt: "利用定积分定义，极限 bigop(lim, n→∞) bigop(∑, k=1, n) frac(1, n) sqrt(1 + frac(k, n)) 可化为（ ）。",
      options: [
        "bigop(∫, 0, 1) sqrt(1 + x) d x",
        "bigop(∫, 0, 1) sqrt(x) d x",
        "bigop(∫, 1, 2) frac(1, sqrt(x)) d x",
        "bigop(∫, 0, 2) sqrt(1 + x) d x"
      ],
      answer: 0,
      hint: "把和式看成 n 个宽为 frac(1, n) 的小矩形面积之和，第 k 个矩形取右端点 x_{k} = frac(k, n)。",
      explanation: "取分割 x_{k} = frac(k, n)（k = 1, …, n），Δx = frac(1, n)，则和为 bigop(∑, k=1, n) sqrt(1 + x_{k}) Δx，正是 f(x) = sqrt(1 + x) 在 [0, 1] 上的右端点黎曼和，故极限为 bigop(∫, 0, 1) sqrt(1 + x) d x（令 u = 1 + x 也可写成 bigop(∫, 1, 2) sqrt(u) d u，与选项 C 的被积函数 frac(1, sqrt(x)) 不同）。"
    },
    {
      id: "5-1-2",
      type: "choice",
      tag: "分段函数积分",
      prompt: "设 f(x) = cases(x + 1 ¦ 0 ≤ x < 1; 2x ¦ 1 ≤ x ≤ 2)，则 bigop(∫, 0, 2) f(x) d x = （ ）。",
      options: [
        "frac(9, 2)",
        "frac(7, 2)",
        "frac(11, 2)",
        "4"
      ],
      answer: 0,
      hint: "分段函数求定积分要按分段点拆开：bigop(∫, 0, 2) f(x) d x = bigop(∫, 0, 1) (x + 1) d x + bigop(∫, 1, 2) 2x d x。",
      explanation: "由积分对区间的可加性，bigop(∫, 0, 2) f(x) d x = bigop(∫, 0, 1) (x + 1) d x + bigop(∫, 1, 2) 2x d x = [frac(x^{2}, 2) + x]_{0}^{1} + [x^{2}]_{1}^{2} = frac(3, 2) + 3 = frac(9, 2)。"
    },
    {
      id: "5-1-3",
      type: "truefalse",
      tag: "微积分基本定理",
      prompt: "判断：若函数 f 在 [a, b] 上连续，则变上限积分 Φ(x) = bigop(∫, a, x) f(t) d t 在 [a, b] 上可导，且 Φ′(x) = f(x)。",
      answer: true,
      hint: "这是微积分基本定理的第一部分：连续函数的变上限积分就是它的一个原函数。",
      explanation: "正确！当 f 在 [a, b] 上连续时，由积分中值定理 Φ(x + Δx) - Φ(x) = bigop(∫, x, x + Δx) f(t) d t = f(ξ) Δx（ξ 介于 x 与 x + Δx 之间），令 Δx→0 得 Φ′(x) = f(x)，故 Φ 是 f 的一个原函数。"
    },
    {
      id: "5-1-4",
      type: "matrix_fill",
      tag: "牛莱公式求值",
      prompt: "利用牛顿-莱布尼茨公式计算下列四个定积分，并把结果填入表中对应空位（表中（1）至（4）依次对应这四式）：（1）bigop(∫, 0, 1) 2x d x；（2）bigop(∫, 0, 2) (x + 1) d x；（3）bigop(∫, 0, frac(π, 2)) 3 cos x d x；（4）bigop(∫, 1, 2) frac(1, x^{2}) d x。",
      rows: 4,
      cols: 2,
      template: [
        ["（1）", null],
        ["（2）", null],
        ["（3）", null],
        ["（4）", null]
      ],
      answer: [[0, 1], [0, 4], [0, 3], [0, 0.5]],
      hint: "先求原函数，再代入上限减下限；第（3）式注意 sin frac(π, 2) = 1，第（4）式可写成 0.5。",
      explanation: "四式分别为：[x^{2}]_{0}^{1} = 1；[frac(x^{2}, 2) + x]_{0}^{2} = 2 + 2 = 4；[3 sin x]_{0}^{frac(π, 2)} = 3；[-frac(1, x)]_{1}^{2} = -frac(1, 2) + 1 = 0.5。表中依次填 1、4、3、0.5。"
    }
  ],

  "5-2": [
    {
      id: "5-2-1",
      type: "numeric",
      tag: "定积分换元",
      prompt: "用换元法计算定积分 bigop(∫, 0, 1) x(x^{2} + 1)^{2} d x，结果是 ____（填最简分数）。",
      placeholder: "例如 7/6",
      answer: "7/6",
      hint: "令 u = x^{2} + 1，则 d u = 2x d x；换元时别忘同步换上下限：x = 0 时 u = 1，x = 1 时 u = 2。",
      explanation: "令 u = x^{2} + 1，d u = 2x d x，原式 = frac(1, 2) bigop(∫, 1, 2) u^{2} d u = frac(1, 2)·frac(2^{3} - 1^{3}, 3) = frac(7, 6)。"
    },
    {
      id: "5-2-2",
      type: "numeric",
      tag: "分部积分",
      prompt: "用分部积分法计算定积分 bigop(∫, 0, 1) x e^{x} d x，结果是 ____（填整数）。",
      placeholder: "输入整数",
      answer: "1",
      hint: "取 u = x，d v = e^{x} d x，则 v = e^{x}，套用 bigop(∫, a, b) u d v = [u v]_{a}^{b} - bigop(∫, a, b) v d u。",
      explanation: "bigop(∫, 0, 1) x e^{x} d x = [x e^{x}]_{0}^{1} - bigop(∫, 0, 1) e^{x} d x = (e - 0) - (e - 1) = 1。"
    },
    {
      id: "5-2-3",
      type: "choice",
      tag: "对称区间积分",
      prompt: "计算定积分 bigop(∫, -1, 1) (x^{3} + 2) d x = （ ）。",
      options: ["0", "2", "4", "8"],
      answer: 2,
      hint: "对称区间上奇函数 x^{3} 的积分为 0，只需算常数 2 在 [-1, 1] 上的积分。",
      explanation: "x^{3} 是奇函数，在对称区间 [-1, 1] 上积分为 0；bigop(∫, -1, 1) 2 d x = 2 × (1 - (-1)) = 4，故原积分为 4。"
    },
    {
      id: "5-2-4",
      type: "pair_match",
      tag: "积分方法配对",
      prompt: "为下列定积分选择最合适的计算方法与结果，并完成配对：",
      pairs: [
        { left: "bigop(∫, 0, 1) x e^{x} d x", right: "分部积分，值为 1" },
        { left: "bigop(∫, 0, 1) frac(x, (1 + x^{2})^{2}) d x", right: "凑微分 u = 1 + x^{2}，值为 frac(1, 4)" },
        { left: "bigop(∫, -1, 1) x^{3} cos x d x", right: "奇偶性：被积函数为奇函数，值为 0" },
        { left: "bigop(∫, 0, 1) frac(x, sqrt(1 + x^{2})) d x", right: "凑微分 u = 1 + x^{2}，值为 sqrt(2) - 1" }
      ],
      hint: "先观察被积函数结构：出现 x 与 1 + x^{2} 搭档考虑凑微分；出现 x 乘 e^{x} 或三角函数考虑分部；区间对称先查奇偶性。",
      explanation: "bigop(∫, 0, 1) x e^{x} d x = [x e^{x} - e^{x}]_{0}^{1} = 1（分部积分）；令 u = 1 + x^{2}，bigop(∫, 0, 1) frac(x, (1 + x^{2})^{2}) d x = frac(1, 2) bigop(∫, 1, 2) frac(1, u^{2}) d u = frac(1, 2)(1 - frac(1, 2)) = frac(1, 4)；x^{3} cos x 为奇函数，对称区间积分为 0；bigop(∫, 0, 1) frac(x, sqrt(1 + x^{2})) d x = frac(1, 2) bigop(∫, 1, 2) u^{-frac(1, 2)} d u = [sqrt(u)]_{1}^{2} = sqrt(2) - 1。"
    }
  ],

  "5-3": [
    {
      id: "5-3-1",
      type: "choice",
      tag: "变限积分求导",
      prompt: "设 Φ(x) = bigop(∫, 0, x^{2}) sqrt(1 + t^{3}) d t，则 Φ′(x) = （ ）。",
      options: [
        "2x sqrt(1 + x^{6})",
        "sqrt(1 + x^{6})",
        "2x sqrt(1 + x^{3})",
        "2x sqrt(1 + x^{2})"
      ],
      answer: 0,
      hint: "上限是 x^{2} 而不是 x：先由微积分基本定理把上限代入被积函数，再乘以上限 x^{2} 的导数 2x。",
      explanation: "由变限积分求导公式 frac(d, d x) bigop(∫, a, g(x)) f(t) d t = f(g(x)) g′(x)，得 Φ′(x) = sqrt(1 + (x^{2})^{3})·(2x) = 2x sqrt(1 + x^{6})。"
    },
    {
      id: "5-3-2",
      type: "choice",
      tag: "变限积分最值",
      prompt: "设 F(x) = bigop(∫, 0, x) (t^{2} - 1) d t，则 F(x) 在 (0, +∞) 内的最小值是（ ）。",
      options: ["-frac(2, 3)", "-frac(1, 3)", "0", "frac(2, 3)"],
      answer: 0,
      hint: "先求 F′(x) = x^{2} - 1，令其为 0 得唯一驻点 x = 1，再用导数符号判断它是最小值点。",
      explanation: "由变限积分求导 F′(x) = x^{2} - 1：当 0 < x < 1 时 F′ < 0，当 x > 1 时 F′ > 0，故 x = 1 是最小值点，F(1) = bigop(∫, 0, 1) (t^{2} - 1) d t = frac(1, 3) - 1 = -frac(2, 3)。"
    },
    {
      id: "5-3-3",
      type: "truefalse",
      tag: "奇偶性应用",
      prompt: "判断：若 f 在 ℝ 上连续且为奇函数，则 Φ(x) = bigop(∫, 0, x) f(t) d t 是偶函数。",
      answer: true,
      hint: "写出 Φ(-x) = bigop(∫, 0, -x) f(t) d t，作代换 t = -u 后利用 f(-u) = -f(u)。",
      explanation: "正确！Φ(-x) = bigop(∫, 0, -x) f(t) d t，令 t = -u（d t = -d u）得 bigop(∫, 0, x) f(-u)(-d u) = -bigop(∫, 0, x) (-f(u)) d u = bigop(∫, 0, x) f(u) d u = Φ(x)，故 Φ 为偶函数。"
    },
    {
      id: "5-3-4",
      type: "matrix_fill",
      tag: "变限积分求值",
      prompt: "设 Φ(x) = bigop(∫, 0, x) (2t + 1) d t，先求出 Φ(x) 的表达式，再把表中各量的值填入空位。",
      rows: 4,
      cols: 2,
      template: [
        ["Φ(1)", null],
        ["Φ(2)", null],
        ["Φ′(1)", null],
        ["Φ′(0)", null]
      ],
      answer: [[0, 2], [0, 6], [0, 3], [0, 1]],
      hint: "由牛顿-莱布尼茨公式算出 Φ(x) = x^{2} + x，求导得 Φ′(x) = 2x + 1，再代入求值。",
      explanation: "Φ(x) = bigop(∫, 0, x) (2t + 1) d t = [t^{2} + t]_{0}^{x} = x^{2} + x，故 Φ(1) = 2，Φ(2) = 6；由变限积分求导 Φ′(x) = 2x + 1，得 Φ′(1) = 3，Φ′(0) = 1。表中依次填 2、6、3、1。"
    }
  ],

  "5-4": [
    {
      id: "5-4-1",
      type: "numeric",
      tag: "无穷限反常积分",
      prompt: "计算反常积分 bigop(∫, 1, +∞) frac(1, x^{2}) d x = ____。",
      placeholder: "输入整数或分数",
      answer: "1",
      hint: "按定义写成极限：bigop(lim, b→+∞) bigop(∫, 1, b) frac(1, x^{2}) d x，再求原函数 -frac(1, x)。",
      explanation: "bigop(∫, 1, +∞) frac(1, x^{2}) d x = bigop(lim, b→+∞) [-frac(1, x)]_{1}^{b} = bigop(lim, b→+∞) (1 - frac(1, b)) = 1，故反常积分收敛且值为 1。"
    },
    {
      id: "5-4-2",
      type: "numeric",
      tag: "反常积分分部",
      prompt: "计算反常积分 bigop(∫, 0, +∞) x e^{-2x} d x = ____（填分数）。",
      placeholder: "例如 1/4",
      answer: "1/4",
      hint: "先对 bigop(∫, 0, b) x e^{-2x} d x 分部积分，再令 b→+∞，注意指数衰减使 b e^{-2b} → 0。",
      explanation: "分部积分：bigop(∫, 0, b) x e^{-2x} d x = [-frac(x e^{-2x}, 2)]_{0}^{b} + frac(1, 2) bigop(∫, 0, b) e^{-2x} d x = -frac(b e^{-2b}, 2) + frac(1 - e^{-2b}, 4)。令 b→+∞，由 b e^{-2b} → 0、e^{-2b} → 0，得极限为 frac(1, 4)。"
    },
    {
      id: "5-4-3",
      type: "choice",
      tag: "敛散性判别",
      prompt: "下列反常积分中收敛的是（ ）。",
      options: [
        "bigop(∫, 1, +∞) frac(1, x) d x",
        "bigop(∫, 1, +∞) frac(1, sqrt(x)) d x",
        "bigop(∫, 1, +∞) frac(1, x^{3}) d x",
        "bigop(∫, 0, 1) frac(1, x) d x"
      ],
      answer: 2,
      hint: "记住 p-积分判别法：bigop(∫, 1, +∞) frac(1, x^{p}) d x 当 p > 1 时收敛；bigop(∫, 0, 1) frac(1, x^{p}) d x 当 p < 1 时收敛。",
      explanation: "C 中 p = 3 > 1，在无穷区间上收敛（值为 frac(1, 2)）；A（p = 1）与 B（p = frac(1, 2)）均满足 p ≤ 1，发散；D 在 x = 0 附近 p = 1 ≥ 1，发散。"
    },
    {
      id: "5-4-4",
      type: "truefalse",
      tag: "反常积分定义",
      prompt: "判断：若极限 bigop(lim, b→+∞) bigop(∫, -b, b) f(x) d x 存在，则反常积分 bigop(∫, -∞, +∞) f(x) d x 必收敛。",
      answer: false,
      hint: "取 f(x) = x 试一试：对称区间上的积分恒为 0，但两个半无穷区间上的积分各自收敛吗？",
      explanation: "错误！例如 f(x) = x 时 bigop(∫, -b, b) x d x = 0，极限存在；但 bigop(∫, 0, +∞) x d x 与 bigop(∫, -∞, 0) x d x 都发散。按定义，bigop(∫, -∞, +∞) f(x) d x 收敛要求存在 c 使 bigop(∫, -∞, c) f(x) d x 与 bigop(∫, c, +∞) f(x) d x 同时收敛，不能用对称截断的极限代替。"
    }
  ],

  // ==================== UNIT 6: 常微分方程 ====================
  "6-1": [
    {
      id: "6-1-1",
      type: "choice",
      tag: "方程类型识别",
      prompt: "下列一阶微分方程中，属于可分离变量方程的是（ ）。",
      options: [
        "frac(d y, d x) = frac(x + y, x^{2} + 1)",
        "frac(d y, d x) = e^{x + y}",
        "frac(d y, d x) = frac(x + y, x - y)",
        "frac(d y, d x) + y = e^{x}"
      ],
      answer: 1,
      hint: "可分离变量的标志是右端能写成 f(x)·g(y) 的形式；注意 e^{x + y} = e^{x}·e^{y}。",
      explanation: "e^{x + y} = e^{x} e^{y}，方程可写成 e^{-y} d y = e^{x} d x，变量完全分离。A 右端不能分解为 f(x) g(y)；C 是齐次方程，需令 u = frac(y, x) 才化为可分离；D 是一阶线性方程，需用积分因子求解。"
    },
    {
      id: "6-1-2",
      type: "choice",
      tag: "齐次方程换元",
      prompt: "齐次方程 frac(d y, d x) = frac(y, x) + 1 的通解为（ ）。",
      options: [
        "y = x(ln|x| + C)",
        "y = ln|x| + C",
        "y = C x e^{x}",
        "y = frac(x^{2}, 2) + C x"
      ],
      answer: 0,
      hint: "令 u = frac(y, x)，即 y = u x，则 y′ = u + x u′，代入后得到关于 u 的可分离方程。",
      explanation: "令 y = u x，则 u + x u′ = u + 1，即 x u′ = 1，分离变量得 d u = frac(d x, x)，积分得 u = ln|x| + C。回代 u = frac(y, x) 得通解 y = x(ln|x| + C)。"
    },
    {
      id: "6-1-3",
      type: "truefalse",
      tag: "齐次方程判定",
      prompt: "判断：方程 frac(d y, d x) = frac(x^{2} + y^{2}, x y) 是齐次方程，作代换 y = u x 后可化为可分离变量方程。",
      answer: true,
      hint: "检查右端分子、分母关于 x, y 的次数是否相同；再令 y = u x 看能否分离变量。",
      explanation: "正确！右端分子、分母都是二次齐次式，令 y = u x 得 frac(x^{2}(1 + u^{2}), u x^{2}) = frac(1 + u^{2}, u)，方程化为 x u′ = frac(1 + u^{2}, u) - u = frac(1, u)，即 u d u = frac(d x, x)，已分离变量。"
    },
    {
      id: "6-1-4",
      type: "matrix_fill",
      tag: "初值问题求值",
      prompt: "先求解下列可分离变量初值问题，再把指定点处的函数值填入表中空位：",
      rows: 4,
      cols: 2,
      template: [
        ["y′ = 2x，y(0) = 1，求 y(2)", null],
        ["y′ = 3x²，y(0) = 2，求 y(1)", null],
        ["y′ = y/x，y(1) = 2，求 y(3)", null],
        ["y′ = y/(2x)，y(1) = 1，求 y(4)", null]
      ],
      answer: [[0, 5], [0, 3], [0, 6], [0, 2]],
      hint: "可分离变量方程先分离再积分得含任意常数 C 的通解，再由初值定出 C，最后代入所求点。",
      explanation: "四题通解依次为 y = x^{2} + 1（y(2) = 5）、y = x^{3} + 2（y(1) = 3）、y = 2x（y(3) = 6）、y = sqrt(x)（y(4) = 2，由 d y/y = d x/(2x) 积分得 y = C sqrt(x)，y(1) = 1 定出 C = 1）。表中依次填 5、3、6、2。"
    }
  ],

  "6-2": [
    {
      id: "6-2-1",
      type: "choice",
      tag: "通解公式",
      prompt: "一阶线性微分方程 y′ + P(x) y = Q(x) 的通解公式为（ ）。",
      options: [
        "y = e^{-∫ P(x) d x}(∫ Q(x) e^{∫ P(x) d x} d x + C)",
        "y = e^{∫ P(x) d x}(∫ Q(x) e^{-∫ P(x) d x} d x + C)",
        "y = e^{-∫ P(x) d x}(∫ Q(x) e^{-∫ P(x) d x} d x + C)",
        "y = ∫ Q(x) e^{∫ P(x) d x} d x + C"
      ],
      answer: 0,
      hint: "先求积分因子 μ(x) = e^{∫ P(x) d x}，方程两边同乘 μ 后左边恰好变成 (μ y)′。",
      explanation: "积分因子 μ(x) = e^{∫ P(x) d x}，同乘后得 (y e^{∫ P(x) d x})′ = Q(x) e^{∫ P(x) d x}，两边积分得 y e^{∫ P(x) d x} = ∫ Q(x) e^{∫ P(x) d x} d x + C，再除以 μ(x) 即得选项 A。"
    },
    {
      id: "6-2-2",
      type: "choice",
      tag: "特解求解",
      prompt: "微分方程 y′ - y = e^{x} 的一个特解是（ ）。",
      options: [
        "y = x e^{x}",
        "y = e^{x}",
        "y = x e^{-x}",
        "y = x^{2} e^{x}"
      ],
      answer: 0,
      hint: "齐次方程 y′ - y = 0 的通解是 C e^{x}；右端 e^{x} 与齐次解同型，可把常数换成待定函数 u(x)，或猜想特解要多乘一个 x。",
      explanation: "齐次通解为 y = C e^{x}。令 y = u(x) e^{x}，则 y′ - y = u′ e^{x} = e^{x}，故 u′ = 1，取 u = x 得特解 y = x e^{x}。验证：y′ - y = (e^{x} + x e^{x}) - x e^{x} = e^{x}。"
    },
    {
      id: "6-2-3",
      type: "numeric",
      tag: "积分因子法",
      prompt: "求初值问题 y′ + frac(y, x) = 3（x > 0），y(1) = 2 的解在 x = 2 处的值：y(2) = ____（填分数）。",
      placeholder: "例如 13/4",
      answer: "13/4",
      hint: "积分因子 μ(x) = e^{∫ frac(1, x) d x} = x，方程两边乘 x 后左边恰为 (x y)′。",
      explanation: "乘积分因子 x 得 (x y)′ = 3x，积分得 x y = frac(3, 2) x^{2} + C，即 y = frac(3, 2) x + frac(C, x)。由 y(1) = 2 得 frac(3, 2) + C = 2，故 C = frac(1, 2)，y(2) = 3 + frac(1, 4) = frac(13, 4)。"
    },
    {
      id: "6-2-4",
      type: "pair_match",
      tag: "通解结构配对",
      prompt: "将下列一阶微分方程与其通解配对（C 为任意常数）：",
      pairs: [
        { left: "y′ + y = 1", right: "y = 1 + C e^{-x}" },
        { left: "y′ - 2y = 0", right: "y = C e^{2x}" },
        { left: "y′ - frac(y, x) = x", right: "y = x^{2} + C x" },
        { left: "x y′ + y = 0", right: "y = frac(C, x)" }
      ],
      hint: "先判断方程类型：可分离变量直接分离；一阶线性方程先化成标准形 y′ + P(x) y = Q(x)，再求积分因子。",
      explanation: "y′ + y = 1 对应齐次通解 C e^{-x} 加特解 1，得 y = 1 + C e^{-x}；y′ = 2y 分离变量得 y = C e^{2x}；y′ - frac(y, x) = x 乘积分因子 frac(1, x) 得 (frac(y, x))′ = 1，故 y = x^{2} + C x；x y′ + y = (x y)′ = 0 得 x y = C，即 y = frac(C, x)。"
    }
  ],

  "6-3": [
    {
      id: "6-3-1",
      type: "choice",
      tag: "降阶代换",
      prompt: "微分方程 y y″ + (y′)^{2} = 0 中不显含自变量 x，令 y′ = p(y)，则 y″ 应化为（ ）。",
      options: [
        "p frac(d p, d y)",
        "frac(d p, d y)",
        "p frac(d p, d x)",
        "frac(d^{2} p, d y^{2})"
      ],
      answer: 0,
      hint: "由链式法则 y″ = frac(d, d x) p(y(x)) = frac(d p, d y)·frac(d y, d x)，再把 frac(d y, d x) 换回 p。",
      explanation: "令 y′ = p，其中 p 视为 y 的函数，则 y″ = frac(d p, d x) = frac(d p, d y)·frac(d y, d x) = p frac(d p, d y)。原方程化为 y p frac(d p, d y) + p^{2} = 0，即 y frac(d p, d y) = -p，可分离变量求解。"
    },
    {
      id: "6-3-2",
      type: "choice",
      tag: "降阶求特解",
      prompt: "微分方程 y″ = y′ 满足初值 y(0) = 1，y′(0) = 2 的特解为（ ）。",
      options: [
        "y = 2e^{x} - 1",
        "y = e^{2x}",
        "y = 2e^{x} + 1",
        "y = 1 + 2x"
      ],
      answer: 0,
      hint: "令 p = y′，方程降为不显含 y 的一阶方程 p′ = p，先求 p 再积分一次，最后用两个初值定常数。",
      explanation: "令 p = y′，则 p′ = p，故 p = C_{1} e^{x}；由 p(0) = y′(0) = 2 得 C_{1} = 2，即 y′ = 2e^{x}。积分得 y = 2e^{x} + C_{2}，由 y(0) = 1 得 C_{2} = -1，故 y = 2e^{x} - 1。"
    },
    {
      id: "6-3-3",
      type: "truefalse",
      tag: "降阶原理",
      prompt: "判断：不显含自变量 x 的二阶方程 y″ = f(y)，令 y′ = p(y) 后可化为关于 p 与 y 的一阶方程 p frac(d p, d y) = f(y)，从而可分离变量求解。",
      answer: true,
      hint: "由 y″ = p frac(d p, d y) 直接代入 y″ = f(y)，再分离变量 p d p = f(y) d y。",
      explanation: "正确！令 y′ = p(y)，则 y″ = p frac(d p, d y)，原方程化为 p frac(d p, d y) = f(y)，即 p d p = f(y) d y，两边积分得 frac(1, 2) p^{2} = ∫ f(y) d y + C_{1}，再由 frac(d y, d x) = p 分离变量求出 y。"
    },
    {
      id: "6-3-4",
      type: "matrix_fill",
      tag: "降阶初值表",
      prompt: "先求解下列可降阶初值问题，再把指定点处的函数值填入表中空位：",
      rows: 4,
      cols: 2,
      template: [
        ["y″ = 6x，y(0) = 1，y′(0) = 2，求 y(1)", null],
        ["y″ = 2，y(0) = 1，y′(0) = 3，求 y(2)", null],
        ["y″ = 2y′，y(0) = 0，y′(0) = 2，求 y(ln 3)", null],
        ["y″ = 12x²，y(0) = 2，y′(0) = 0，求 y(1)", null]
      ],
      answer: [[0, 4], [0, 11], [0, 8], [0, 3]],
      hint: "形如 y″ = f(x) 的方程连续积分两次；缺 y 型 y″ = f(y′) 令 p = y′ 先解出一阶方程，再用初值定出两个常数。",
      explanation: "四题依次得：y = x^{3} + 2x + 1，y(1) = 4；y = x^{2} + 3x + 1，y(2) = 11；令 p = y′ 得 p = 2e^{2x}，y = e^{2x} - 1（由 y(0) = 0 定常数），y(ln 3) = 9 - 1 = 8；y = x^{4} + 2，y(1) = 3。表中依次填 4、11、8、3。"
    }
  ],

  "6-4": [
    {
      id: "6-4-1",
      type: "numeric",
      tag: "特征方程法",
      prompt: "求初值问题 y″ - 3y′ + 2y = 0，y(0) = 2，y′(0) = 3 的解，并计算 y(ln 2) = ____。",
      placeholder: "输入整数",
      answer: "6",
      hint: "特征方程 r^{2} - 3r + 2 = 0 的根为 r = 1, 2，通解 y = C_{1} e^{x} + C_{2} e^{2x}，再用两个初值定常数，注意 e^{ln 2} = 2。",
      explanation: "特征方程 r^{2} - 3r + 2 = (r - 1)(r - 2) = 0，通解 y = C_{1} e^{x} + C_{2} e^{2x}。由 y(0) = C_{1} + C_{2} = 2，y′(0) = C_{1} + 2C_{2} = 3，解得 C_{1} = 1，C_{2} = 1，故 y = e^{x} + e^{2x}，y(ln 2) = 2 + 4 = 6。"
    },
    {
      id: "6-4-2",
      type: "numeric",
      tag: "一阶线性初值",
      prompt: "求初值问题 y′ - frac(y, x) = x^{2}（x > 0），y(1) = 2 的解，并计算 y(2) = ____。",
      placeholder: "输入整数",
      answer: "7",
      hint: "两边乘积分因子 frac(1, x)（即 e^{-∫ frac(1, x) d x}），左边化为 (frac(y, x))′。",
      explanation: "乘 frac(1, x) 得 (frac(y, x))′ = x，故 frac(y, x) = frac(x^{2}, 2) + C，即 y = frac(x^{3}, 2) + C x。由 y(1) = 2 得 frac(1, 2) + C = 2，C = frac(3, 2)，故 y(2) = 4 + 3 = 7。"
    },
    {
      id: "6-4-3",
      type: "choice",
      tag: "待定系数法",
      prompt: "用待定系数法求微分方程 y″ - 2y′ + y = e^{x} 的特解时，应设特解形式为（ ）。",
      options: [
        "y* = A x^{2} e^{x}",
        "y* = A e^{x}",
        "y* = A x e^{x}",
        "y* = A x^{2} e^{-x}"
      ],
      answer: 0,
      hint: "先看特征方程 r^{2} - 2r + 1 = 0 的根：r = 1 是几重根？右端 e^{x} 对应的 λ = 1 与它重合几重，就要多乘 x 的几次幂。",
      explanation: "特征方程 r^{2} - 2r + 1 = (r - 1)^{2} = 0，r = 1 是二重特征根；右端 f(x) = e^{x} 中 λ = 1 恰为二重根，故特解应设 y* = A x^{2} e^{x}。代入得 2A e^{x} = e^{x}，A = frac(1, 2)，即 y* = frac(1, 2) x^{2} e^{x}。"
    },
    {
      id: "6-4-4",
      type: "pair_match",
      tag: "通解综合配对",
      prompt: "将下列常微分方程与其通解配对（C, C_{1}, C_{2} 为任意常数）：",
      pairs: [
        { left: "y′ = e^{x}", right: "y = e^{x} + C" },
        { left: "y′ + y = 0", right: "y = C e^{-x}" },
        { left: "2x + 2y y′ = 0", right: "x^{2} + y^{2} = C" },
        { left: "y″ - 3y′ + 2y = 0", right: "y = C_{1} e^{x} + C_{2} e^{2x}" }
      ],
      hint: "按方程类型选择解法：直接积分、分离变量、凑全微分、二阶常系数线性齐次方程用特征方程法。",
      explanation: "y′ = e^{x} 直接积分得 y = e^{x} + C；y′ + y = 0 分离变量得 y = C e^{-x}；2x + 2y y′ = (x^{2} + y^{2})′ = 0，积分得 x^{2} + y^{2} = C；y″ - 3y′ + 2y = 0 的特征根为 r = 1, 2，通解 y = C_{1} e^{x} + C_{2} e^{2x}。"
    }
  ]
});
