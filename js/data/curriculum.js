// 矩阵之下 · 课程大纲与元数据（沿用 Demo知识点分类.md 推荐教学顺序：1→2→3→5→4→6→7→8→9→10）
window.LINALG_CURRICULUM = {
  meta: {
    title: "矩阵之下 · Under the Matrix",
    subtitle: "沿用 10 大知识模块学习路线 · 从向量直觉到考研/期末真题",
    totalChapters: 10,
    totalLevels: 40
  },
  chapters: [
    {
      id: "ch1",
      order: 1,
      code: "UNIT 1",
      title: "向量、线性组合与张成空间",
      kp: "KP01–KP04",
      color: "#58CC02",
      colorDark: "#46A302",
      colorLight: "#E5F9D4",
      icon: "🧭",
      guideIntro: "欢迎来到线性代数的起点！这一章我们从「箭头（向量）」出发，搞懂线性组合、张成空间 Span 和线性相关性。",
      keyNotes: [
        "向量同时具备方向与长度；加法遵循首尾相接（平行四边形法则），数乘改变长度与正反方向。",
        "线性组合 c₁v₁ + c₂v₂ + … 所能到达的全部点的集合，叫做这组向量的张成空间（Span）。",
        "向量组线性相关 ⟺ 至少有一个向量可以由其余向量线性表示（存在冗余方向）。",
        "向量组生成空间的维数 = 该向量组的秩（极大线性无关组所含向量的个数）。"
      ],
      chestReward: { gems: 30, xp: 25, title: "向量启航宝箱" },
      levels: [
        { id: "1-1", title: "向量运算与方向投影", type: "基础概念", xp: 20, gems: 10, guideTip: "记住：点积 u·v = 0 说明两向量垂直，反向向量相加等于零向量！" },
        { id: "1-2", title: "线性组合与张成空间", type: "直觉构建", xp: 25, gems: 12, guideTip: "问自己：手里这几根向量，能不能拼出目标点？共线的话只能张成一条直线哦。" },
        { id: "1-3", title: "线性相关与极大无关组", type: "期末高频", xp: 30, gems: 15, guideTip: "把向量按列排成矩阵做行变换，非零行的个数就是秩（维数）！" },
        { id: "1-4", title: "章节试炼：空间维度挑战", type: "章节Boss", xp: 45, gems: 25, isBoss: true, guideTip: "这一关融合了北邮期末真题风格，稳住心态，注意维数与线性表示的陷阱！" }
      ]
    },
    {
      id: "ch2",
      order: 2,
      code: "UNIT 2",
      title: "基、维数与坐标变换",
      kp: "KP07",
      color: "#1CB0F6",
      colorDark: "#1488C4",
      colorLight: "#DDF4FF",
      icon: "📐",
      guideIntro: "同一个向量，换一套「尺子（基）」，写出来的坐标数字就完全不同！掌握基变换，你就看穿了矩阵的本质。",
      keyNotes: [
        "n 维空间的基 = 任意 n 个线性无关的向量（既不冗余，又能张成全空间）。",
        "若 v = x₁b₁ + x₂b₂，则 (x₁, x₂)ᵀ 是 v 在基 {b₁, b₂} 下的坐标。",
        "过渡矩阵 P 满足 (β₁, …, βₙ) = (α₁, …, αₙ)P；坐标变换公式为 X = PY（注意方向与基变换相反！）。",
        "稀疏表示的核心：选对基底（如频率基、特征基），复杂信号只需极少系数就能表示。"
      ],
      chestReward: { gems: 35, xp: 30, title: "基底罗盘宝箱" },
      levels: [
        { id: "2-1", title: "基的判定与维数", type: "核心定义", xp: 20, gems: 10, guideTip: "在 ℝⁿ 中，验证 n 个向量是不是基，只需看它们拼成的方阵行列式是否为 0！" },
        { id: "2-2", title: "斜基下的坐标计算", type: "计算技巧", xp: 25, gems: 12, guideTip: "求 v 在基 {b₁, b₂} 下的坐标，就是解方程 x₁b₁ + x₂b₂ = v。" },
        { id: "2-3", title: "过渡矩阵与换基公式", type: "期末高频", xp: 30, gems: 15, guideTip: "口诀：新基 = 旧基 × P，旧坐标 = P × 新坐标！" },
        { id: "2-4", title: "章节试炼：换基大师", type: "章节Boss", xp: 45, gems: 25, isBoss: true, guideTip: "综合考察基的判定、过渡矩阵与坐标逆推，加油！" }
      ]
    },
    {
      id: "ch3",
      order: 3,
      code: "UNIT 3",
      title: "矩阵变换、行列式与复合",
      kp: "KP06 / KP08 / KP13",
      color: "#CE82FF",
      colorDark: "#A54CE0",
      colorLight: "#F5E6FF",
      icon: "🔮",
      guideIntro: "矩阵不是枯燥的数字表格，它是「空间的动作」！这一章我们征服矩阵乘法顺序、行列式几何意义和伴随矩阵。",
      keyNotes: [
        "矩阵 A 的第 j 列就是标准基向量 eⱼ 经过变换后的落点 Aeⱼ。",
        "矩阵乘法代表变换的复合：ABv 是先做 B 再做 A，通常 AB ≠ BA（非交换性）。",
        "|det(A)| 是面积/体积缩放倍数；det(A) < 0 表示翻转了空间定向；det(A) = 0 表示空间被压扁（降维）。",
        "伴随矩阵核心公式：AA* = A*A = |A|E；对 n 阶矩阵有 |A*| = |A|ⁿ⁻¹，|kA| = kⁿ|A|。"
      ],
      chestReward: { gems: 40, xp: 35, title: "变换棱镜宝箱" },
      levels: [
        { id: "3-1", title: "矩阵乘法与非交换性", type: "几何直觉", xp: 25, gems: 12, guideTip: "先旋转再剪切 ≠ 先剪切再旋转，AB 是从右往左作用在向量上的！" },
        { id: "3-2", title: "行列式计算与几何意义", type: "核心计算", xp: 25, gems: 12, guideTip: "2×2 行列式是 ad - bc；行列式为 0 意味着面积/体积塌成 0！" },
        { id: "3-3", title: "伴随矩阵与分块行列式", type: "期末真题", xp: 30, gems: 15, guideTip: "牢记 AA* = |A|E 和分块对角矩阵的伴随公式！" },
        { id: "3-4", title: "章节试炼：变换与体积终审", type: "章节Boss", xp: 50, gems: 25, isBoss: true, guideTip: "小心行列式数乘系数 kⁿ 和矩阵乘积的秩！" }
      ]
    },
    {
      id: "ch4",
      order: 4,
      code: "UNIT 4",
      title: "线性方程组与可逆性",
      kp: "KP14 / KP20",
      color: "#FF9600",
      colorDark: "#CC7800",
      colorLight: "#FFF0D6",
      icon: "🎯",
      guideIntro: "按学习路线，我们先攻克方程组与逆矩阵！解 Ax = b 就像「预像狙击」——找出发射前的原位置。",
      keyNotes: [
        "方阵 A 可逆 ⟺ det(A) ≠ 0 ⟺ r(A) = n ⟺ Ax = 0 只有零解 ⟺ A 的列线性无关。",
        "齐次方程 Ax = 0 的基础解系含 n - r(A) 个线性无关的解向量。",
        "非齐次方程 Ax = b 有解 ⟺ r(A) = r(A|b) ⟺ b 属于 A 的列空间 col(A)。",
        "Ax = b 的通解 = 一个特解 xₚ + 对应齐次方程 Ax = 0 的通解。"
      ],
      chestReward: { gems: 40, xp: 35, title: "逆算子密钥宝箱" },
      levels: [
        { id: "4-1", title: "逆矩阵与可逆充要条件", type: "核心计算", xp: 25, gems: 12, guideTip: "2×2 逆矩阵口诀：主对角线互换，副对角线变号，再除以 ad - bc！" },
        { id: "4-2", title: "齐次方程与基础解系", type: "期末高频", xp: 30, gems: 15, guideTip: "自由变量个数 = 未知数个数 n - 系数矩阵的秩 r(A)。" },
        { id: "4-3", title: "非齐次解集与列空间", type: "结构理解", xp: 30, gems: 15, guideTip: "无解不是你算错了，而是目标 b 根本不在 A 的列空间里！" },
        { id: "4-4", title: "章节试炼：不可能性侦探", type: "章节Boss", xp: 50, gems: 25, isBoss: true, guideTip: "找出矛盾根源，或构造出矩阵的逆方程，向满星冲刺！" }
      ]
    },
    {
      id: "ch5",
      order: 5,
      code: "UNIT 5",
      title: "核空间、像空间与投影",
      kp: "KP11 / KP12",
      color: "#FF4B4B",
      colorDark: "#D63333",
      colorLight: "#FFE2E2",
      icon: "🕳️",
      guideIntro: "当矩阵把空间压扁，哪些向量消失成了 0？这就是「核（零空间）」！它是理解降秩、投影与信息丢失的钥匙。",
      keyNotes: [
        "核空间（零空间）ker(A) = { x | Ax = 0 }，是所有被压成零向量的输入集合。",
        "像空间（列空间）im(A) = col(A) = { Ax | x ∈ ℝⁿ }，维数等于秩 r(A)。",
        "秩-零化度定理：dim(col A) + dim(ker A) = n（列数 = 秩 + 零化度）。",
        "投影矩阵满足 P² = P（幂等性）；正交投影还满足对称性 Pᵀ = P，特征值只能是 0 或 1。"
      ],
      chestReward: { gems: 45, xp: 40, title: "降维观测站宝箱" },
      levels: [
        { id: "5-1", title: "零空间（核）与像空间", type: "核心概念", xp: 25, gems: 12, guideTip: "如果 Ax₁ = Ax₂，那么它们的差 (x₁ - x₂) 一定落在核空间里！" },
        { id: "5-2", title: "秩-零化度定理实战", type: "定理应用", xp: 30, gems: 15, guideTip: "记住黄金守恒律：输入维数 n = 存活维数 r(A) + 被压扁维数 dim(ker A)。" },
        { id: "5-3", title: "投影算子与不可逆降秩", type: "几何应用", xp: 30, gems: 15, guideTip: "投影做两次和做一次效果完全一样：P² = P，且降秩后丢失的信息再也找不回来了！" },
        { id: "5-4", title: "章节试炼：核空间防线", type: "章节Boss", xp: 50, gems: 30, isBoss: true, guideTip: "检验你对 AB=0、秩不等式与投影算子的深层理解！" }
      ]
    },
    {
      id: "ch6",
      order: 6,
      code: "UNIT 6",
      title: "线性映射与可辨识性",
      kp: "KP02 / KP07 / KP24",
      color: "#00CD9C",
      colorDark: "#00A37C",
      colorLight: "#D7FAF1",
      icon: "🔬",
      guideIntro: "给你一个看不见内部的「黑箱算子」，最少放几个探针就能彻底看穿它？这一章教你由像反推映射！",
      keyNotes: [
        "线性映射必须同时满足可加性 T(u+v)=T(u)+T(v) 和齐次性 T(cv)=cT(v)，特别地必有 T(0)=0。",
        "只要知道一组基的像 T(e₁), …, T(eₙ)，整个线性映射就被唯一确定了！",
        "若已知 T(v₁)=w₁, …, T(vₙ)=wₙ，则矩阵 A = [w₁ … wₙ][v₁ … vₙ]⁻¹（前提是 vᵢ 线性无关）。",
        "若观测探针线性相关，则映射在未探测的方向上不可辨识（解不唯一）。"
      ],
      chestReward: { gems: 45, xp: 40, title: "黑箱破译者宝箱" },
      levels: [
        { id: "6-1", title: "线性性判定与基的像", type: "概念辨析", xp: 25, gems: 12, guideTip: "快速排雷：凡是带平移常数项（如 x+1）或平方项（x²）的，都不是线性映射！" },
        { id: "6-2", title: "黑箱探针：反推矩阵", type: "逆向思维", xp: 30, gems: 15, guideTip: "用标准基 e₁=(1,0)ᵀ 和 e₂=(0,1)ᵀ 探测，输出直接拼成矩阵的两列！" },
        { id: "6-3", title: "非标准基反推与可辨识性", type: "进阶推理", xp: 30, gems: 15, guideTip: "若两次探针方向共线，就永远无法确定垂直方向上矩阵做了什么！" },
        { id: "6-4", title: "章节试炼：影子取证终审", type: "章节Boss", xp: 50, gems: 30, isBoss: true, guideTip: "把线性性、矩阵反演和可辨识性融会贯通！" }
      ]
    },
    {
      id: "ch7",
      order: 7,
      code: "UNIT 7",
      title: "特征值、特征向量与动力系统",
      kp: "KP09 / KP19",
      color: "#2B70C9",
      colorDark: "#1E5299",
      colorLight: "#DCEBFF",
      icon: "⚡",
      guideIntro: "线代最迷人的篇章！在矩阵翻天覆地的变换中，有些方向依然「稳如泰山」只伸缩不转向——它们就是特征向量！",
      keyNotes: [
        "Av = λv (v ≠ 0)：λ 是特征值，v 是特征向量；求解特征方程 det(A - λE) = 0。",
        "重要速算性质：特征值之和 = 迹 tr(A)；特征值之积 = 行列式 det(A)。",
        "不同特征值对应的特征向量线性无关；n 阶矩阵可对角化 ⟺ 有 n 个线性无关的特征向量。",
        "二维纯旋转矩阵（非 0°/180°）没有实特征向量，特征值为共轭复数 cosθ ± i sinθ。"
      ],
      chestReward: { gems: 50, xp: 45, title: "特征轨道宝箱" },
      levels: [
        { id: "7-1", title: "特征值与特征向量求解", type: "核心计算", xp: 30, gems: 15, guideTip: "善用迹（对角线和）= λ₁+λ₂ 和行列式 = λ₁λ₂，秒杀 2×2 特征值！" },
        { id: "7-2", title: "相似对角化与 P⁻¹AP", type: "期末高频", xp: 35, gems: 18, guideTip: "若 P⁻¹AP = Λ，则 P 的每一列正是对应对角元特征值的特征向量！" },
        { id: "7-3", title: "幂迭代与复数特征值", type: "动力直觉", xp: 35, gems: 18, guideTip: "反复乘 A 会让向量倒向绝对值最大的主特征值方向；纯旋转则没有实稳定轨！" },
        { id: "7-4", title: "章节试炼：特征空间统领", type: "章节Boss", xp: 55, gems: 30, isBoss: true, guideTip: "含北邮期末原味压轴选择，注意零向量不是特征向量、以及 A² 的特征向量陷阱！" }
      ]
    },
    {
      id: "ch8",
      order: 8,
      code: "UNIT 8",
      title: "正交化、最小二乘与 SVD",
      kp: "KP15–KP17",
      color: "#FF6B9D",
      colorDark: "#D64576",
      colorLight: "#FFE3ED",
      icon: "📊",
      guideIntro: "真实世界的数据总有噪声、方程组常常无解！这一章我们用正交基、最小二乘和奇异值分解 SVD 驯服现实数据。",
      keyNotes: [
        "正交矩阵满足 QᵀQ = E（即 Q⁻¹ = Qᵀ），保持向量长度与夹角不变，det(Q) = ±1。",
        "格拉姆-施密特正交化：每次减去新向量在已有正交基上的投影，留下纯垂直的残差。",
        "当 Ax = b 无解时，最小二乘解满足法方程 AᵀAx = Aᵀb，几何上是把 b 正交投影到 col(A)。",
        "SVD（A = UΣVᵀ）：任何矩阵变换都可以拆成「旋转 Vᵀ → 沿正交轴拉伸 Σ → 再旋转 U」，奇异值 σᵢ = √λᵢ(AᵀA)。"
      ],
      chestReward: { gems: 55, xp: 45, title: "奇异椭圆宝箱" },
      levels: [
        { id: "8-1", title: "正交矩阵与施密特正交化", type: "核心方法", xp: 30, gems: 15, guideTip: "正交矩阵的逆就是转置 Q⁻¹ = Qᵀ，算逆矩阵再也不用痛苦消元了！" },
        { id: "8-2", title: "最小二乘法与法方程", type: "工程核心", xp: 35, gems: 18, guideTip: "残差 e = b - Ax̂ 必须与 A 的每一列正交，于是 Aᵀ(b - Ax̂) = 0！" },
        { id: "8-3", title: "奇异值分解 SVD 直觉", type: "高阶进阶", xp: 35, gems: 18, guideTip: "奇异值永远非负！σ_min = 0 说明单位圆被压扁成了线段（矩阵奇异）。" },
        { id: "8-4", title: "章节试炼：正交与拟合大师", type: "章节Boss", xp: 55, gems: 30, isBoss: true, guideTip: "综合正交投影、最小二乘与 SVD 秩近似，拿下这一关！" }
      ]
    },
    {
      id: "ch9",
      order: 9,
      code: "UNIT 9",
      title: "二次型与正定性",
      kp: "KP18",
      color: "#E5A400",
      colorDark: "#B88200",
      colorLight: "#FFF5D1",
      icon: "⛰️",
      guideIntro: "从「碗」到「马鞍」：二次型决定了优化问题有没有唯一最低点！这是期末考与机器学习优化的必考重镇。",
      keyNotes: [
        "实二次型 f(x) = xᵀAx，其中 A 为实对称矩阵；交叉项 2aᵢⱼxᵢxⱼ 的系数要平分到 (i,j) 和 (j,i)。",
        "惯性定理：无论用什么可逆线性变换化标准形，正项数 p（正惯性指数）与负项数 q 唯一不变；合同 ⟺ 惯性指数相同。",
        "正定判定（实对称矩阵 A）：所有特征值 > 0 ⟺ 所有顺序主子式 > 0 ⟺ 正惯性指数 p = n。",
        "几何直觉：正定 = 向上开口的碗（极小值），不定 = 马鞍面，半正定 = 槽形谷底。"
      ],
      chestReward: { gems: 55, xp: 50, title: "正定金杯宝箱" },
      levels: [
        { id: "9-1", title: "二次型矩阵与合同变换", type: "基础技能", xp: 30, gems: 15, guideTip: "写二次型矩阵时，别忘了把交叉项系数除以 2 放到对称位置！" },
        { id: "9-2", title: "标准形与惯性指数", type: "期末高频", xp: 35, gems: 18, guideTip: "两个实对称矩阵合同，当且仅当它们有相同的正负惯性指数 (p, q)！" },
        { id: "9-3", title: "正定性判定与曲面地形", type: "核心应用", xp: 35, gems: 18, guideTip: "西尔维斯特准则：从左上角开始算 1 阶、2 阶、…、n 阶顺序主子式，全大于 0 才正定！" },
        { id: "9-4", title: "章节试炼：二次型终审", type: "章节Boss", xp: 60, gems: 35, isBoss: true, guideTip: "北邮期末真题难度，正定、合同与曲面类型一次打通！" }
      ]
    },
    {
      id: "ch10",
      order: 10,
      code: "UNIT 10",
      title: "线性泛函、对偶与条件数",
      kp: "KP21 / KP25",
      color: "#6366F1",
      colorDark: "#4648C7",
      colorLight: "#E6E7FF",
      icon: "🏆",
      guideIntro: "终章来袭！站在更高的视角看线性代数：行向量是「测量仪（线性泛函）」，条件数 κ 决定了数值计算会不会崩盘！",
      keyNotes: [
        "线性泛函 φ(x) = u·x 把向量映成一个标量（一次线性测量）；所有满足 u·x = 0 的方向是它的测量盲区。",
        "向量 2-范数 ‖x‖₂ = √(Σxᵢ²)；矩阵 2-范数 ‖A‖₂ = σ_max(A)（最大拉伸倍数）。",
        "条件数 κ₂(A) = ‖A‖₂‖A⁻¹‖₂ = σ_max / σ_min ≥ 1；正交矩阵条件数 κ₂(Q) = 1（最稳定）。",
        "当基底近乎平行时，κ(A) 极大（病态矩阵），输入微小噪声 δ 会被放大 κ 倍！"
      ],
      chestReward: { gems: 100, xp: 80, title: "线代大满贯王冠宝箱" },
      levels: [
        { id: "10-1", title: "线性泛函与对偶测量", type: "视角升维", xp: 35, gems: 18, guideTip: "行向量 uᵀ 就像一把尺子，沿着垂直于 u 的方向移动，读数 u·x 纹丝不动！" },
        { id: "10-2", title: "范数与条件数 κ(A)", type: "数值计算", xp: 35, gems: 18, guideTip: "条件数 = 最大奇异值 / 最小奇异值；κ 越接近 1 越稳，越大越危险！" },
        { id: "10-3", title: "病态系统与误差放大", type: "实战洞察", xp: 40, gems: 20, guideTip: "两条几乎平行的直线求交点，稍微抖动一点截距，交点就会飞到十万八千里外！" },
        { id: "10-4", title: "终章试炼：线代大满贯", type: "终极Boss", xp: 80, gems: 50, isBoss: true, guideTip: "恭喜走到最后！这是贯穿 10 大模块的终极综合考，拿下你的线代大师王冠！" }
      ]
    }
  ],
  achievements: [
    { id: "first_win", icon: "🌱", title: "初次破冰", desc: "完成任意 1 个关卡", condition: (s) => Object.keys(s.completedLevels).length >= 1, rewardGems: 15 },
    { id: "perfect_run", icon: "✨", title: "零失误学者", desc: "以 100% 准确率通关任意关卡", condition: (s) => s.perfectCount >= 1, rewardGems: 20 },
    { id: "combo_5", icon: "🔥", title: "连击风暴", desc: "单关达成 4 连击以上", condition: (s) => s.maxCombo >= 4, rewardGems: 20 },
    { id: "ch1_clear", icon: "🧭", title: "向量领航员", desc: "通关第 1 章全部 4 关", condition: (s) => ["1-1","1-2","1-3","1-4"].every(id => s.completedLevels[id]), rewardGems: 30 },
    { id: "halfway", icon: "🚀", title: "半程大师", desc: "累计通关 20 个关卡", condition: (s) => Object.keys(s.completedLevels).length >= 20, rewardGems: 60 },
    { id: "boss_slayer", icon: "👑", title: "Boss 终结者", desc: "通关 3 个 Boss 试炼关卡（含快车道 Boss）", condition: (s) => Object.keys(s.completedLevels).filter(id => id.endsWith("-4") || id === "ex-6").length >= 3, rewardGems: 40 },
    { id: "xp_500", icon: "⚡", title: "高能学霸", desc: "累计获得 500 XP", condition: (s) => s.xp >= 500, rewardGems: 35 },
    { id: "exam_sprint_clear", icon: "🎓", title: "备考快车道毕业", desc: "通关「北邮期末·备考快车道」全部 12 个关卡", condition: (s) => ["ex-1","ex-2","3-3","ex-3","ex-4","4-2","4-3","7-2","ex-5","9-2","ex-6","9-4"].every(id => s.completedLevels[id]), rewardGems: 80 },
    { id: "exam_paper_first", icon: "📝", title: "整卷首战告捷", desc: "完成任意 1 套《大邮数学集》整卷试炼", condition: (s) => Object.keys(s.examRecords || {}).length >= 1, rewardGems: 40 },
    { id: "grandmaster", icon: "🏆", title: "线性代数大满贯", desc: "通关 10 大标准模块全部 40 个关卡", condition: (s) => Object.keys(s.completedLevels).filter(id => !id.startsWith("ex-")).length >= 40, rewardGems: 150 }
  ],
  shopItems: [
    { id: "heart_refill", icon: "❤️", title: "满血复活剂", desc: "立即将生命值恢复至 5 颗心", price: 30, type: "consumable" },
    { id: "streak_freeze", icon: "🧊", title: "连胜冻结盾", desc: "保护你的学习连胜记录不中断（+1 个）", price: 45, type: "consumable" },
    { id: "title_eigen", icon: "⚡", title: "称号：特征值猎手", desc: "在侧边栏佩戴炫酷专属称号", price: 60, type: "cosmetic", badgeText: "特征值猎手" },
    { id: "title_svd", icon: "🔮", title: "称号：降维观测者", desc: "在侧边栏佩戴炫酷专属称号", price: 80, type: "cosmetic", badgeText: "降维观测者" },
    { id: "title_grand", icon: "👑", title: "称号：满秩大宗师", desc: "线性代数最高荣誉称号", price: 150, type: "cosmetic", badgeText: "满秩大宗师" }
  ]
};
