// 矩阵之下 · 双维度题目分类与同类题匹配引擎（kpIds 细化考点 × patternTags 跨章节套路/易错模式）
// 纯前端确定性规则索引，0 延迟、无需神经网络，用于：
//   1) 防剧透同类错题 Memory 精准跳出（同考点 + 跨章节同套路双召回）
//   2) AI 记忆自动打标与错因归因
//   3) 从任意 Memory 卡片一键跳转「练一道同类题」
window.LINALG_TAGS = (function () {
  // 16 类跨章节解题套路 / 高频易错模式（caution 严格遵循防剧透原则：只提醒警惕，不剧透本题解法）
  const PATTERN_TAGS = [
    {
      id: "pat-param",
      name: "含参分类讨论",
      icon: "🎛️",
      caution: "遇到参数先排查特殊值（如分母=0、主元=0、系数行列式=0），切忌漏讨论边界。"
    },
    {
      id: "pat-noncomm",
      name: "矩阵非交换陷阱",
      icon: "🔀",
      caution: "注意左乘与右乘方向不可随意调换，(AB)ᵀ=BᵀAᵀ、(AB)⁻¹=B⁻¹A⁻¹ 顺序要反过来。"
    },
    {
      id: "pat-det-scale",
      name: "行列式数乘与性质",
      icon: "⚡",
      caution: "提公因子每一行都要提一次（|kA|=kⁿ|A|），交换两行变号，慎防漏掉 n 次方。"
    },
    {
      id: "pat-det-special",
      name: "特殊结构行列式",
      icon: "🧩",
      caution: "优先观察行和/列和相等、箭形、三对角、范德蒙或按列拆分结构，别上来硬展开。"
    },
    {
      id: "pat-adj",
      name: "伴随阵与余子式",
      icon: "🪞",
      caution: "牢记 AA*=|A|E、r(A*) 三段论与分块伴随交叉乘行列式；区分余子式 Mᵢⱼ 与代数余子式 Aᵢⱼ 的符号。"
    },
    {
      id: "pat-elem-ops",
      name: "初等变换与消元",
      icon: "🪜",
      caution: "左乘初等阵=行变换、右乘=列变换；连乘时先做的行变换写在最靠近 A 的内侧。"
    },
    {
      id: "pat-rank-ineq",
      name: "秩不等式与维度公式",
      icon: "📏",
      caution: "抽象矩阵乘积优先联想 r(AB)≤min{r(A),r(B)}、AB=0 ⇒ r(A)+r(B)≤n 以及秩-零化度定理。"
    },
    {
      id: "pat-rank1",
      name: "秩 1 阵与高次幂",
      icon: "🎯",
      caution: "看到 αβᵀ 或 r(A)=1 先用结合律把中间数 βᵀα=tr(A) 提出来，特征值与 Aⁿ 可一步秒杀。"
    },
    {
      id: "pat-poly-inv",
      name: "配凑单位阵与矩阵方程",
      icon: "🔧",
      caution: "证明抽象方阵可逆优先强凑 (A+kE)(…)=cE；解 AX=B / XA=B 前先确认左乘还是右乘。"
    },
    {
      id: "pat-eig-sim",
      name: "特征值与相似对角化",
      icon: "🌟",
      caution: "相似不变量（迹、行列式、秩、特征值）常是秒杀突破口；重特征值务必检验几何重数。"
    },
    {
      id: "pat-orth-gs",
      name: "正交化与单位化",
      icon: "📐",
      caution: "实对称阵不同特征值自动正交，但同一重特征值的线性无关特征向量必须补施密特正交化并单位化。"
    },
    {
      id: "pat-quad-sign",
      name: "二次型、惯性与正定",
      icon: "⛰️",
      caution: "写二次型矩阵时交叉项系数务必除以 2；讨论正负惯性指数时注意排除 λ=0 端点。"
    },
    {
      id: "pat-basis-coord",
      name: "向量组、基与过渡矩阵",
      icon: "🧭",
      caution: "初等行变换不改变列向量之间的线性关系；换基时核对 新基=旧基·P 而坐标变换为 y=P⁻¹x。"
    },
    {
      id: "pat-free-var",
      name: "方程组通解与自由变量",
      icon: "⚖️",
      caution: "齐次基础解系含 n-r(A) 个无关解；非齐次通解=特解+导出组通解，别忘加特解。"
    },
    {
      id: "pat-geo-proj",
      name: "空间几何与曲面投影",
      icon: "🌐",
      caution: "直线的方向向量与平面的法向量关系容易搞反；求坐标面投影消元后别忘检查自变量范围。"
    },
    {
      id: "pat-proof-struct",
      name: "抽象证明与反例构造",
      icon: "📜",
      caution: "抽象命题别硬展开成元素，先用定义/等价条件推，拿不准的选择判断优先试 0 阵、对角阵或 2 阶反例。"
    }
  ];

  const PATTERN_MAP = Object.fromEntries(PATTERN_TAGS.map(t => [t.id, t]));

  // 标准化错因枚举（供 AI Memory 提取与前端胶囊统一展示）
  const ERROR_TYPES = [
    { id: "concept",   label: "概念盲区",     icon: "🧠", color: "#DC2626" },
    { id: "transform", label: "变形没想到",   icon: "🔧", color: "#7C3AED" },
    { id: "boundary",  label: "漏条件/边界",  icon: "⚠️", color: "#D97706" },
    { id: "steps",     label: "步骤漏写",     icon: "📋", color: "#2563EB" },
    { id: "calc",      label: "计算/符号错",  icon: "🔢", color: "#0D9488" },
    { id: "other",     label: "方法心得",     icon: "💡", color: "#16A34A" }
  ];
  const ERROR_TYPE_MAP = Object.fromEntries(ERROR_TYPES.map(e => [e.id, e]));

  // 文本级跨章节模式识别规则（按高区分度排前）
  const PATTERN_TEXT_RULES = [
    { id: "pat-param",        re: /为何值|取何值|含参|参数|当\s*[a-zλμk]\s*[=≠<>]|讨论.*解|无解|无穷多解|唯一解|cases\([^)]*[a-zλμk]\s*x/i },
    { id: "pat-adj",          re: /伴随|A\*|A\s*\^\s*\{\s*\*\s*\}|余子式|代数余子式/ },
    { id: "pat-orth-gs",      re: /施密特|正交化|正交矩阵|单位正交|正交变换|两两正交|正交补|酉矩阵|酉相似|Hermite|Householder|Gram|度量矩阵/ },
    { id: "pat-quad-sign",    re: /二次型|正定|半正定|负定|惯性指数|合同|规范形|配方法|二次曲面|单叶双曲面|双叶双曲面|椭球面/ },
    { id: "pat-eig-sim",      re: /特征值|特征向量|特征方程|特征多项式|可对角化|不可对角化|相似于对角|相似对角|[PQ]\s*\^\s*\{?\s*[-−]\s*1\s*\}?\s*[A-Z][PQ]|P⁻¹AP|Q⁻¹AQ|Jordan|若尔当|Cayley|凯莱|最小多项式|迹|tr\(/ },
    { id: "pat-rank1",        re: /αβ|α\s*\^\s*\{?T\}?\s*β|uu\s*\^\s*\{?T\}?|ββ\s*\^\s*\{?T\}?|秩\s*[为是]?\s*1(?![0-9])|r\(A\)\s*=\s*1|A\s*\^\s*\{?n\}?|Aⁿ|A\s*\^\s*\{?(?:8|10|202\d)\}?/ },
    { id: "pat-poly-inv",     re: /矩阵方程|AX\s*=|XA\s*=|证明.*可逆|A\s*\^\s*\{?2\}?\s*[-+−]|2A\s*\^\s*\{?[-−]1\}?|配凑/ },
    { id: "pat-geo-proj",     re: /平面方程|直线方程|异面直线|公垂线|法向量|垂线|投影柱面|xOy|xOz|yOz|锥面|柱面|旋转.*曲面|直线的(?:标准|参数|一般|对称式)?方程|平面.*的方程/ },
    { id: "pat-det-special",  re: /循环行列式|行和|a,\s*b,\s*b|1,\s*2,\s*3,\s*4|范德蒙|爪形|箭形|三对角|递推|加边|\|A\s*\+\s*B\||按列拆|分块.*行列式|f\(x\)\s*=\s*det/ },
    { id: "pat-det-scale",    re: /\|kA\||\|[0-9\-−]+A\||k\s*\^\s*n|数乘|公因子|提公因式|交换两行|det\[\[/ },
    { id: "pat-noncomm",      re: /AB\s*[≠=]\s*BA|不可交换|可交换|\(AB\)\s*\^\s*\{?(?:T|[-−]1)\}?|B\^?\{?T\}?A\^?\{?T\}?|乘法非交换/ },
    { id: "pat-rank-ineq",    re: /AB\s*=\s*(?:0|O(?![A-Za-z]))|BA\s*=\s*(?:0|O(?![A-Za-z]))|r\(AB\)|r\(A\)|秩不等式|秩-零化度|核空间|零空间|像空间|rank\s*\(|m\s*>\s*n.*\|AB\||m\s*×\s*n.*n\s*×\s*m/ },
    { id: "pat-elem-ops",     re: /初等矩阵|初等变换|初等行变换|初等列变换|行最简|阶梯形|左行右列/ },
    { id: "pat-free-var",     re: /基础解系|齐次|非齐次|通解|特解|公共解|同解|自由未知量|最小二乘|正规方程|A\s*\^\s*\{?T\}?\s*A\s*x\s*=\s*A\s*\^\s*\{?T\}?/ },
    { id: "pat-basis-coord",  re: /过渡矩阵|换基|基变换|坐标(?!系)|极大.*无关|线性表示|线性相关|线性无关|向量组.*等价|张成|Span|生成.*空间.*维数|维数/ },
    { id: "pat-proof-struct", re: /证明|求证|试证|充要条件|必有|恒成立|反例|下列说法.*(?:正确|错误)|下列结论/ }
  ];

  // 每个细分 kpId 的默认关联套路标签（确保即使题干简短也 100% 命中精准套路）
  const KP_DEFAULT_PATTERNS = {
    "kp-det-basic":       ["pat-det-scale"],
    "kp-det-special":     ["pat-det-special"],
    "kp-det-split":       ["pat-det-special", "pat-det-scale"],
    "kp-det-cofactor":    ["pat-adj"],
    "kp-det-poly":        ["pat-det-special", "pat-param"],
    "kp-det-recur":       ["pat-det-special"],
    "kp-mat-mul":         ["pat-noncomm"],
    "kp-mat-elem":        ["pat-elem-ops"],
    "kp-mat-inv":         ["pat-poly-inv", "pat-elem-ops"],
    "kp-mat-adj-det":     ["pat-adj"],
    "kp-mat-adj-rank":    ["pat-adj", "pat-rank-ineq"],
    "kp-mat-eq":          ["pat-poly-inv"],
    "kp-mat-rank1":       ["pat-rank1"],
    "kp-mat-rank-ineq":   ["pat-rank-ineq"],
    "kp-vec-basic":       ["pat-orth-gs"],
    "kp-vec-span":        ["pat-basis-coord"],
    "kp-vec-replace":     ["pat-basis-coord", "pat-proof-struct"],
    "kp-vec-indep":       ["pat-basis-coord"],
    "kp-vec-maxindep":    ["pat-basis-coord", "pat-elem-ops"],
    "kp-vec-equiv":       ["pat-basis-coord", "pat-rank-ineq"],
    "kp-vec-basis":       ["pat-basis-coord"],
    "kp-vec-trans":       ["pat-basis-coord", "pat-noncomm"],
    "kp-sys-hom":         ["pat-free-var", "pat-elem-ops"],
    "kp-sys-nonhom":      ["pat-free-var"],
    "kp-sys-param":       ["pat-param", "pat-free-var"],
    "kp-sys-common":      ["pat-free-var"],
    "kp-sys-cramer":      ["pat-adj", "pat-free-var"],
    "kp-map-linear":      ["pat-proof-struct"],
    "kp-map-ker":         ["pat-rank-ineq"],
    "kp-map-proj":        ["pat-eig-sim", "pat-rank-ineq"],
    "kp-map-subspace":    ["pat-basis-coord", "pat-proof-struct"],
    "kp-map-sumint":      ["pat-basis-coord", "pat-rank-ineq"],
    "kp-map-opmat":       ["pat-basis-coord", "pat-noncomm"],
    "kp-map-adv":         ["pat-proof-struct", "pat-basis-coord"],
    "kp-eig-basic":       ["pat-eig-sim"],
    "kp-eig-poly":        ["pat-eig-sim"],
    "kp-eig-diag":        ["pat-eig-sim"],
    "kp-eig-diag-cond":   ["pat-eig-sim", "pat-param"],
    "kp-eig-sym":         ["pat-orth-gs", "pat-eig-sim"],
    "kp-eig-reverse":     ["pat-eig-sim", "pat-orth-gs"],
    "kp-eig-ch":          ["pat-eig-sim", "pat-poly-inv"],
    "kp-eig-jordan":      ["pat-eig-sim"],
    "kp-eig-dyn":         ["pat-eig-sim"],
    "kp-quad-orth":       ["pat-orth-gs"],
    "kp-quad-gram":       ["pat-orth-gs", "pat-quad-sign"],
    "kp-quad-unitary":    ["pat-orth-gs"],
    "kp-quad-lsq":        ["pat-free-var", "pat-orth-gs"],
    "kp-quad-std":        ["pat-quad-sign", "pat-orth-gs"],
    "kp-quad-complete":   ["pat-quad-sign"],
    "kp-quad-contract":   ["pat-quad-sign"],
    "kp-quad-pd":         ["pat-quad-sign", "pat-param"],
    "kp-geo-plane-line":  ["pat-geo-proj"],
    "kp-geo-dist":        ["pat-geo-proj"],
    "kp-geo-skew":        ["pat-geo-proj"],
    "kp-geo-proj":        ["pat-geo-proj"],
    "kp-geo-surface":     ["pat-geo-proj", "pat-quad-sign"],
    "kp-fn-exp":          ["pat-eig-sim"],
    "kp-fn-ode":          ["pat-eig-sim"],
    "kp-fn-comm":         ["pat-noncomm", "pat-proof-struct"],
    "kp-eng-norm":        ["pat-proof-struct"],
    "kp-eng-cond":        ["pat-eig-sim"],
    "kp-eng-svd":         ["pat-orth-gs", "pat-eig-sim"],
    "kp-eng-dual":        ["pat-basis-coord", "pat-proof-struct"],
    "kp-eng-decomp":      ["pat-elem-ops", "pat-orth-gs"]
  };

  // 为任意线代题目（天梯题 / 整卷题 / 错题）计算多维度分类标签：{ kpIds, primaryKpId, patternTags }
  function resolveLinalgTags(ctx) {
    const KP = window.LINALG_KP_CATALOG;
    const kpIds = [];
    const pushKp = id => {
      if (id && (!KP || !KP.ITEM_MAP || KP.ITEM_MAP[id]) && !kpIds.includes(id)) {
        kpIds.push(id);
      }
    };

    if (!ctx) return { kpIds: [], primaryKpId: "", patternTags: [] };

    if (Array.isArray(ctx.kpIds)) {
      ctx.kpIds.forEach(pushKp);
    }
    if (ctx.kpId) pushKp(ctx.kpId);

    const isExam = ctx.source === "exam" || (!ctx.levelId && ctx.kind);
    if (KP) {
      if (isExam && typeof KP.resolveExamItemKpIds === "function") {
        // 先用题干+选项解析主考点，再结合完整答案补充复合大题的次级考点（最多 3 个）
        const primary = KP.resolveExamItemKpIds({ prompt: ctx.prompt || "", options: ctx.options || null, answer: ctx.answer || "" }) || [];
        primary.forEach(pushKp);
        if (kpIds.length < 3 && ctx.answer && String(ctx.answer).length > 30) {
          const secondary = KP.resolveExamItemKpIds({ prompt: String(ctx.answer), answer: "" }) || [];
          for (const sid of secondary) {
            if (kpIds.length >= 3) break;
            if (sid !== "kp-sys-nonhom" && sid !== "kp-det-basic") pushKp(sid);
          }
        }
      } else if (typeof KP.resolveQuestionKpId === "function") {
        const primary = KP.resolveQuestionKpId(ctx.levelId || "", ctx);
        pushKp(primary);
        // 天梯题若同时明显涉及其他高频考点，补充 1 个次考点以提升同类题召回率
        if (typeof KP.resolveExamItemKpIds === "function") {
          const extra = KP.resolveExamItemKpIds({ prompt: `${ctx.tag || ""} ${ctx.prompt || ""}`, answer: "" }) || [];
          for (const eid of extra) {
            if (kpIds.length >= 2) break;
            if (eid !== "kp-sys-nonhom" && eid !== "kp-det-basic") pushKp(eid);
          }
        }
      }
    }

    // 计算跨章节套路标签 patternTags（文本高精匹配 + kpId 语义默认兜底，最多 3 个）
    const patternTags = [];
    const pushPat = id => {
      if (id && PATTERN_MAP[id] && !patternTags.includes(id)) patternTags.push(id);
    };

    if (Array.isArray(ctx.patternTags)) {
      ctx.patternTags.forEach(pushPat);
    }

    const optText = Array.isArray(ctx.options) ? ctx.options.join(" ") : "";
    const promptHay = `${ctx.tag || ""} ${ctx.prompt || ""} ${optText}`;
    for (const rule of PATTERN_TEXT_RULES) {
      if (patternTags.length >= 3) break;
      if (rule.re.test(promptHay)) pushPat(rule.id);
    }

    // 结合 kpId 默认套路兜底（保证 100% 题目至少有 1 个精准 patternTag）
    for (const kid of kpIds) {
      if (patternTags.length >= 3) break;
      const defs = KP_DEFAULT_PATTERNS[kid] || [];
      for (const pid of defs) {
        if (patternTags.length >= 3) break;
        pushPat(pid);
      }
    }

    // 若仍为空，尝试在解析/答案里扫描一次
    if (!patternTags.length && (ctx.answer || ctx.explanation)) {
      const ansHay = `${ctx.answer || ""} ${ctx.explanation || ""}`;
      for (const rule of PATTERN_TEXT_RULES) {
        if (patternTags.length >= 2) break;
        if (rule.re.test(ansHay)) pushPat(rule.id);
      }
    }

    return {
      kpIds,
      primaryKpId: kpIds[0] || "",
      patternTags
    };
  }

  // 跨天梯与整卷查找同类题（用于 Memory 卡片上的「🎯 练一道同类题」）
  function findSimilarQuestions(targetTags, opts = {}) {
    const { excludeQids = [], limit = 4, preferLadder = true } = opts;
    const exclude = new Set(excludeQids || []);
    const tKps = new Set((targetTags && targetTags.kpIds) || []);
    const tPats = new Set((targetTags && targetTags.patternTags) || []);
    if (!tKps.size && !tPats.size) return [];

    const candidates = [];

    // 1. 扫描天梯题库
    const Q = window.LINALG_QUESTIONS || {};
    for (const [levelId, qs] of Object.entries(Q)) {
      for (const q of qs || []) {
        if (!q || exclude.has(q.id)) continue;
        const tags = resolveLinalgTags({ source: "ladder", levelId, ...q });
        let score = 0;
        for (const k of tags.kpIds) if (tKps.has(k)) score += 10;
        for (const p of tags.patternTags) if (tPats.has(p)) score += 3;
        if (score > 0) {
          if (preferLadder) score += 1.5;
          candidates.push({
            score,
            source: "ladder",
            qid: q.id,
            levelId,
            title: `天梯关卡 ${levelId} · ${q.tag || ""}`,
            prompt: q.prompt || "",
            tags
          });
        }
      }
    }

    // 2. 扫描整卷真题（每套卷最多贡献 2 道，避免同一套卷霸屏）
    const EX = window.BUPT_EXAMS || [];
    for (const ex of EX) {
      let taken = 0;
      for (const it of ex.items || []) {
        if (!it || exclude.has(it.id)) continue;
        const tags = resolveLinalgTags({ source: "exam", examId: ex.id, ...it });
        let score = 0;
        for (const k of tags.kpIds) if (tKps.has(k)) score += 10;
        for (const p of tags.patternTags) if (tPats.has(p)) score += 3;
        if (score >= 10 || (!tKps.size && score >= 3)) {
          candidates.push({
            score,
            source: "exam",
            qid: it.id,
            examId: ex.id,
            title: `#${ex.num} ${ex.title} · ${it.no || ""}`,
            prompt: it.prompt || "",
            tags
          });
          taken += 1;
          if (taken >= 2) break;
        }
      }
    }

    candidates.sort((a, b) => b.score - a.score);
    // 同一个关卡去重，让推荐更丰富
    const seenGroup = new Set();
    const out = [];
    for (const c of candidates) {
      const gKey = c.source === "ladder" ? `lv:${c.levelId}` : `ex:${c.examId}:${c.qid}`;
      if (seenGroup.has(gKey)) continue;
      seenGroup.add(gKey);
      out.push(c);
      if (out.length >= limit) break;
    }
    return out;
  }

  function getKpName(kpId) {
    const KP = window.LINALG_KP_CATALOG;
    return (KP && KP.ITEM_MAP && KP.ITEM_MAP[kpId] && KP.ITEM_MAP[kpId].name) || kpId || "";
  }

  function getPatternInfo(patId) {
    return PATTERN_MAP[patId] || null;
  }

  function getErrorTypeInfo(errId) {
    return ERROR_TYPE_MAP[errId] || ERROR_TYPE_MAP.other;
  }

  return {
    PATTERN_TAGS,
    PATTERN_MAP,
    ERROR_TYPES,
    ERROR_TYPE_MAP,
    KP_DEFAULT_PATTERNS,
    resolveLinalgTags,
    findSimilarQuestions,
    getKpName,
    getPatternInfo,
    getErrorTypeInfo
  };
})();
