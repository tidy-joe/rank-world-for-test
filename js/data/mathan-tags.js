// 分析之下 · 数学分析双维度题目分类与同类题匹配引擎（46 个细化考点 × 14 类跨章节套路/易错模式）
// 与 LINALG_TAGS 接口完全对称，供 LearningMemory / LinalgAITutor / LinalgMemoryUI 双学科统一调度
window.MATHAN_TAGS = (function () {
  const PATTERN_TAGS = [
    {
      id: "ma-pat-equiv",
      name: "等价无穷小与泰勒阶数",
      icon: "🎯",
      caution: "等价无穷小只可替换乘除因子，加减项切忌直接替换；用泰勒展开务必先对齐上下最低阶数。"
    },
    {
      id: "ma-pat-limit-type",
      name: "极限未定式定型",
      icon: "⚖️",
      caution: "求极限先定型再动笔：1^∞ 型优先指数化 e^{lim(u-1)v}，使用洛必达前务必确认满足 0/0 或 ∞/∞。"
    },
    {
      id: "ma-pat-cont-diff",
      name: "连续、可导与可微辨析",
      icon: "🔍",
      caution: "分段点求导必须用定义分别算左右导数；多元函数偏导存在推不出连续或可微，务必检验线性主部。"
    },
    {
      id: "ma-pat-chain-param",
      name: "复合、隐函数与参数求导",
      icon: "🪜",
      caution: "复合求导逐层乘内导；隐函数遇 y 项必乘 y′；参数方程二阶导别忘再除以 x′(t)！"
    },
    {
      id: "ma-pat-mvt",
      name: "中值定理与辅助函数",
      icon: "⛰️",
      caution: "用罗尔/拉格朗日/柯西前先验闭区间连续、开区间可导条件；证含 f′(ξ) 等式优先反推原函数构造辅助函数。"
    },
    {
      id: "ma-pat-int-sub",
      name: "积分换元与分部选 u",
      icon: "🧮",
      caution: "分部积分按「反对幂指三」选 u；定积分换元务必同步更换上下限；对称区间优先看奇偶性！"
    },
    {
      id: "ma-pat-improper",
      name: "反常积分敛散与瑕点",
      icon: "⚠️",
      caution: "先排查积分区间内部是否藏着无界瑕点！判敛散优先用等价无穷小/无穷大与 p-积分比较。"
    },
    {
      id: "ma-pat-ode",
      name: "微分方程定型与通解",
      icon: "🧬",
      caution: "先辨清方程类型（可分离/齐次/一阶线性/二阶常系数）；特征方程重根或特解与齐次解冲突时别忘乘 xᵏ。"
    },
    {
      id: "ma-pat-multi-ext",
      name: "多元极值与条件极值",
      icon: "🌐",
      caution: "无条件极值用 AC−B² 判驻点；条件极值用拉格朗日乘数法，求有界闭区域最值千万别漏边界点！"
    },
    {
      id: "ma-pat-double-int",
      name: "重积分换序、极坐标与对称",
      icon: "🧊",
      caution: "先画积分区域草图再写上下限；圆/扇形区域转极坐标必乘雅可比 r，球坐标必乘 r²sinφ。"
    },
    {
      id: "ma-pat-green-gauss",
      name: "格林、高斯与斯托克斯",
      icon: "🌀",
      caution: "用三大公式前先检查区域是否封闭、内部有无奇点（如原点需挖洞）；注意边界正向与补面减去！"
    },
    {
      id: "ma-pat-series-pos",
      name: "正项级数审敛选择",
      icon: "♾️",
      caution: "先验通项极限是否为 0（不为 0 直接发散）；含阶乘/幂次优先比值或根值法，分式优先等价比较。"
    },
    {
      id: "ma-pat-series-alt",
      name: "交错级数与绝对/条件收敛",
      icon: "🔀",
      caution: "莱布尼茨判别需同时验单调递减与趋于 0；判条件收敛必须先说明加绝对值后发散。"
    },
    {
      id: "ma-pat-power-fourier",
      name: "幂级数收敛域与傅里叶",
      icon: "🌊",
      caution: "求幂级数收敛域必须单独检验左右两个端点！傅里叶展开先判奇偶性，间断点处收敛到左右极限均值。"
    }
  ];

  const PATTERN_MAP = Object.fromEntries(PATTERN_TAGS.map(t => [t.id, t]));

  const ERROR_TYPES = [
    { id: "concept",   label: "概念盲区",     icon: "🧠", color: "#DC2626" },
    { id: "transform", label: "变形/构造卡壳", icon: "🔧", color: "#7C3AED" },
    { id: "boundary",  label: "漏条件/端点",  icon: "⚠️", color: "#D97706" },
    { id: "steps",     label: "步骤漏写",     icon: "📋", color: "#2563EB" },
    { id: "calc",      label: "计算/符号错",  icon: "🔢", color: "#0D9488" },
    { id: "other",     label: "方法心得",     icon: "💡", color: "#16A34A" }
  ];
  const ERROR_TYPE_MAP = Object.fromEntries(ERROR_TYPES.map(e => [e.id, e]));

  const PATTERN_TEXT_RULES = [
    { id: "ma-pat-equiv",         re: /等价无穷小|泰勒|麦克劳林|佩亚诺|余项|高阶无穷小|o\(x/ },
    { id: "ma-pat-limit-type",    re: /洛必达|未定式|重要极限|1\^|∞|数列极限|ε[–-]N|夹逼|单调有界|bigop\(lim|求极限/ },
    { id: "ma-pat-cont-diff",     re: /间断点|可去|跳跃|连续|左右导数|可导|可微|全微分|方向导数|梯度/ },
    { id: "ma-pat-chain-param",   re: /复合函数|链式|隐函数|参数方程|高阶导数|莱布尼茨公式|对数求导|求导数|由方程.*确定/ },
    { id: "ma-pat-mvt",           re: /罗尔|拉格朗日|柯西|中值定理|辅助函数|单调性|凹凸|拐点|渐近线|零点|极值|最值/ },
    { id: "ma-pat-improper",      re: /反常积分|广义积分|瑕点|无穷限|p[-−]?积分/ },
    { id: "ma-pat-int-sub",       re: /换元|分部积分|原函数|不定积分|定积分|变限积分|计算积分|求积分|旋转体|体积|面积|弧长|bigop\(∫|∫/ },
    { id: "ma-pat-ode",           re: /微分方程|分离变量|齐次方程|一阶线性|伯努利|特征方程|特解|通解|降阶|y″|y''|y′/ },
    { id: "ma-pat-multi-ext",     re: /条件极值|拉格朗日乘数|驻点|AC\s*[-−]\s*B|多元极值/ },
    { id: "ma-pat-double-int",    re: /二重积分|三重积分|换序|交换积分次序|极坐标|柱坐标|球坐标|雅可比|∬|∭/ },
    { id: "ma-pat-green-gauss",   re: /格林|高斯|斯托克斯|曲线积分|曲面积分|与路径无关|旋度|散度|通量|∮/ },
    { id: "ma-pat-power-fourier", re: /幂级数|收敛半径|收敛域|阿贝尔|傅里叶|Fourier|狄利克雷|奇延拓|偶延拓/ },
    { id: "ma-pat-series-alt",    re: /交错级数|莱布尼茨|绝对收敛|条件收敛|\(-1\)\^/ },
    { id: "ma-pat-series-pos",    re: /正项级数|比值|根值|比较审敛|p\s*级数|级数.*收敛|级数.*发散|调和级数|bigop\(∑|∑/ }
  ];

  // 全部 46 个数分细分考点的默认套路映射（100% 覆盖）
  const KP_DEFAULT_PATTERNS = {
    "kp-1-1": ["ma-pat-limit-type"],
    "kp-1-2": ["ma-pat-equiv", "ma-pat-limit-type"],
    "kp-1-3": ["ma-pat-cont-diff"],
    "kp-1-4": ["ma-pat-limit-type", "ma-pat-equiv"],
    "kp-2-1": ["ma-pat-cont-diff"],
    "kp-2-2": ["ma-pat-chain-param"],
    "kp-2-3": ["ma-pat-chain-param"],
    "kp-2-4": ["ma-pat-chain-param", "ma-pat-cont-diff"],
    "kp-3-1": ["ma-pat-mvt"],
    "kp-3-2": ["ma-pat-equiv", "ma-pat-limit-type"],
    "kp-3-3": ["ma-pat-mvt"],
    "kp-3-4": ["ma-pat-mvt", "ma-pat-equiv"],
    "kp-4-1": ["ma-pat-int-sub"],
    "kp-4-2": ["ma-pat-int-sub"],
    "kp-4-3": ["ma-pat-int-sub"],
    "kp-4-4": ["ma-pat-int-sub"],
    "kp-5-1": ["ma-pat-int-sub"],
    "kp-5-2": ["ma-pat-int-sub"],
    "kp-5-3": ["ma-pat-improper"],
    "kp-5-4": ["ma-pat-int-sub", "ma-pat-improper"],
    "kp-6-1": ["ma-pat-ode"],
    "kp-6-2": ["ma-pat-ode"],
    "kp-6-3": ["ma-pat-ode"],
    "kp-6-4": ["ma-pat-ode"],
    "kp-7-1": ["ma-pat-cont-diff"],
    "kp-7-2": ["ma-pat-chain-param", "ma-pat-cont-diff"],
    "kp-7-3": ["ma-pat-cont-diff"],
    "kp-7-4": ["ma-pat-multi-ext"],
    "kp-8-1": ["ma-pat-double-int"],
    "kp-8-2": ["ma-pat-double-int"],
    "kp-8-3": ["ma-pat-double-int"],
    "kp-8-4": ["ma-pat-double-int"],
    "kp-9-1": ["ma-pat-green-gauss"],
    "kp-9-2": ["ma-pat-green-gauss"],
    "kp-9-3": ["ma-pat-green-gauss"],
    "kp-9-4": ["ma-pat-green-gauss"],
    "kp-10-1": ["ma-pat-series-pos"],
    "kp-10-2": ["ma-pat-series-alt"],
    "kp-10-3": ["ma-pat-power-fourier"],
    "kp-10-4": ["ma-pat-power-fourier"],
    "kp-ex-1": ["ma-pat-cont-diff", "ma-pat-chain-param"],
    "kp-ex-2": ["ma-pat-multi-ext"],
    "kp-ex-3": ["ma-pat-double-int"],
    "kp-ex-4": ["ma-pat-green-gauss"],
    "kp-ex-5": ["ma-pat-series-pos", "ma-pat-series-alt"],
    "kp-ex-6": ["ma-pat-power-fourier"]
  };

  function resolveMathanTags(ctx) {
    const KP = window.MATHAN_KP_CATALOG;
    const kpIds = [];
    const pushKp = id => {
      if (id && (!KP || !KP.ITEM_MAP || KP.ITEM_MAP[id]) && !kpIds.includes(id)) kpIds.push(id);
    };
    if (!ctx) return { kpIds: [], primaryKpId: "", patternTags: [] };

    if (Array.isArray(ctx.kpIds)) ctx.kpIds.forEach(pushKp);
    if (ctx.kpId) pushKp(ctx.kpId);
    if (KP && typeof KP.resolveQuestionKpId === "function") {
      pushKp(KP.resolveQuestionKpId(ctx.levelId || "", ctx));
    }

    const patternTags = [];
    const pushPat = id => {
      if (id && PATTERN_MAP[id] && !patternTags.includes(id)) patternTags.push(id);
    };
    if (Array.isArray(ctx.patternTags)) ctx.patternTags.forEach(pushPat);

    const optText = Array.isArray(ctx.options) ? ctx.options.join(" ") : "";
    const hay = `${ctx.tag || ""} ${ctx.prompt || ""} ${optText}`;
    for (const rule of PATTERN_TEXT_RULES) {
      if (patternTags.length >= 3) break;
      if (rule.re.test(hay)) pushPat(rule.id);
    }
    for (const kid of kpIds) {
      if (patternTags.length >= 3) break;
      const defs = KP_DEFAULT_PATTERNS[kid] || [];
      for (const pid of defs) {
        if (patternTags.length >= 3) break;
        pushPat(pid);
      }
    }
    return { kpIds, primaryKpId: kpIds[0] || "", patternTags };
  }

  function findSimilarQuestions(targetTags, opts = {}) {
    const { excludeQids = [], limit = 4 } = opts;
    const exclude = new Set(excludeQids || []);
    const tKps = new Set((targetTags && targetTags.kpIds) || []);
    const tPats = new Set((targetTags && targetTags.patternTags) || []);
    if (!tKps.size && !tPats.size) return [];

    const candidates = [];
    const Q = window.MATHAN_QUESTIONS || {};
    for (const [levelId, qs] of Object.entries(Q)) {
      for (const q of qs || []) {
        if (!q || exclude.has(q.id)) continue;
        const tags = resolveMathanTags({ source: "ladder", levelId, ...q });
        let score = 0;
        for (const k of tags.kpIds) if (tKps.has(k)) score += 10;
        for (const p of tags.patternTags) if (tPats.has(p)) score += 3;
        if (score > 0) {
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
    candidates.sort((a, b) => b.score - a.score);
    const seen = new Set();
    const out = [];
    for (const c of candidates) {
      const k = `lv:${c.levelId}`;
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(c);
      if (out.length >= limit) break;
    }
    return out;
  }

  function getKpName(kpId) {
    const KP = window.MATHAN_KP_CATALOG;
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
    resolveMathanTags,
    resolveTags: resolveMathanTags,
    findSimilarQuestions,
    getKpName,
    getPatternInfo,
    getErrorTypeInfo
  };
})();
