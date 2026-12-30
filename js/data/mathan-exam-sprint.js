// 数学分析模式（分析之下）备考快车道专属题库（6 个期末高频专项关 × 4 题 = 24 题）
// 直击《大邮数学集》数学分析 97 套真卷高频大题：多元可微、条件极值、三大公式、级数与傅里叶
window.MATHAN_EXAM_SPRINT_META = {
  notePacks: {
    "ma-exam-multivar": {
      code: "快车道 1",
      kp: "多元极限 · 连续 · 偏导 · 可微 · 方向导数",
      title: "考场速杀笔记：多元极限、可微与方向导数",
      guideIntro: "下册期中期末的必考判断与计算：极限存不存在、偏导与可微的关系、方向导数的最大值，一套真卷至少露面一次。",
      keyNotes: [
        "二重极限不存在的最快判法：沿两条不同路径（如 y = kx 与 y = kx^{2}）算出不同结果即可判不存在；沿直线全为 0 也不能说明极限存在，还要试抛物线 y = kx^{2}！",
        "关系链：可微 ⇒ 连续且两个偏导数存在；偏导数存在且连续 ⇒ 可微；偏导数存在 ⇏ 连续。分段点可微性用定义验证 Δz − (AΔx + BΔy) = o(ρ)。",
        "方向导数 frac(∂f, ∂l) = f_{x} cos α + f_{y} cos β（(cos α, cos β) 为方向单位向量）；梯度 grad f = (f_{x}, f_{y})，沿梯度方向增长最快，最大方向导数 = |grad f|。",
        "隐函数求导：F(x, y, z) = 0 确定 z(x, y) 时，frac(∂z, ∂x) = −frac(F_{x}, F_{z})，frac(∂z, ∂y) = −frac(F_{y}, F_{z})；先把点代入再解方程往往更快。"
      ]
    },
    "ma-exam-extremum": {
      code: "快车道 2",
      kp: "多元极值 · 条件极值 · 拉格朗日乘数法",
      title: "考场速杀笔记：多元极值与拉格朗日乘数法",
      guideIntro: "下册期末的压轴常客：无条件极值套 AC − B^{2} 判别，条件极值套拉格朗日乘数法，闭区域最值记得把边界也查一遍！",
      keyNotes: [
        "无条件极值四步：解 f_{x} = f_{y} = 0 得驻点 → 算 A = f_{xx}，B = f_{xy}，C = f_{yy} → AC − B^{2} > 0 有极值（A > 0 极小、A < 0 极大），AC − B^{2} < 0 无极值 → 代入求极值。",
        "拉格朗日乘数法：目标 f、约束 φ = 0 时令 L = f + λφ，解方程组 ∇f = λ∇φ 与 φ = 0；两个约束就加 μψ。解出的候选点逐个比较函数值即可。",
        "有界闭区域上的最值：内部驻点 + 边界最值（代入约束化为一元函数或再用乘数法）全部列出来比大小，最大者即最大值、最小者即最小值。",
        "高频结论：x + y = a 时 xy 最大为 frac(a^{2}, 4)；x + y + z = a 时 xyz 最大为 frac(a^{3}, 27)（对称取等）；f 可微且取极值点 ⇒ 必为驻点。"
      ]
    },
    "ma-exam-integral": {
      code: "快车道 3",
      kp: "格林公式 · 高斯公式 · 斯托克斯公式",
      title: "考场速杀笔记：三大公式与曲线曲面积分",
      guideIntro: "曲线曲面积分压轴题的破题钥匙：补线补面凑封闭、辨明定向、留意奇点挖洞，一道大题就能拉开分差。",
      keyNotes: [
        "格林公式：∮_{L} P dx + Q dy = ∬_{D} (frac(∂Q, ∂x) − frac(∂P, ∂y)) dxdy，其中 L 为 D 的正向（逆时针）边界；L 不封闭时先补线段，用公式后再减去补线上的积分。",
        "高斯公式：∬_{Σ} P dydz + Q dzdx + R dxdy = ∭_{Ω} (frac(∂P, ∂x) + frac(∂Q, ∂y) + frac(∂R, ∂z)) dv，Σ 取外侧；曲面不封闭就补面（补面的积分常为 0，如 z = 0 上含 z 因子的项）。",
        "斯托克斯公式：∮_{Γ} P dx + Q dy + R dz = ∬_{Σ} (frac(∂R, ∂y) − frac(∂Q, ∂z)) dydz + (frac(∂P, ∂z) − frac(∂R, ∂x)) dzdx + (frac(∂Q, ∂x) − frac(∂P, ∂y)) dxdy，Γ 的方向与 Σ 的法向量成右手系。",
        "奇点挖洞：frac(x dy − y dx, x^{2} + y^{2}) 在包围原点的逆时针闭曲线上的积分为 2π，不包围原点则为 0；路径无关 ⇔ frac(∂P, ∂y) = frac(∂Q, ∂x)（单连通区域）。"
      ]
    },
    "ma-exam-series": {
      code: "快车道 4",
      kp: "级数审敛 · 幂级数求和 · 傅里叶级数",
      title: "考场速杀笔记：级数审敛、幂级数与傅里叶",
      guideIntro: "终章快车道直击级数压轴大题：审敛先看通项，幂级数先求半径、端点单独判，傅里叶间断点取左右极限平均。",
      keyNotes: [
        "正项级数审敛流程：先验一般项是否趋于 0（不趋于 0 必发散）→ 试比值/根值 ρ（ρ < 1 收敛，ρ > 1 发散，ρ = 1 失效）→ 改用 p-级数 ∑ frac(1, n^{p})（p > 1 收敛）或比较判别法。",
        "交错级数 ∑ (−1)^{n−1} u_{n}：若 u_{n} 单调递减且趋于 0，则由莱布尼茨判别法收敛；再查 ∑ u_{n} 是否收敛，收敛为绝对收敛，否则为条件收敛（如 ∑ frac((−1)^{n−1}, n)）。",
        "幂级数：收敛半径 R = frac(1, ρ)，ρ = bigop(lim, n→∞) |frac(a_{n+1}, a_{n})|；端点 x = ±R 必须单独代回原级数判敛散。求和函数靠逐项求导/积分：∑_{n=0}^{∞} x^{n} = frac(1, 1 − x)，∑_{n=1}^{∞} frac(x^{n}, n) = −ln(1 − x)，∑_{n=1}^{∞} n x^{n} = frac(x, (1 − x)^{2})（|x| < 1）。",
        "傅里叶级数收敛定理（狄利克雷）：连续点收敛于 f(x)，间断点收敛于 frac(f(x^{−}) + f(x^{+}), 2)，端点 x = ±π 收敛于 frac(f(−π^{+}) + f(π^{−}), 2)；周期为 2π 时展开式为 frac(a_{0}, 2) + ∑_{n=1}^{∞} (a_{n} cos nx + b_{n} sin nx)。"
      ]
    }
  },
  levels: [
    {
      id: "ex-1",
      title: "多元极限与连续速杀",
      type: "备考专项",
      xp: 35,
      gems: 18,
      guideTip: "二重极限不存在：换两条路径（y = kx 与 y = kx^{2}）算出不同结果就够！连续则要沿所有路径极限都等于函数值。",
      notePackId: "ma-exam-multivar"
    },
    {
      id: "ex-2",
      title: "偏导、可微与方向导数",
      type: "备考专项",
      xp: 35,
      gems: 18,
      guideTip: "方向导数 = f_{x} cos α + f_{y} cos β；最大方向导数 = 梯度模；分段点是否可微用定义验证 o(ρ)。",
      notePackId: "ma-exam-multivar"
    },
    {
      id: "ex-3",
      title: "多元极值与拉格朗日乘数法",
      type: "压轴专项",
      xp: 45,
      gems: 25,
      guideTip: "闭区域最值：内部驻点 + 边界候选点，全部代入比大小；条件极值别忘了乘数方程 ∇f = λ∇φ。",
      notePackId: "ma-exam-extremum"
    },
    {
      id: "ex-4",
      title: "格林公式与路径无关",
      type: "备考专项",
      xp: 35,
      gems: 18,
      guideTip: "闭曲线不封闭就补线，用格林公式后要减去补线上的积分；含奇点就挖小圆洞！",
      notePackId: "ma-exam-integral"
    },
    {
      id: "ex-5",
      title: "高斯公式与斯托克斯公式",
      type: "压轴专项",
      xp: 45,
      gems: 25,
      guideTip: "高斯：补面封闭取外侧；斯托克斯：法向量与曲线方向成右手系，别弄错 curl 的符号。",
      notePackId: "ma-exam-integral"
    },
    {
      id: "ex-6",
      title: "级数审敛、幂级数与傅里叶综合",
      type: "北邮合卷专项",
      xp: 45,
      gems: 25,
      isBoss: true,
      guideTip: "收敛半径求完必查端点；幂级数求和用逐项求导；傅里叶间断点取左右极限平均！",
      notePackId: "ma-exam-series"
    }
  ]
};

window.MATHAN_QUESTIONS = window.MATHAN_QUESTIONS || {};

Object.assign(window.MATHAN_QUESTIONS, {
  "ex-1": [
    {
      id: "ex-1-1",
      type: "numeric",
      tag: "真卷高频 · 二元极限",
      prompt: "求二元极限 bigop(lim, (x,y)→(0,0)) frac(1 − cos(x^{2} + y^{2}), (x^{2} + y^{2})^{2}) 的值。",
      placeholder: "输入整数或最简分数",
      answer: "1/2",
      hint: "令 u = x^{2} + y^{2} → 0，分子用等价无穷小 1 − cos u ~ frac(u^{2}, 2)。",
      explanation: "令 u = x^{2} + y^{2} → 0，则 1 − cos u ~ frac(u^{2}, 2)，原式 = bigop(lim, u→0) frac(frac(u^{2}, 2), u^{2}) = frac(1, 2)。"
    },
    {
      id: "ex-1-2",
      type: "choice",
      tag: "真卷高频 · 路径陷阱",
      prompt: "求二元极限 bigop(lim, (x,y)→(0,0)) frac(x^{2}y, x^{4} + y^{2})（ ）。",
      options: ["0", "不存在", "frac(1, 2)", "1"],
      answer: 1,
      hint: "沿直线 y = kx 都趋于 0 还不够！再试抛物线 y = kx^{2}，看结果是否随 k 变化。",
      explanation: "沿直线 y = kx：frac(kx^{3}, x^{4} + k^{2}x^{2}) = frac(kx, x^{2} + k^{2}) → 0；但沿抛物线 y = kx^{2}（k ≠ 0）：frac(kx^{4}, x^{4} + k^{2}x^{4}) = frac(k, 1 + k^{2})，随 k 变化（k = 1 时为 frac(1, 2)，k = 2 时为 frac(2, 5)）。不同路径极限不同，故二重极限不存在，选第二项。"
    },
    {
      id: "ex-1-3",
      type: "truefalse",
      tag: "真卷高频 · 连续性判断",
      prompt: "判断：函数 f(x, y) = cases(frac(xy, x^{2} + y^{2}) ¦ (x, y) ≠ (0, 0); 0 ¦ (x, y) = (0, 0)) 在 (0, 0) 处连续。",
      answer: false,
      hint: "沿直线 y = x 趋于 (0, 0)，看极限是否等于函数值 f(0, 0) = 0。",
      explanation: "错误。沿 y = x 时 f(x, x) = frac(x^{2}, 2x^{2}) = frac(1, 2)，故 bigop(lim, (x,y)→(0,0)) f(x, y) 不存在（更不等于 f(0, 0) = 0），所以 f 在 (0, 0) 处不连续。"
    },
    {
      id: "ex-1-4",
      type: "numeric",
      tag: "真卷高频 · 有理化极限",
      prompt: "求二元极限 bigop(lim, (x,y)→(0,0)) frac(sqrt(xy + 4) − 2, xy) 的值。",
      placeholder: "输入最简分数",
      answer: "1/4",
      hint: "令 u = xy → 0，分子有理化：分子分母同乘 sqrt(u + 4) + 2。",
      explanation: "令 u = xy → 0，则 frac(sqrt(u + 4) − 2, u) = frac((u + 4) − 4, u(sqrt(u + 4) + 2)) = frac(1, sqrt(u + 4) + 2) → frac(1, 4)。"
    }
  ],

  "ex-2": [
    {
      id: "ex-2-1",
      type: "numeric",
      tag: "真卷高频 · 方向导数",
      prompt: "设 f(x, y) = x^{2} + 3xy − y^{2}，求 f 在点 (1, 2) 处沿单位方向 l = (frac(3, 5), frac(4, 5)) 的方向导数 frac(∂f, ∂l)。",
      placeholder: "输入整数",
      answer: "4",
      hint: "先算 f_{x} = 2x + 3y 与 f_{y} = 3x − 2y 在 (1, 2) 处的值，再与方向余弦 (frac(3, 5), frac(4, 5)) 作点积。",
      explanation: "f_{x}(1, 2) = 2 + 6 = 8，f_{y}(1, 2) = 3 − 4 = −1，故 frac(∂f, ∂l) = 8 × frac(3, 5) + (−1) × frac(4, 5) = frac(24 − 4, 5) = 4。"
    },
    {
      id: "ex-2-2",
      type: "choice",
      tag: "真卷高频 · 最大方向导数",
      prompt: "设 f(x, y) = x^{2} + y^{2}，则 f 在点 (1, 2) 处方向导数的最大值以及取得最大值时的单位方向分别为（ ）。",
      options: [
        "2sqrt(5)，方向 (frac(1, sqrt(5)), frac(2, sqrt(5)))",
        "sqrt(5)，方向 (frac(1, sqrt(5)), frac(2, sqrt(5)))",
        "2sqrt(5)，方向 (frac(2, sqrt(5)), frac(1, sqrt(5)))",
        "4，方向 (0, 1)"
      ],
      answer: 0,
      hint: "方向导数最大值 = |grad f|，取最大值的单位方向 = frac(grad f, |grad f|)。",
      explanation: "grad f(1, 2) = (2x, 2y)|_{(1,2)} = (2, 4)，|grad f| = sqrt(2^{2} + 4^{2}) = sqrt(20) = 2sqrt(5)。最大方向导数沿梯度方向取得，单位方向为 frac((2, 4), 2sqrt(5)) = (frac(1, sqrt(5)), frac(2, sqrt(5)))，选第一项。"
    },
    {
      id: "ex-2-3",
      type: "choice",
      tag: "真卷高频 · 可微关系",
      prompt: "关于二元函数的可微、连续与偏导数存在之间的关系，下列说法正确的是（ ）。",
      options: [
        "可微 ⇒ 连续，且两个偏导数都存在",
        "两个偏导数都存在 ⇒ 可微",
        "连续 ⇒ 两个偏导数都存在",
        "两个偏导数都存在 ⇒ 连续"
      ],
      answer: 0,
      hint: "回顾关系链：偏导数存在且连续 ⇒ 可微 ⇒ 连续且偏导存在；反方向都有反例。",
      explanation: "可微 ⇒ 连续且两个偏导数存在，第一项正确。其余均错：f(x, y) = frac(xy, x^{2} + y^{2})（补 f(0, 0) = 0）在原点偏导数存在但不连续、不可微；f(x, y) = |x| + |y| 在原点连续但偏导数不存在。选第一项。"
    },
    {
      id: "ex-2-4",
      type: "pair_match",
      tag: "真卷高频 · 原点性态配对",
      prompt: "将左侧函数与右侧它在 (0, 0) 处的性态配对：",
      pairs: [
        { left: "f(x, y) = |x| + |y|", right: "连续，但两个偏导数都不存在" },
        { left: "f(x, y) = sqrt(|xy|)", right: "连续，且两个偏导数都存在（都等于 0）" },
        { left: "f(x, y) = frac(xy, x^{2} + y^{2})（(x, y) ≠ (0, 0)），f(0, 0) = 0", right: "两个偏导数都存在（都等于 0），但不连续" },
        { left: "f(x, y) = x^{2} + y^{2}", right: "可微，且沿任何单位方向的方向导数都等于 0" }
      ],
      hint: "偏导数是否存在要用定义算；frac(xy, x^{2} + y^{2}) 沿 y = x 的极限为 frac(1, 2)；可微函数的梯度为零时所有方向导数都为 0。",
      explanation: "|x| + |y| 连续，但沿 x 轴为 |x|，在 0 处不可导，两个偏导数都不存在；sqrt(|xy|) 在原点 f_{x} = f_{y} = 0，且 |sqrt(|xy|)| ≤ frac(|x| + |y|, 2) → 0，连续；frac(xy, x^{2} + y^{2}) 补 0 后偏导数都为 0，但沿 y = x 极限为 frac(1, 2)，不连续；x^{2} + y^{2} 在原点 grad = (0, 0)，方向导数 = 2x cos α + 2y sin β|_{(0,0)} = 0。"
    }
  ],

  "ex-3": [
    {
      id: "ex-3-1",
      type: "numeric",
      tag: "真卷高频 · 条件极值",
      prompt: "求函数 f(x, y) = xy 在约束条件 x + 2y = 6 下的最大值。",
      placeholder: "输入最简分数",
      answer: "9/2",
      hint: "令 L = xy + λ(x + 2y − 6)，由 L_{x} = 0、L_{y} = 0 得 y = λ，x = 2λ，即 x = 2y，再代回约束。",
      explanation: "令 L = xy + λ(x + 2y − 6)，则 L_{x} = y + λ = 0，L_{y} = x + 2λ = 0，得 x = 2y。代入 x + 2y = 6 得 y = frac(3, 2)，x = 3，最大值为 f(3, frac(3, 2)) = frac(9, 2)。"
    },
    {
      id: "ex-3-2",
      type: "choice",
      tag: "真卷高频 · 极值判别",
      prompt: "设点 (x_{0}, y_{0}) 是 f(x, y) 的驻点，且在该点处 A = f_{xx}，B = f_{xy}，C = f_{yy} 满足 AC − B^{2} < 0，则该点（ ）。",
      options: ["不是极值点", "是极小值点", "是极大值点", "是否为极值点无法判断"],
      answer: 0,
      hint: "AC − B^{2} > 0 才有极值（再看 A 的正负），AC − B^{2} < 0 时一定不是极值点。",
      explanation: "由二阶充分条件：AC − B^{2} > 0 时是极值点（A > 0 极小、A < 0 极大）；AC − B^{2} < 0 时不是极值点；AC − B^{2} = 0 时需另行判断。本题 AC − B^{2} < 0，故不是极值点，选第一项。"
    },
    {
      id: "ex-3-3",
      type: "numeric",
      tag: "真卷高频 · 闭区域最值",
      prompt: "求函数 f(x, y) = xy 在闭区域 D = {(x, y) | x ≥ 0，y ≥ 0，x + y ≤ 2} 上的最大值。",
      placeholder: "输入整数",
      answer: "1",
      hint: "内部驻点值为 0；边界 x + y = 2 上化为 xy = x(2 − x)，是一元二次函数求最大值。",
      explanation: "内部驻点 (0, 0) 在边界上，f(0, 0) = 0；边界 x = 0 或 y = 0 上 f = 0；边界 x + y = 2 上 f = x(2 − x) = −(x − 1)^{2} + 1，最大值为 1（在 (1, 1) 处取得）。比较知最大值为 1。"
    },
    {
      id: "ex-3-4",
      type: "truefalse",
      tag: "真卷高频 · 极值必要条件",
      prompt: "判断：若点 (x_{0}, y_{0}) 是二元函数 f(x, y) 的极值点，且 f 在该点处可微，则必有 f_{x}(x_{0}, y_{0}) = f_{y}(x_{0}, y_{0}) = 0。",
      answer: true,
      hint: "固定 y = y_{0}，f(x, y_{0}) 作为一元函数在 x_{0} 处取极值，由费马引理其导数为 0。",
      explanation: "正确。固定 y = y_{0} 后，一元函数 g(x) = f(x, y_{0}) 在 x_{0} 处取得极值，由费马引理 g′(x_{0}) = f_{x}(x_{0}, y_{0}) = 0；同理 f_{y}(x_{0}, y_{0}) = 0。即：可微函数的极值点必为驻点。"
    }
  ],

  "ex-4": [
    {
      id: "ex-4-1",
      type: "numeric",
      tag: "真卷高频 · 格林公式",
      prompt: "设 L 为正方形区域 0 ≤ x ≤ 1，0 ≤ y ≤ 1 的边界，取逆时针方向，求曲线积分 ∮_{L} (x + y)^{2} dx − (x^{2} + y^{2}) dy 的值。",
      placeholder: "输入整数",
      answer: "-3",
      hint: "P = (x + y)^{2}，Q = −(x^{2} + y^{2})，先算 frac(∂Q, ∂x) − frac(∂P, ∂y) = −4x − 2y，再在正方形上作二重积分。",
      explanation: "P = (x + y)^{2}，Q = −(x^{2} + y^{2})，frac(∂Q, ∂x) − frac(∂P, ∂y) = −2x − 2(x + y) = −4x − 2y。由格林公式，原积分 = ∬_{D} (−4x − 2y) dxdy = −4 × frac(1, 2) × 1 − 2 × 1 × frac(1, 2) = −2 − 1 = −3。"
    },
    {
      id: "ex-4-2",
      type: "choice",
      tag: "真卷高频 · 路径无关条件",
      prompt: "设 D 为单连通区域，P(x, y)、Q(x, y) 在 D 内具有连续的一阶偏导数，则曲线积分 ∫_{C} P dx + Q dy 在 D 内与路径无关的充要条件是（ ）。",
      options: [
        "frac(∂P, ∂y) = frac(∂Q, ∂x) 在 D 内恒成立",
        "frac(∂P, ∂x) = frac(∂Q, ∂y) 在 D 内恒成立",
        "frac(∂P, ∂y) = −frac(∂Q, ∂x) 在 D 内恒成立",
        "P = Q 在 D 内恒成立"
      ],
      answer: 0,
      hint: "与路径无关 ⇔ P dx + Q dy 是某函数的全微分 ⇔ 交叉偏导数相等：P 对 y 的偏导等于 Q 对 x 的偏导。",
      explanation: "在单连通区域且 P、Q 有连续一阶偏导的前提下，∫_{C} P dx + Q dy 与路径无关 ⇔ P dx + Q dy 为全微分 ⇔ frac(∂P, ∂y) = frac(∂Q, ∂x) 恒成立（也等价于沿任意闭曲线积分为 0）。注意交叉对应：是 P 对 y、Q 对 x，选第一项。"
    },
    {
      id: "ex-4-3",
      type: "numeric",
      tag: "真卷高频 · 求原函数算积分",
      prompt: "设 C 为从点 (1, 0) 到点 (2, 1) 的任意光滑曲线，验证积分与路径无关后，求 ∫_{C} 2xy dx + (x^{2} + 2y) dy 的值。",
      placeholder: "输入整数",
      answer: "5",
      hint: "P = 2xy，Q = x^{2} + 2y，frac(∂P, ∂y) = 2x = frac(∂Q, ∂x)，原函数为 u = x^{2}y + y^{2}，用 u(终点) − u(起点)。",
      explanation: "P = 2xy，Q = x^{2} + 2y，frac(∂P, ∂y) = 2x = frac(∂Q, ∂x)，积分与路径无关，且 u(x, y) = x^{2}y + y^{2} 满足 du = P dx + Q dy。故原积分 = u(2, 1) − u(1, 0) = (4 + 1) − 0 = 5。"
    },
    {
      id: "ex-4-4",
      type: "pair_match",
      tag: "真卷高频 · 格林公式配对",
      prompt: "将左侧的曲线积分情境与右侧对应的结果或理由配对：",
      pairs: [
        { left: "∮_{L} (x dy − y dx)，L 为圆周 x^{2} + y^{2} = a^{2} 取逆时针", right: "2πa^{2}（frac(∂Q, ∂x) − frac(∂P, ∂y) = 2，等于 2 倍圆域面积）" },
        { left: "∮_{L} frac(x dy − y dx, x^{2} + y^{2})，L 为不包围原点的逆时针闭曲线", right: "0（闭曲线内无奇点，且 frac(∂Q, ∂x) = frac(∂P, ∂y)）" },
        { left: "∮_{L} frac(x dy − y dx, x^{2} + y^{2})，L 为逆时针单位圆 x^{2} + y^{2} = 1", right: "2π（直接参数化代入，或挖去原点小圆后用格林公式）" },
        { left: "∫_{C} P dx + Q dy 在单连通区域内与路径无关，从 A 到 B", right: "等于 u(B) − u(A)，其中 du = P dx + Q dy" }
      ],
      hint: "前三个都用 P = −y、Q = x 或 P = frac(−y, x^{2} + y^{2})、Q = frac(x, x^{2} + y^{2}) 检查 frac(∂Q, ∂x) − frac(∂P, ∂y)；注意奇点是否在曲线内部。",
      explanation: "① P = −y，Q = x 时 frac(∂Q, ∂x) − frac(∂P, ∂y) = 2，积分 = 2 × πa^{2} = 2πa^{2}；② 当曲线不包围原点时 P、Q 在内部处处有连续偏导且 frac(∂Q, ∂x) = frac(∂P, ∂y) = frac(y^{2} − x^{2}, (x^{2} + y^{2})^{2})，积分为 0；③ 单位圆上参数化后 x dy − y dx = dθ，积分 = bigop(∫, 0, 2π) dθ = 2π；④ 路径无关时积分等于原函数增量 u(B) − u(A)。"
    }
  ],

  "ex-5": [
    {
      id: "ex-5-1",
      type: "numeric",
      tag: "真卷高频 · 高斯公式",
      prompt: "设 Σ 为正方体 0 ≤ x ≤ 1，0 ≤ y ≤ 1，0 ≤ z ≤ 1 的整个外表面，取外侧，求曲面积分 ∬_{Σ} x dydz + y dzdx + z dxdy 的值。",
      placeholder: "输入整数",
      answer: "3",
      hint: "P = x，Q = y，R = z，frac(∂P, ∂x) + frac(∂Q, ∂y) + frac(∂R, ∂z) = 3，用高斯公式化为体积分。",
      explanation: "由高斯公式，原积分 = ∭_{Ω} (1 + 1 + 1) dv = 3 × 1 = 3。"
    },
    {
      id: "ex-5-2",
      type: "choice",
      tag: "真卷高频 · 补面用高斯",
      prompt: "设 Σ 为上半球面 z = sqrt(1 − x^{2} − y^{2}) 的上侧，则曲面积分 ∬_{Σ} z dxdy = （ ）。",
      options: ["frac(2π, 3)", "frac(π, 3)", "2π", "0"],
      answer: 0,
      hint: "补上底面 Σ_{1}：z = 0（x^{2} + y^{2} ≤ 1）取下侧，与 Σ 围成上半球体取外侧；用高斯公式后再减去 Σ_{1} 上的积分（它为 0）。",
      explanation: "补底面 Σ_{1}：z = 0，x^{2} + y^{2} ≤ 1，取下侧，则 Σ + Σ_{1} 为上半球体 Ω 的外侧。由高斯公式 ∬_{Σ} z dxdy + ∬_{Σ_{1}} z dxdy = ∭_{Ω} 1 dv = frac(1, 2) × frac(4π, 3) = frac(2π, 3)。在 Σ_{1} 上 z = 0，积分为 0，故 ∬_{Σ} z dxdy = frac(2π, 3)，选第一项。"
    },
    {
      id: "ex-5-3",
      type: "choice",
      tag: "真卷高频 · 斯托克斯公式",
      prompt: "设 Γ 为平面 x + y + z = 1 与三个坐标面围成的三角形的边界，从 z 轴正向看去 Γ 取逆时针方向，则 ∮_{Γ} z dx + x dy + y dz = （ ）。",
      options: ["frac(3, 2)", "frac(1, 2)", "3", "frac(3, 4)"],
      answer: 0,
      hint: "P = z，Q = x，R = y，则旋度 (frac(∂R, ∂y) − frac(∂Q, ∂z), frac(∂P, ∂z) − frac(∂R, ∂x), frac(∂Q, ∂x) − frac(∂P, ∂y)) = (1, 1, 1)；取平面 Σ：z = 1 − x − y 上侧，法向量面积元为 (1, 1, 1) dxdy。",
      explanation: "由斯托克斯公式，原积分 = ∬_{Σ} (1, 1, 1)·n dS。取 Σ 为平面 z = 1 − x − y 被 Γ 围住的三角形部分上侧，n dS = (−z_{x}, −z_{y}, 1) dxdy = (1, 1, 1) dxdy，故被积函数为 1 + 1 + 1 = 3，积分 = 3 × (三角形投影面积 frac(1, 2)) = frac(3, 2)，选第一项。"
    },
    {
      id: "ex-5-4",
      type: "pair_match",
      tag: "真卷高频 · 三大公式配对",
      prompt: "将左侧的公式或情境与右侧的内容配对：",
      pairs: [
        { left: "格林公式 ∮_{L} P dx + Q dy（L 为 D 的正向边界）", right: "= ∬_{D} (frac(∂Q, ∂x) − frac(∂P, ∂y)) dxdy" },
        { left: "高斯公式 ∬_{Σ} P dydz + Q dzdx + R dxdy（Σ 取外侧）", right: "= ∭_{Ω} (frac(∂P, ∂x) + frac(∂Q, ∂y) + frac(∂R, ∂z)) dv" },
        { left: "斯托克斯公式 ∮_{Γ} P dx + Q dy + R dz", right: "= ∬_{Σ} (frac(∂R, ∂y) − frac(∂Q, ∂z)) dydz + (frac(∂P, ∂z) − frac(∂R, ∂x)) dzdx + (frac(∂Q, ∂x) − frac(∂P, ∂y)) dxdy" },
        { left: "格林公式中 L 取顺时针方向", right: "积分值 = −∬_{D} (frac(∂Q, ∂x) − frac(∂P, ∂y)) dxdy（与逆时针时互为相反数）" }
      ],
      hint: "格林：PB 对 y、Q 对 x，一负一正；高斯：P 对 x、Q 对 y、R 对 z 相加；斯托克斯：旋度三分量对应 dydz、dzdx、dxdy；格林公式只对逆时针（正向）成立。",
      explanation: "格林公式：∮_{L} P dx + Q dy = ∬_{D} (Q_{x} − P_{y}) dxdy（L 逆时针）；高斯公式：∬_{Σ} P dydz + Q dzdx + R dxdy = ∭_{Ω} (P_{x} + Q_{y} + R_{z}) dv（Σ 外侧）；斯托克斯公式：∮_{Γ} P dx + Q dy + R dz = ∬_{Σ} (R_{y} − Q_{z})dydz + (P_{z} − R_{x})dzdx + (Q_{x} − P_{y})dxdy（Γ 与 Σ 法向量成右手系）；L 取顺时针时差一个负号。"
    }
  ],

  "ex-6": [
    {
      id: "ex-6-1",
      type: "choice",
      tag: "真卷高频 · 幂级数收敛域",
      prompt: "幂级数 ∑_{n=1}^{∞} frac(x^{n}, n) 的收敛域是（ ）。",
      options: ["[−1, 1)", "(−1, 1)", "[−1, 1]", "(−1, 1]"],
      answer: 0,
      hint: "先求收敛半径 R = 1；再把 x = 1 与 x = −1 分别代回原级数判断：一个调和级数发散，一个交错级数收敛。",
      explanation: "a_{n} = frac(1, n)，ρ = bigop(lim, n→∞) frac(a_{n+1}, a_{n}) = 1，故 R = 1，开区间 (−1, 1) 内收敛。x = 1 时为 ∑ frac(1, n) 发散；x = −1 时为 ∑ frac((−1)^{n}, n) 收敛。故收敛域为 [−1, 1)，选第一项。"
    },
    {
      id: "ex-6-2",
      type: "choice",
      tag: "真卷高频 · 交错级数敛散性",
      prompt: "级数 ∑_{n=1}^{∞} frac((−1)^{n−1}, n) 的敛散性为（ ）。",
      options: ["绝对收敛", "条件收敛", "发散", "无法判断"],
      answer: 1,
      hint: "u_{n} = frac(1, n) 单调递减且趋于 0，满足莱布尼茨条件；但它取绝对值后是调和级数。",
      explanation: "通项取绝对值后 ∑ frac(1, n) 为调和级数，发散；而 ∑ (−1)^{n−1} frac(1, n) 中 u_{n} = frac(1, n) 单调递减且趋于 0，由莱布尼茨判别法收敛。收敛但不绝对收敛，故为条件收敛，选第二项。"
    },
    {
      id: "ex-6-3",
      type: "numeric",
      tag: "真卷高频 · 幂级数求和函数",
      prompt: "已知幂级数 ∑_{n=1}^{∞} n x^{n} 在 |x| < 1 内的和函数为 S(x) = frac(x, (1 − x)^{2})，求 S(frac(1, 2)) 的值。",
      placeholder: "输入整数",
      answer: "2",
      hint: "把 x = frac(1, 2) 代入 frac(x, (1 − x)^{2})：分母 (1 − frac(1, 2))^{2} = frac(1, 4)。",
      explanation: "S(frac(1, 2)) = frac(frac(1, 2), (1 − frac(1, 2))^{2}) = frac(frac(1, 2), frac(1, 4)) = 2。也可逐项验证：∑_{n=1}^{∞} n·frac(1, 2^{n}) = frac(frac(1, 2), (1 − frac(1, 2))^{2}) = 2。"
    },
    {
      id: "ex-6-4",
      type: "choice",
      tag: "真卷高频 · 傅里叶间断点",
      prompt: "设 f(x) = cases(1 ¦ 0 < x < π; −1 ¦ −π < x < 0)，将 f 展开成以 2π 为周期的傅里叶级数，则该级数在 x = 0 处收敛于（ ）。",
      options: ["0", "1", "−1", "frac(1, 2)"],
      answer: 0,
      hint: "x = 0 是跳跃间断点，由狄利克雷收敛定理，傅里叶级数收敛于左右极限的平均 frac(f(0^{−}) + f(0^{+}), 2)。",
      explanation: "f(0^{−}) = −1，f(0^{+}) = 1，由收敛定理，傅里叶级数在 x = 0 处收敛于 frac(f(0^{−}) + f(0^{+}), 2) = frac(−1 + 1, 2) = 0，选第一项。"
    }
  ]
});
