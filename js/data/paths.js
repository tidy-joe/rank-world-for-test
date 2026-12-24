// 矩阵之下 · 多条学习路径定义
// 复现工作区文件中的全部学习路径：
// 1. 综合直觉路线（Demo知识点分类.md：1→2→3→5→4→6→7→8→9→10）
// 2. 空间视角线（线性代数三视角知识卡片库.html · 空间视角）
// 3. 方程组视角线（线性代数三视角知识卡片库.html · 方程组视角）
// 4. 矩阵视角线（线性代数三视角知识卡片库.html · 矩阵视角）
// 5. 四线汇流·图谱路线（线性代数知识图谱_补完版.html · 四支线→中央车站→换基主线）

window.LINALG_PATHS = [
  {
    id: "standard",
    track: "engineering",
    name: "综合直觉路线",
    shortName: "综合路线",
    icon: "🧭",
    color: "#58CC02",
    source: "Demo知识点分类 · 1→2→3→5→4→6→7→8→9→10",
    desc: "完整 10 大模块 40 关标准天梯：从向量箭头直觉出发，循序渐进覆盖期末高频与数值稳定性大满贯。",
    guideWelcome: "当前是「综合直觉路线」（共 40 关）！这是最完整的全模块天梯，大肥鱼陪你一关一关打通全书～",
    useAllChapters: true
  },
  {
    id: "space",
    track: "engineering",
    name: "空间视角线",
    shortName: "空间视角",
    icon: "🌌",
    color: "#1CB0F6",
    source: "三视角卡片库 · 空间视角（看见什么）",
    desc: "按几何直观生长：从一根箭头出发，一路看见张成、基底标尺、空间压扁、面积伸缩、不变主轴与圆变椭圆！",
    guideWelcome: "切换到了「空间视角线」！闭上眼睛想象几何画面——向量是箭头、矩阵是变形、SVD 是把圆拉成椭圆哟～",
    stages: [
      {
        id: "sp-1",
        code: "SPACE 1",
        title: "箭头、张成与不共线",
        kp: "向量 → 张成 → 线性无关",
        color: "#58CC02",
        colorDark: "#46A302",
        icon: "🧭",
        guideIntro: "先建立最直观的空间感：向量是有方向的箭头，线性组合拼出张成空间，不共线才能撑起新维度。",
        noteChapterId: "ch1",
        chestReward: { gems: 25, xp: 20, title: "空间启航宝箱" },
        levelIds: ["1-1", "1-2", "1-3"]
      },
      {
        id: "sp-2",
        code: "SPACE 2",
        title: "基 = 标尺与换基",
        kp: "基与维数 → 斜基坐标 → 过渡矩阵",
        color: "#1CB0F6",
        colorDark: "#1488C4",
        icon: "📐",
        guideIntro: "换一套尺子量同一个几何点：理解基如何作为空间标尺，以及换基时坐标怎么跟着变。",
        noteChapterId: "ch2",
        chestReward: { gems: 30, xp: 25, title: "基底标尺宝箱" },
        levelIds: ["2-1", "2-2", "2-3"]
      },
      {
        id: "sp-3",
        code: "SPACE 3",
        title: "形变、压扁与面积伸缩",
        kp: "变换复合 → 核与像 → 秩 → 行列式面积",
        color: "#CE82FF",
        colorDark: "#A54CE0",
        icon: "🔮",
        guideIntro: "矩阵让整个网格运动起来！看清哪些方向被压进核空间，哪些面积被行列式放大或翻转。",
        noteChapterId: "ch5",
        chestReward: { gems: 35, xp: 30, title: "空间形变宝箱" },
        levelIds: ["3-1", "5-1", "5-2", "3-2"]
      },
      {
        id: "sp-4",
        code: "SPACE 4",
        title: "不变方向与主轴",
        kp: "特征向量 → 主轴对角化 → 旋转无实特征轨",
        color: "#2B70C9",
        colorDark: "#1E5299",
        icon: "⚡",
        guideIntro: "在空间翻天覆地的形变里，找出纹丝不动只做伸缩的「不变主轴」——特征向量！",
        noteChapterId: "ch7",
        chestReward: { gems: 40, xp: 35, title: "不变主轴宝箱" },
        levelIds: ["7-1", "7-2", "7-3"]
      },
      {
        id: "sp-5",
        code: "SPACE 5",
        title: "刚体正交、能量碗与圆变椭圆",
        kp: "正交刚体 → 能量地形正定碗 → SVD 圆变椭圆",
        color: "#FF6B9D",
        colorDark: "#D64576",
        icon: "🌀",
        guideIntro: "空间视角的终极审美：正交保持刚体不变形，正定是向上开口的能量碗，SVD 把单位圆拉成椭圆！",
        noteChapterId: "ch8",
        chestReward: { gems: 60, xp: 50, title: "空间视角通关宝箱" },
        levelIds: ["8-1", "9-3", "8-3"]
      }
    ]
  },
  {
    id: "equation",
    track: "engineering",
    name: "方程组视角线",
    shortName: "方程组视角",
    icon: "⚖️",
    color: "#FF9600",
    source: "三视角卡片库 · 方程组视角（能不能解）",
    desc: "按解题过程生长：从「Ax=b 能不能解」出发，搞懂独立约束、自由变量、特解+零空间、特征方程到无解时的最小二乘！",
    guideWelcome: "切换到了「方程组视角线」！这条路径专攻解题核心：能不能解、有几个解、怎么把通解一网打尽！",
    stages: [
      {
        id: "eq-1",
        code: "EQ 1",
        title: "可解条件与配出目标 b",
        kp: "Ax=b 有解判定 → 线性组合 → 线性相关",
        color: "#FF9600",
        colorDark: "#CC7800",
        icon: "🎯",
        guideIntro: "解方程的第一问：目标 b 到底能不能用系数矩阵的列配出来？",
        noteChapterId: "ch4",
        chestReward: { gems: 25, xp: 20, title: "可解判据宝箱" },
        levelIds: ["4-3", "1-2", "1-3"]
      },
      {
        id: "eq-2",
        code: "EQ 2",
        title: "齐次解、自由变量与零空间",
        kp: "基础解系 → 核空间 → 秩-零化度",
        color: "#FF4B4B",
        colorDark: "#D63333",
        icon: "🕳️",
        guideIntro: "齐次方程 Ax=0 的解构成零空间，自由变量的个数 = 未知数个数 n 减去独立约束数 r(A)！",
        noteChapterId: "ch5",
        chestReward: { gems: 30, xp: 25, title: "自由变量宝箱" },
        levelIds: ["4-2", "5-1", "5-2"]
      },
      {
        id: "eq-3",
        code: "EQ 3",
        title: "唯一解、逆矩阵与不可能性",
        kp: "逆矩阵 → 行列式分母 → 不可能性反证",
        color: "#E5A400",
        colorDark: "#B88200",
        icon: "🔑",
        guideIntro: "什么时候对任意 b 都有唯一解？逆矩阵、det≠0 与不可能性侦探带你彻底打通！",
        noteChapterId: "ch4",
        chestReward: { gems: 35, xp: 30, title: "唯一解密钥宝箱" },
        levelIds: ["4-1", "3-2", "4-4"]
      },
      {
        id: "eq-4",
        code: "EQ 4",
        title: "(A−λI)x=0 与系统解耦",
        kp: "特征方程非零解 → 对角化解耦 → 期末高频",
        color: "#2B70C9",
        colorDark: "#1E5299",
        icon: "⚡",
        guideIntro: "特征值本质上就是让齐次方程 (A−λE)x=0 有非零解的特殊 λ，对角化则是把耦合方程彻底拆开！",
        noteChapterId: "ch7",
        chestReward: { gems: 40, xp: 35, title: "方程解耦宝箱" },
        levelIds: ["7-1", "7-2", "7-4"]
      },
      {
        id: "eq-5",
        code: "EQ 5",
        title: "无解投影、极小判据与病态系统",
        kp: "最小二乘法方程 → 正定极小 → 误差放大",
        color: "#6366F1",
        colorDark: "#4648C7",
        icon: "📊",
        guideIntro: "现实方程组常常无解或带噪：法方程求最近近似解，正定性保证唯一极小值，条件数预警病态误差！",
        noteChapterId: "ch8",
        chestReward: { gems: 60, xp: 50, title: "方程视角通关宝箱" },
        levelIds: ["8-2", "9-3", "10-3"]
      }
    ]
  },
  {
    id: "matrix",
    track: "engineering",
    name: "矩阵视角线",
    shortName: "矩阵视角",
    icon: "🧊",
    color: "#CE82FF",
    source: "三视角卡片库 · 矩阵视角（怎么算）",
    desc: "按运算结构生长：从矩阵乘法、行列式、伴随分块、逆与秩，一路进阶到相似对角化、合同标准形、SVD 与条件数！",
    guideWelcome: "切换到了「矩阵视角线」！这是最硬核的运算与分解路线——乘法、伴随、对角化、合同标准形与 SVD 一气呵成！",
    stages: [
      {
        id: "mx-1",
        code: "MATRIX 1",
        title: "乘法、行列式与伴随分块",
        kp: "AB≠BA → 行列式计算 → 伴随与分块",
        color: "#CE82FF",
        colorDark: "#A54CE0",
        icon: "🔮",
        guideIntro: "先练熟矩阵最核心的代数运算：乘法非交换性、行列式速算与伴随/分块公式。",
        noteChapterId: "ch3",
        chestReward: { gems: 30, xp: 25, title: "矩阵运算宝箱" },
        levelIds: ["3-1", "3-2", "3-3"]
      },
      {
        id: "mx-2",
        code: "MATRIX 2",
        title: "逆矩阵、秩与映射反演",
        kp: "求逆 → 秩计算 → 线性性 → 反推矩阵",
        color: "#00CD9C",
        colorDark: "#00A37C",
        icon: "🔬",
        guideIntro: "从「算矩阵」到「由输入输出反推矩阵」，吃透逆矩阵与秩的代数结构。",
        noteChapterId: "ch6",
        chestReward: { gems: 35, xp: 30, title: "算子反演宝箱" },
        levelIds: ["4-1", "1-4", "6-1", "6-2"]
      },
      {
        id: "mx-3",
        code: "MATRIX 3",
        title: "特征值与相似对角化",
        kp: "Av=λv → P⁻¹AP=Λ → 期末综合",
        color: "#2B70C9",
        colorDark: "#1E5299",
        icon: "⚡",
        guideIntro: "相似变换把复杂方阵变成干干净净的对角阵，算高次幂 Aᵏ 从此轻而易举！",
        noteChapterId: "ch7",
        chestReward: { gems: 40, xp: 35, title: "相似对角宝箱" },
        levelIds: ["7-1", "7-2", "7-4"]
      },
      {
        id: "mx-4",
        code: "MATRIX 4",
        title: "正交矩阵与二次型标准形",
        kp: "正交化 → 合同变换 → 惯性指数 → 正定",
        color: "#E5A400",
        colorDark: "#B88200",
        icon: "⛰️",
        guideIntro: "正交矩阵满足 Q⁻¹=Qᵀ，把相似与合同合二为一，直接把二次型化为标准形！",
        noteChapterId: "ch9",
        chestReward: { gems: 45, xp: 40, title: "标准形金杯宝箱" },
        levelIds: ["8-1", "9-1", "9-2", "9-3"]
      },
      {
        id: "mx-5",
        code: "MATRIX 5",
        title: "SVD 分解与条件数体检",
        kp: "SVD 奇异值 → 分解总览 → 条件数 κ(A)",
        color: "#6366F1",
        colorDark: "#4648C7",
        icon: "🏆",
        guideIntro: "矩阵分解的终极皇冠：适用于任意形状矩阵的 SVD，以及衡量数值稳定性的条件数！",
        noteChapterId: "ch10",
        chestReward: { gems: 65, xp: 55, title: "矩阵视角通关宝箱" },
        levelIds: ["8-3", "8-4", "10-2"]
      }
    ]
  },
  {
    id: "graph",
    track: "engineering",
    name: "四线汇流·图谱路线",
    shortName: "四线图谱",
    icon: "🚉",
    color: "#FF6B9D",
    source: "知识图谱补完版 · 四支线 → 中央车站 → 换基主线",
    desc: "完整复现知识图谱骨架：依次走完「方程组线 / 空间线 / 计算线 / 内积正交线」，在「中央车站」汇合，再冲刺「换基主线」！",
    guideWelcome: "欢迎进入「四线汇流·图谱路线」！我们先走完四条平行支线，在可逆性中央车站汇合，再直奔换基主线登顶！",
    stages: [
      {
        id: "gr-1",
        code: "支线 1",
        title: "方程组线：相关、秩与解集",
        kp: "线性相关性 → 秩 → 齐次与非齐次解集",
        color: "#FF9600",
        colorDark: "#CC7800",
        icon: "⚖️",
        guideIntro: "第一支线：从向量相关性与秩出发，打通齐次基础解系与非齐次通解结构。",
        noteChapterId: "ch4",
        chestReward: { gems: 25, xp: 20, title: "方程支线宝箱" },
        levelIds: ["1-3", "4-2", "4-3"]
      },
      {
        id: "gr-2",
        code: "支线 2",
        title: "空间线：行列式与四大空间",
        kp: "行列式缩放 → 核与像空间 → 秩-零化度",
        color: "#1CB0F6",
        colorDark: "#1488C4",
        icon: "🌌",
        guideIntro: "第二支线：看清行列式的空间缩放，与核空间、像空间的维度守恒。",
        noteChapterId: "ch5",
        chestReward: { gems: 25, xp: 20, title: "空间支线宝箱" },
        levelIds: ["3-2", "5-1", "5-2"]
      },
      {
        id: "gr-3",
        code: "支线 3",
        title: "计算线：求逆、分块与反推",
        kp: "AA⁻¹=E → 伴随分块 → 黑箱反推",
        color: "#CE82FF",
        colorDark: "#A54CE0",
        icon: "🧮",
        guideIntro: "第三支线：掌握求逆、伴随分块与由像反推映射的核心计算主力。",
        noteChapterId: "ch3",
        chestReward: { gems: 30, xp: 25, title: "计算支线宝箱" },
        levelIds: ["4-1", "3-3", "6-2"]
      },
      {
        id: "gr-4",
        code: "支线 4",
        title: "内积正交线：垂直、正交化与最小二乘",
        kp: "内积垂直 → 施密特正交化 → 最小二乘投影",
        color: "#58CC02",
        colorDark: "#46A302",
        icon: "📐",
        guideIntro: "第四支线：有了内积才谈得上垂直！从点积出发造正交基、用投影驯服无解方程。",
        noteChapterId: "ch8",
        chestReward: { gems: 35, xp: 30, title: "正交支线宝箱" },
        levelIds: ["1-1", "8-1", "8-2"]
      },
      {
        id: "gr-5",
        code: "中央车站",
        title: "可逆性六等价 · 四线总汇合",
        kp: "det≠0 ⇔ r=n ⇔ 可逆 ⇔ 唯一解 ⇔ 核={0} ⇔ 对偶",
        color: "#FF4B4B",
        colorDark: "#D63333",
        icon: "🚉",
        guideIntro: "四条支线在这里轰然汇合！散落在不同章节的命题，其实是「满秩可逆」的同一件事！",
        noteChapterId: "ch4",
        chestReward: { gems: 50, xp: 45, title: "中央车站枢纽宝箱" },
        levelIds: ["4-4", "5-4", "10-1"]
      },
      {
        id: "gr-6",
        code: "换基主线",
        title: "换基 → 特征 → 二次型 → SVD 终极解耦",
        kp: "过渡矩阵 → 对角化 → 合同标准形 → SVD → 大满贯",
        color: "#6366F1",
        colorDark: "#4648C7",
        icon: "👑",
        guideIntro: "离开中央车站，踏上换基主线：把复杂耦合系统一路降耦到最简对角与 SVD 大满贯！",
        noteChapterId: "ch10",
        chestReward: { gems: 90, xp: 75, title: "图谱登顶王冠宝箱" },
        levelIds: ["2-3", "7-2", "9-2", "8-3", "10-4"]
      }
    ]
  },
  {
    id: "exam-fasttrack",
    track: "exam",
    name: "北邮期末·备考快车道",
    shortName: "备考快车道",
    icon: "🎓",
    color: "#E11D48",
    source: "备考专用轨道 · 直击《大邮数学集》21 套期末 6 大高频割裂盲区（跳过非考 SVD/条件数）",
    desc: "工程直觉与期末提分彻底分流！12 关精准覆盖：特殊行列式、伴随阵 A*、矩阵方程配凑、秩 1 矩阵、逆向反推与空间解析几何曲面投影，学完直奔大邮整卷试炼！",
    guideWelcome: "欢迎切入「🎓 北邮期末·备考快车道」（12 关极限提分）！这里彻底剥离了不考的工程拓展，专攻《大邮数学集》高频提分点，刷完直接上考场！",
    stages: [
      {
        id: "ef-1",
        code: "快车道 1",
        title: "行列式速杀与伴随矩阵 A* 全家桶",
        kp: "行和相等/循环行列式 · r(A*) 三段论 · 分块伴随（18–21/21 套必考）",
        color: "#E11D48",
        colorDark: "#B91C1C",
        icon: "⚡",
        guideIntro: "直击试卷第一大割裂点：把特殊行列式技巧和伴随矩阵 A* 全家桶公式一次拿下！",
        noteChapterId: "exam-det-adj",
        chestReward: { gems: 40, xp: 35, title: "伴随速杀宝箱" },
        levelIds: ["ex-1", "ex-2", "3-3"]
      },
      {
        id: "ef-2",
        code: "快车道 2",
        title: "矩阵方程配凑与秩 1 矩阵高次幂",
        kp: "因式分解求逆 · A=αβᵀ 幂与迹 · 齐次基础解系（14–20/21 套必考）",
        color: "#F97316",
        colorDark: "#C2410C",
        icon: "🔥",
        guideIntro: "抽象方阵证可逆 90% 靠配凑单位阵 E；秩 1 矩阵 αβᵀ 的高次幂与迹 10 秒出答案！",
        noteChapterId: "exam-eq-rank1",
        chestReward: { gems: 45, xp: 40, title: "配方破局宝箱" },
        levelIds: ["ex-3", "ex-4", "4-2"]
      },
      {
        id: "ef-3",
        code: "快车道 3",
        title: "方程通解、相似对角化与逆向反推",
        kp: "非齐次解集 · P⁻¹AP 换列 · 给标准形反求对称阵 A（17–21/21 套必考）",
        color: "#7C3AED",
        colorDark: "#5B21B6",
        icon: "🎯",
        guideIntro: "专治期末大题「反着考」：掌握 AAᵀ 与 AᵀA 同非零特征值、以及 E - q₃q₃ᵀ 一步反求 A！",
        noteChapterId: "exam-reverse",
        chestReward: { gems: 55, xp: 45, title: "压轴反推宝箱" },
        levelIds: ["4-3", "7-2", "ex-5"]
      },
      {
        id: "ef-4",
        code: "快车道 4",
        title: "二次型、空间解析几何与考前终审",
        kp: "合同惯性指数 · 直线平面/投影/二次曲面 · 期末压轴（12–21/21 套必考）",
        color: "#D97706",
        colorDark: "#B45309",
        icon: "👑",
        guideIntro: "补齐北邮合卷独有的空间解析几何（直线、立体投影、单/双叶双曲面），通关后直接冲整卷试炼！",
        noteChapterId: "exam-geo-quad",
        chestReward: { gems: 100, xp: 80, title: "期末 90+ 冲刺王冠宝箱" },
        levelIds: ["9-2", "ex-6", "9-4"]
      }
    ]
  }
];
