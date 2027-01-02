// 矩阵之下 · 题型级细分知识点图鉴与《大邮数学集 1.5.0》全考纲映射（10 大板块 · 64 个细分题型知识点 · 4 大课程分类）
// 用于：1) 简化/细化双模式大邮收集成就墙（天梯 + 整卷双渠道点亮） 2) 精心编排的大肥鱼提示（考纲定位 + 常见考法 + 核心公式 + 避坑）
window.LINALG_KP_CATALOG = (function () {
  // 《大邮数学集 1.5.0》官方 4 大课程分类
  const COURSE_TRACKS = [
    { id: "xd",  name: "全校公共 · 线代期末", shortName: "线代期末", category: "线代期末", icon: "📘", color: "#2563EB", papers: 21, range: "#98–#118 (2008–2026)" },
    { id: "gd1", name: "未来学院 · 高代上期中", shortName: "高代上期中", category: "高代上期中", icon: "📐", color: "#0D9488", papers: 1,  range: "#119 (24–25 秋)" },
    { id: "gd2", name: "未来学院 · 高代下期末", shortName: "高代下期末", category: "高代下期末", icon: "🌌", color: "#7C3AED", papers: 2,  range: "#120–#121 (22–24 春)" },
    { id: "jzl", name: "研究生院 · 矩阵论期末", shortName: "矩阵论期末", category: "矩阵论期末", icon: "🔬", color: "#DB2777", papers: 2,  range: "#187–#188 (矩阵分析)" }
  ];

  const GROUPS = [
    { id: "det",  name: "一、行列式计算与速杀题型", icon: "⚡", color: "#E11D48", summary: "基本性质、行和/范德蒙、三对角递推、按列拆分、代数余子式、含参方程" },
    { id: "mat",  name: "二、矩阵运算、初等变换与伴随方程", icon: "🧊", color: "#9333EA", summary: "乘法非交换、初等矩阵、逆与分块逆、伴随公式与秩三段论、矩阵方程、秩 1 阵" },
    { id: "vec",  name: "三、向量组、秩、基与过渡矩阵", icon: "🧭", color: "#16A34A", summary: "内积正交、张成与替换定理、线性相关含参、极大无关组、三秩等价、换基公式" },
    { id: "sys",  name: "四、线性方程组与含参讨论", icon: "⚖️", color: "#EA580C", summary: "齐次基础解系、非齐次通解结构、含参分类讨论、公共解/同解、克莱姆与伴随联动" },
    { id: "map",  name: "五、线性空间、子空间与线性变换", icon: "🔬", color: "#0D9488", summary: "核像与秩-零化度、投影幂等阵、矩阵/多项式子空间、和与交维数、Eᵢⱼ 矩阵表示、直和" },
    { id: "eig",  name: "六、特征值、对角化与 Jordan 标准形", icon: "🌟", color: "#2563EB", summary: "迹与行列式速算、相似对角化、对称阵正交对角化、逆向反求、Cayley-Hamilton、Jordan 形" },
    { id: "quad", name: "七、内积空间、正交化、最小二乘与二次型", icon: "⛰️", color: "#D97706", summary: "施密特正交化、Gram 度量矩阵、Hermite/酉阵/Householder、最小二乘、标准形、合同与正定" },
    { id: "geo",  name: "八、空间解析几何（北邮合卷专项）", icon: "📐", color: "#0284C7", summary: "平面与直线方程、点线面夹角距离、异面直线公垂线、坐标面投影、旋转与二次曲面" },
    { id: "fn",   name: "九、矩阵函数、微分方程与算子代数（高代/矩阵论）", icon: "🌊", color: "#7C3AED", summary: "矩阵指数 eᴬ/eᵗᴬ 与 sinA、一阶线性微分方程组 x'=Ax+b(t)、交换子 TS-ST 证明" },
    { id: "eng",  name: "十、范数、SVD、对偶与矩阵分解（矩阵论/AI）", icon: "🚀", color: "#6366F1", summary: "1/2/∞-范数与特征值界、条件数 κ(A)、奇异值分解 SVD、对偶泛函、LU/QR/满秩分解与广义逆" }
  ];

  // inBook: true 表示《大邮数学集 1.5.0》北邮全校公共线代期末（21套）直接覆盖
  // archetype: 细分到具体题型层面的考法描述
  const ITEMS = [
    // ==================== 一、行列式计算与速杀题型（5 项） ====================
    {
      id: "kp-det-basic",
      group: "det",
      name: "行列式基本性质、数乘 |kA| 与几何意义",
      archetype: "选择/填空 · 矩阵数乘/乘积/转置行列式速算",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "21/21 套",
      levelId: "3-2",
      formula: "|kA| = kⁿ|A|；|AB| = |A||B|；|Aᵀ| = |A|；交换两行(列)变号",
      pitfall: "提公因子时每一行都要提一个 k，n 阶方阵千万别漏掉 n 次方！"
    },
    {
      id: "kp-det-special",
      group: "det",
      name: "行和相等 / 循环 / 箭形 / 范德蒙行列式",
      archetype: "选择/填空/计算 · 特殊结构高阶行列式速杀",
      inBook: true,
      bookTag: "大邮期末高频",
      bookFreq: "18/21 套",
      levelId: "ex-1",
      formula: "行和相等 ⇒ 各列全加到第 1 列提公因式；[[a,b,b;b,a,b;b,b,a]] = (a+(n-1)b)(a-b)ⁿ⁻¹",
      pitfall: "箭形/爪形行列式用第一行(列)消掉边上的非零元变成三角阵，切忌硬展开！"
    },
    {
      id: "kp-det-split",
      group: "det",
      name: "行列式按列拆分与分块三角行列式",
      archetype: "选择/填空 · |A+B| 拆分计算与拉普拉斯分块",
      inBook: true,
      bookTag: "大邮期末高频",
      bookFreq: "16/21 套",
      levelId: "3-3",
      formula: "|α+γ, β₂,…,βₙ| = |α, β₂,…| + |γ, β₂,…|；分块上/下三角 = 对角块行列式之积",
      pitfall: "算 |A + B| 绝对不能写成 |A| + |B|！公共列相加会产生 2 倍系数，必须先逐列提出 2 再拆。"
    },
    {
      id: "kp-det-cofactor",
      group: "det",
      name: "余子式 Mᵢⱼ 与代数余子式 Aᵢⱼ 线性组合求和",
      archetype: "选择/填空 · 替换某行(列)构造新行列式求 ΣcⱼAᵢⱼ",
      inBook: true,
      bookTag: "大邮期末常考",
      bookFreq: "9/21 套",
      levelId: "3-2",
      formula: "ΣcⱼAᵢⱼ = 把原行列式第 i 行替换为 (c₁, c₂, …, cₙ) 后的新行列式；Aᵢⱼ = (-1)ⁱ⁺ʲMᵢⱼ",
      pitfall: "题目若给的是余子式 Mᵢⱼ 而非代数余子式 Aᵢⱼ，一定要先补上 (-1)ⁱ⁺ʲ 符号！"
    },
    {
      id: "kp-det-poly",
      group: "det",
      name: "含参多项式行列式方程 f(x) = 0 求根",
      archetype: "计算大题 · 初等行/列变换提线性公因式解方程",
      inBook: true,
      bookTag: "大邮期末常考",
      bookFreq: "#98 第二题等",
      levelId: "ex-1",
      formula: "先做行/列相减消去 x 制造大量 0，再按含 0 最多的行/列展开直接因式分解",
      pitfall: "不要把 4 阶含 x 行列式直接展开成四次多项式，先消元凑出 (x-a) 公因式！"
    },

    // ==================== 二、矩阵运算、初等变换与伴随方程（8 项） ====================
    {
      id: "kp-mat-mul",
      group: "mat",
      name: "矩阵乘法非交换性与变换复合顺序",
      archetype: "选择/判断 · AB≠BA 反例与 (AB)ᵀ = BᵀAᵀ",
      inBook: true,
      bookTag: "大邮期末常考",
      bookFreq: "15/21 套",
      levelId: "3-1",
      formula: "ABv = 先作用 B 再作用 A；通常 AB ≠ BA；(AB)ᵀ = BᵀAᵀ",
      pitfall: "(A+B)² = A² + AB + BA + B²，不能直接写成 A² + 2AB + B²，除非已知 AB = BA！"
    },
    {
      id: "kp-mat-elem",
      group: "mat",
      name: "初等矩阵与初等变换（左行右列规律）",
      archetype: "选择/填空 · 初等矩阵乘积 P₁AP₂ 与求逆转置",
      inBook: true,
      bookTag: "大邮期末常考",
      bookFreq: "12/21 套",
      levelId: "4-1",
      formula: "左乘初等阵 = 行变换，右乘初等阵 = 列变换；E(i,j)⁻¹=E(i,j)，E(i,j(k))⁻¹=E(i,j(-k))",
      pitfall: "连续初等变换写成矩阵乘积时，先做的行变换写在最靠近 A 的内侧！"
    },
    {
      id: "kp-mat-inv",
      group: "mat",
      name: "逆矩阵计算、分块求逆与可逆六等价",
      archetype: "选择/计算 · 二三阶求逆、[A|E] 初等行变换、分块逆",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "21/21 套",
      levelId: "4-1",
      formula: "A 可逆 ⇔ |A|≠0 ⇔ r(A)=n ⇔ Ax=0 仅零解；diag(A,B)⁻¹ = diag(A⁻¹,B⁻¹)",
      pitfall: "副对角分块阵 [[O,A; B,O]]⁻¹ = [[O,B⁻¹; A⁻¹,O]]，注意 A⁻¹ 和 B⁻¹ 的位置互换！"
    },
    {
      id: "kp-mat-adj-det",
      group: "mat",
      name: "伴随矩阵 A* 行列式公式与分块伴随",
      archetype: "选择/填空 · |A*|、|(A*)*|、|kA*| 与 diag(A,B)*",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "20/21 套",
      levelId: "ex-2",
      formula: "AA* = |A|E；|A*| = |A|ⁿ⁻¹；|(A*)*| = |A|^(n-1)²；diag(A,B)* = diag(|B|A*, |A|B*)",
      pitfall: "分块对角阵求伴随，每块前面要交叉乘上「另一块」的行列式！"
    },
    {
      id: "kp-mat-adj-rank",
      group: "mat",
      name: "伴随矩阵的秩 r(A*) 三段论",
      archetype: "选择/填空 · 由 r(A) 直接秒判 r(A*)",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "18/21 套",
      levelId: "ex-2",
      formula: "r(A)=n ⇒ r(A*)=n；r(A)=n-1 ⇒ r(A*)=1；r(A)≤n-2 ⇒ r(A*)=0",
      pitfall: "看到 3 阶阵 r(A)=2 立刻反应 r(A*)=1，不需要把 9 个代数余子式全算出来！"
    },
    {
      id: "kp-mat-eq",
      group: "mat",
      name: "矩阵方程 AX=B 求解与配凑单位阵证可逆",
      archetype: "选择/证明/计算大题 · 抽象方阵因式分解求逆与解 X",
      inBook: true,
      bookTag: "大邮期末高频",
      bookFreq: "16/21 套",
      levelId: "ex-3",
      formula: "A+B=AB ⇒ (A-E)(B-E)=E；多项式方程强行凑 (A+kE)(…)=cE；AX=B ⇒ [A|B]→[E|X]",
      pitfall: "常数项必须补单位阵 E（如 A²-A-5E），解 XA=B 时要转置或用列变换，别左右乘反了！"
    },
    {
      id: "kp-mat-rank1",
      group: "mat",
      name: "秩 1 矩阵 αβᵀ 高次幂、迹与特征值",
      archetype: "选择/填空 · 求 Aⁿ、tr(Aⁿ) 与 E-kuuᵀ 型特征值",
      inBook: true,
      bookTag: "大邮期末高频",
      bookFreq: "14/21 套",
      levelId: "ex-4",
      formula: "A = αβᵀ ⇒ tr(A) = βᵀα，Aⁿ = (βᵀα)ⁿ⁻¹·A；特征值为 βᵀα 和 n-1 个 0",
      pitfall: "注意区分列×行（αβᵀ 是 n×n 矩阵）和行×列（βᵀα 是标量数字）！"
    },
    {
      id: "kp-mat-rank-ineq",
      group: "mat",
      name: "矩阵秩不等式与 AB=0 秩关系",
      archetype: "选择/证明 · r(AB)≤min(r(A),r(B)) 与 r(A)+r(B)≤n",
      inBook: true,
      bookTag: "大邮期末高频",
      bookFreq: "17/21 套",
      levelId: "4-4",
      formula: "AB=0 ⇒ r(A)+r(B)≤n；r(A+B)≤r(A)+r(B)；A 是 m×n 且 m>n 时必有 |AB|=0",
      pitfall: "乘以可逆矩阵不改变秩：r(PAQ) = r(A)；r(AᵀA) = r(AAᵀ) = r(A)（实矩阵）！"
    },

    // ==================== 三、向量组、秩、基与过渡矩阵（7 项） ====================
    {
      id: "kp-vec-basic",
      group: "vec",
      name: "向量运算、内积、模长与正交垂直",
      archetype: "基础计算 · 点积 u·v = 0 判垂直与单位化",
      inBook: true,
      bookTag: "大邮期末常考",
      bookFreq: "14/21 套",
      levelId: "1-1",
      formula: "u·v = uᵀv = Σuᵢvᵢ；u ⊥ v ⇔ u·v = 0；‖u‖ = √(u·u)",
      pitfall: "零向量与任何向量都正交，但不能拿来做正交基的基向量。"
    },
    {
      id: "kp-vec-span",
      group: "vec",
      name: "线性组合、线性表示与张成空间 Span",
      archetype: "选择/大题 · 判断 β 能否由 α₁,…,αₘ 线性表示",
      inBook: true,
      bookTag: "大邮期末高频",
      bookFreq: "18/21 套",
      levelId: "1-2",
      formula: "β 可由 α₁,…,αₘ 线性表示 ⇔ r(α₁,…,αₘ) = r(α₁,…,αₘ, β)",
      pitfall: "若 β 可由 α₁,…,αₘ 表示且不能由前 m-1 个表示，则 αₘ 必可由前 m-1 个与 β 表示（替换定理）！"
    },
    {
      id: "kp-vec-indep",
      group: "vec",
      name: "向量组线性相关性判定与含参讨论",
      archetype: "选择/大题(1) · 讨论参数 a 使向量组线性相关/无关",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "21/21 套",
      levelId: "1-3",
      formula: "n 个 n 维向量线性相关 ⇔ 行列式 |α₁,…,αₙ| = 0；部分相关 ⇒ 整体相关；个数>维数必相关",
      pitfall: "延伸/截短定理：无关组加分量仍无关，相关组去分量仍相关（别记反！）。"
    },
    {
      id: "kp-vec-maxindep",
      group: "vec",
      name: "求极大线性无关组并线性表示其余向量",
      archetype: "计算大题(12分) · 初等行变换化行最简形写表示系数",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "19/21 套",
      levelId: "1-4",
      formula: "把列向量拼成矩阵做「初等行变换」化行最简形：主元列对应原向量构成极大无关组，非主元列数字即表示系数",
      pitfall: "初等行变换不改变列向量之间的线性关系，但极大无关组必须写「原向量」而不能写化简后的列！"
    },
    {
      id: "kp-vec-equiv",
      group: "vec",
      name: "向量组等价判定（三秩相等定理）",
      archetype: "选择/证明 · 判断两组向量是否互相线性表示",
      inBook: true,
      bookTag: "大邮期末常考",
      bookFreq: "11/21 套",
      levelId: "1-4",
      formula: "向量组 I 与 II 等价 ⇔ 可互相线性表示 ⇔ r(I) = r(II) = r(I, II)",
      pitfall: "仅 r(I) = r(II) 不能推出等价！必须同时满足其中一组能由另一组表示（即 r(I,II)=r(I)=r(II)）。"
    },
    {
      id: "kp-vec-basis",
      group: "vec",
      name: "基的判定、子空间维数与斜基坐标",
      archetype: "选择/填空 · 求生成空间维数、多项式空间 Pₙ 基与坐标",
      inBook: true,
      bookTag: "大邮期末常考",
      bookFreq: "13/21 套",
      levelId: "2-1",
      formula: "ℝⁿ 中 n 个线性无关向量必构成基；dim(Span) = 向量组的秩；v = x₁b₁+…+xₙbₙ 的系数即坐标",
      pitfall: "多项式空间 P₂（次数≤2）的维数是 3 而不是 2（基为 1, x, x²）！"
    },
    {
      id: "kp-vec-trans",
      group: "vec",
      name: "过渡矩阵与换基坐标变换公式",
      archetype: "选择/计算大题 · 求由基 I 到基 II 的过渡矩阵 P 与新坐标",
      inBook: true,
      bookTag: "大邮期末常考",
      bookFreq: "14/21 套",
      levelId: "2-3",
      formula: "新基 = 旧基 × P（[旧基 | 新基] → [E | P]）；旧坐标 X = P × 新坐标 Y（Y = P⁻¹X）",
      pitfall: "最容易写反：基是右乘 P，坐标变换方向相反（旧 = P × 新）！"
    },

    // ==================== 四、线性方程组与含参讨论（4 项） ====================
    {
      id: "kp-sys-hom",
      group: "sys",
      name: "齐次方程组 Ax=0 基础解系与解空间维数",
      archetype: "选择/计算大题 · 求基础解系、判断自由变量个数 n-r(A)",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "21/21 套",
      levelId: "4-2",
      formula: "基础解系含 n - r(A) 个线性无关解向量；齐次解的任意线性组合仍是齐次解",
      pitfall: "基础解系个数看的是「未知数个数(列数 n) 减秩 r」，不是方程个数(行数 m)减秩！"
    },
    {
      id: "kp-sys-nonhom",
      group: "sys",
      name: "非齐次方程组 Ax=b 解的结构与通解组合",
      archetype: "选择/计算 · 由已知特解构造齐次解与通解",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "21/21 套",
      levelId: "4-3",
      formula: "通解 = 特解 xₚ + 齐次通解；两特解之差 x₁-x₂ 是齐次解；Σkᵢxᵢ 是非齐次解 ⇔ Σkᵢ = 1",
      pitfall: "两个非齐次解直接相加不是原方程的解（右边变成 2b），必须系数和为 1 才是解！"
    },
    {
      id: "kp-sys-param",
      group: "sys",
      name: "含参线性方程组解的分类讨论（无解/唯一/无穷多）",
      archetype: "计算大题(12-14分) · 增广矩阵初等行变换讨论参数 λ, a",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "20/21 套",
      levelId: "4-3",
      formula: "无解 ⇔ r(A) < r(A|b)；唯一解 ⇔ r(A)=r(A|b)=n；无穷多解 ⇔ r(A)=r(A|b)<n",
      pitfall: "方阵型含参方程可先算 |A|=0 找临界参数，非方阵必须对增广矩阵 [A|b] 只做初等行变换！"
    },
    {
      id: "kp-sys-common",
      group: "sys",
      name: "两方程组公共解与同解判定",
      archetype: "计算/证明大题 · 联立方程求公共解或代入通解定参数",
      inBook: true,
      bookTag: "大邮期末常考",
      bookFreq: "6/21 套",
      levelId: "4-2",
      formula: "公共解 = 联立 [A; B]x = 0 或把 A 的通解代入 Bx = 0；同解 ⇔ 行向量组等价 ⇔ r(A)=r(B)=r([A;B])",
      pitfall: "若题目给了一个方程的方程组和另一个方程的基础解系，直接把通解代入方程组算最快！"
    },

    // ==================== 五、核像空间、投影与线性变换（4 项） ====================
    {
      id: "kp-map-ker",
      group: "map",
      name: "核空间 ker(A)、像空间 col(A) 与秩-零化度定理",
      archetype: "概念/综合 · 输入维数 = 秩 + 零化度",
      inBook: true,
      bookTag: "大邮期末高频",
      bookFreq: "15/21 套",
      levelId: "5-1",
      formula: "dim(col A) + dim(ker A) = n；Ax₁ = Ax₂ ⇔ x₁ - x₂ ∈ ker(A)",
      pitfall: "核空间在输入空间 ℝⁿ 中，像空间(列空间)在输出空间 ℝᵐ 中，别混为一谈。"
    },
    {
      id: "kp-map-proj",
      group: "map",
      name: "投影算子（幂等阵 P²=P）特征值与秩",
      archetype: "选择/证明 · 由 A²=A 秒推特征值 0/1 与 r(A)=tr(A)",
      inBook: true,
      bookTag: "大邮期末常考",
      bookFreq: "10/21 套",
      levelId: "5-3",
      formula: "P² = P ⇒ 特征值只能是 0 或 1；且必可对角化，r(P) = tr(P)，r(P)+r(E-P)=n",
      pitfall: "看到 A² = A 立刻反应：特征值有 r 个 1 和 n-r 个 0，求 |A - kE| 瞬间出答案！"
    },
    {
      id: "kp-map-linear",
      group: "map",
      name: "线性映射判定与黑箱矩阵反推",
      archetype: "直觉/高代 · 由基的像反推变换矩阵 A = WV⁻¹",
      inBook: false,
      bookTag: "高代/直觉核心",
      bookFreq: "高代必考",
      levelId: "6-1",
      formula: "T(u+v)=T(u)+T(v) 且 T(cv)=cT(v)（必有 T(0)=0）；A = [w₁…wₙ][v₁…vₙ]⁻¹",
      pitfall: "带平移常数项（如 x+1）或非线性项（x²、|x|）的一定不是线性映射！"
    },
    {
      id: "kp-map-adv",
      group: "map",
      name: "高代进阶：直和分解、不变子空间与 Jordan 形",
      archetype: "高代大题 · 核与像直和、最小多项式与若尔当块",
      inBook: false,
      bookTag: "未来学院高代专项",
      bookFreq: "高代 #119-121",
      levelId: "6-4",
      formula: "V = V₁ ⊕ V₂ ⇔ V=V₁+V₂ 且 V₁∩V₂={0}；矩阵可对角化 ⇔ 最小多项式无重根",
      pitfall: "公共线代期末不考 Jordan 标准形，但未来学院《高等代数》与研究生《矩阵论》必考！"
    },

    // ==================== 六、特征值、相似对角化与逆向反推（7 项） ====================
    {
      id: "kp-eig-basic",
      group: "eig",
      name: "特征值与特征向量求解（迹与行列式速算）",
      archetype: "选择/计算 · det(λE-A)=0、Σλᵢ=tr(A)、Πλᵢ=|A|",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "21/21 套",
      levelId: "7-1",
      formula: "Av = λv (v≠0)；Σλᵢ = tr(A)；Πλᵢ = |A|；不同特征值的特征向量线性无关",
      pitfall: "零向量永远不能当特征向量！但 λ = 0 可以是特征值（此时 |A| = 0）。"
    },
    {
      id: "kp-eig-poly",
      group: "eig",
      name: "矩阵多项式 f(A)、A⁻¹ 与 A* 的特征值推导",
      archetype: "选择/填空 · 已知 A 的特征值求 |B⁻¹-E|、|A²+2A+3E|",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "19/21 套",
      levelId: "7-4",
      formula: "A 有特征值 λ ⇒ f(A) 为 f(λ)，A⁻¹ 为 1/λ，A* 为 |A|/λ；相似阵特征值完全相同",
      pitfall: "求 |f(A)| 直接把每个 f(λᵢ) 乘起来即可，千万不要傻傻去把矩阵 A 算出来！"
    },
    {
      id: "kp-eig-diag-cond",
      group: "eig",
      name: "相似矩阵必要条件与可对角化判别",
      archetype: "选择/含参大题 · 由几何重数 n-r(λE-A) = 代数重数定参数",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "18/21 套",
      levelId: "7-2",
      formula: "A 可对角化 ⇔ 有 n 个无关特征向量 ⇔ 每个 k 重根满足 n - r(λE - A) = k",
      pitfall: "相似四同（同秩、同迹、同行列式、同特征值）只是必要条件，重根必须查 r(λE-A)！"
    },
    {
      id: "kp-eig-diag",
      group: "eig",
      name: "相似对角化 P⁻¹AP=Λ 与换列不变性",
      archetype: "选择/计算 · 已知 P⁻¹AP=Λ 求 Q⁻¹AQ（换列/列线性组合）",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "20/21 套",
      levelId: "7-2",
      formula: "P⁻¹AP = Λ ⇔ P 的第 j 列是 λⱼ 的特征向量；同特征值特征向量的非零线性组合仍属 λ",
      pitfall: "若把 P 中属于不同特征值的两列互换，Λ 对应对角元也互换；同特征值两列做线性组合，Λ 不变！"
    },
    {
      id: "kp-eig-sym",
      group: "eig",
      name: "实对称矩阵正交对角化 QᵀAQ = Λ",
      archetype: "压轴计算大题(12-14分) · 求特征值→特征向量→重根正交化→单位化",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "20/21 套",
      levelId: "8-1",
      formula: "实对称阵必可正交对角化；不同特征值对应特征向量天然正交，仅重根内部需施密特正交化",
      pitfall: "最后拼正交矩阵 Q 之前，千万别忘记把每一个特征向量「单位化」（除以模长）！"
    },
    {
      id: "kp-eig-reverse",
      group: "eig",
      name: "逆向反求对称阵 A 与 AB/BA 同非零特征值",
      archetype: "压轴大题 · 已知标准形与部分特征向量反求 A；由 AAᵀ 算 AᵀA",
      inBook: true,
      bookTag: "大邮压轴高频",
      bookFreq: "17/21 套",
      levelId: "ex-5",
      formula: "谱分解 A = Σλᵢqᵢqᵢᵀ（重根用 q₁q₁ᵀ+q₂q₂ᵀ = E - q₃q₃ᵀ）；AB 与 BA 非零特征值完全相同",
      pitfall: "已知 3 阶对称阵正交相似于 diag(λ,λ,μ) 与 μ 的单位向量 q₃，直接 A = λ(E-q₃q₃ᵀ)+μq₃q₃ᵀ 一步出！"
    },
    {
      id: "kp-eig-dyn",
      group: "eig",
      name: "矩阵高次幂 Aᵏ、幂迭代与复数特征值",
      archetype: "计算/直觉 · Aᵏ = PΛᵏP⁻¹ 与 2D 纯旋转无实特征值",
      inBook: false,
      bookTag: "动力/工程拓展",
      bookFreq: "高代/工程",
      levelId: "7-3",
      formula: "Aᵏ = PΛᵏP⁻¹；2D 纯旋转矩阵特征值为 cosθ ± i sinθ（非 0°/180° 无实特征向量）",
      pitfall: "算 Aᵏ 时只需对角元求 k 次方 Λᵏ，别把 P 和 P⁻¹ 也跟着求 k 次方！"
    },

    // ==================== 七、正交化、最小二乘与二次型（6 项） ====================
    {
      id: "kp-quad-orth",
      group: "quad",
      name: "正交矩阵性质与格拉姆-施密特正交化",
      archetype: "选择/大题步骤 · QᵀQ=E、|Q|=±1 与正交化公式",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "19/21 套",
      levelId: "8-1",
      formula: "QᵀQ = E ⇔ Q⁻¹ = Qᵀ；β₂ = α₂ - (α₂·β₁ / β₁·β₁)β₁，最后全员单位化",
      pitfall: "正交矩阵的列向量和行向量都是两两正交的单位向量，且行列式只能为 +1 或 -1！"
    },
    {
      id: "kp-quad-lsq",
      group: "quad",
      name: "最小二乘法与法方程 AᵀAx = Aᵀb 求解",
      archetype: "新晋压轴大题(14分) · Ax=b 无解时求 AᵀAx = Aᵀb 通解",
      inBook: true,
      bookTag: "大邮新晋压轴",
      bookFreq: "#98 第五题 14分",
      levelId: "8-2",
      formula: "Ax = b 无解时，最小二乘解满足法方程 AᵀAx = Aᵀb（残差 b-Ax 垂直于列空间）",
      pitfall: "不要直接给无解方程硬消元，先两边左乘 Aᵀ 变成必然相容（必有解）的法方程！"
    },
    {
      id: "kp-quad-complete",
      group: "quad",
      name: "二次型对称矩阵写出与配方法化标准形",
      archetype: "选择/计算 · 交叉项平分写矩阵 A、拉格朗日配方法消交叉项",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "18/21 套",
      levelId: "9-1",
      formula: "交叉项 2aᵢⱼxᵢxⱼ 系数平分放 (i,j) 和 (j,i)；不含平方项时先令 x₁=y₁+y₂, x₂=y₁-y₂",
      pitfall: "写二次型矩阵时最常错：忘了把 x₁x₂ 的系数除以 2 再放到对称位置！"
    },
    {
      id: "kp-quad-std",
      group: "quad",
      name: "正交变换化二次型标准形（求 Q 与标准形）",
      archetype: "压轴大题(12分) · 求特征值写标准形 λ₁y₁²+λ₂y₂²+λ₃y₃² 并求 Q",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "21/21 套",
      levelId: "9-2",
      formula: "f(x) = xᵀAx 经正交变换 x = Qy 化为 λ₁y₁² + … + λₙyₙ²，系数恰为 A 的特征值",
      pitfall: "正交变换下的标准形系数必须是特征值（顺序可换），而配方法得到的可逆变换系数不一定是特征值！"
    },
    {
      id: "kp-quad-contract",
      group: "quad",
      name: "矩阵合同判定与惯性定理（惯性指数 p, q）",
      archetype: "选择/含参题 · 判两对称阵是否合同、由正负惯性指数定参数",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "19/21 套",
      levelId: "9-2",
      formula: "实对称阵 A 与 B 合同 ⇔ 正负惯性指数 (p, q) 完全相同；相似 ⇒ 合同（反之不成立）",
      pitfall: "合同只看特征值的「正、负、零个数」，不要求特征值数值大小相等！"
    },
    {
      id: "kp-quad-pd",
      group: "quad",
      name: "正定性判定、含参求范围与正定证明",
      archetype: "选择/证明大题 · 顺序主子式 >0、特征值 >0、证 A+E 正定",
      inBook: true,
      bookTag: "大邮期末必考",
      bookFreq: "19/21 套",
      levelId: "9-3",
      formula: "正定 ⇔ 全特征值 > 0 ⇔ 全顺序主子式 Δ₁,…,Δₙ > 0 ⇔ p = n ⇔ A = CᵀC (C可逆)",
      pitfall: "仅看 |A| > 0 或主对角元全 > 0 都只是必要条件！证 A+kE 正定最简法是证所有 λᵢ + k > 0。"
    },

    // ==================== 八、空间解析几何（北邮合卷专项，4 项） ====================
    {
      id: "kp-geo-plane-line",
      group: "geo",
      name: "空间平面方程与直线方程（点法式 / 点向式）",
      archetype: "选择/填空 · 过点垂直平面的直线、三点定平面、两平面交线",
      inBook: true,
      bookTag: "北邮合卷常考",
      bookFreq: "12/21 套",
      levelId: "ex-6",
      formula: "平面 Ax+By+Cz+D=0 法向量 n=(A,B,C)ᵀ；垂线直接以 n 为方向向量：(x-x₀)/A=(y-y₀)/B=(z-z₀)/C",
      pitfall: "求两平面交线的方向向量时，用两平面法向量的叉积 s = n₁ × n₂！"
    },
    {
      id: "kp-geo-dist",
      group: "geo",
      name: "点/线/面位置关系、夹角与距离公式",
      archetype: "选择/计算 · 点到平面距离、线面夹角与异面直线距离",
      inBook: true,
      bookTag: "北邮合卷常考",
      bookFreq: "9/21 套",
      levelId: "ex-6",
      formula: "点到平面距离 d = |Ax₀+By₀+Cz₀+D| / √(A²+B²+C²)；线面夹角 sinφ = |s·n| / (‖s‖‖n‖)",
      pitfall: "注意线面夹角用的是 sinφ（因为 n 垂直于平面），面面夹角和线线夹角才用 cosθ！"
    },
    {
      id: "kp-geo-proj",
      group: "geo",
      name: "空间曲线与立体在坐标面上的投影区域",
      archetype: "计算大题(12分) · 两曲面联立消去 z 求 xOy 面投影柱面与区域",
      inBook: true,
      bookTag: "北邮合卷高频",
      bookFreq: "12/21 套",
      levelId: "ex-6",
      formula: "联立两曲面方程消去 z 得投影柱面方程 φ(x,y)=0，结合立体边界写出不等式区域（如圆盘 ≤ R²）",
      pitfall: "投影「曲线」要写成 {φ(x,y)=0, z=0}，投影「立体区域」要写成不等式圆盘并写明在 xOy 面！"
    },
    {
      id: "kp-geo-surface",
      group: "geo",
      name: "旋转曲面方程与二次曲面类型秒判",
      archetype: "选择/填空 · 绕轴旋转替换公式 + 二次型惯性指数判曲面",
      inBook: true,
      bookTag: "北邮合卷高频",
      bookFreq: "11/21 套",
      levelId: "ex-6",
      formula: "绕 z 轴旋转：z 不变，y 换 ±√(x²+y²)；f=c(c>0)：(3,0)椭球/(2,1)单叶/(1,2)双叶/(2,0)柱面",
      pitfall: "判二次曲面时一定要看右端常数 c 的正负号，若 c < 0 要把所有特征值符号取反再判！"
    },

    // ==================== 九、工程与矩阵论拓展（4 项） ====================
    {
      id: "kp-eng-svd",
      group: "eng",
      name: "奇异值分解 SVD、奇异值计算与低秩近似",
      archetype: "矩阵论/AI 核心 · A = UΣVᵀ，σᵢ = √λᵢ(AᵀA)",
      inBook: false,
      bookTag: "工程/矩阵论核心",
      bookFreq: "矩阵论/AI 必考",
      levelId: "8-3",
      formula: "A = UΣVᵀ；奇异值 σᵢ = √λᵢ(AᵀA) ≥ 0；非零奇异值个数 = r(A)",
      pitfall: "SVD 适用于任意 m×n 矩阵（不要求方阵），且奇异值永远非负！"
    },
    {
      id: "kp-eng-dual",
      group: "eng",
      name: "线性泛函与对偶空间测量",
      archetype: "高代/直觉拓展 · 行向量测量仪 φ(x)=uᵀx 与盲区",
      inBook: false,
      bookTag: "高代/理论拓展",
      bookFreq: "高代/直觉拓展",
      levelId: "10-1",
      formula: "线性泛函 φ(x) = uᵀx 把向量映成标量；测量盲区是垂直超平面 uᵀx = 0",
      pitfall: "n 维空间的线性泛函全体构成对偶空间 V*，维数仍等于 n。"
    },
    {
      id: "kp-eng-cond",
      group: "eng",
      name: "向量/矩阵范数、条件数 κ(A) 与病态系统",
      archetype: "数值/矩阵论 · κ₂(A) = σ_max/σ_min 与误差放大",
      inBook: false,
      bookTag: "矩阵论/数值分析",
      bookFreq: "矩阵论 #187-188",
      levelId: "10-2",
      formula: "κ₂(A) = σ_max / σ_min ≥ 1；正交阵 κ₂(Q) = 1 最稳；输入扰动最多放大 κ 倍",
      pitfall: "行列式很小不代表病态（如 0.01E 条件数仍为 1），是否病态要看 σ_max / σ_min！"
    },
    {
      id: "kp-eng-decomp",
      group: "eng",
      name: "矩阵论分解：LU / QR / 满秩分解与广义逆",
      archetype: "研究生矩阵论大题 · 满秩分解 A=FG、Moore-Penrose 广义逆 A⁺",
      inBook: false,
      bookTag: "研究生矩阵论专项",
      bookFreq: "矩阵论 #187-188",
      levelId: "8-4",
      formula: "满秩分解 A = FG ⇒ A⁺ = Gᵀ(GGᵀ)⁻¹(FᵀF)⁻¹Fᵀ；QR 分解由施密特正交化得到",
      pitfall: "公共本科线代不考广义逆与满秩分解，研究生《矩阵分析与应用》为高频大题！"
    },

    // ==================== 《大邮数学集 1.5.0》全覆盖新增细化考点（15 项，补齐线代高阶/高代/矩阵论） ====================
    {
      id: "kp-det-recur",
      group: "det",
      name: "三对角 / 递推法与加边法 n 阶行列式",
      archetype: "线代大题 · 按首行(列)展开建立 Dₙ 与 Dₙ₋₁, Dₙ₋₂ 递推式或升阶加边",
      inBook: true,
      courseTracks: ["xd", "gd1"],
      bookTag: "大邮期末高频",
      bookFreq: "#100 #109 #113 等",
      levelId: "ex-1",
      formula: "三对角：Dₙ = a·Dₙ₋₁ − bc·Dₙ₋₂；各行差相同：升 1 阶加边 [1,1,…,1] 消成爪形",
      pitfall: "递推一定要算准初始值 D₁ 和 D₂，特征方程有重根时通解为 (c₁ + c₂n)rⁿ！"
    },
    {
      id: "kp-vec-replace",
      group: "vec",
      name: "向量组替换定理与线性表示唯一性",
      archetype: "线代选择 · β 可由 α₁,…,αₘ 表示但不能由前 m-1 个表示的等价替换",
      inBook: true,
      courseTracks: ["xd", "gd1"],
      bookTag: "大邮期末经典",
      bookFreq: "#98 #104 #112 等",
      levelId: "1-3",
      formula: "若 β ∈ Span(α₁,…,αₘ) 且 β ∉ Span(α₁,…,αₘ₋₁)，则 αₘ 系数必非零 ⇒ αₘ 可由 α₁,…,αₘ₋₁, β 线性表示",
      pitfall: "切勿死背选项位置，直接写出 β = c₁α₁+…+cₘαₘ，由 cₘ≠0 移项解出 αₘ 一秒出答案！"
    },
    {
      id: "kp-sys-cramer",
      group: "sys",
      name: "克莱姆法则与抽象伴随方程组 A*x = 0",
      archetype: "线代填空/选择 · 由 r(A) 反推 A*x=0 解空间维数与唯一解公式",
      inBook: true,
      courseTracks: ["xd", "gd1"],
      bookTag: "大邮期末常考",
      bookFreq: "#102 #107 #116 等",
      levelId: "ex-2",
      formula: "r(A)=n-1 ⇒ r(A*)=1 ⇒ A*x=0 基础解系含 n-1 个解；非零列即 Ax=0 的基础解系",
      pitfall: "看到 A*x=0 先判 r(A) 属于 n / n-1 / ≤n-2 哪一档，再套 n - r(A*)！"
    },
    {
      id: "kp-geo-skew",
      group: "geo",
      name: "异面直线距离与公垂线方程",
      archetype: "北邮合卷大题 · 混合积求异面直线距离与两法平面交线写公垂线",
      inBook: true,
      courseTracks: ["xd"],
      bookTag: "北邮合卷常考",
      bookFreq: "#103 #110 #115 等",
      levelId: "ex-6",
      formula: "d = |(M₁M₂ · (s₁ × s₂))| / ‖s₁ × s₂‖；公垂线方向向量 n = s₁ × s₂",
      pitfall: "公垂线方程可用「过 L₁ 且含 n 的平面」与「过 L₂ 且含 n 的平面」联立直接写出！"
    },
    {
      id: "kp-map-subspace",
      group: "map",
      name: "矩阵空间 ℝⁿˣⁿ / 多项式空间 ℝ[x]ₙ 子空间与基维数",
      archetype: "高代下/矩阵论大题 · 迹为零矩阵、对称/复子空间判定与求基维数",
      inBook: false,
      courseTracks: ["gd2", "jzl"],
      bookTag: "高代/矩阵论必考",
      bookFreq: "#120 #121 #187",
      levelId: "2-1",
      formula: "dim(ℝⁿˣⁿ)=n²；n 阶对称阵维数 n(n+1)/2；迹为零矩阵维数 n²-1；验证子空间查加法与数乘封闭",
      pitfall: "复矩阵看作实数域 ℝ 上的线性空间时，维数要翻倍（每个复参数贡献 2 个实自由度）！"
    },
    {
      id: "kp-map-sumint",
      group: "map",
      name: "子空间的和 V₁ + V₂ 与交 V₁ ∩ V₂（维数公式）",
      archetype: "矩阵论/高代大题 · 求生成子空间 V₁+V₂ 与交空间 V₁∩V₂ 的基和维数",
      inBook: false,
      courseTracks: ["gd2", "jzl"],
      bookTag: "矩阵论高频大题",
      bookFreq: "#187 第二题等",
      levelId: "5-1",
      formula: "Grassmann 维数公式：dim(V₁+V₂) + dim(V₁∩V₂) = dim V₁ + dim V₂",
      pitfall: "求 V₁∩V₂ 时把两子空间的约束方程联立成齐次方程组，求基础解系即得交空间的基！"
    },
    {
      id: "kp-map-opmat",
      group: "map",
      name: "线性变换 σ(X)=AX / XA / PXP 在基 Eᵢⱼ 下的矩阵",
      archetype: "高代下/矩阵论高频 · 将 2×2 矩阵拉直为 4 维列坐标求算子矩阵",
      inBook: false,
      courseTracks: ["gd2", "jzl"],
      bookTag: "高代下/矩阵论必考",
      bookFreq: "#120 #121 #187",
      levelId: "6-2",
      formula: "依次计算 σ(E₁₁), σ(E₁₂), σ(E₂₁), σ(E₂₂)，按基顺序排成 4×4 矩阵的 4 列（Kronecker 积）",
      pitfall: "一定要看清题目给定的基排列顺序是 (E₁₁,E₁₂,E₂₁,E₂₂) 还是按列排，列序错了全盘皆错！"
    },
    {
      id: "kp-eig-ch",
      group: "eig",
      name: "Cayley-Hamilton 定理与多项式降次求 f(A)",
      archetype: "矩阵论/高代计算 · 利用 φ(A)=0 对高次矩阵多项式做带余除法降次",
      inBook: false,
      courseTracks: ["gd2", "jzl"],
      bookTag: "矩阵论高频大题",
      bookFreq: "#187 第三题等",
      levelId: "7-4",
      formula: "若 φ(λ)=|λI−A|，则 φ(A)=0；令 f(λ)=q(λ)φ(λ)+r(λ)，直接得 f(A)=r(A)",
      pitfall: "高次多项式如 A⁸−3A⁵+… 切忌硬乘，先求 3 阶特征多项式再用长除法求余式 r(λ)！"
    },
    {
      id: "kp-eig-jordan",
      group: "eig",
      name: "λ-矩阵、初等因子、不变因子与 Jordan 标准形",
      archetype: "高代下/矩阵论核心 · 求 λI−A 的全体初等因子并拼出 Jordan 块",
      inBook: false,
      courseTracks: ["gd2", "jzl"],
      bookTag: "高代下/矩阵论必考",
      bookFreq: "#121 #187",
      levelId: "7-4",
      formula: "初等因子 (λ−λᵢ)^k 唯一对应 k 阶 Jordan 块 J_k(λᵢ)；可对角化 ⇔ 初等因子全为一次式",
      pitfall: "算 3 阶阵初等因子最快法：先求特征值，再用 r(λᵢI−A) 直接数出 Jordan 块个数 n−r(λᵢI−A)！"
    },
    {
      id: "kp-quad-gram",
      group: "quad",
      name: "抽象内积空间与度量矩阵（Gram 矩阵）",
      archetype: "高代下填空/大题 · 迹内积 tr(AᵀB)、积分内积 ∫f(x)g(x)dx 求模长与 Gram 阵",
      inBook: false,
      courseTracks: ["gd2", "jzl"],
      bookTag: "高代下必考",
      bookFreq: "#120 #121",
      levelId: "8-1",
      formula: "Gram 矩阵 G = [(αᵢ, αⱼ)]；在标准正交基下 (α, β) = xᵀy，‖f‖ = √(f, f)",
      pitfall: "函数空间 ℝ[x]₃ 上求 x 的长度：‖x‖ = √(∫₀¹ x²dx) = 1/√3，别忘了最后开根号！"
    },
    {
      id: "kp-quad-unitary",
      group: "quad",
      name: "Hermite 矩阵、酉矩阵与 Householder 反射正交变换",
      archetype: "高代下/矩阵论判断与证明 · 酉对角化性质与 T(x)=x−2⟨y,x⟩y 正交性证明",
      inBook: false,
      courseTracks: ["gd2", "jzl"],
      bookTag: "高代下/矩阵论常考",
      bookFreq: "#120 #121 #187",
      levelId: "8-1",
      formula: "Hermite 阵 Aᴴ=A 特征值必为实数；酉阵 UᴴU=I 必可酉对角化；Householder 阵 H=I−2yyᵀ 满足 HᵀH=I",
      pitfall: "1 阶酉矩阵形式为 e^(iθ)（任意模为 1 的复数），不只是 ±1！"
    },
    {
      id: "kp-fn-exp",
      group: "fn",
      name: "矩阵指数 eᴬ / eᵗᴬ 与 sin(A) 等矩阵函数计算",
      archetype: "高代下/矩阵论压轴 · 用 Jordan 形或最小多项式待定系数法求 eᴬ, eᵗᴬ, sinA",
      inBook: false,
      courseTracks: ["gd2", "jzl"],
      bookTag: "高代下/矩阵论压轴",
      bookFreq: "#121 #188",
      levelId: "7-3",
      formula: "若 A=PJP⁻¹ 则 f(A)=Pf(J)P⁻¹；对 Jordan 块 J_k(λ)，e^(tJ) 上三角第 m 条次对角元为 t^m e^(λt)/m!",
      pitfall: "注意一般 e^(A+B) ≠ eᴬeᴮ，只有当 AB = BA（如 λI 与幂零阵 N 可交换）时才能拆开！"
    },
    {
      id: "kp-fn-ode",
      group: "fn",
      name: "一阶常系数线性微分方程组 x'(t) = Ax(t) + b(t)",
      archetype: "矩阵论大题 · 利用状态转移矩阵 eᵗᴬ 与常数变易法求初值解",
      inBook: false,
      courseTracks: ["jzl"],
      bookTag: "矩阵论高频大题",
      bookFreq: "#188 第六题",
      levelId: "7-3",
      formula: "x(t) = e^(tA) x(0) + ∫₀ᵗ e^((t−τ)A) b(τ) dτ",
      pitfall: "写完解后务必代入 t=0 验算是否等于 x(0)，再求导验算 x'(t)−Ax(t) 是否等于 b(t)！"
    },
    {
      id: "kp-fn-comm",
      group: "fn",
      name: "线性变换交换子 TS − ST 与算子归纳证明",
      archetype: "矩阵论/高代证明 · 由 TS−ST=T（或 I）数学归纳证 TᵏS−STᵏ=kTᵏ⁻¹",
      inBook: false,
      courseTracks: ["gd2", "jzl"],
      bookTag: "矩阵论/高代证明",
      bookFreq: "#188 第二题",
      levelId: "6-1",
      formula: "TᵏS − STᵏ = T(Tᵏ⁻¹S − STᵏ⁻¹) + (TS − ST)Tᵏ⁻¹（拆项配凑归纳步）",
      pitfall: "算子乘法不可交换，递推拆项时左右乘顺序绝对不能颠倒！"
    },
    {
      id: "kp-eng-norm",
      group: "eng",
      name: "向量/矩阵 1-, 2-, ∞-范数、范数公理与特征值模长界",
      archetype: "矩阵论大题 · 算 ‖A‖₁(列和), ‖A‖∞(行和), ‖A‖₂(√λ_max(AᴴA)) 及证 |λ|≥1/‖A⁻¹‖",
      inBook: false,
      courseTracks: ["jzl"],
      bookTag: "矩阵论必考大题",
      bookFreq: "#187 #188",
      levelId: "10-2",
      formula: "‖A‖₁=max列绝对值和；‖A‖∞=max行绝对值和；‖A‖₂=√ρ(AᴴA)；相容范数满足 ρ(A)≤‖A‖ 且 |λ|≥1/‖A⁻¹‖",
      pitfall: "复矩阵求 ‖B‖₂ 必须用共轭转置 BᴴB 而非 BᵀB！证明特征值界从 Ax=λx ⇒ x=λA⁻¹x 两边取范数即得。"
    }
  ];

  // 为全部 64 个细化考点补齐默认的课程分类归属 courseTracks（线代期末 / 高代上 / 高代下 / 矩阵论）
  ITEMS.forEach(it => {
    if (!Array.isArray(it.courseTracks) || !it.courseTracks.length) {
      if (it.inBook) {
        it.courseTracks = it.group === "geo" ? ["xd"] : ["xd", "gd1"];
      } else if (it.id === "kp-map-adv") {
        it.courseTracks = ["gd2", "jzl"];
      } else if (it.id === "kp-eng-dual") {
        it.courseTracks = ["gd2"];
      } else {
        it.courseTracks = ["jzl"];
      }
    }
  });

  const ITEM_MAP = {};
  ITEMS.forEach(it => { ITEM_MAP[it.id] = it; });

  // 按关卡默认主知识点 + 题目关键词/标签精确映射（覆盖全部 184 题）
  const LEVEL_DEFAULT_KP = {
    "1-1": "kp-vec-basic",
    "1-2": "kp-vec-span",
    "1-3": "kp-vec-indep",
    "1-4": "kp-vec-maxindep",
    "2-1": "kp-vec-basis",
    "2-2": "kp-vec-basis",
    "2-3": "kp-vec-trans",
    "2-4": "kp-vec-trans",
    "3-1": "kp-mat-mul",
    "3-2": "kp-det-basic",
    "3-3": "kp-mat-adj-det",
    "3-4": "kp-det-basic",
    "4-1": "kp-mat-inv",
    "4-2": "kp-sys-hom",
    "4-3": "kp-sys-nonhom",
    "4-4": "kp-mat-rank-ineq",
    "5-1": "kp-map-ker",
    "5-2": "kp-map-ker",
    "5-3": "kp-map-proj",
    "5-4": "kp-mat-rank-ineq",
    "6-1": "kp-map-linear",
    "6-2": "kp-map-linear",
    "6-3": "kp-map-linear",
    "6-4": "kp-map-linear",
    "7-1": "kp-eig-basic",
    "7-2": "kp-eig-diag",
    "7-3": "kp-eig-dyn",
    "7-4": "kp-eig-poly",
    "8-1": "kp-quad-orth",
    "8-2": "kp-quad-lsq",
    "8-3": "kp-eng-svd",
    "8-4": "kp-quad-lsq",
    "9-1": "kp-quad-complete",
    "9-2": "kp-quad-contract",
    "9-3": "kp-quad-pd",
    "9-4": "kp-quad-pd",
    "10-1": "kp-eng-dual",
    "10-2": "kp-eng-cond",
    "10-3": "kp-eng-cond",
    "10-4": "kp-mat-inv",
    "ex-1": "kp-det-special",
    "ex-2": "kp-mat-adj-det",
    "ex-3": "kp-mat-eq",
    "ex-4": "kp-mat-rank1",
    "ex-5": "kp-eig-reverse",
    "ex-6": "kp-geo-surface"
  };

  function resolveQuestionKpId(levelId, q) {
    if (!q) return LEVEL_DEFAULT_KP[levelId] || "kp-det-basic";
    const text = `${q.tag || ""} ${q.prompt || ""}`;

    // 细分精确覆盖规则（按关卡与题干关键词）
    if (levelId === "ex-1") {
      if (/A \+ B|拆开|β₁/.test(text)) return "kp-det-split";
      if (/相似|特征值/.test(text)) return "kp-eig-poly";
      return "kp-det-special";
    }
    if (levelId === "ex-2") {
      if (/r\(A\*\)|三段论|伴随矩阵 A\* 的秩/.test(text)) return "kp-mat-adj-rank";
      return "kp-mat-adj-det";
    }
    if (levelId === "ex-4") {
      if (/A² = A/.test(text)) return "kp-map-proj";
      return "kp-mat-rank1";
    }
    if (levelId === "ex-5") {
      if (/正惯性指数|二次型/.test(text)) return "kp-quad-std";
      return "kp-eig-reverse";
    }
    if (levelId === "ex-6") {
      if (/直线方程|平面/.test(text)) return "kp-geo-plane-line";
      if (/投影/.test(text)) return "kp-geo-proj";
      return "kp-geo-surface";
    }
    if (levelId === "1-3" || levelId === "1-4") {
      if (/极大无关组/.test(text)) return "kp-vec-maxindep";
      if (/等价/.test(text)) return "kp-vec-equiv";
      return "kp-vec-indep";
    }
    if (levelId === "3-3") {
      if (/分块/.test(text) && !/伴随/.test(text)) return "kp-det-split";
      return "kp-mat-adj-det";
    }
    if (levelId === "4-3") {
      if (/参数|无解|唯一解|无穷多/.test(text)) return "kp-sys-param";
      return "kp-sys-nonhom";
    }
    if (levelId === "5-4") {
      if (/投影/.test(text)) return "kp-map-proj";
      if (/AB\s*=\s*0|秩不等式/.test(text)) return "kp-mat-rank-ineq";
      return "kp-map-ker";
    }
    if (levelId === "7-2") {
      if (/对角化判定|不可对角化/.test(text)) return "kp-eig-diag-cond";
      return "kp-eig-diag";
    }
    if (levelId === "7-4") {
      if (/实对称/.test(text)) return "kp-eig-sym";
      return "kp-eig-poly";
    }
    if (levelId === "8-4") {
      if (/SVD|低秩/.test(text)) return "kp-eng-svd";
      if (/分解大联欢/.test(text)) return "kp-eng-decomp";
      if (/投影/.test(text)) return "kp-map-proj";
      return "kp-quad-lsq";
    }
    if (levelId === "9-2") {
      if (/标准形|正交变换/.test(text)) return "kp-quad-std";
      return "kp-quad-contract";
    }
    if (levelId === "10-4") {
      if (/等价大定理/.test(text)) return "kp-mat-inv";
      if (/SVD|条件数/.test(text)) return "kp-eng-cond";
      return "kp-eig-basic";
    }
    return LEVEL_DEFAULT_KP[levelId] || "kp-det-basic";
  }

  // 整卷真题 4 大题型定义
  const EXAM_TYPES = [
    { id: "exam_choice", label: "整卷选择题", icon: "🔘", desc: "概念辨析与速算选择" },
    { id: "exam_fill", label: "整卷填空题", icon: "✏️", desc: "高频结论与数值填空" },
    { id: "exam_calc", label: "整卷计算/解答题", icon: "📐", desc: "矩阵、方程组、特征值与二次型大题" },
    { id: "exam_proof", label: "整卷证明题", icon: "📜", desc: "可逆性、正定性与秩不等式证明" }
  ];

  function resolveExamItemType(item) {
    if (!item) return "exam_calc";
    if (item.kind === "choice") return "exam_choice";
    const text = `${item.no || ""} ${item.prompt || ""}`;
    if (/证明|求证|试证/.test(text)) return "exam_proof";
    if (/填空|___|\(\s*\)|（\s*）/.test(text) && (item.points || 0) <= 5) return "exam_fill";
    return "exam_calc";
  }

  // 根据整卷题干关键词精准映射至 64 个题型级知识点（单题可同时点亮 1–2 个考点）
  // 优先匹配题干（prompt），题干无命中时才参考答案文本（答案仅作兜底，避免解答过程里的通用步骤词抢占题干考点）
  const EXAM_KP_RULES = [
    // 九、矩阵函数与微分方程（高代下 / 矩阵论）
    { id: "kp-fn-ode", re: /微分方程|x\s*'\s*\(t\)|x′\(t\)|初始条件/ },
    { id: "kp-fn-exp", re: /矩阵指数|矩阵函数|exp\s*\(|sin\s*A|cos\s*A|(?<![A-Za-z])e\s*\^\s*\{?\s*(?:\d+\s*)?t?\s*A/ },
    { id: "kp-fn-comm", re: /TS\s*[-−]\s*ST|交换子/ },
    // 八、空间解析几何
    { id: "kp-geo-skew", re: /异面直线|公垂线/ },
    { id: "kp-geo-proj", re: /投影柱面|xOy|xOz|yOz|(?:向|在|到).{0,14}投影|投影(?:为|是|曲线|方程)/ },
    { id: "kp-geo-surface", re: /旋转.*曲面|二次曲面|单叶双曲面|双叶双曲面|椭球面|抛物面|锥面|柱面/ },
    { id: "kp-geo-dist", re: /距离|夹角|三角形.{0,18}(?:面积|高)|高\s*h\s*=/ },
    { id: "kp-geo-plane-line", re: /平面方程|直线方程|法向量|方向向量|垂线|平面束|共面|直线\s*L_?\{?1\}?|平面\s*[πΠ]|平面.*的方程|直线.*的(?:标准|参数|一般|对称式)?方程|参数方程|标准方程|点向式/ },
    // 十、范数、SVD 与矩阵分解
    { id: "kp-eng-norm", re: /‖.*‖|范数|谱半径|\|λ\|\s*≥/ },
    { id: "kp-eng-decomp", re: /满秩分解|广义逆|Moore|LU|QR|Schur|[AD]\s*\^\s*\{\s*\+\s*\}/ },
    { id: "kp-eng-svd", re: /奇异值|SVD/ },
    { id: "kp-eng-cond", re: /条件数|病态/ },
    // 五、高代/矩阵论抽象空间与算子矩阵
    { id: "kp-map-opmat", re: /σ\s*\(X\)|T_?\{?1\}?\s*\(X\)|PXP|PX(?![A-Za-z])/ },
    { id: "kp-map-sumint", re: /V_?\{?1\}?\s*\+\s*V_?\{?2\}?|V_?\{?1\}?\s*∩\s*V_?\{?2\}?|V₁\s*\+\s*V₂|V₁\s*∩\s*V₂/ },
    { id: "kp-map-subspace", re: /ℝ\s*\^?\s*\{?\s*2×2\s*\}?|ℂ|ℝ\s*\[x\]|对称矩阵.*线性空间|子空间|线性空间/ },
    { id: "kp-map-adv", re: /直和|不变子空间|同构/ },
    // 六、Jordan 与 Cayley-Hamilton
    { id: "kp-eig-jordan", re: /Jordan|若尔当|初等因子|不变因子/ },
    { id: "kp-eig-ch", re: /A\s*8|A\s*2023|Cayley|凯莱|最小多项式|A\s*\^\s*\{?\s*(?:8|2022|2024)\s*\}?/ },
    // 七、抽象内积与酉/Hermite
    { id: "kp-quad-gram", re: /度量矩阵|Gram|tr\(A.*B\)|∫/ },
    { id: "kp-quad-unitary", re: /Hermite|酉矩阵|酉相似|Householder|x\s*[-−]\s*2⟨y/ },
    // 二、伴随与初等变换
    { id: "kp-mat-adj-rank", re: /伴随矩阵.*秩|r\(A\*\)|秩.*伴随|r\s*\(\s*A\s*\^\s*\{\s*\*\s*\}\s*\)/ },
    { id: "kp-mat-elem", re: /初等矩阵|初等变换|初等行变换/ },
    // 一、行列式细化
    { id: "kp-det-cofactor", re: /余子式|代数余子式/ },
    { id: "kp-det-poly", re: /[fpgD]\(x\)\s*=|求解方程.*= 0|行列式.*根|方程.*的根/ },
    { id: "kp-det-recur", re: /三对角|递推|加边|n\s*阶行列式/ },
    { id: "kp-det-special", re: /循环行列式|行和|a,\s*b,\s*b|1,\s*2,\s*3,\s*4|范德蒙|爪形|箭形/ },
    { id: "kp-det-split", re: /分块.*行列式|行列式.*分块|\|A\s*\+\s*B\||按列拆/ },
    // 二、矩阵方程、秩1与秩不等式
    { id: "kp-mat-eq", re: /矩阵方程|AX\s*(?:=|[+\-−])|XA\s*(?:=|[+\-−])|BA\s*=\s*A|AB\s*=\s*[AE]\s*[+\-−]|A\s*B\s*C\s*=\s*E|B\s*A\s*C\s*=\s*E|\[\[[^\]]+\]\]\s*[AXB]\s*\[\[|A\s*α_?\{?1\}?\s*=|A\s*\^\s*\{?\s*2\s*\}?\s*[-+−]|证明.*可逆|2A\s*[-⁻¹]/ },
    { id: "kp-mat-rank1", re: /αβ|αᵀβ|αα|α\s*α\s*\^|uuᵀ|ββᵀ|β\s*β|秩\s*[为是]?\s*1(?![0-9])|r\(A\)\s*=\s*1|A\s*\^\s*\{?\s*n\s*\}?|Aⁿ/ },
    { id: "kp-mat-rank-ineq", re: /AB\s*=\s*(?:0|O(?![A-Za-z]))|BA\s*=\s*(?:0|O(?![A-Za-z]))|r\([A-Za-z0-9+\-−\s*]+\)|rank\s*\(|的秩(?:\s*[为是=（(]|$)|m\s*>\s*n.*\|AB\|/ },
    { id: "kp-mat-mul", re: /矩阵乘法|AB\s*≠\s*BA|交换|[AB]\s*\^\s*\{?\s*T\s*\}?\s*[AB]|[AB]ᵀ[AB]|矩阵\s*M\s*=.*N\s*=/ },
    // 三、向量组细化
    { id: "kp-vec-replace", re: /不能(?:由|被).*线性表示|替换定理/ },
    { id: "kp-vec-maxindep", re: /极大.*无关|向量组.{0,30}秩为\s*r/ },
    { id: "kp-vec-equiv", re: /向量组.*等价|互相线性表示/ },
    { id: "kp-vec-indep", re: /线性相关|线性无关/ },
    { id: "kp-vec-span", re: /线性表示|张成|生成的空间|生成空间|Span/ },
    { id: "kp-vec-trans", re: /过渡矩阵|换基|基变换/ },
    { id: "kp-vec-basis", re: /基的判定|维数|基底|一组基|坐标(?!系)/ },
    { id: "kp-vec-basic", re: /内积|点积|模长|都正交|向量.*正交/ },
    // 五、核像与投影
    { id: "kp-map-proj", re: /A\s*\^\s*\{?\s*2\s*\}?\s*=\s*A|P\s*\^\s*\{?\s*2\s*\}?\s*=\s*P|幂等|投影矩阵/ },
    { id: "kp-map-ker", re: /核空间|零空间|像空间|列空间|ker|秩-零化度/ },
    { id: "kp-map-linear", re: /线性映射|线性变换/ },
    // 六、特征值细化
    { id: "kp-eig-reverse", re: /反求|(?<!rank\()(?<!r\()A\s*\^\s*\{?\s*T\s*\}?\s*A|(?<!rank\()(?<!r\()AA\s*\^\s*\{?\s*T\s*\}?|AᵀA|AAᵀ|A 𝖳A|标准形.*求.*A|求出\s*A/ },
    { id: "kp-eig-sym", re: /实对称.*正交|正交矩阵.*对角|正交对角化|实对称.*对角/ },
    { id: "kp-eig-diag-cond", re: /可对角化|不可对角化|相似于对角/ },
    { id: "kp-eig-diag", re: /对角化|相似|[PQ]\s*\^\s*\{?\s*[-−]\s*1\s*\}?\s*[A-Z][A-Z]|P⁻¹AP|Q⁻¹AQ|对角矩阵|对角阵/ },
    { id: "kp-eig-poly", re: /B⁻¹\s*[-−]\s*E|f\(A\)|特征值.*行列式/ },
    { id: "kp-eig-basic", re: /特征值|特征向量|特征方程|迹|tr\(/ },
    { id: "kp-mat-adj-det", re: /伴随|A\*|A\s*\^\s*\{\s*\*\s*\}/ },
    { id: "kp-mat-inv", re: /逆矩阵|可逆|A⁻¹|A\s*\^\s*-1|\^\s*\{?\s*[-−]\s*1\s*\}?|A\s*\^\s*\{?\s*\d+\s*\}?\s*=\s*E/ },
    // 七、正交与二次型细化
    { id: "kp-quad-lsq", re: /最小二乘|A\s*\^\s*\{?\s*T\s*\}?\s*A\s*x\s*=\s*A\s*\^\s*\{?\s*T\s*\}?\s*b|AᵀAx\s*=\s*Aᵀb|A 𝖳Ax/ },
    { id: "kp-quad-orth", re: /施密特|正交化|正交矩阵|单位正交|正交向量组|两两正交/ },
    { id: "kp-quad-pd", re: /正定|顺序主子式|半正定|负定/ },
    { id: "kp-quad-contract", re: /合同|惯性指数|正负惯性/ },
    { id: "kp-quad-complete", re: /配方法|拉格朗日|规范形/ },
    { id: "kp-quad-std", re: /二次型|标准形|正交变换/ },
    // 四、方程组细化
    { id: "kp-sys-cramer", re: /克莱姆|Cramer|A\*x\s*=\s*0/ },
    { id: "kp-sys-common", re: /公共解|同解/ },
    { id: "kp-sys-param", re: /为何值|取何值|无解|无穷多解|唯一解/ },
    { id: "kp-sys-hom", re: /齐次|基础解系|Ax\s*=\s*0|非零解/ },
    { id: "kp-sys-nonhom", re: /非齐次|通解|增广矩阵|方程组/ },
    // 兜底：仅题干/答案泛泛提到行列式时归入行列式基础
    { id: "kp-det-basic", re: /行列式|\|A\||det\(|det\[\[/ }
  ];

  function resolveExamItemKpIds(item) {
    if (!item) return [];
    const matchRules = (text) => {
      const ids = [];
      for (const rule of EXAM_KP_RULES) {
        if (rule.re.test(text)) {
          ids.push(rule.id);
          if (ids.length >= 2) break;
        }
      }
      return ids;
    };
    const optText = Array.isArray(item.options) ? item.options.join(" ") : "";
    let matched = matchRules(`${item.prompt || ""} ${optText}`);
    if (!matched.length) {
      matched = matchRules(item.answer || "");
    }
    return matched;
  }

  const BOOK_ITEMS = ITEMS.filter(it => it.inBook);
  const BOOK_HALF = Math.ceil(BOOK_ITEMS.length / 2);

  // 纯覆盖型成就徽章（无宝石/金币/称号，动态适配 48 个题型级考点与 9 大板块）
  const COVERAGE_ACHIEVEMENTS = [
    {
      id: "ach_first_kp",
      icon: "🌱",
      title: "初次点亮",
      desc: "点亮第 1 个题型级细分知识点",
      getProgress: (s) => ({ cur: Object.keys(s.discoveredKps || {}).length, total: 1 })
    },
    {
      id: "ach_ladder_types",
      icon: "🧩",
      title: "天梯 5 题型全覆盖",
      desc: "涉及单选、判断、填空、矩阵填表、概念配对全部 5 类题型",
      getProgress: (s) => ({
        cur: ["choice", "truefalse", "numeric", "matrix_fill", "pair_match"].filter(t => (s.discoveredTypes || {})[t] > 0).length,
        total: 5
      })
    },
    {
      id: "ach_exam_types",
      icon: "📝",
      title: "整卷 4 题型全覆盖",
      desc: "在大邮整卷练习中涉及选择、填空、计算解答、证明全部 4 类题型",
      getProgress: (s) => ({
        cur: ["exam_choice", "exam_fill", "exam_calc", "exam_proof"].filter(t => (s.discoveredExamTypes || {})[t] > 0).length,
        total: 4
      })
    },
    {
      id: "ach_groups_all",
      icon: "🧭",
      title: "十大板块全涉猎",
      desc: "全部 10 大知识板块均至少点亮 1 个细分题型考点",
      getProgress: (s) => {
        const disc = s.discoveredKps || {};
        const litGroups = GROUPS.filter(g => ITEMS.some(it => it.group === g.id && disc[it.id])).length;
        return { cur: litGroups, total: GROUPS.length };
      }
    },
    {
      id: "ach_gaodai_touch",
      icon: "🌌",
      title: "未来学院 · 高代进阶",
      desc: "点亮至少 3 个《高等代数（上/下）》专属细化考点（抽象空间/Gram/Jordan 等）",
      getProgress: (s) => {
        const disc = s.discoveredKps || {};
        const gdItems = ITEMS.filter(it => (it.courseTracks || []).includes("gd2") && !it.inBook);
        const lit = gdItems.filter(it => disc[it.id]).length;
        return { cur: Math.min(3, lit), total: 3 };
      }
    },
    {
      id: "ach_jzl_touch",
      icon: "🔬",
      title: "研究生 · 矩阵论突破",
      desc: "点亮至少 3 个《矩阵分析与应用》专属细化考点（矩阵函数/范数/分解等）",
      getProgress: (s) => {
        const disc = s.discoveredKps || {};
        const jzlItems = ITEMS.filter(it => (it.courseTracks || []).includes("jzl") && !it.inBook);
        const lit = jzlItems.filter(it => disc[it.id]).length;
        return { cur: Math.min(3, lit), total: 3 };
      }
    },
    {
      id: "ach_book_half",
      icon: "📘",
      title: "大邮考纲过半",
      desc: `点亮至少 ${BOOK_HALF} / ${BOOK_ITEMS.length} 个北邮公共期末核心题型考点`,
      getProgress: (s) => {
        const disc = s.discoveredKps || {};
        const litBook = BOOK_ITEMS.filter(it => disc[it.id]).length;
        return { cur: Math.min(BOOK_HALF, litBook), total: BOOK_HALF };
      }
    },
    {
      id: "ach_book_all",
      icon: "🎓",
      title: "大邮考纲 100% 覆盖",
      desc: `点亮全部 ${BOOK_ITEMS.length} 个《大邮数学集》公共期末核心题型考点`,
      getProgress: (s) => {
        const disc = s.discoveredKps || {};
        return { cur: BOOK_ITEMS.filter(it => disc[it.id]).length, total: BOOK_ITEMS.length };
      }
    },
    {
      id: "ach_exam_1",
      icon: "📄",
      title: "整卷首战归档",
      desc: "完成并归档任意 1 套《大邮数学集》整卷练习",
      getProgress: (s) => ({ cur: Math.min(1, Object.keys(s.examRecords || {}).length), total: 1 })
    },
    {
      id: "ach_exam_5",
      icon: "📚",
      title: "五套真卷实战",
      desc: "累计完成并归档 5 套《大邮数学集》整卷练习",
      getProgress: (s) => ({ cur: Math.min(5, Object.keys(s.examRecords || {}).length), total: 5 })
    },
    {
      id: "ach_exam_s",
      icon: "🌟",
      title: "整卷 90+ 达标",
      desc: "在任意一套整卷试炼中拿到 90 分（S 级）及以上",
      getProgress: (s) => {
        const hasS = Object.values(s.examRecords || {}).some(r => (r.bestScore || 0) >= 90);
        return { cur: hasS ? 1 : 0, total: 1 };
      }
    },
    {
      id: "ach_codex_all",
      icon: "🏆",
      title: `全图鉴 ${ITEMS.length}/${ITEMS.length} 满收集`,
      desc: `点亮全部 ${ITEMS.length} 个细分题型知识点（含大邮期末、高代与矩阵论）`,
      getProgress: (s) => ({ cur: Object.keys(s.discoveredKps || {}).length, total: ITEMS.length })
    }
  ];

  // 3 分钟考前体检：精选 6 道覆盖 6 大高频盲区的诊断题
  const DIAGNOSTIC_SPEC = [
    { levelId: "ex-1", qId: "ex-1-1", kpId: "kp-det-special", area: "特殊行列式速杀" },
    { levelId: "ex-2", qId: "ex-2-1", kpId: "kp-mat-adj-rank", area: "伴随矩阵 A* 全家桶" },
    { levelId: "ex-3", qId: "ex-3-1", kpId: "kp-mat-eq", area: "矩阵方程配凑求逆" },
    { levelId: "ex-4", qId: "ex-4-1", kpId: "kp-mat-rank1", area: "秩 1 矩阵与高次幂" },
    { levelId: "ex-5", qId: "ex-5-2", kpId: "kp-eig-reverse", area: "特征值逆向反推" },
    { levelId: "ex-6", qId: "ex-6-2", kpId: "kp-geo-surface", area: "空间解析几何与曲面" }
  ];

  return {
    COURSE_TRACKS,
    GROUPS,
    ITEMS,
    ITEM_MAP,
    EXAM_TYPES,
    COVERAGE_ACHIEVEMENTS,
    DIAGNOSTIC_SPEC,
    resolveQuestionKpId,
    resolveExamItemType,
    resolveExamItemKpIds
  };
})();
