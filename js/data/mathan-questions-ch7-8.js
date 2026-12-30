// 数学分析模式（分析之下）第 7–8 章天梯题库（8 关 × 4 题 = 32 题）
window.MATHAN_QUESTIONS = window.MATHAN_QUESTIONS || {};

Object.assign(window.MATHAN_QUESTIONS, {
  // ==================== 第 7 章 多元函数微分学 ====================
  "7-1": [
    {
      id: "7-1-1",
      type: "choice",
      tag: "路径判极限不存在",
      prompt: "考虑二元函数 f(x, y) = frac(xy, x^{2} + y^{2})（(x, y) ≠ (0, 0)）。当 (x, y) 沿直线 y = kx 趋于 (0, 0) 时，f(x, y) 的极限为 frac(k, 1 + k^{2})，它随 k 变化。由此可知二重极限 bigop(lim, (x,y)→(0,0)) frac(xy, x^{2} + y^{2})（ ）。",
      options: ["等于 0", "等于 frac(1, 2)", "不存在", "等于 1"],
      answer: 2,
      hint: "沿不同路径极限不同，说明二重极限不存在——这是验证二元极限不存在的最快方法。",
      explanation: "沿 y = kx 时 f = frac(kx^{2}, (1 + k^{2})x^{2}) = frac(k, 1 + k^{2})，随 k 不同而不同：k = 1 时为 frac(1, 2)，k = 2 时为 frac(2, 5)。沿不同路径极限不唯一，故二重极限不存在，选第三项。"
    },
    {
      id: "7-1-2",
      type: "truefalse",
      tag: "偏导与连续",
      prompt: "判断：若二元函数 f(x, y) 在点 (x_{0}, y_{0}) 处两个偏导数 f_{x}(x_{0}, y_{0})、f_{y}(x_{0}, y_{0}) 都存在，则 f 在该点一定连续。",
      answer: false,
      hint: "偏导数只描述沿两条坐标轴方向的变化，管不住沿其他路径（如 y = x）的逼近方式。",
      explanation: "错误。反例：f(x, y) = frac(xy, x^{2} + y^{2})（(x, y) ≠ (0, 0)），f(0, 0) = 0。由定义 f_{x}(0, 0) = bigop(lim, x→0) frac(f(x, 0) − 0, x) = 0，同理 f_{y}(0, 0) = 0，两个偏导数都存在；但沿 y = x 时 f(x, x) = frac(1, 2) → frac(1, 2) ≠ f(0, 0)，故 f 在 (0, 0) 处不连续。偏导数存在推不出连续。"
    },
    {
      id: "7-1-3",
      type: "numeric",
      tag: "有理化求二元极限",
      prompt: "求二元极限 bigop(lim, (x,y)→(0,0)) frac(sqrt(1 + x^{2} + y^{2}) − 1, x^{2} + y^{2}) 的值。",
      placeholder: "输入整数或最简分数",
      answer: "1/2",
      hint: "分子有理化：分子分母同乘 sqrt(1 + x^{2} + y^{2}) + 1。",
      explanation: "分子分母同乘 sqrt(1 + x^{2} + y^{2}) + 1，得 frac((1 + x^{2} + y^{2}) − 1, (x^{2} + y^{2})(sqrt(1 + x^{2} + y^{2}) + 1)) = frac(1, sqrt(1 + x^{2} + y^{2}) + 1)。当 (x, y) → (0, 0) 时分母趋于 1 + 1 = 2，故极限为 frac(1, 2)。"
    },
    {
      id: "7-1-4",
      type: "matrix_fill",
      tag: "偏导数计算表",
      prompt: "设 f(x, y) = x^{2}y + xy^{2}，填出下表各点处偏导数的值：",
      rows: 4,
      cols: 3,
      template: [
        ["f(x, y) = x²y + xy² 的点", "f_x", "f_y"],
        ["(1, 1)", null, null],
        ["(2, 1)", null, null],
        ["(1, 2)", null, null]
      ],
      answer: [
        [0, 0, 0],
        [0, 3, 3],
        [0, 5, 8],
        [0, 8, 5]
      ],
      hint: "先求 f_{x} = 2xy + y^{2}（把 y 看作常数），f_{y} = x^{2} + 2xy（把 x 看作常数），再代入坐标。",
      explanation: "把 y 看作常数对 x 求偏导：f_{x} = 2xy + y^{2}；把 x 看作常数对 y 求偏导：f_{y} = x^{2} + 2xy。代入 (1, 1) 得 f_{x} = 3，f_{y} = 3；代入 (2, 1) 得 f_{x} = 5，f_{y} = 8；代入 (1, 2) 得 f_{x} = 8，f_{y} = 5。"
    }
  ],

  "7-2": [
    {
      id: "7-2-1",
      type: "choice",
      tag: "全微分计算",
      prompt: "设 z = x^{2}y + e^{xy}，则全微分 dz = （ ）。",
      options: [
        "(2xy + y e^{xy})dx + (x^{2} + x e^{xy})dy",
        "(2xy + e^{xy})dx + (x^{2} + e^{xy})dy",
        "(2xy + y e^{xy})dx + (x^{2} + y e^{xy})dy",
        "(2x + y e^{xy})dx + (x^{2} + x e^{xy})dy"
      ],
      answer: 0,
      hint: "dz = frac(∂z, ∂x)dx + frac(∂z, ∂y)dy；对 x 求偏导时把 y 当作常数，e^{xy} 对 x 的偏导数为 y e^{xy}。",
      explanation: "frac(∂z, ∂x) = 2xy + y e^{xy}，frac(∂z, ∂y) = x^{2} + x e^{xy}，故 dz = (2xy + y e^{xy})dx + (x^{2} + x e^{xy})dy，选第一项。"
    },
    {
      id: "7-2-2",
      type: "choice",
      tag: "复合函数偏导",
      prompt: "设 z = f(u, v) 可微，其中 u = x + y，v = x − y，则 frac(∂z, ∂x) = （ ）。",
      options: ["f_{u} + f_{v}", "f_{u} − f_{v}", "f_{u}", "f_{v}"],
      answer: 0,
      hint: "画变量关系树：z 分两路到 u、v，u 和 v 再分别到 x；frac(∂u, ∂x) = 1，frac(∂v, ∂x) = 1。",
      explanation: "由链式法则 frac(∂z, ∂x) = frac(∂z, ∂u)·frac(∂u, ∂x) + frac(∂z, ∂v)·frac(∂v, ∂x) = f_{u} × 1 + f_{v} × 1 = f_{u} + f_{v}，选第一项。"
    },
    {
      id: "7-2-3",
      type: "numeric",
      tag: "链式法则求偏导",
      prompt: "设 z = u^{2} + v^{2}，其中 u = x + y，v = x − y，求 frac(∂z, ∂x) 在点 (x, y) = (1, 0) 处的值。",
      placeholder: "输入整数",
      answer: "4",
      hint: "直接用链式法则：frac(∂z, ∂x) = 2u·frac(∂u, ∂x) + 2v·frac(∂v, ∂x)，再把 (1, 0) 代入 u、v。",
      explanation: "frac(∂u, ∂x) = 1，frac(∂v, ∂x) = 1，故 frac(∂z, ∂x) = 2u + 2v = 2(x + y) + 2(x − y) = 4x。代入 x = 1 得 frac(∂z, ∂x) = 4。"
    },
    {
      id: "7-2-4",
      type: "matrix_fill",
      tag: "复合求导表",
      prompt: "设 z = u^{2} + uv + v^{2}，其中 u = x + y，v = x − y。化简得 frac(∂z, ∂x) = 6x，frac(∂z, ∂y) = 2y，填出下表各点处的偏导数值：",
      rows: 4,
      cols: 3,
      template: [
        ["点 (x, y)", "∂z/∂x", "∂z/∂y"],
        ["(0, 1)", null, null],
        ["(1, 1)", null, null],
        ["(2, 3)", null, null]
      ],
      answer: [
        [0, 0, 0],
        [0, 0, 2],
        [0, 6, 2],
        [0, 12, 6]
      ],
      hint: "先做代换化简：u + v = 2x，uv = x^{2} − y^{2}，于是 z = (u + v)^{2} − uv = 3x^{2} + y^{2}。",
      explanation: "由 u + v = 2x，uv = x^{2} − y^{2}，得 z = (u + v)^{2} − uv = 4x^{2} − (x^{2} − y^{2}) = 3x^{2} + y^{2}，故 frac(∂z, ∂x) = 6x，frac(∂z, ∂y) = 2y。代入得 (0, 1) 处为 0 与 2；(1, 1) 处为 6 与 2；(2, 3) 处为 12 与 6。"
    }
  ],

  "7-3": [
    {
      id: "7-3-1",
      type: "choice",
      tag: "方向导数计算",
      prompt: "设 f(x, y) = x^{2} + y^{2}，l 为从点 (1, 2) 指向点 (4, 6) 的方向，则 f 在点 (1, 2) 处沿 l 的方向导数 frac(∂f, ∂l) = （ ）。",
      options: ["frac(22, 5)", "frac(18, 5)", "frac(6, 5)", "22"],
      answer: 0,
      hint: "方向导数 = f_{x} cos α + f_{y} cos β，其中 (cos α, cos β) 是方向 l 的单位向量 (frac(3, 5), frac(4, 5))。",
      explanation: "方向向量为 (4 − 1, 6 − 2) = (3, 4)，单位向量为 (frac(3, 5), frac(4, 5))。f_{x}(1, 2) = 2，f_{y}(1, 2) = 4，故 frac(∂f, ∂l) = 2 × frac(3, 5) + 4 × frac(4, 5) = frac(6 + 16, 5) = frac(22, 5)，选第一项。"
    },
    {
      id: "7-3-2",
      type: "choice",
      tag: "隐函数求偏导",
      prompt: "设 z = z(x, y) 由方程 x^{2} + y^{2} + z^{2} = 2 确定（取 z > 0 的一支），则在点 (1, 0, 1) 处 frac(∂z, ∂x) = （ ）。",
      options: ["−1", "1", "−frac(1, 2)", "0"],
      answer: 0,
      hint: "方程两边对 x 求偏导（把 y 看作常数、z 看作 x 的函数）：2x + 2z·frac(∂z, ∂x) = 0。",
      explanation: "两边对 x 求偏导得 2x + 2z frac(∂z, ∂x) = 0，故 frac(∂z, ∂x) = −frac(x, z)。代入 (1, 0, 1) 得 frac(∂z, ∂x) = −1，选第一项。"
    },
    {
      id: "7-3-3",
      type: "numeric",
      tag: "方向导数最大值",
      prompt: "设 f(x, y) = x^{2} + y^{2}，则 f 在点 (3, 4) 处沿各方向的方向导数中，最大值等于 ____。",
      placeholder: "输入整数",
      answer: "10",
      hint: "方向导数的最大值就是梯度 grad f = (f_{x}, f_{y}) 的模。",
      explanation: "grad f(3, 4) = (2 × 3, 2 × 4) = (6, 8)，其模为 sqrt(6^{2} + 8^{2}) = 10。沿梯度方向 (frac(3, 5), frac(4, 5)) 方向导数取最大值 |grad f| = 10。"
    },
    {
      id: "7-3-4",
      type: "pair_match",
      tag: "梯度配对",
      prompt: "将左侧函数与右侧它在指定点处的梯度配对：",
      pairs: [
        { left: "f(x, y) = x^{2} + y^{2} 在点 (1, 2)", right: "grad f = (2, 4)" },
        { left: "f(x, y) = xy 在点 (3, 1)", right: "grad f = (1, 3)" },
        { left: "f(x, y) = e^{x} sin y 在点 (0, 0)", right: "grad f = (0, 1)" },
        { left: "f(x, y) = x^{2} − y^{2} 在点 (2, 1)", right: "grad f = (4, −2)" }
      ],
      hint: "grad f = (f_{x}, f_{y})：两个偏导数分别算出后，在指定点代入即可。",
      explanation: "x^{2} + y^{2} 的梯度为 (2x, 2y)，在 (1, 2) 处为 (2, 4)；xy 的梯度为 (y, x)，在 (3, 1) 处为 (1, 3)；e^{x} sin y 的梯度为 (e^{x} sin y, e^{x} cos y)，在 (0, 0) 处为 (0, 1)；x^{2} − y^{2} 的梯度为 (2x, −2y)，在 (2, 1) 处为 (4, −2)。"
    }
  ],

  "7-4": [
    {
      id: "7-4-1",
      type: "numeric",
      tag: "试炼·无条件极值",
      prompt: "求二元函数 f(x, y) = x^{2} + xy + y^{2} − 3x 的极小值。",
      placeholder: "输入整数",
      answer: "-3",
      hint: "先解方程组 f_{x} = 2x + y − 3 = 0，f_{y} = x + 2y = 0 得驻点，再用 A = f_{xx} = 2，B = f_{xy} = 1，C = f_{yy} = 2 判别。",
      explanation: "由 f_{x} = 2x + y − 3 = 0 与 f_{y} = x + 2y = 0 解得唯一驻点 (2, −1)。在驻点处 A = f_{xx} = 2，B = f_{xy} = 1，C = f_{yy} = 2，AC − B^{2} = 4 − 1 = 3 > 0 且 A > 0，故取得极小值 f(2, −1) = 4 − 2 + 1 − 6 = −3。"
    },
    {
      id: "7-4-2",
      type: "choice",
      tag: "试炼·极值判别",
      prompt: "设点 (x_{0}, y_{0}) 是 f(x, y) 的驻点，且在该点处 A = f_{xx} = 2，B = f_{xy} = 1，C = f_{yy} = 2。则 f 在 (x_{0}, y_{0}) 处（ ）。",
      options: ["取得极小值", "取得极大值", "没有极值", "是否取极值无法判断"],
      answer: 0,
      hint: "计算 AC − B^{2}：大于 0 时有极值（A > 0 极小，A < 0 极大）；小于 0 时无极值。",
      explanation: "AC − B^{2} = 2 × 2 − 1^{2} = 3 > 0，说明该点处有极值；又 A = 2 > 0，故 f 在 (x_{0}, y_{0}) 处取得极小值，选第一项。"
    },
    {
      id: "7-4-3",
      type: "truefalse",
      tag: "试炼·可微关系辨析",
      prompt: "判断：若二元函数 f(x, y) 在点 (x_{0}, y_{0}) 处的两个偏导数 f_{x}、f_{y} 都存在，则 f 在该点处一定可微。",
      answer: false,
      hint: "偏导数存在只是可微的必要条件；若要由偏导推出可微，还需要偏导数在点附近连续。",
      explanation: "错误。偏导数存在只是可微的必要条件，不是充分条件。反例：f(x, y) = frac(xy, x^{2} + y^{2})（(x, y) ≠ (0, 0)），f(0, 0) = 0，在 (0, 0) 处 f_{x} = f_{y} = 0 都存在，但 f 在 (0, 0) 处不连续，更不可微。正确的关系是：偏导数存在且连续 ⇒ 可微 ⇒ 连续且偏导数存在。"
    },
    {
      id: "7-4-4",
      type: "matrix_fill",
      tag: "试炼·隐函数偏导表",
      prompt: "设 z = z(x, y) 由方程 x^{2} + y^{2} + z^{2} = 6 确定（z > 0），且 frac(∂z, ∂x) = −frac(x, z)，frac(∂z, ∂y) = −frac(y, z)。填出下表各点处偏导数的值：",
      rows: 4,
      cols: 3,
      template: [
        ["点 (x, y, z)", "∂z/∂x", "∂z/∂y"],
        ["(1, 1, 2)", null, null],
        ["(1, 2, 1)", null, null],
        ["(2, 1, 1)", null, null]
      ],
      answer: [
        [0, 0, 0],
        [0, -0.5, -0.5],
        [0, -1, -2],
        [0, -2, -1]
      ],
      hint: "直接用公式 frac(∂z, ∂x) = −frac(x, z)，frac(∂z, ∂y) = −frac(y, z)，把三个坐标代入即可；分数可写成 −0.5 或 −1/2。",
      explanation: "(1, 1, 2) 处：frac(∂z, ∂x) = −frac(1, 2) = −0.5，frac(∂z, ∂y) = −frac(1, 2) = −0.5； (1, 2, 1) 处：frac(∂z, ∂x) = −1，frac(∂z, ∂y) = −2； (2, 1, 1) 处：frac(∂z, ∂x) = −2，frac(∂z, ∂y) = −1。三个点都满足 x^{2} + y^{2} + z^{2} = 6 且 z > 0。"
    }
  ],

  // ==================== 第 8 章 重积分 ====================
  "8-1": [
    {
      id: "8-1-1",
      type: "choice",
      tag: "直角坐标算二重积分",
      prompt: "设 D 为平面区域 0 ≤ x ≤ 1，0 ≤ y ≤ x，则二重积分 ∬_{D} xy dxdy = （ ）。",
      options: ["frac(1, 8)", "frac(1, 4)", "frac(1, 6)", "frac(1, 2)"],
      answer: 0,
      hint: "化为 X 型二次积分：先对 y 积分（上限 y = x），再对 x 积分（0 到 1）。",
      explanation: "D 是 X 型区域：∬_{D} xy dxdy = bigop(∫, 0, 1) x dx bigop(∫, 0, x) y dy = bigop(∫, 0, 1) x·frac(x^{2}, 2) dx = frac(1, 2) × frac(1, 4) = frac(1, 8)，选第一项。"
    },
    {
      id: "8-1-2",
      type: "choice",
      tag: "二重积分的几何意义",
      prompt: "设 D 为圆域 x^{2} + y^{2} ≤ 4，则二重积分 ∬_{D} 3 dσ = （ ）。",
      options: ["12π", "4π", "6π", "16π"],
      answer: 0,
      hint: "被积函数恒为 3 时，二重积分等于 3 乘以区域 D 的面积；圆域半径为 2。",
      explanation: "当被积函数为常数 k 时，∬_{D} k dσ = k × (D 的面积)。圆域半径为 2，面积为 π × 2^{2} = 4π，故原积分 = 3 × 4π = 12π，选第一项。"
    },
    {
      id: "8-1-3",
      type: "truefalse",
      tag: "积分变量记号无关性",
      prompt: "判断：二重积分 ∬_{D} f(x, y) dxdy 的值只与被积函数 f 和积分区域 D 有关，与积分变量所用的字母（x、y 或 u、v）无关。",
      answer: true,
      hint: "二重积分是黎曼和的极限，积分变量只是哑变量。",
      explanation: "正确。二重积分是部分和式的极限，改变积分变量的字母并不改变积分区域与被积函数，积分值不变，即 ∬_{D} f(x, y) dxdy = ∬_{D} f(u, v) dudv。"
    },
    {
      id: "8-1-4",
      type: "numeric",
      tag: "矩形区域积分",
      prompt: "设 D 为矩形区域 0 ≤ x ≤ 2，0 ≤ y ≤ 1，求二重积分 ∬_{D} (x + y) dxdy 的值。",
      placeholder: "输入整数",
      answer: "3",
      hint: "矩形区域上积分上下限都是常数，直接化为累次积分，先对 y 后对 x。",
      explanation: "∬_{D} (x + y) dxdy = bigop(∫, 0, 2) dx bigop(∫, 0, 1) (x + y) dy = bigop(∫, 0, 2) (x + frac(1, 2)) dx = 2 + 1 = 3。"
    }
  ],

  "8-2": [
    {
      id: "8-2-1",
      type: "choice",
      tag: "极坐标算二重积分",
      prompt: "设 D 为圆域 x^{2} + y^{2} ≤ 1，则二重积分 ∬_{D} e^{x^{2} + y^{2}} dxdy = （ ）。",
      options: ["π(e − 1)", "2π(e − 1)", "π e", "frac(π(e − 1), 2)"],
      answer: 0,
      hint: "极坐标下 x^{2} + y^{2} = r^{2}，面积元 dxdy = r dr dθ，别漏掉多出来的 r；再令 t = r^{2} 凑微分。",
      explanation: "D：0 ≤ r ≤ 1，0 ≤ θ ≤ 2π。∬_{D} e^{x^{2} + y^{2}} dxdy = bigop(∫, 0, 2π) dθ bigop(∫, 0, 1) e^{r^{2}} r dr = 2π × frac(1, 2)(e − 1) = π(e − 1)，选第一项。"
    },
    {
      id: "8-2-2",
      type: "numeric",
      tag: "交换积分次序",
      prompt: "先交换积分次序，再计算累次积分 bigop(∫, 0, 1) dx bigop(∫, x, 1) y dy 的值。",
      placeholder: "输入最简分数",
      answer: "1/3",
      hint: "积分区域为 0 ≤ x ≤ 1，x ≤ y ≤ 1，画出它是直线 y = x 上方的三角形；交换次序后变为 0 ≤ y ≤ 1，0 ≤ x ≤ y。",
      explanation: "区域 D：0 ≤ x ≤ 1，x ≤ y ≤ 1，即由 y = x、y = 1、x = 0 围成的三角形。交换积分次序：原式 = bigop(∫, 0, 1) dy bigop(∫, 0, y) y dx = bigop(∫, 0, 1) y^{2} dy = frac(1, 3)。"
    },
    {
      id: "8-2-3",
      type: "choice",
      tag: "极坐标积分限",
      prompt: "设 D 为圆域 x^{2} + y^{2} ≤ 2x，则在极坐标 x = r cos θ，y = r sin θ 下，二重积分 ∬_{D} f(x, y) dxdy 化为（ ）。",
      options: [
        "bigop(∫, −frac(π, 2), frac(π, 2)) dθ bigop(∫, 0, 2 cos θ) f(r cos θ, r sin θ) r dr",
        "bigop(∫, 0, 2π) dθ bigop(∫, 0, 2 cos θ) f(r cos θ, r sin θ) r dr",
        "bigop(∫, 0, frac(π, 2)) dθ bigop(∫, 0, 2) f(r cos θ, r sin θ) r dr",
        "bigop(∫, −frac(π, 2), frac(π, 2)) dθ bigop(∫, 0, 2 cos θ) f(r cos θ, r sin θ) dr"
      ],
      answer: 0,
      hint: "把 x = r cos θ、y = r sin θ 代入边界方程得 r ≤ 2 cos θ，再由 r ≥ 0 得 cos θ ≥ 0 来确定 θ 的范围；别忘了面积元中的 r。",
      explanation: "边界 x^{2} + y^{2} = 2x 化为 r^{2} = 2r cos θ，即 r = 2 cos θ。由 r ≥ 0 知 cos θ ≥ 0，故 −frac(π, 2) ≤ θ ≤ frac(π, 2)；面积元 dxdy = r dr dθ。因此原积分化为第一项（第四项漏了面积元中的 r）。"
    },
    {
      id: "8-2-4",
      type: "pair_match",
      tag: "极坐标区域配对",
      prompt: "将左侧的积分区域 D 与右侧它在极坐标下的表示配对：",
      pairs: [
        { left: "D: x^{2} + y^{2} ≤ 1", right: "0 ≤ r ≤ 1，0 ≤ θ ≤ 2π" },
        { left: "D: 圆环 1 ≤ x^{2} + y^{2} ≤ 4", right: "1 ≤ r ≤ 2，0 ≤ θ ≤ 2π" },
        { left: "D: 第一象限内的单位圆盘 x ≥ 0，y ≥ 0，x^{2} + y^{2} ≤ 1", right: "0 ≤ r ≤ 1，0 ≤ θ ≤ frac(π, 2)" },
        { left: "D: x^{2} + y^{2} ≤ 2x", right: "0 ≤ r ≤ 2 cos θ，−frac(π, 2) ≤ θ ≤ frac(π, 2)" }
      ],
      hint: "把 x^{2} + y^{2} 换成 r^{2}，x 换成 r cos θ，再根据区域所在的象限确定 θ 的范围。",
      explanation: "单位圆盘：r 从 0 到 1，绕满一周 θ 从 0 到 2π；圆环：r 从 1 到 2，θ 仍从 0 到 2π；第一象限圆盘：θ 只取 0 到 frac(π, 2)；x^{2} + y^{2} ≤ 2x 化为 r ≤ 2 cos θ，且需 cos θ ≥ 0，故 −frac(π, 2) ≤ θ ≤ frac(π, 2)。"
    }
  ],

  "8-3": [
    {
      id: "8-3-1",
      type: "choice",
      tag: "球面坐标体积元",
      prompt: "在球面坐标变换 x = r sin φ cos θ，y = r sin φ sin θ，z = r cos φ 下，三重积分的体积元 dv = （ ）。",
      options: ["r^{2} sin φ dr dφ dθ", "r sin φ dr dφ dθ", "r^{2} cos φ dr dφ dθ", "r^{2} dr dφ dθ"],
      answer: 0,
      hint: "球面坐标的雅可比行列式绝对值为 r^{2} sin φ，其中 0 ≤ φ ≤ π 是极角（与 z 轴正向的夹角）。",
      explanation: "球面坐标变换的雅可比行列式为 J = r^{2} sin φ，故体积元 dv = r^{2} sin φ dr dφ dθ，选第一项。"
    },
    {
      id: "8-3-2",
      type: "choice",
      tag: "柱面坐标算三重积分",
      prompt: "设 Ω 为圆柱体 x^{2} + y^{2} ≤ 1，0 ≤ z ≤ 2，则三重积分 ∭_{Ω} z dv = （ ）。",
      options: ["2π", "π", "4π", "frac(2π, 3)"],
      answer: 0,
      hint: "被积函数只含 z，圆柱体每个截面的面积恒为 π：∭_{Ω} z dv = (圆域面积) × bigop(∫, 0, 2) z dz。",
      explanation: "用柱面坐标：∭_{Ω} z dv = bigop(∫, 0, 2π) dθ bigop(∫, 0, 1) r dr bigop(∫, 0, 2) z dz = 2π × frac(1, 2) × 2 = 2π，选第一项。"
    },
    {
      id: "8-3-3",
      type: "numeric",
      tag: "立方体上的三重积分",
      prompt: "设 Ω 为单位立方体 0 ≤ x ≤ 1，0 ≤ y ≤ 1，0 ≤ z ≤ 1，求三重积分 ∭_{Ω} xyz dv 的值。",
      placeholder: "输入最简分数",
      answer: "1/8",
      hint: "三个变量的积分限都是常数，被积函数又能拆成 x·y·z，可直接拆成三个一元积分的乘积。",
      explanation: "∭_{Ω} xyz dv = bigop(∫, 0, 1) x dx · bigop(∫, 0, 1) y dy · bigop(∫, 0, 1) z dz = frac(1, 2) × frac(1, 2) × frac(1, 2) = frac(1, 8)。"
    },
    {
      id: "8-3-4",
      type: "matrix_fill",
      tag: "三重积分体积表",
      prompt: "用直角坐标定限，填出下列空间区域 Ω 的体积 V = ∭_{Ω} dv：",
      rows: 4,
      cols: 2,
      template: [
        ["空间区域 Ω", "体积 V"],
        ["0 ≤ x ≤ 1，0 ≤ y ≤ x，0 ≤ z ≤ y", null],
        ["0 ≤ x ≤ 2，0 ≤ y ≤ 1，0 ≤ z ≤ 3", null],
        ["0 ≤ x ≤ 1，0 ≤ y ≤ 1 − x，0 ≤ z ≤ 2", null]
      ],
      answer: [
        [0, 0],
        [0, "1/6"],
        [0, 6],
        [0, 1]
      ],
      hint: "依次化为三次积分：先看 z 的范围，再定 y、x；第二题是长方体（长 × 宽 × 高），第三题底面是直角三角形。",
      explanation: "① bigop(∫, 0, 1) dx bigop(∫, 0, x) dy bigop(∫, 0, y) dz = bigop(∫, 0, 1) frac(x^{2}, 2) dx = frac(1, 6)；② 长方体体积 = 2 × 1 × 3 = 6；③ 底面三角形面积为 frac(1, 2)，高为 2，体积 = frac(1, 2) × 2 = 1。"
    }
  ],

  "8-4": [
    {
      id: "8-4-1",
      type: "numeric",
      tag: "试炼·对称性化简",
      prompt: "设 D 为正方形区域 |x| ≤ 1，|y| ≤ 1，利用对称性计算二重积分 ∬_{D} (x^{3}y + y^{2}) dxdy 的值。",
      placeholder: "输入最简分数",
      answer: "4/3",
      hint: "D 关于 y 轴对称：x^{3}y 关于 x 是奇函数，积分为 0；只算 ∬_{D} y^{2} dxdy 即可。",
      explanation: "D 关于 y 轴对称，x^{3}y 关于 x 为奇函数，故 ∬_{D} x^{3}y dxdy = 0。于是原积分 = ∬_{D} y^{2} dxdy = bigop(∫, −1, 1) dx · bigop(∫, −1, 1) y^{2} dy = 2 × frac(2, 3) = frac(4, 3)。"
    },
    {
      id: "8-4-2",
      type: "choice",
      tag: "试炼·交换积分次序",
      prompt: "交换二次积分 bigop(∫, 0, 1) dx bigop(∫, x, 1) f(x, y) dy 的积分次序，正确的结果是（ ）。",
      options: [
        "bigop(∫, 0, 1) dy bigop(∫, 0, y) f(x, y) dx",
        "bigop(∫, 0, 1) dy bigop(∫, y, 1) f(x, y) dx",
        "bigop(∫, 0, 1) dy bigop(∫, 0, 1) f(x, y) dx",
        "bigop(∫, 0, 1) dy bigop(∫, x, 1) f(x, y) dx"
      ],
      answer: 0,
      hint: "先画出区域：由 y = x、y = 1、x = 0 围成的三角形；再看固定 y 时 x 从哪到哪。",
      explanation: "积分区域为 0 ≤ x ≤ 1，x ≤ y ≤ 1，即 y = x、y = 1 与 y 轴围成的三角形。固定 y（0 ≤ y ≤ 1）时，x 从 0 变到 y，故交换次序后为 bigop(∫, 0, 1) dy bigop(∫, 0, y) f(x, y) dx，选第一项。"
    },
    {
      id: "8-4-3",
      type: "numeric",
      tag: "试炼·轮换对称",
      prompt: "设 Ω 为单位立方体 0 ≤ x ≤ 1，0 ≤ y ≤ 1，0 ≤ z ≤ 1，求三重积分 ∭_{Ω} (x + y + z) dv 的值。",
      placeholder: "输入最简分数",
      answer: "3/2",
      hint: "利用轮换对称：x、y、z 地位完全相同，三个积分相等，只需算 3 × ∭_{Ω} z dv。",
      explanation: "由轮换对称性，∭_{Ω} x dv = ∭_{Ω} y dv = ∭_{Ω} z dv = bigop(∫, 0, 1) z dz × 1 × 1 = frac(1, 2)，故原积分 = 3 × frac(1, 2) = frac(3, 2)。"
    },
    {
      id: "8-4-4",
      type: "pair_match",
      tag: "试炼·重积分方法配对",
      prompt: "将左侧的积分与右侧最合适的计算方法配对：",
      pairs: [
        { left: "∬_{D} (x^{2} + y^{2}) dσ，D: x^{2} + y^{2} ≤ 1", right: "极坐标：面积元 r dr dθ" },
        { left: "∭_{Ω} (x^{2} + y^{2}) dv，Ω: 圆柱体 x^{2} + y^{2} ≤ 1，0 ≤ z ≤ 2", right: "柱面坐标：体积元 r dr dθ dz" },
        { left: "∭_{Ω} (x^{2} + y^{2} + z^{2}) dv，Ω: 球体 x^{2} + y^{2} + z^{2} ≤ 1", right: "球面坐标：体积元 r^{2} sin φ dr dφ dθ" },
        { left: "∬_{D} xy dσ，D: |x| ≤ 1，|y| ≤ 1", right: "对称性：被积函数为奇函数，积分直接为 0" }
      ],
      hint: "圆域用极坐标，圆柱体用柱面坐标，球体用球面坐标；关于坐标轴对称且被积函数为奇函数时直接得 0。",
      explanation: "圆域上的 x^{2} + y^{2} 适合极坐标（dσ = r dr dθ）；圆柱体上的 x^{2} + y^{2} 适合柱面坐标（dv = r dr dθ dz）；球体上的 x^{2} + y^{2} + z^{2} = r^{2} 适合球面坐标（dv = r^{2} sin φ dr dφ dθ）；正方形 |x| ≤ 1，|y| ≤ 1 关于 y 轴对称而 xy 关于 x 为奇函数，积分为 0。"
    }
  ]
});
