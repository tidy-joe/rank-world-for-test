// 矩阵之下 · 可视化插件注册表与题目系统映射
// 融合工作区全部 37 个线性代数交互玩法 Demo + Rank World v6/v7 主线可视化沙盒
// 并提供：1) 关卡/章节/KP 到可视化插件的精准映射 2) 题干向量与 2×2 矩阵自动提取 3) 与 demo-common.js 的本地进度互通
window.LINALG_VIZ_PLUGINS = (function () {
  const DEMO_PROGRESS_KEY = "rankworld_demo_progress_v1";
  const BASE_PATH = "../demo游戏/";

  const CATEGORIES = [
    { id: "ch1", name: "UNIT 1 · 向量与张成", icon: "🧭", color: "#58CC02" },
    { id: "ch2", name: "UNIT 2 · 基与坐标", icon: "📐", color: "#1CB0F6" },
    { id: "ch3", name: "UNIT 3 · 矩阵变换与行列式", icon: "🔮", color: "#CE82FF" },
    { id: "ch4", name: "UNIT 4 · 方程组与可逆性", icon: "🎯", color: "#FF9600" },
    { id: "ch5", name: "UNIT 5 · 核空间与投影", icon: "🕳️", color: "#FF4B4B" },
    { id: "ch6", name: "UNIT 6 · 映射反演与辨识", icon: "🔬", color: "#00CD9C" },
    { id: "ch7", name: "UNIT 7 · 特征值与动力系统", icon: "⚡", color: "#2B70C9" },
    { id: "ch8", name: "UNIT 8 · 正交、最小二乘与 SVD", icon: "📊", color: "#FF6B9D" },
    { id: "ch9", name: "UNIT 9 · 二次型与正定性", icon: "⛰️", color: "#E5A400" },
    { id: "ch10", name: "UNIT 10 · 对偶与条件数", icon: "🏆", color: "#6366F1" },
    { id: "ch11", name: "拓展 · 消元 LU、F₂ 码与沙盒", icon: "🧪", color: "#0D9488" }
  ];

  // 全量 39 个可视化插件（37 Demo + 2 主线沙盒）
  const PLUGINS = [
    // UNIT 1
    { id: "11", file: "demo-11-矢量漂流.html", title: "矢量漂流", cat: "ch1", kp: "KP01", levels: 3, levelLink: "1-1", verb: "施加冲量 / 反向制动 / 方向投影", desc: "间歇施加冲量穿行小行星带，直观感受向量叠加、负向量制动与斜向投影。" },
    { id: "14", file: "demo-14-线性乐队.html", title: "线性乐队", cat: "ch1", kp: "KP02–04", levels: 4, levelLink: "1-2", verb: "调基波系数 / 合成波形", desc: "调节三根基波形的系数合成目标波；目标不在张成空间 Span 内则必然无解。" },
    { id: "17", file: "demo-17-合成台.html", title: "合成台", cat: "ch1", kp: "KP03 / KP20", levels: 4, levelLink: "1-3", verb: "配原料 / 识别线性相关", desc: "用有限配方合成订单；造不出来不是算错，而是原料线性相关、维度不够。" },

    // UNIT 2
    { id: "12", file: "demo-12-基底快递.html", title: "基底快递", cat: "ch2", kp: "KP07", levels: 4, levelLink: "2-2", verb: "切换斜基 / 报坐标派送", desc: "在道路不垂直的斜交城市里换一套基底报坐标，看见同一位置的不同坐标。" },
    { id: "23", file: "demo-23-听音辨基.html", title: "听音辨基", cat: "ch2", kp: "KP07", levels: 4, levelLink: "2-3", verb: "换基压缩 / 稀疏表示", desc: "同一段音频在脉冲基、DCT 基、Haar 基下的系数数量天差地别。" },

    // UNIT 3
    { id: "03", file: "demo-03-非交换擂台.html", title: "非交换擂台", cat: "ch3", kp: "KP13", levels: 4, levelLink: "3-1", verb: "并排对比 AB 与 BA", desc: "红蓝轮流出变换卡，直观对比先 A 后 B 与先 B 后 A 的巨大几何差异。" },
    { id: "05", file: "demo-05-时间轴工坊.html", title: "时间轴工坊", cat: "ch3", kp: "KP13", levels: 4, levelLink: "3-1", verb: "拖动重排变换顺序", desc: "在时间轴上交换相邻矩阵变换，立即看见哪些可交换、哪些不可交换。" },
    { id: "08", file: "demo-08-矩阵台球.html", title: "矩阵台球", cat: "ch3", kp: "KP06 / KP08", levels: 4, levelLink: "3-2", verb: "击球途中出矩阵牌", desc: "球滚动时打出矩阵牌使球桌与速度同步形变，体会 det 符号与复合乘法。" },
    { id: "24", file: "demo-24-变换棋.html", title: "变换棋", cat: "ch3", kp: "KP08 / KP13", levels: 3, levelLink: "3-2", verb: "剪切旋转抢面积 |det|", desc: "轮流施加剪切/旋转/反射争夺领地，|det| 就是实打实的面积倍率得分。" },
    { id: "30", file: "demo-30-3D空间.html", title: "3D 空间变换", cat: "ch3", kp: "KP06 / KP08", levels: 5, levelLink: "3-4", verb: "3D 旋转视角看体积与秩", desc: "软渲染 3×3 矩阵把单位立方体变成平行六面体，投影降秩时体积塌成 0。" },

    // UNIT 4
    { id: "06", file: "demo-06-预像狙击.html", title: "预像狙击", cat: "ch4", kp: "KP14 / KP20", levels: 4, levelLink: "4-1", verb: "瞄准预像 A⁻¹b 开火", desc: "子弹会被 A 扭曲，必须瞄准逆像 A⁻¹b；若目标落在列空间外则必定无解。" },
    { id: "04", file: "demo-04-不可能性侦探.html", title: "不可能性侦探", cat: "ch4", kp: "KP08 / KP14", levels: 6, levelLink: "4-4", verb: "反证矛盾 / 判可逆性", desc: "找出委托人诉求在数学上不可能的致命根源：秩-零化度矛盾与 det=0。" },

    // UNIT 5
    { id: "01", file: "demo-01-立法者.html", title: "立法者", cat: "ch5", kp: "KP11", levels: 4, levelLink: "5-3", verb: "颁布全局投影/反射法则", desc: "不能逐个搬粒子，只能颁布对全空间生效的线性算子，直击核与不动点。" },
    { id: "07", file: "demo-07-双世界折叠.html", title: "双世界折叠", cat: "ch5", kp: "KP11 / KP12", levels: 3, levelLink: "5-1", verb: "原世界与像世界折叠跳", desc: "det=0 时像世界坍缩成一条线，亲眼看见整条纤维（预像）压成同一个点。" },
    { id: "10", file: "demo-10-投影之下.html", title: "投影之下", cat: "ch5", kp: "KP11 / KP12", levels: 3, levelLink: "5-1", verb: "沿零空间走廊潜行", desc: "摄像头即投影算子，只有沿核空间 ker(M) 滑行才能让监控里的影子纹丝不动。" },
    { id: "18", file: "demo-18-盲区.html", title: "盲区", cat: "ch5", kp: "KP11", levels: 3, levelLink: "5-2", verb: "寻找共同核方向", desc: "沿 u·n=0 潜行；两个摄像头法向平行时才存在共同的零空间盲区。" },
    { id: "20", file: "demo-20-魔术师.html", title: "魔术师", cat: "ch5", kp: "KP11", levels: 3, levelLink: "5-2", verb: "抹平差异 / 承担降秩代价", desc: "把两个不同点映到同一点，代价是所有平行差向量全部落入核空间被抹平。" },
    { id: "21", file: "demo-21-传话.html", title: "传话", cat: "ch5", kp: "KP12 / KP24", levels: 4, levelLink: "5-3", verb: "在降秩前加冗余副本", desc: "复合降秩会造成不可逆的信息丢失，副本必须加在降秩节点之前才有效。" },

    // UNIT 6
    { id: "02", file: "demo-02-黑箱破译.html", title: "黑箱破译", cat: "ch6", kp: "KP02 / KP07", levels: 4, levelLink: "6-2", verb: "投放探针反推未知矩阵", desc: "矩阵不可见，自己决定放几次探针向量，用线性性与基的像唯一锁定黑箱。" },
    { id: "16", file: "demo-16-影子取证.html", title: "影子取证", cat: "ch6", kp: "KP07 / KP24", levels: 4, levelLink: "6-3", verb: "由落点反推列 / 判不可辨识", desc: "拖拽矩阵两列去解释所有影子；当观测落在一维直线上时签字承认解不唯一。" },

    // UNIT 7
    { id: "09", file: "demo-09-特征音游.html", title: "特征音游", cat: "ch7", kp: "KP09", levels: 4, levelLink: "7-1", verb: "追着不变特征轨打音符", desc: "网格不断变形，只有特征方向是稳定轨；切到旋转矩阵时全场稳定轨瞬间消失。" },
    { id: "13", file: "demo-13-特征兽.html", title: "特征兽", cat: "ch7", kp: "KP09", levels: 4, levelLink: "7-1", verb: "沿特征方向引导技能倍率", desc: "站在特征方向上承受攻击：方向纹丝不动，特征值 λ 就是纯伤害倍率。" },
    { id: "15", file: "demo-15-一步一生.html", title: "一步一生", cat: "ch7", kp: "KP09 / KP23", levels: 5, levelLink: "7-3", verb: "下注轨迹 / 幂迭代演化", desc: "反复乘以 A 推进二十步，亲眼看见点云发散、收敛或全部倒向主特征方向。" },
    { id: "29", file: "demo-29-复数特征值.html", title: "复数特征值", cat: "ch7", kp: "KP19", levels: 4, levelLink: "7-3", verb: "寻找不变方向却一直绕圈", desc: "当 Δ=(a-d)²+4bc<0，无论怎么拖向量都无法共线，直观理解共轭复根 a±bi。" },
    { id: "31", file: "demo-31-流场帆船.html", title: "流场帆船", cat: "ch7", kp: "KP23", levels: 3, levelLink: "7-3", verb: "切风场卡 / 乘相轨线进港", desc: "连续动力系统 ẋ=Ax 与矩阵指数 e^(At)，顺着鞍点与螺线相图绕礁进港。" },
    { id: "32", file: "demo-32-自毁快递.html", title: "自毁快递", cat: "ch7", kp: "KP22", levels: 3, levelLink: "7-4", verb: "拼若尔当移位链 / 幂零引信", desc: "拼出无环若尔当块 J_k(0) 让信号恰好 k 步归零，用凯莱-哈密顿拆穿伪需求。" },
    { id: "33", file: "demo-33-谣言沙盘.html", title: "谣言沙盘", cat: "ch7", kp: "KP26", levels: 3, levelLink: "7-3", verb: "调转移概率控稳态与谱隙", desc: "马尔可夫链与随机矩阵：操控稳态分布 λ₁=1，拉大谱隙 1-|λ₂| 加速收敛。" },
    { id: "35", file: "demo-35-共振拆桥.html", title: "共振拆桥", cat: "ch7", kp: "KP28", levels: 3, levelLink: "7-4", verb: "扫频共振 / 避开振型波节", desc: "对称刚度阵与广义特征值 Kx=ω²Mx，找到固有频率与振型波节。" },

    // UNIT 8
    { id: "25", file: "demo-25-正交化.html", title: "正交化", cat: "ch8", kp: "KP15", levels: 3, levelLink: "8-1", verb: "逐根扶正歪斜的基", desc: "拖动手柄做格拉姆-施密特正交化，实时看见 v − proj(v) 残差始终垂直。" },
    { id: "26", file: "demo-26-最小二乘.html", title: "最小二乘", cat: "ch8", kp: "KP16", levels: 3, levelLink: "8-2", verb: "拟合直线 / 正交投影残差", desc: "点不在一条直线上时，拖出残差平方和最小的拟合线，看见正交投影虚线。" },
    { id: "27", file: "demo-27-SVD.html", title: "SVD 奇异值分解", cat: "ch8", kp: "KP17", levels: 3, levelLink: "8-3", verb: "把单位圆拉成指定椭圆", desc: "拖矩阵让单位圆变出的椭圆长短轴对准奇异方向；σ₂=0 时椭圆塌成线段。" },
    { id: "36", file: "demo-36-低秩走私者.html", title: "低秩走私者", cat: "ch8", kp: "KP17", levels: 3, levelLink: "8-4", verb: "截断奇异值 / 低秩重构", desc: "Eckart–Young 最佳低秩逼近实战：用最少奇异层重构暗号或截断降噪。" },

    // UNIT 9
    { id: "28", file: "demo-28-二次型.html", title: "二次型地形", cat: "ch9", kp: "KP18", levels: 4, levelLink: "9-3", verb: "捏等高线：碗 / 马鞍 / 槽", desc: "调系数 a,b,c 实时塑造正定碗、不定马鞍与半正定槽，拖探针读各方向符号。" },

    // UNIT 10
    { id: "19", file: "demo-19-海战棋.html", title: "对偶海战棋", cat: "ch10", kp: "KP21", levels: 4, levelLink: "10-1", verb: "用线性泛函 u·x 定位目标", desc: "每次测量 u·x 画出一根等值线，多条线交出潜艇位置；u⊥x 则落入对偶盲区。" },
    { id: "22", file: "demo-22-测绘员.html", title: "测绘员与条件数", cat: "ch10", kp: "KP25", levels: 3, levelLink: "10-2", verb: "选测量基 / 稳住误差放大", desc: "两根测量杆越接近平行，条件数 κ 越大，微小读数噪声让地图抖到飞出去。" },

    // 拓展：消元 LU、F₂ 码与综合沙盒
    { id: "37", file: "demo-37-消元流水线.html", title: "消元流水线 (PA=LU)", cat: "ch11", kp: "KP29", levels: 3, levelLink: "4-2", verb: "列主元换行 / LU 批处理", desc: "先换行避开极小主元精度爆炸，完成 PA=LU 分解后一键批处理多组右端项。" },
    { id: "34", file: "demo-34-校验电报.html", title: "校验电报 (F₂ 汉明码)", cat: "ch11", kp: "KP27", levels: 3, levelLink: "5-1", verb: "读综合征 s=Hy 抓篡改", desc: "在有限域 F₂ 上用核空间 ker(H) 与综合征抓出出错比特，发明汉明(7,4)码。" },
    { id: "rw-v6", file: "rank-world-v6.html", title: "Rank World v6 综合沙盒", cat: "ch11", kp: "全模块", levels: 9, levelLink: "3-1", verb: "自由拖矩阵列 / 9 关全览", desc: "综合 2D 线性变换实验室：可拖拽两列端点，实时看网格、det、rank、trace 与特征方向。" },
    { id: "rw-v7", file: "rank-world-v7.html", title: "Rank World v7 密文攻防", cat: "ch11", kp: "可逆与核", levels: 8, levelLink: "4-1", verb: "密钥可逆性攻防战", desc: "主线攻防版：设计 det≠0 的加密矩阵，或利用非平凡核空间伪造碰撞密文！" }
  ];

  const PLUGIN_MAP = {};
  PLUGINS.forEach(p => { PLUGIN_MAP[p.id] = p; });

  // 关卡 ID -> { mode: 默认内嵌画布模式, demos: [推荐插件 ID 列表] }
  const LEVEL_VIZ_MAP = {
    // Unit 1
    "1-1": { mode: "vectors", demos: ["11", "14"] },
    "1-2": { mode: "vectors", demos: ["14", "17", "11"] },
    "1-3": { mode: "vectors", demos: ["17", "14"] },
    "1-4": { mode: "vectors", demos: ["14", "17", "11"] },
    // Unit 2
    "2-1": { mode: "transform", demos: ["12", "23"] },
    "2-2": { mode: "vectors", demos: ["12", "23"] },
    "2-3": { mode: "transform", demos: ["12", "23", "rw-v6"] },
    "2-4": { mode: "transform", demos: ["12", "23"] },
    // Unit 3
    "3-1": { mode: "transform", demos: ["03", "05", "rw-v6"] },
    "3-2": { mode: "transform", demos: ["08", "24", "30"] },
    "3-3": { mode: "transform", demos: ["24", "30", "rw-v6"] },
    "3-4": { mode: "transform", demos: ["30", "08", "03"] },
    // Unit 4
    "4-1": { mode: "transform", demos: ["06", "rw-v7", "04"] },
    "4-2": { mode: "transform", demos: ["37", "06", "10"] },
    "4-3": { mode: "vectors", demos: ["06", "17", "37"] },
    "4-4": { mode: "transform", demos: ["04", "06", "rw-v7"] },
    // Unit 5
    "5-1": { mode: "transform", demos: ["10", "07", "34"] },
    "5-2": { mode: "transform", demos: ["18", "20", "07"] },
    "5-3": { mode: "transform", demos: ["01", "21", "10"] },
    "5-4": { mode: "transform", demos: ["01", "10", "20", "07"] },
    // Unit 6
    "6-1": { mode: "transform", demos: ["02", "16", "rw-v6"] },
    "6-2": { mode: "transform", demos: ["02", "16"] },
    "6-3": { mode: "transform", demos: ["16", "02"] },
    "6-4": { mode: "transform", demos: ["16", "02"] },
    // Unit 7
    "7-1": { mode: "eigen", demos: ["09", "13", "rw-v6"] },
    "7-2": { mode: "eigen", demos: ["13", "09", "32"] },
    "7-3": { mode: "eigen", demos: ["15", "29", "31", "33"] },
    "7-4": { mode: "eigen", demos: ["09", "15", "32", "35"] },
    // Unit 8
    "8-1": { mode: "ortho", demos: ["25", "26"] },
    "8-2": { mode: "ortho", demos: ["26", "25"] },
    "8-3": { mode: "svd", demos: ["27", "36"] },
    "8-4": { mode: "svd", demos: ["27", "36", "26", "25"] },
    // Unit 9
    "9-1": { mode: "quad", demos: ["28"] },
    "9-2": { mode: "quad", demos: ["28"] },
    "9-3": { mode: "quad", demos: ["28"] },
    "9-4": { mode: "quad", demos: ["28", "35"] },
    // Unit 10
    "10-1": { mode: "vectors", demos: ["19", "18"] },
    "10-2": { mode: "svd", demos: ["22", "27"] },
    "10-3": { mode: "svd", demos: ["22", "37"] },
    "10-4": { mode: "transform", demos: ["22", "19", "rw-v6"] },
    // Exam Sprint
    "ex-1": { mode: "transform", demos: ["24", "30", "08"] },
    "ex-2": { mode: "transform", demos: ["06", "04", "rw-v7"] },
    "ex-3": { mode: "transform", demos: ["06", "37", "05"] },
    "ex-4": { mode: "eigen", demos: ["20", "01", "13"] },
    "ex-5": { mode: "eigen", demos: ["09", "13", "28"] },
    "ex-6": { mode: "quad", demos: ["30", "28"] }
  };

  // KP 板块 -> 默认可视化模式与推荐插件（用于大邮整卷与成就墙自动兜底）
  const KP_GROUP_VIZ = {
    det:  { mode: "transform", demos: ["24", "08", "30"] },
    mat:  { mode: "transform", demos: ["03", "05", "37", "rw-v6"] },
    vec:  { mode: "vectors",   demos: ["11", "14", "17", "12"] },
    sys:  { mode: "transform", demos: ["06", "04", "37", "rw-v7"] },
    map:  { mode: "transform", demos: ["01", "02", "10", "07", "16"] },
    eig:  { mode: "eigen",     demos: ["09", "13", "15", "29", "32"] },
    quad: { mode: "quad",      demos: ["28", "25", "26"] },
    geo:  { mode: "quad",      demos: ["30", "28", "11"] },
    fn:   { mode: "eigen",     demos: ["31", "32", "15", "33"] },
    eng:  { mode: "svd",       demos: ["27", "36", "22", "37"] }
  };

  function getUrl(pluginOrId) {
    const p = typeof pluginOrId === "string" ? PLUGIN_MAP[pluginOrId] : pluginOrId;
    if (!p) return "";
    return BASE_PATH + encodeURIComponent(p.file);
  }

  function getProgressStore() {
    try {
      return JSON.parse(localStorage.getItem(DEMO_PROGRESS_KEY) || "{}") || {};
    } catch {
      return {};
    }
  }

  function getPluginProgress(pluginId) {
    const p = PLUGIN_MAP[pluginId];
    if (!p) return { done: 0, total: 0, cleared: false };
    const store = getProgressStore();
    const rec = store[pluginId];
    const done = rec && Array.isArray(rec.cleared) ? rec.cleared.length : 0;
    const total = p.levels || 0;
    return { done, total, cleared: total > 0 && done >= total };
  }

  function getAllStats() {
    let clearedPlugins = 0;
    let totalLevels = 0;
    let doneLevels = 0;
    PLUGINS.forEach(p => {
      const pr = getPluginProgress(p.id);
      totalLevels += pr.total;
      doneLevels += Math.min(pr.done, pr.total);
      if (pr.cleared) clearedPlugins += 1;
    });
    return {
      totalPlugins: PLUGINS.length,
      clearedPlugins,
      totalLevels,
      doneLevels
    };
  }

  function getPluginsForChapter(chapterId) {
    if (!chapterId) return [];
    if (chapterId === "exam-det-adj") return ["24", "30", "08", "06"].map(id => PLUGIN_MAP[id]).filter(Boolean);
    if (chapterId === "exam-eq-rank1") return ["06", "37", "20", "01"].map(id => PLUGIN_MAP[id]).filter(Boolean);
    if (chapterId === "exam-reverse") return ["09", "13", "15", "28"].map(id => PLUGIN_MAP[id]).filter(Boolean);
    if (chapterId === "exam-geo-quad") return ["30", "28", "11"].map(id => PLUGIN_MAP[id]).filter(Boolean);
    return PLUGINS.filter(p => p.cat === chapterId);
  }

  function resolveForLevel(levelId) {
    const entry = LEVEL_VIZ_MAP[levelId];
    if (entry) {
      return {
        mode: entry.mode,
        demos: entry.demos.map(id => PLUGIN_MAP[id]).filter(Boolean)
      };
    }
    return { mode: "transform", demos: [PLUGIN_MAP["rw-v6"]].filter(Boolean) };
  }

  function resolveForKp(kpItem) {
    if (!kpItem) return resolveForLevel(null);
    if (kpItem.levelId && LEVEL_VIZ_MAP[kpItem.levelId]) {
      return resolveForLevel(kpItem.levelId);
    }
    const g = KP_GROUP_VIZ[kpItem.group] || KP_GROUP_VIZ.mat;
    return {
      mode: g.mode,
      demos: g.demos.map(id => PLUGIN_MAP[id]).filter(Boolean)
    };
  }

  function resolveForQuestion(levelId, q, kpItem) {
    const base = levelId && LEVEL_VIZ_MAP[levelId]
      ? resolveForLevel(levelId)
      : resolveForKp(kpItem);

    // 根据题干关键词微调默认画布模式，让画布贴合具体题目
    let mode = base.mode;
    const text = `${q?.tag || ""} ${q?.prompt || ""}`;
    if (/二次型|正定|惯性|马鞍|半正定/.test(text)) mode = "quad";
    else if (/SVD|奇异值|条件数|病态/.test(text)) mode = "svd";
    else if (/正交化|施密特|最小二乘|法方程/.test(text)) mode = "ortho";
    else if (/特征值|特征向量|对角化|幂迭代|复数特征|纯旋转/.test(text)) mode = "eigen";
    else if (/点积|夹角|张成|Span|线性组合|负向量|vec\([^)]+\).+vec\(/.test(text) && !/\[\[/.test(text)) mode = "vectors";

    return { mode, demos: base.demos };
  }

  // 从题干中自动解析数值型 2D 向量 vec(x, y) 与 2×2 矩阵 [[a, b; c, d]]
  function extractMathFromQuestion(q) {
    const sources = [q?.prompt || "", q?.explanation || ""];
    const vectors = [];
    let matrix = null;
    let quadCoeffs = null;

    for (const src of sources) {
      // 1. 提取 [[a, b; c, d]]
      if (!matrix) {
        const mMatches = src.match(/\[\[([^\]]+)\]\]/g) || [];
        for (const raw of mMatches) {
          const inner = raw.slice(2, -2);
          const rows = inner.split(";").map(r => r.trim()).filter(Boolean);
          if (rows.length === 2) {
            const parsed = rows.map(r => r.split(",").map(c => Number(c.trim().replace(/−/g, "-"))));
            if (parsed.every(r => r.length === 2 && r.every(n => Number.isFinite(n)))) {
              matrix = [parsed[0][0], parsed[0][1], parsed[1][0], parsed[1][1]];
              break;
            }
          }
        }
      }

      // 2. 提取 2D 向量 vec(x, y)
      if (vectors.length < 2) {
        const vRe = /vec\(([^)]+)\)/g;
        let vm;
        while ((vm = vRe.exec(src)) !== null && vectors.length < 2) {
          const nums = vm[1].split(",").map(s => Number(s.trim().replace(/−/g, "-")));
          if (nums.length === 2 && nums.every(n => Number.isFinite(n))) {
            vectors.push([nums[0], nums[1]]);
          }
        }
      }

      // 3. 若矩阵是对称阵，也可作为二次型系数 [a, b, c]（a x^2 + 2b xy + c y^2）
      if (matrix && !quadCoeffs && Math.abs(matrix[1] - matrix[2]) < 1e-6) {
        quadCoeffs = [matrix[0], matrix[1], matrix[3]];
      }
    }

    return {
      hasExtracted: Boolean(matrix || vectors.length),
      matrix,       // [a, b, c, d] 或 null
      vectors,      // [[x1,y1], [x2,y2]]
      quadCoeffs    // [a, b, c] 或 null
    };
  }

  return {
    CATEGORIES,
    PLUGINS,
    PLUGIN_MAP,
    LEVEL_VIZ_MAP,
    getUrl,
    getPluginProgress,
    getAllStats,
    getPluginsForChapter,
    resolveForLevel,
    resolveForKp,
    resolveForQuestion,
    extractMathFromQuestion
  };
})();
