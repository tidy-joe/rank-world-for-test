// 分析之下 · 数学分析多条学习路径定义（综合路线 / 计算强攻线 / 证明理论线 / 备考快车道）
window.MATHAN_PATHS = [
  {
    id: "ma-standard",
    track: "engineering",
    name: "综合进阶路线",
    shortName: "综合路线",
    icon: "🧭",
    color: "#58CC02",
    source: "大邮数学集 · 数学分析上/下 10 大模块",
    desc: "完整 10 大模块 40 关标准天梯：从 ε–N 极限出发，一路打通导数、中值定理、不定积分与定积分、常微分方程、多元微分、重积分、曲线曲面积分，直到无穷级数与傅里叶。",
    guideWelcome: "当前是「综合进阶路线」（共 40 关）！大肥鱼陪你从极限 ε–N 的码头一路游到级数傅里叶的终点，一关一关把数分上册下册全部拿下～",
    useAllChapters: true
  },
  {
    id: "ma-calc",
    track: "engineering",
    name: "计算强攻线",
    shortName: "计算强攻",
    icon: "🧮",
    color: "#1CB0F6",
    source: "大邮数学集 · 数分计算题主线",
    desc: "专攻数分考场的计算得分盘：极限与导数、中值定理与积分、微分方程与重积分、曲线曲面积分与级数，四大计算阵地 27 关连成一线，练到看见题就能动笔！",
    guideWelcome: "切换到了「🧮 计算强攻线」（共 27 关）！这里不绕弯子，题题都是要动手算的硬功夫——大肥鱼陪你从等价无穷小一路算到傅里叶展开！",
    stages: [
      {
        id: "mc-1",
        code: "CALC 1",
        title: "极限与导数计算引擎",
        kp: "等价无穷小 · 导数定义 · 复合/隐函数/参数求导",
        color: "#1CB0F6",
        colorDark: "#1488C4",
        icon: "🎯",
        guideIntro: "计算题是数分考场上最稳的得分盘！这一站大肥鱼带你从等价无穷小与两个重要极限起步，把导数定义、复合求导、隐函数与参数方程求导一路练成肌肉记忆。",
        noteChapterId: "ch2",
        chestReward: { gems: 30, xp: 25, title: "极限求导速算宝箱" },
        levelIds: ["1-2", "1-4", "2-1", "2-2", "2-3", "2-4"]
      },
      {
        id: "mc-2",
        code: "CALC 2",
        title: "中值定理与积分计算全线",
        kp: "洛必达与泰勒 · 换元与分部 · 变限积分与对称性",
        color: "#FF9600",
        colorDark: "#D97706",
        icon: "🧮",
        guideIntro: "中值定理是极限的加速器，换元与分部是不定积分的两把主钥匙！大肥鱼陪你先用洛必达与泰勒秒掉未定式，再把不定积分、定积分与变限积分一口气算到稳准狠。",
        noteChapterId: "ch4",
        chestReward: { gems: 40, xp: 35, title: "积分换元秘钥宝箱" },
        levelIds: ["3-2", "3-4", "4-2", "4-3", "4-4", "5-2", "5-3"]
      },
      {
        id: "mc-3",
        code: "CALC 3",
        title: "常微分方程与重积分计算",
        kp: "一阶线性 · 可降阶 · 二重与三重积分",
        color: "#2B70C9",
        colorDark: "#1E5AA8",
        icon: "🧬",
        guideIntro: "从变化率到空间体积，这一站专练两大计算主力：常微分方程先认类型再套公式，重积分先画区域再选坐标。大肥鱼带你稳稳拿下下册计算题的半壁江山！",
        noteChapterId: "ch8",
        chestReward: { gems: 50, xp: 40, title: "方程与重积分宝箱" },
        levelIds: ["6-2", "6-3", "6-4", "7-2", "8-2", "8-3", "8-4"]
      },
      {
        id: "mc-4",
        code: "CALC 4",
        title: "曲线曲面积分与级数计算",
        kp: "格林/高斯/斯托克斯 · 幂级数 · 展开与求和",
        color: "#E67E22",
        colorDark: "#C2410C",
        icon: "🌀",
        guideIntro: "终极计算阵地！三大公式把曲线曲面积分化繁为简，正项审敛、幂级数收敛域与和函数、傅里叶展开轮番登场。大肥鱼陪你啃下这块最硬的计算骨头，上考场直接开算！",
        noteChapterId: "ch9",
        chestReward: { gems: 60, xp: 50, title: "计算强攻大满贯宝箱" },
        levelIds: ["9-1", "9-2", "9-3", "9-4", "10-1", "10-3", "10-4"]
      }
    ]
  },
  {
    id: "ma-theory",
    track: "engineering",
    name: "证明与理论线",
    shortName: "证明理论",
    icon: "📜",
    color: "#8B5CF6",
    source: "大邮数学集 · 数分证明与概念主线",
    desc: "以定义、定理与证明为主线：从 ε–N 语言与连续性理论，到中值定理、变限积分与反常积分，再到级数审敛与函数展开，14 关把数分证明题的逻辑链一环环扣紧！",
    guideWelcome: "切换到了「📜 证明与理论线」（共 14 关）！这里专治“看得懂却不会证”——大肥鱼陪你把定义吃透、把定理条件抠清，证明题也能写得行云流水！",
    stages: [
      {
        id: "mt-1",
        code: "THEORY 1",
        title: "ε–N 语言与连续性理论",
        kp: "ε–N · 间断点分类 · 多元极限与连续",
        color: "#8B5CF6",
        colorDark: "#6D28D9",
        icon: "📜",
        guideIntro: "证明题的底气来自定义！大肥鱼带你用 ε–N 语言啃下数列极限，理清连续与间断点的逻辑链，再把极限与连续推广到多元情形，打牢整座数分大厦的理论地基。",
        noteChapterId: "ch1",
        chestReward: { gems: 30, xp: 25, title: "ε–N 启航宝箱" },
        levelIds: ["1-1", "1-3", "1-4", "7-1"]
      },
      {
        id: "mt-2",
        code: "THEORY 2",
        title: "中值定理与极值理论",
        kp: "罗尔 · 拉格朗日 · 柯西 · 单调与极值",
        color: "#A855F7",
        colorDark: "#7E22CE",
        icon: "⛰️",
        guideIntro: "微分中值定理是导数部分的灵魂，也是证明题的第一考点！这一站大肥鱼陪你吃透罗尔、拉格朗日与柯西三大定理的条件与结论，再用导数严密判断单调性、极值与最值。",
        noteChapterId: "ch3",
        chestReward: { gems: 35, xp: 30, title: "中值定理宝箱" },
        levelIds: ["3-1", "3-3", "3-4"]
      },
      {
        id: "mt-3",
        code: "THEORY 3",
        title: "积分理论：变限积分与反常积分",
        kp: "原函数 · 微积分基本定理 · 变限积分 · 反常积分",
        color: "#FF4B4B",
        colorDark: "#DC2626",
        icon: "📊",
        guideIntro: "积分不只是算面积，更是一套严密的极限理论！大肥鱼带你从原函数与微积分基本定理出发，练熟变限积分求导，再用极限语言判别无穷区间与瑕积分的收敛性。",
        noteChapterId: "ch5",
        chestReward: { gems: 40, xp: 35, title: "变限积分宝箱" },
        levelIds: ["4-1", "5-1", "5-3", "5-4"]
      },
      {
        id: "mt-4",
        code: "THEORY 4",
        title: "级数审敛与函数展开理论",
        kp: "正项审敛 · 交错与任意项 · 幂级数与傅里叶",
        color: "#D81B60",
        colorDark: "#BE185D",
        icon: "♾️",
        guideIntro: "无穷多项相加，凭什么收敛到一个确定的数？这一站大肥鱼带你分清绝对收敛与条件收敛，掌握正项与交错级数的审敛准则，再用收敛定理统筹幂级数展开与傅里叶级数。",
        noteChapterId: "ch10",
        chestReward: { gems: 50, xp: 40, title: "级数审敛王冠宝箱" },
        levelIds: ["10-1", "10-2", "10-4"]
      }
    ]
  },
  {
    id: "ma-exam-fasttrack",
    track: "exam",
    name: "北邮期末·备考快车道",
    shortName: "备考快车道",
    icon: "🎓",
    color: "#E11D48",
    source: "备考专用轨道 · 直击《大邮数学集》数学分析 97 套真卷高频大题",
    desc: "工程直觉与期末提分彻底分流！12 关精准覆盖多元极限与可微性、方向导数与梯度、拉格朗日乘数法、格林/高斯/斯托克斯三大公式、幂级数求和与傅里叶级数，学完直奔大邮整卷试炼！",
    guideWelcome: "欢迎切入「🎓 北邮期末·备考快车道」（12 关极限提分）！这里彻底剥离冷门拓展，专攻《大邮数学集》97 套真卷的高频大题，刷完直接上考场！",
    stages: [
      {
        id: "ef-1",
        code: "快车道 1",
        title: "多元极限、连续与方向导数",
        kp: "多元极限 · 连续 · 偏导 · 可微 · 方向导数",
        color: "#E11D48",
        colorDark: "#BE123C",
        icon: "🌐",
        guideIntro: "快车道第一站直击下册期中高频：二元极限是否存在、偏导存在与可微性的关系、方向导数最大值等于梯度模，这些判断与计算几乎每套真卷都会露面！",
        noteChapterId: "ma-exam-multivar",
        chestReward: { gems: 40, xp: 35, title: "多元可微速杀宝箱" },
        levelIds: ["ex-1", "ex-2", "7-1"]
      },
      {
        id: "ef-2",
        code: "快车道 2",
        title: "多元极值与拉格朗日乘数法",
        kp: "多元极值 · 条件极值 · 拉格朗日乘数法",
        color: "#F97316",
        colorDark: "#C2410C",
        icon: "⛰️",
        guideIntro: "多元极值大题是下册期末的常客：先求驻点再用 AC − B^{2} 判别，遇到约束条件就上拉格朗日乘数法，配合单调性与最值理论，把最值大题稳稳收入囊中！",
        noteChapterId: "ma-exam-extremum",
        chestReward: { gems: 45, xp: 40, title: "条件极值速杀宝箱" },
        levelIds: ["7-4", "ex-3", "3-3"]
      },
      {
        id: "ef-3",
        code: "快车道 3",
        title: "格林、高斯、斯托克斯三大公式",
        kp: "格林公式 · 高斯公式 · 斯托克斯公式",
        color: "#E67E22",
        colorDark: "#C2410C",
        icon: "🌀",
        guideIntro: "曲线曲面积分压轴题的破题钥匙就是三大公式！补线用格林、补面用高斯、空间闭曲线用斯托克斯，再留意奇点挖洞与曲面外侧定向，一道大题就能拉开分差。",
        noteChapterId: "ma-exam-integral",
        chestReward: { gems: 50, xp: 45, title: "三大公式通关宝箱" },
        levelIds: ["9-2", "ex-4", "ex-5"]
      },
      {
        id: "ef-4",
        code: "快车道 4",
        title: "级数审敛、幂级数与傅里叶",
        kp: "级数审敛 · 幂级数求和 · 傅里叶级数",
        color: "#D81B60",
        colorDark: "#BE185D",
        icon: "♾️",
        guideIntro: "终章快车道收官之战：正项与交错级数审敛、幂级数收敛域与和函数、傅里叶级数展开与间断点取值，全是期末压轴高频大题，拿下它直接冲整卷试炼！",
        noteChapterId: "ma-exam-series",
        chestReward: { gems: 60, xp: 50, title: "期末 90+ 冲刺王冠宝箱" },
        levelIds: ["10-3", "ex-6", "10-4"]
      }
    ]
  }
];
