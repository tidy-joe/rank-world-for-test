// 分析之下 · 数学分析考点图鉴（《大邮数学集》数学分析 10 大模块 · 46 个关卡级考点：40 关天梯 + 6 关备考快车道）
// 用于：1) 考点图鉴收集墙与覆盖成就 2) 答题提示中的考点定位与核心公式/避坑 3) 题库总览筛选
window.MATHAN_KP_CATALOG = (function () {
  // 10 大模块（与 mathan-curriculum.js 的章节一一对应）
  const GROUPS = [
    { id: "ch1",  name: "一、极限与连续",             icon: "🎯", color: "#58CC02", summary: "ε–N 语言 · 等价无穷小 · 连续与间断点分类" },
    { id: "ch2",  name: "二、导数与微分",             icon: "📐", color: "#1CB0F6", summary: "导数定义 · 复合/隐函数/参数方程求导 · 高阶导数" },
    { id: "ch3",  name: "三、微分中值定理与导数应用", icon: "⛰️", color: "#CE82FF", summary: "罗尔/拉格朗日/柯西 · 洛必达与泰勒 · 单调极值最值" },
    { id: "ch4",  name: "四、不定积分",               icon: "🧮", color: "#FF9600", summary: "原函数 · 第一/二类换元 · 分部积分 · 有理函数" },
    { id: "ch5",  name: "五、定积分与反常积分",       icon: "📊", color: "#FF4B4B", summary: "微积分基本定理 · 换元分部 · 变限积分 · 反常积分" },
    { id: "ch6",  name: "六、常微分方程",             icon: "🧬", color: "#2B70C9", summary: "分离变量 · 齐次 · 一阶线性 · 降阶 · 二阶常系数" },
    { id: "ch7",  name: "七、多元函数微分学",         icon: "🌐", color: "#00B8A9", summary: "多元极限 · 偏导与全微分 · 方向导数与梯度 · 多元极值" },
    { id: "ch8",  name: "八、重积分",                 icon: "🧊", color: "#8E44AD", summary: "二重积分 · 极坐标与换序 · 三重积分 · 对称性" },
    { id: "ch9",  name: "九、曲线与曲面积分",         icon: "🌀", color: "#E67E22", summary: "第一/二型曲线积分 · 格林 · 高斯 · 斯托克斯" },
    { id: "ch10", name: "十、无穷级数",               icon: "♾️", color: "#D81B60", summary: "正项审敛 · 交错与任意项 · 幂级数 · 傅里叶" }
  ];

  // 46 个考点：每个关卡对应 1 个考点（id = "kp-" + levelId）
  // bookTag / bookFreq 标注《大邮数学集》数学分析 97 套真卷的考查定位
  const ITEMS = [
    // ==================== 一、极限与连续 ====================
    {
      id: "kp-1-1", group: "ch1", levelId: "1-1",
      name: "数列极限与 ε–N 语言",
      archetype: "选择/判断/填空 · ε–N 定义辨析与数列极限计算",
      inBook: true, bookTag: "大邮数分常考", bookFreq: "97 套真卷 · 基础",
      formula: "bigop(lim, n→∞) a_{n} = A ⇔ ∀ ε > 0，∃ N，当 n > N 时 |a_{n} − A| < ε",
      pitfall: "N 依赖于 ε：先对 |a_{n} − A| 放缩再反解 n；单调有界只保证极限存在，并不给出极限值。"
    },
    {
      id: "kp-1-2", group: "ch1", levelId: "1-2",
      name: "函数极限与等价无穷小",
      archetype: "选择/填空 · 等价无穷小替换与重要极限",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "x → 0：sin x ~ x，tan x ~ x，1 − cos x ~ frac(1, 2)x^{2}，ln(1 + x) ~ x，e^{x} − 1 ~ x",
      pitfall: "等价无穷小只能替换乘除因子；加减项直接替换容易丢阶出错，应先通分或提公因式。"
    },
    {
      id: "kp-1-3", group: "ch1", levelId: "1-3",
      name: "连续性与间断点分类",
      archetype: "选择/判断/配对 · 分段函数连续性与间断点类型",
      inBook: true, bookTag: "大邮数分常考", bookFreq: "97 套真卷 · 基础",
      formula: "间断点：可去（极限存在 ≠ 函数值）· 跳跃（左右极限不等）· 无穷 · 振荡",
      pitfall: "先算左右极限再对照分类表；可去间断点重新定义该点函数值即可连续，跳跃间断点不行。"
    },
    {
      id: "kp-1-4", group: "ch1", levelId: "1-4",
      name: "试炼：极限与连续综合",
      archetype: "综合 · 重要极限、等价无穷小与零点存在定理",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "bigop(lim, x→0) frac(sin x, x) = 1；bigop(lim, x→∞) (1 + frac(1, x))^{x} = e",
      pitfall: "先定型再动笔：1^{∞} 型用 e^{bigop(lim, ) (u − 1)v} 或凑第二重要极限；分式通分后再用等价替换。"
    },

    // ==================== 二、导数与微分 ====================
    {
      id: "kp-2-1", group: "ch2", levelId: "2-1",
      name: "导数定义与几何意义",
      archetype: "选择/判断/填空 · 用定义求导数与切线斜率",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "f′(x_{0}) = bigop(lim, Δx→0) frac(f(x_{0} + Δx) − f(x_{0}), Δx)",
      pitfall: "分段点处求导必须用定义分别算左右导数；可导必连续，连续不一定可导（如 y = |x| 在 x = 0）。"
    },
    {
      id: "kp-2-2", group: "ch2", levelId: "2-2",
      name: "求导法则与复合函数",
      archetype: "选择/填空/配对 · 链式法则与基本求导公式",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "frac(dy, dx) = frac(dy, du) · frac(du, dx)；(ln x)′ = frac(1, x)，(e^{x})′ = e^{x}",
      pitfall: "复合函数像剥洋葱：从最外层一路剥到最内层，每层都要乘内层导数，漏一层全错。"
    },
    {
      id: "kp-2-3", group: "ch2", levelId: "2-3",
      name: "隐函数与参数方程求导",
      archetype: "选择/填空/配对 · 隐函数切线斜率与参数方程求导",
      inBook: true, bookTag: "大邮数分常考", bookFreq: "97 套真卷 · 高频",
      formula: "frac(dy, dx) = frac(y′(t), x′(t))；隐函数：两边对 x 求导后解出 y′",
      pitfall: "隐函数求导遇到 y 的项要乘 y′；参数方程二阶导是 frac((y′(t)/x′(t))′, x′(t))，不是 frac(y″(t), x″(t))。"
    },
    {
      id: "kp-2-4", group: "ch2", levelId: "2-4",
      name: "试炼：导数与微分综合",
      archetype: "综合 · 隐函数、参数方程二阶导与微分概念",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "d y = f′(x) d x；frac(d^{2}y, dx^{2}) = frac((y′(t)/x′(t))′, x′(t))",
      pitfall: "微分 d y 是 Δy 的线性主部；求二阶导前先把一阶导化成最简分式，再对 t 求导除以 x′(t)。"
    },

    // ==================== 三、微分中值定理与导数应用 ====================
    {
      id: "kp-3-1", group: "ch3", levelId: "3-1",
      name: "罗尔、拉格朗日与柯西中值定理",
      archetype: "选择/判断/填空/配对 · 中值定理条件与结论应用",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 压轴基础",
      formula: "f(b) − f(a) = f′(ξ)(b − a)；frac(f(b) − f(a), g(b) − g(a)) = frac(f′(ξ), g′(ξ))",
      pitfall: "用罗尔定理前先验三条件（闭区间连续、开区间可导、端点值相等）；证含 f′(ξ) 的等式关键是构造辅助函数。"
    },
    {
      id: "kp-3-2", group: "ch3", levelId: "3-2",
      name: "洛必达法则与泰勒公式",
      archetype: "选择/填空/填表 · 未定式极限与泰勒系数",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "f(x) = ∑_{k=0}^{n} frac(f^{(k)}(x_{0}), k!)(x − x_{0})^{k} + R_{n}(x)",
      pitfall: "洛必达只适用于 frac(0,0) 与 frac(∞,∞) 型，求导后先化简再检查；出现循环或失效时改用泰勒展开。"
    },
    {
      id: "kp-3-3", group: "ch3", levelId: "3-3",
      name: "单调性、极值与最值",
      archetype: "选择/判断/填空 · 单调区间、极值判定与闭区间最值",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "f′(x) > 0 ⇒ 单调递增；极值可疑点 = 驻点（f′(x) = 0）+ 不可导点",
      pitfall: "极值看导数在可疑点两侧是否变号；闭区间最值要把全部极值候选点与两个端点一起比较。"
    },
    {
      id: "kp-3-4", group: "ch3", levelId: "3-4",
      name: "试炼：中值定理与导数应用",
      archetype: "综合 · 中值定理、洛必达、泰勒与不等式证明",
      inBook: true, bookTag: "大邮数分压轴", bookFreq: "97 套真卷 · 压轴",
      formula: "泰勒带拉格朗日余项：f(x) = ∑_{k=0}^{n} frac(f^{(k)}(x_{0}), k!) (x − x_{0})^{k} + frac(f^{(n+1)}(ξ), (n+1)!)(x − x_{0})^{n+1}",
      pitfall: "综合题先定展开点与展开阶数再写余项；不等式证明优先移项构造辅助函数，再用单调性或拉格朗日中值定理。"
    },

    // ==================== 四、不定积分 ====================
    {
      id: "kp-4-1", group: "ch4", levelId: "4-1",
      name: "原函数与第一类换元法",
      archetype: "选择/判断/填表 · 原函数概念与凑微分系数",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "∫ f(φ(x))φ′(x) d x = ∫ f(u) d u，u = φ(x)",
      pitfall: "最后一定回代原变量并加 C；不定积分是一族函数，连续函数必有原函数，但原函数不一定初等。"
    },
    {
      id: "kp-4-2", group: "ch4", levelId: "4-2",
      name: "第二类换元法",
      archetype: "选择/填空/配对 · 三角代换与根式代换",
      inBook: true, bookTag: "大邮数分常考", bookFreq: "97 套真卷 · 常考",
      formula: "sqrt(a^{2} − x^{2}) → x = a sin t；sqrt(a^{2} + x^{2}) → x = a tan t；sqrt(x^{2} − a^{2}) → x = a sec t",
      pitfall: "三角代换后要限定 t 的取值范围保证单调，最后用直角三角形把 t 回代成 x。"
    },
    {
      id: "kp-4-3", group: "ch4", levelId: "4-3",
      name: "分部积分法",
      archetype: "选择/填空/填表 · 分部公式、待定系数与降幂递推",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "∫ u d v = u v − ∫ v d u",
      pitfall: "u 的选择顺序「反对幂指三」；循环出现时移项解方程，别硬着头皮一直分部下去。"
    },
    {
      id: "kp-4-4", group: "ch4", levelId: "4-4",
      name: "试炼：不定积分综合",
      archetype: "综合 · 凑微分、分部积分与有理函数部分分式",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 压轴基础",
      formula: "frac(P(x), (x − a)(x^{2} + px + q)) = frac(A, x − a) + frac(Bx + C, x^{2} + px + q)",
      pitfall: "有理函数先做多项式除法再因式分解分母；拆完部分分式通分验算系数，求导检验原函数最稳。"
    },

    // ==================== 五、定积分与反常积分 ====================
    {
      id: "kp-5-1", group: "ch5", levelId: "5-1",
      name: "定积分定义与微积分基本定理",
      archetype: "选择/判断/填空 · 定积分定义、分段积分与牛莱公式",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "bigop(∫, a, b) f(x) d x = F(b) − F(a)，其中 F′(x) = f(x)",
      pitfall: "定积分结果是一个数，不定积分是一族函数；用牛莱公式前先确认被积函数在 [a, b] 上连续，分段函数要拆开积分。"
    },
    {
      id: "kp-5-2", group: "ch5", levelId: "5-2",
      name: "定积分换元与分部",
      archetype: "选择/填空/配对 · 定积分换元换限、分部与对称区间",
      inBook: true, bookTag: "大邮数分常考", bookFreq: "97 套真卷 · 常考",
      formula: "bigop(∫, a, b) f(φ(x))φ′(x) d x = bigop(∫, φ(a), φ(b)) f(u) d u",
      pitfall: "换元必须换限，且 φ 在 [a, b] 上单调可导；定积分分部积分要带着上下限写成 [u v]_{a}^{b} − ∫ v d u 的形式。"
    },
    {
      id: "kp-5-3", group: "ch5", levelId: "5-3",
      name: "变限积分与对称性技巧",
      archetype: "选择/填空/求值 · 变限积分求导、奇偶性与最值",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "frac(d, dx) bigop(∫, a, φ(x)) f(t) d t = f(φ(x))φ′(x)；bigop(∫, −a, a) f(x) d x = 2 bigop(∫, 0, a) f(x) d x（f 偶）",
      pitfall: "积分变量在下限时求导要添负号；对称区间先判奇偶，奇函数在对称区间上的积分直接为 0。"
    },
    {
      id: "kp-5-4", group: "ch5", levelId: "5-4",
      name: "试炼：定积分与反常积分",
      archetype: "综合 · 无穷限反常积分与瑕积分敛散性判别",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "bigop(∫, 1, +∞) frac(1, x^{p}) d x 收敛 ⇔ p > 1；bigop(∫, 0, 1) frac(1, x^{p}) d x 收敛 ⇔ p < 1",
      pitfall: "先判类型再取极限求值；区间内出现多个瑕点时必须拆成多段分别判断收敛性，且每段都收敛整体才收敛。"
    },

    // ==================== 六、常微分方程 ====================
    {
      id: "kp-6-1", group: "ch6", levelId: "6-1",
      name: "可分离变量与齐次方程",
      archetype: "选择/判断/填空 · 方程类型识别、齐次换元与初值问题",
      inBook: true, bookTag: "大邮数分常考", bookFreq: "97 套真卷 · 基础",
      formula: "frac(dy, dx) = f(x)g(y) ⇒ ∫ frac(d y, g(y)) = ∫ f(x) d x + C",
      pitfall: "齐次方程是 φ(y/x) 型：令 u = y/x，则 y′ = u + x u′；分离变量后两边积分，任意常数只写一个。"
    },
    {
      id: "kp-6-2", group: "ch6", levelId: "6-2",
      name: "一阶线性微分方程",
      archetype: "选择/填空/配对 · 通解公式、特解、积分因子与通解结构",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "y′ + P(x)y = Q(x) ⇒ y = e^{−∫ P d x}(∫ Q e^{∫ P d x} d x + C)",
      pitfall: "先化成标准形（y′ 的系数为 1）再套公式；用积分因子 e^{∫ P d x} 时别在指数上漏符号。"
    },
    {
      id: "kp-6-3", group: "ch6", levelId: "6-3",
      name: "可降阶的高阶方程",
      archetype: "选择/判断/填表 · 缺 y / 缺 x 型降阶代换与初值",
      inBook: true, bookTag: "大邮数分常考", bookFreq: "97 套真卷 · 常考",
      formula: "缺 y 型：令 y′ = p(x)；缺 x 型：令 y′ = p(y)，则 y″ = p frac(d p, d y)",
      pitfall: "两种类型别混：缺 y 用 p(x)，缺 x 用 p(y)；每积分一次就添一个任意常数，初值条件最后代入。"
    },
    {
      id: "kp-6-4", group: "ch6", levelId: "6-4",
      name: "试炼：常微分方程综合",
      archetype: "综合 · 二阶常系数特征方程法与待定系数法",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 压轴基础",
      formula: "y″ + py′ + qy = 0：特征方程 r^{2} + pr + q = 0，两不等实根 / 二重根 / 共轭复根三种通解",
      pitfall: "非齐次特解按自由项形式设待定系数：自由项含 e^{λx} 时，看 λ 是否为特征根决定是否多乘 x^{k}。"
    },

    // ==================== 七、多元函数微分学 ====================
    {
      id: "kp-7-1", group: "ch7", levelId: "7-1",
      name: "多元极限、连续与偏导数",
      archetype: "选择/判断/填空/填表 · 路径判别、偏导存在性与偏导计算",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "f_{x}(x_{0}, y_{0}) = bigop(lim, Δx→0) frac(f(x_{0} + Δx, y_{0}) − f(x_{0}, y_{0}), Δx)",
      pitfall: "二重极限必须沿任意路径都相等，找两条路径结果不同即可否定；偏导存在既推不出连续，也推不出可微。"
    },
    {
      id: "kp-7-2", group: "ch7", levelId: "7-2",
      name: "全微分与复合函数求导",
      archetype: "选择/填空/填表 · 全微分计算与链式法则求偏导",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "d z = frac(∂z, ∂x) d x + frac(∂z, ∂y) d y；frac(∂z, ∂u) = frac(∂z, ∂x)frac(∂x, ∂u) + frac(∂z, ∂y)frac(∂y, ∂u)",
      pitfall: "复合求导先画变量关系树，沿每条路径相乘再相加；可微的实质是 Δz − d z = o(ρ)。"
    },
    {
      id: "kp-7-3", group: "ch7", levelId: "7-3",
      name: "隐函数求导、方向导数与梯度",
      archetype: "选择/填空/配对 · 隐函数偏导、方向导数与梯度计算",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "frac(∂z, ∂x) = −frac(F_{x}, F_{z})；frac(∂f, ∂l) = f_{x} cos α + f_{y} cos β；grad f = (f_{x}, f_{y})",
      pitfall: "方向导数公式中的 l 必须是单位向量，给非单位向量先除以模长；最大方向导数等于 |grad f|，方向沿梯度。"
    },
    {
      id: "kp-7-4", group: "ch7", levelId: "7-4",
      name: "试炼：多元函数微分学综合",
      archetype: "综合 · 无条件极值、AC − B² 判别与条件极值",
      inBook: true, bookTag: "大邮数分压轴", bookFreq: "97 套真卷 · 压轴",
      formula: "驻点：f_{x} = 0 且 f_{y} = 0；Δ = AC − B^{2}（A = f_{xx}，B = f_{xy}，C = f_{yy}）",
      pitfall: "AC − B^{2} < 0 肯定不是极值点；= 0 时判别法失效；条件极值用拉格朗日乘数法，闭区域最值还要比较边界。"
    },

    // ==================== 八、重积分 ====================
    {
      id: "kp-8-1", group: "ch8", levelId: "8-1",
      name: "二重积分的概念与直角坐标计算",
      archetype: "选择/判断/填空 · 几何意义、直角坐标化累次积分",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "∬_{D} f(x, y) dσ = bigop(∫, a, b) d x bigop(∫, φ_{1}(x), φ_{2}(x)) f(x, y) d y（X 型区域）",
      pitfall: "先画区域再定限：X 型先 y 后 x，Y 型先 x 后 y；外层积分限必须是常数，内层限可含外层变量。"
    },
    {
      id: "kp-8-2", group: "ch8", levelId: "8-2",
      name: "极坐标与二重积分换序",
      archetype: "选择/填空/配对 · 极坐标定限、面积元与交换积分次序",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "x = r cos θ，y = r sin θ，dσ = r d r dθ；∬_{D} f dσ = bigop(∫, α, β) dθ bigop(∫, r_{1}(θ), r_{2}(θ)) f(r cos θ, r sin θ) r d r",
      pitfall: "极坐标别忘了面积元多出的 r；交换积分次序先由原上下限画出区域 D，再按新顺序重新定限。"
    },
    {
      id: "kp-8-3", group: "ch8", levelId: "8-3",
      name: "三重积分与柱面、球面坐标",
      archetype: "选择/填空/填表 · 体积元、柱面坐标与球面坐标计算",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "柱面坐标：d v = r d r dθ d z；球面坐标：d v = r^{2} sin φ d r dφ dθ",
      pitfall: "球面坐标里 r^{2} 与 sin φ 一个都不能漏；φ 是向径与 z 轴正向的夹角（0 ≤ φ ≤ π），θ 是 xOy 面上的极角。"
    },
    {
      id: "kp-8-4", group: "ch8", levelId: "8-4",
      name: "试炼：重积分综合",
      archetype: "综合 · 对称性化简、换序与轮换对称",
      inBook: true, bookTag: "大邮数分压轴", bookFreq: "97 套真卷 · 压轴",
      formula: "D 关于 y 轴对称且 f 关于 x 为奇函数 ⇒ ∬_{D} f dσ = 0；轮换对称：∬_{D} f(x, y) dσ = ∬_{D} f(y, x) dσ",
      pitfall: "用对称性前先检查区域对称性与被积函数奇偶性是否匹配；换序后核对区域没变，只是切法变了。"
    },

    // ==================== 九、曲线与曲面积分 ====================
    {
      id: "kp-9-1", group: "ch9", levelId: "9-1",
      name: "第一型曲线积分",
      archetype: "选择/填空/配对 · 对弧长的曲线积分与参数化",
      inBook: true, bookTag: "大邮数分常考", bookFreq: "97 套真卷 · 常考",
      formula: "bigop(∫, L) f(x, y) d s = bigop(∫, α, β) f(x(t), y(t)) sqrt(x′(t)^{2} + y′(t)^{2}) d t",
      pitfall: "对弧长的积分与曲线方向无关，d s 恒为正；化为定积分时要求积分下限小于上限。"
    },
    {
      id: "kp-9-2", group: "ch9", levelId: "9-2",
      name: "第二型曲线积分与格林公式",
      archetype: "选择/判断/填空/配对 · 格林公式、路径无关与降维",
      inBook: true, bookTag: "大邮数分压轴", bookFreq: "97 套真卷 · 高频大题",
      formula: "∮_{L} P d x + Q d y = ∬_{D}(frac(∂Q, ∂x) − frac(∂P, ∂y)) d x d y；路径无关 ⇔ frac(∂Q, ∂x) = frac(∂P, ∂y)",
      pitfall: "格林公式要求闭曲线取正向（逆时针）且 P、Q 有连续一阶偏导；不闭就补线，有奇点就挖洞。"
    },
    {
      id: "kp-9-3", group: "ch9", levelId: "9-3",
      name: "第一型曲面积分",
      archetype: "选择/判断/填表 · 曲面面积微元、对称性与投影计算",
      inBook: true, bookTag: "大邮数分常考", bookFreq: "97 套真卷 · 常考",
      formula: "∬_{S} f(x, y, z) d S = ∬_{D_{xy}} f(x, y, z(x, y)) sqrt(1 + z_{x}^{2} + z_{y}^{2}) d x d y",
      pitfall: "投影到坐标面时别忘乘面积元因子 sqrt(1 + z_{x}^{2} + z_{y}^{2})；投影面要选法向量与之不垂直的坐标面。"
    },
    {
      id: "kp-9-4", group: "ch9", levelId: "9-4",
      name: "试炼：曲线与曲面积分综合",
      archetype: "综合 · 高斯公式、斯托克斯公式与三大公式总览",
      inBook: true, bookTag: "大邮数分压轴", bookFreq: "97 套真卷 · 压轴",
      formula: "高斯：∬_{S} P d y d z + Q d z d x + R d x d y = ∭_{Ω}(P_{x} + Q_{y} + R_{z}) d v（S 取外侧）；斯托克斯：∮_{Γ} P d x + Q d y + R d z = ∬_{Σ} curl F · n d S",
      pitfall: "高斯取外侧、斯托克斯的曲线方向与曲面法向成右手系；不封闭就补面，最后减去补面上的积分。"
    },

    // ==================== 十、无穷级数 ====================
    {
      id: "kp-10-1", group: "ch10", levelId: "10-1",
      name: "数项级数与正项级数审敛",
      archetype: "选择/判断/填表 · 裂项求和、收敛必要条件与正项审敛",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "比值法：ρ = bigop(lim, n→∞) frac(a_{n+1}, a_{n})，ρ < 1 收敛、ρ > 1 发散；p 级数 bigop(∑, n=1, ∞) frac(1, n^{p}) 当 p > 1 时收敛",
      pitfall: "先验必要条件 a_{n} → 0，不满足直接发散；比较审敛法的尺子首选 p 级数与几何级数。"
    },
    {
      id: "kp-10-2", group: "ch10", levelId: "10-2",
      name: "交错级数与任意项级数",
      archetype: "选择/判断/配对 · 莱布尼茨判别法、绝对收敛与条件收敛",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "莱布尼茨：a_{n} 单调递减且 bigop(lim, n→∞) a_{n} = 0 ⇒ bigop(∑, n=1, ∞) (−1)^{n−1}a_{n} 收敛；∑ |a_{n}| 收敛 ⇒ 绝对收敛",
      pitfall: "绝对收敛必收敛，收敛不一定绝对收敛；条件收敛级数不能随意交换项的顺序。"
    },
    {
      id: "kp-10-3", group: "ch10", levelId: "10-3",
      name: "幂级数与收敛域",
      archetype: "选择/填空/求和 · 收敛半径、收敛域端点与和函数",
      inBook: true, bookTag: "大邮数分必考", bookFreq: "97 套真卷 · 高频",
      formula: "R = frac(1, ρ)，ρ = bigop(lim, n→∞) |frac(a_{n+1}, a_{n})|；收敛域 = (−R, R) 加端点单独判定",
      pitfall: "端点必须单独代入原级数判敛散：收敛就闭、发散就开，两个端点的结论可以不同（如 [−1, 1) ）。"
    },
    {
      id: "kp-10-4", group: "ch10", levelId: "10-4",
      name: "终章试炼：函数展开与傅里叶级数",
      archetype: "综合 · 麦克劳林展开、麦克劳林系数与傅里叶间断点",
      inBook: true, bookTag: "大邮数分压轴", bookFreq: "97 套真卷 · 压轴",
      formula: "frac(1, 1 − x) = bigop(∑, n=0, ∞) x^{n}（|x| < 1）；傅里叶间断点收敛到 frac(f(x^{−}) + f(x^{+}), 2)",
      pitfall: "傅里叶级数在连续点收敛到 f(x)，间断点收敛到左右极限平均值；端点 x = ±π 要按周期延拓后的左右极限来算。"
    },

    // ==================== 备考快车道 · 期末高频专项（6 项） ====================
    {
      id: "kp-ex-1", group: "ch7", levelId: "ex-1", sprint: true,
      name: "多元极限与连续速杀",
      archetype: "备考专项 · 真卷高频二元极限计算与路径判别",
      inBook: true, bookTag: "大邮真卷高频", bookFreq: "97 套真卷 · 快车道",
      formula: "两条路径极限不同 ⇒ 二重极限不存在；1 − cos u ~ frac(1, 2)u^{2}（u → 0）",
      pitfall: "换路径别只试 y = kx：对 frac(x^{2}y, x^{4} + y^{2}) 这类题要试 y = kx^{2} 才能抓到反例。"
    },
    {
      id: "kp-ex-2", group: "ch7", levelId: "ex-2", sprint: true,
      name: "偏导、可微与方向导数",
      archetype: "备考专项 · 真卷高频方向导数、梯度与可微关系判断",
      inBook: true, bookTag: "大邮真卷高频", bookFreq: "97 套真卷 · 快车道",
      formula: "frac(∂f, ∂l) = f_{x} cos α + f_{y} cos β；最大方向导数 = |grad f|，方向沿 grad f",
      pitfall: "方向向量必须先单位化再代公式；关系链「可微 ⇒ 连续且偏导存在」反过来都不成立。"
    },
    {
      id: "kp-ex-3", group: "ch7", levelId: "ex-3", sprint: true,
      name: "多元极值与拉格朗日乘数法",
      archetype: "压轴专项 · 条件极值、极值判别与闭区域最值",
      inBook: true, bookTag: "大邮真卷高频", bookFreq: "97 套真卷 · 快车道压轴",
      formula: "L(x, y, λ) = f(x, y) + λφ(x, y)，令 L_{x} = L_{y} = L_{λ} = 0；Δ = AC − B^{2}",
      pitfall: "闭区域最值 = 内部驻点 + 边界最值逐一比较；解出候选点后别忘了回头验证约束条件与端点。"
    },
    {
      id: "kp-ex-4", group: "ch9", levelId: "ex-4", sprint: true,
      name: "格林公式与路径无关",
      archetype: "备考专项 · 真卷高频格林公式、补线与原函数法",
      inBook: true, bookTag: "大邮真卷高频", bookFreq: "97 套真卷 · 快车道",
      formula: "∮_{L} P d x + Q d y = ∬_{D}(Q_{x} − P_{y}) d x d y；路径无关 ⇔ Q_{x} = P_{y}，此时积分 = u(B) − u(A)",
      pitfall: "用格林前确认正向闭曲线；不闭就补一段好算的线再相减；绕原点的奇点用「挖洞法」得到 2π。"
    },
    {
      id: "kp-ex-5", group: "ch9", levelId: "ex-5", sprint: true,
      name: "高斯公式与斯托克斯公式",
      archetype: "压轴专项 · 补面用高斯、空间闭曲线用斯托克斯",
      inBook: true, bookTag: "大邮真卷高频", bookFreq: "97 套真卷 · 快车道压轴",
      formula: "∬_{S} F · n d S = ∭_{Ω}(P_{x} + Q_{y} + R_{z}) d v（S 取外侧）；∮_{Γ} F · d r = ∬_{Σ} curl F · n d S",
      pitfall: "高斯要求封闭曲面取外侧，不封闭就补面再减去补面上的通量；斯托克斯的 Γ 方向与 Σ 法向要成右手系。"
    },
    {
      id: "kp-ex-6", group: "ch10", levelId: "ex-6", sprint: true,
      name: "级数审敛、幂级数与傅里叶综合",
      archetype: "北邮合卷专项 · 收敛域、交错级数、和函数与傅里叶间断点",
      inBook: true, bookTag: "大邮真卷高频", bookFreq: "97 套真卷 · 快车道压轴",
      formula: "frac(x, (1 − x)^{2}) = bigop(∑, n=1, ∞) n x^{n}（|x| < 1）；f(0) = frac(f(0^{−}) + f(0^{+}), 2)",
      pitfall: "收敛域端点必须单独代入原级数；傅里叶系数公式里的 frac(1, π) 别丢，间断点取左右极限平均值。"
    }
  ];

  const ITEM_MAP = {};
  ITEMS.forEach(function (it) { ITEM_MAP[it.id] = it; });

  // 关卡 → 默认主考点（每关一个主考点；ex-1..ex-6 为备考快车道专项）
  const LEVEL_DEFAULT_KP = {};
  ITEMS.forEach(function (it) { LEVEL_DEFAULT_KP[it.levelId] = it.id; });

  // 面向 97 套《大邮数学集》数分真卷的精准知识点+题型分类规则（按特征区分度从高到低匹配）
  const EXAM_KP_RULES = [
    // 十、无穷级数
    { id: "kp-10-4", re: /傅里叶|Fourier|狄利克雷|奇延拓|偶延拓|周期为\s*2π|正弦级数|余弦级数/i },
    { id: "kp-10-3", re: /幂级数|收敛半径|收敛域|和函数|展开成.*幂级数|展开为.*幂级数|阿贝尔/ },
    { id: "kp-10-2", re: /交错级数|绝对收敛|条件收敛|莱布尼茨|\(-1\)\^|（-1）\^/ },
    { id: "kp-10-1", re: /正项级数|级数.*收敛|级数.*发散|审敛|敛散性.*∑|∑|bigop\(∑/ },
    // 九、曲线与曲面积分
    { id: "kp-9-4",  re: /高斯公式|斯托克斯|通量|散度|旋度|曲面积分|∬.*dydz|∬.*dzdx|∬.*dxdy|dS/i },
    { id: "kp-9-3",  re: /格林公式|与路径无关|全微分.*原函数|∮|第二类曲线积分|对坐标的曲线积分|P\s*dx\s*\+\s*Q\s*dy/i },
    { id: "kp-9-1",  re: /曲线积分|弧长.*积分|ds\b/ },
    // 八、重积分
    { id: "kp-8-3",  re: /三重积分|∭|柱坐标|球坐标|dv\b|dxdydz/i },
    { id: "kp-8-2",  re: /交换积分次序|换序|极坐标.*二重|二重积分.*极坐标/ },
    { id: "kp-8-1",  re: /二重积分|∬|dxdy|dσ/i },
    // 七、多元函数微分学
    { id: "kp-7-4",  re: /条件极值|拉格朗日乘数|多元极值|驻点.*f_\{?x|f_\{?xx|AC\s*[-−]\s*B|切平面|法线方程|法向量/ },
    { id: "kp-7-3",  re: /方向导数|梯度|grad\s*f|最大方向导数/i },
    { id: "kp-7-2",  re: /偏导|全微分|∂[zfuv]|z\s*=\s*f\([^)]*,|u\s*=\s*f\([^)]*,|二元函数|三元函数|多元函数/ },
    { id: "kp-7-1",  re: /二重极限|\(x,\s*y\)\s*→|x\s*→\s*0,\s*y\s*→\s*0/ },
    // 六、常微分方程
    { id: "kp-6-4",  re: /y″|y''|二阶.*常系数|特征方程|常系数.*微分方程|y\^\{?″\}?/ },
    { id: "kp-6-3",  re: /降阶|可降阶/ },
    { id: "kp-6-2",  re: /一阶线性|伯努利|齐次.*微分方程/ },
    { id: "kp-6-1",  re: /微分方程|通解|特解|frac\(dy,\s*dx\)|dy\/dx|满足.*y\(/ },
    // 五、定积分与反常积分
    { id: "kp-5-3",  re: /反常积分|广义积分|瑕点|敛散性.*∫|bigop\(∫,\s*[^,]*∞|bigop\(∫,\s*[^,]+,\s*[^)]*∞/ },
    { id: "kp-5-2",  re: /旋转体|体积|所围.*面积|图形的面积|曲线弧|弧长|平面图形/ },
    { id: "kp-5-1",  re: /定积分|变限积分|bigop\(∫,\s*[^,]+,\s*[^)]+\)|∫_\{?[^}\s]+\}?\^/ },
    // 四、不定积分
    { id: "kp-4-2",  re: /分部积分|换元.*积分|有理函数.*积分/ },
    { id: "kp-4-1",  re: /不定积分|原函数|计算积分|求积分|∫\s*frac|∫\s*[a-zA-Z0-9(]|bigop\(∫/ },
    // 三、微分中值定理与导数应用
    { id: "kp-3-1",  re: /罗尔|拉格朗日|柯西|中值定理|存在\s*ξ|使得\s*f[′″']/ },
    { id: "kp-3-2",  re: /泰勒|麦克劳林|佩亚诺|洛必达|L’Hôpital|高阶导数|f\^\{\(\d+\)\}|f\^\{\(n\)\}/ },
    { id: "kp-3-3",  re: /极值|最值|单调区间|单调性|凹凸|拐点|渐近线|切线|不等式|证明.*>/ },
    // 二、导数与微分
    { id: "kp-2-3",  re: /参数方程|隐函数|由方程.*确定|d\^\{?2\}?y|frac\(d\^\{?2\}?y/ },
    { id: "kp-2-1",  re: /可导|左右导数|不可导|求导|导数|切线斜率|微分\s*d\s*y|f′\(|f'\(|y′|y″|f″/ },
    // 一、极限与连续
    { id: "kp-1-3",  re: /间断点|连续性|可去|跳跃|无穷间断|连续函数|零点/ },
    { id: "kp-1-2",  re: /无穷小|等价无穷小|高阶无穷小|同阶|低阶|bigop\(lim,\s*x|lim.*x\s*→/ },
    { id: "kp-1-1",  re: /数列|bigop\(lim,\s*n|lim.*n\s*→|极限|ε[–-]N|夹逼|单调有界/ }
  ];

  function resolveExamItemKpId(q) {
    const hay = `${(q && q.tag) || ""} ${(q && q.prompt) || ""} ${Array.isArray(q && q.options) ? q.options.join(" ") : ""}`;
    for (let i = 0; i < EXAM_KP_RULES.length; i++) {
      if (EXAM_KP_RULES[i].re.test(hay)) return EXAM_KP_RULES[i].id;
    }
    return "kp-1-4";
  }

  function resolveQuestionKpId(levelId, q) {
    if (levelId && LEVEL_DEFAULT_KP[levelId]) return LEVEL_DEFAULT_KP[levelId];
    if (q && (q.prompt || q.tag)) return resolveExamItemKpId(q);
    return "kp-1-1";
  }

  function getLitCount(s) {
    const disc = (s && s.discoveredKps) || {};
    return ITEMS.filter(function (it) { return !!disc[it.id]; }).length;
  }

  const BOOK_HALF = Math.ceil(ITEMS.length / 2);
  const SPRINT_ITEMS = ITEMS.filter(function (it) { return !!it.sprint; });

  // 纯覆盖型成就徽章（不涉及整卷/诊断，仅由天梯与考点图鉴的点亮数据驱动）
  const COVERAGE_ACHIEVEMENTS = [
    {
      id: "ach_ma_first",
      icon: "🌱",
      title: "初次点亮",
      desc: "点亮第 1 个数学分析考点",
      getProgress: function (s) { return { cur: Math.min(1, getLitCount(s)), total: 1 }; }
    },
    {
      id: "ach_ma_types",
      icon: "🧩",
      title: "天梯 5 题型全覆盖",
      desc: "在闯关中涉及选择、判断、计算填空、矩阵填表、概念配对全部 5 类题型",
      getProgress: function (s) {
        const dt = (s && s.discoveredTypes) || {};
        return {
          cur: ["choice", "truefalse", "numeric", "matrix_fill", "pair_match"].filter(function (t) { return dt[t] > 0; }).length,
          total: 5
        };
      }
    },
    {
      id: "ach_ma_groups_half",
      icon: "🧭",
      title: "五大模块点亮",
      desc: "在 10 大模块中至少有 5 个模块各点亮 1 个考点",
      getProgress: function (s) {
        const disc = (s && s.discoveredKps) || {};
        const lit = GROUPS.filter(function (g) {
          return ITEMS.some(function (it) { return it.group === g.id && disc[it.id]; });
        }).length;
        return { cur: Math.min(5, lit), total: 5 };
      }
    },
    {
      id: "ach_ma_groups_all",
      icon: "🗺️",
      title: "十大模块全涉猎",
      desc: "极限、导数、中值定理、不定积分、定积分、微分方程、多元微分、重积分、曲线曲面积分、级数全部点亮",
      getProgress: function (s) {
        const disc = (s && s.discoveredKps) || {};
        const lit = GROUPS.filter(function (g) {
          return ITEMS.some(function (it) { return it.group === g.id && disc[it.id]; });
        }).length;
        return { cur: lit, total: GROUPS.length };
      }
    },
    {
      id: "ach_ma_sprint",
      icon: "🎓",
      title: "备考快车道全通",
      desc: "点亮北邮期末备考快车道全部 6 个专项考点（多元可微、条件极值、三大公式、级数与傅里叶）",
      getProgress: function (s) {
        const disc = (s && s.discoveredKps) || {};
        return { cur: SPRINT_ITEMS.filter(function (it) { return disc[it.id]; }).length, total: SPRINT_ITEMS.length };
      }
    },
    {
      id: "ach_ma_book_half",
      icon: "📘",
      title: "大邮考纲过半",
      desc: "点亮至少 " + BOOK_HALF + " / " + ITEMS.length + " 个数分考点",
      getProgress: function (s) {
        return { cur: Math.min(BOOK_HALF, getLitCount(s)), total: BOOK_HALF };
      }
    },
    {
      id: "ach_ma_book_all",
      icon: "🏆",
      title: "全图鉴 " + ITEMS.length + "/" + ITEMS.length + " 满收集",
      desc: "点亮全部 " + ITEMS.length + " 个数学分析考点（10 大模块 + 备考快车道）",
      getProgress: function (s) {
        return { cur: getLitCount(s), total: ITEMS.length };
      }
    }
  ];

  return {
    GROUPS: GROUPS,
    ITEMS: ITEMS,
    ITEM_MAP: ITEM_MAP,
    LEVEL_DEFAULT_KP: LEVEL_DEFAULT_KP,
    SPRINT_ITEMS: SPRINT_ITEMS,
    BOOK_HALF: BOOK_HALF,
    COVERAGE_ACHIEVEMENTS: COVERAGE_ACHIEVEMENTS,
    resolveQuestionKpId: resolveQuestionKpId
  };
})();
