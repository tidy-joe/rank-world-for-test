// 矩阵之下 / 分析之下 · 大肥鱼轻养成系统核心引擎（类 QQ 宠物 · 学识主轴 · 通用三视图装饰插槽）
// 特点：
//   1) 双学科共享一只大肥鱼（存档独立于 localStorage["linalg_pet_state_v1"]，零后端，离线可用）
//   2) 通关/做卷/点亮考点/清错题/存记忆均转化为「📚 学识值」，推动头衔成长并免费解锁装饰
//   3) 全部食物直接免费领取，温和饱食/心情状态（绝不饿死或惩罚）
//   4) 装饰采用独立 SVG 叠加层 + 百分比锚点，导入任何新角色三视图均可 100% 复用，并支持 BYOK AI 定制 SVG 装饰
window.LinalgPet = (function () {
  const STORAGE_KEY = "linalg_pet_state_v1";

  // 默认角色底图（由 app.js 启动时注入原有大肥鱼 WebP，零重复体积）
  const defaultSprites = { front: "", side: "", back: "" };

  // 默认大肥鱼百分比锚点（相对于容器宽高的 0~100%，scale 为装饰尺寸倍率）
  const DEFAULT_ANCHORS = {
    front: {
      head: { x: 50, y: 14, scale: 1.0 },
      face: { x: 50, y: 48, scale: 0.96 },
      neck: { x: 50, y: 69, scale: 0.96 },
      aura: { x: 50, y: 50, scale: 1.0 }
    },
    side: {
      head: { x: 48, y: 14, scale: 0.96 },
      face: { x: 56, y: 48, scale: 0.92 },
      neck: { x: 50, y: 69, scale: 0.94 },
      aura: { x: 50, y: 50, scale: 1.0 }
    },
    back: {
      head: { x: 50, y: 14, scale: 1.0 },
      face: null, // 背面自动隐藏脸部饰品避免穿帮
      neck: { x: 50, y: 68, scale: 0.94 },
      aura: { x: 50, y: 50, scale: 1.0 }
    }
  };

  // 学识成长阶梯（纯学习积累，克制不花哨）
  const LEVEL_RANKS = [
    { lv: 1,  minKnow: 0,    title: "数学萌新" },
    { lv: 2,  minKnow: 60,   title: "向量见习生" },
    { lv: 3,  minKnow: 150,  title: "行列式学徒" },
    { lv: 4,  minKnow: 280,  title: "矩阵探索者" },
    { lv: 5,  minKnow: 450,  title: "微积分新秀" },
    { lv: 6,  minKnow: 660,  title: "空间几何师" },
    { lv: 7,  minKnow: 920,  title: "中值定理通" },
    { lv: 8,  minKnow: 1220, title: "特征值达人" },
    { lv: 9,  minKnow: 1580, title: "级数观测员" },
    { lv: 10, minKnow: 2000, title: "大邮学霸鱼" },
    { lv: 12, minKnow: 2600, title: "矩阵领主" },
    { lv: 15, minKnow: 3500, title: "分析大师" },
    { lv: 20, minKnow: 5000, title: "数学大宗师" }
  ];

  // 全部免费直领的食物（零金币墙，互动即领即喂）
  const FREE_FOODS = [
    {
      id: "fish",
      name: "烤小鱼干",
      icon: "🐟",
      hunger: 25,
      mood: 8,
      desc: "经典口粮，香脆补元气",
      react: "咔嚓咔嚓！最爱烤小鱼干啦，继续刷题充满电～"
    },
    {
      id: "matrix_cube",
      name: "矩阵能量块",
      icon: "🧊",
      hunger: 35,
      mood: 10,
      desc: "高密度行列式压缩饼干",
      react: "嚼嚼嚼……感觉对秩和线性无关的理解又清晰了一点！"
    },
    {
      id: "taylor_cake",
      name: "泰勒舒芙蕾",
      icon: "🍰",
      hunger: 20,
      mood: 20,
      desc: "蓬松香甜，心情瞬间拉满",
      react: "哇！入口即化，像展开到三阶一样丝滑～心情大好！"
    },
    {
      id: "matcha_tea",
      name: "熬夜续命茶",
      icon: "🍵",
      hunger: 15,
      mood: 15,
      desc: "复习期末时的提神清茶",
      react: "吨吨吨……头脑清醒啦！我们再拿下一关？"
    }
  ];

  const SLOTS = [
    { id: "head", label: "头顶", icon: "🎩" },
    { id: "face", label: "眼/脸部", icon: "👓" },
    { id: "neck", label: "胸前/颈部", icon: "🧣" },
    { id: "aura", label: "背景光环", icon: "✨" }
  ];

  // 内置通用 SVG 装饰（viewBox="0 0 100 100"，均支持正/侧/背三视图复用）
  const BUILTIN_OUTFITS = [
    // ---- 头顶 head ----
    {
      id: "head_grad_cap",
      slot: "head",
      name: "学士帽",
      icon: "🎓",
      unlockLv: 1,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,18 92,38 50,58 8,38" fill="#1e293b" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/><path d="M26,48 L26,64 Q50,74 74,64 L74,48" fill="#334155" stroke="#0f172a" stroke-width="3"/><line x1="84" y1="42" x2="84" y2="70" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/><circle cx="84" cy="72" r="4.5" fill="#f59e0b"/></svg>'
    },
    {
      id: "head_bow",
      slot: "head",
      name: "蓝丝带结",
      icon: "🎀",
      unlockLv: 1,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50,50 C34,26 12,30 14,50 C12,70 34,74 50,50 Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/><path d="M50,50 C66,26 88,30 86,50 C88,70 66,74 50,50 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/><circle cx="50" cy="50" r="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/></svg>'
    },
    {
      id: "head_headphones",
      slot: "head",
      name: "专注耳机",
      icon: "🎧",
      unlockLv: 2,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M16,66 A34,34 0 0,1 84,66" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round"/><rect x="8" y="54" width="14" height="28" rx="6" fill="#2f5bea" stroke="#1e3a8a" stroke-width="2.5"/><rect x="78" y="54" width="14" height="28" rx="6" fill="#2f5bea" stroke="#1e3a8a" stroke-width="2.5"/></svg>'
    },
    {
      id: "head_crown",
      slot: "head",
      name: "宗师金冠",
      icon: "👑",
      unlockLv: 4,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="14,74 20,30 38,52 50,22 62,52 80,30 86,74" fill="#fbbf24" stroke="#b45309" stroke-width="3.5" stroke-linejoin="round"/><rect x="14" y="70" width="72" height="10" rx="4" fill="#f59e0b" stroke="#b45309" stroke-width="3"/><circle cx="50" cy="56" r="5" fill="#ef4444"/><circle cx="30" cy="60" r="3.5" fill="#3b82f6"/><circle cx="70" cy="60" r="3.5" fill="#3b82f6"/></svg>'
    },
    // ---- 眼/脸部 face ----
    {
      id: "face_glasses",
      slot: "face",
      name: "学术黑框镜",
      icon: "👓",
      unlockLv: 1,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="34" width="32" height="26" rx="7" fill="rgba(255,255,255,0.28)" stroke="#1e293b" stroke-width="4.5"/><rect x="56" y="34" width="32" height="26" rx="7" fill="rgba(255,255,255,0.28)" stroke="#1e293b" stroke-width="4.5"/><line x1="44" y1="45" x2="56" y2="45" stroke="#1e293b" stroke-width="4.5"/></svg>',
      svgSide: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="46" y="34" width="32" height="26" rx="7" fill="rgba(255,255,255,0.28)" stroke="#1e293b" stroke-width="4.5"/><line x1="16" y1="44" x2="46" y2="44" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/></svg>'
    },
    {
      id: "face_blush",
      slot: "face",
      name: "元气腮红",
      icon: "🌸",
      unlockLv: 2,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="22" cy="56" rx="12" ry="7" fill="#fb7185" opacity="0.55"/><ellipse cx="78" cy="56" rx="12" ry="7" fill="#fb7185" opacity="0.55"/></svg>',
      svgSide: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="54" cy="56" rx="12" ry="7" fill="#fb7185" opacity="0.55"/></svg>'
    },
    {
      id: "face_sunglasses",
      slot: "face",
      name: "满绩墨镜",
      icon: "🕶️",
      unlockLv: 3,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M10,36 L44,36 L41,60 Q26,64 13,58 Z" fill="#0f172a" stroke="#334155" stroke-width="3"/><path d="M56,36 L90,36 L87,58 Q74,64 59,60 Z" fill="#0f172a" stroke="#334155" stroke-width="3"/><line x1="44" y1="40" x2="56" y2="40" stroke="#0f172a" stroke-width="4"/><line x1="18" y1="43" x2="28" y2="43" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/><line x1="64" y1="43" x2="74" y2="43" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/></svg>',
      svgSide: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M46,36 L82,36 L79,59 Q64,63 49,58 Z" fill="#0f172a" stroke="#334155" stroke-width="3"/><line x1="14" y1="41" x2="46" y2="41" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/></svg>'
    },
    // ---- 胸前/颈部 neck ----
    {
      id: "neck_scarf",
      slot: "neck",
      name: "暖冬红围巾",
      icon: "🧣",
      unlockLv: 1,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="34" width="72" height="20" rx="10" fill="#dc2626" stroke="#991b1b" stroke-width="3"/><rect x="58" y="46" width="18" height="36" rx="6" fill="#ef4444" stroke="#991b1b" stroke-width="3"/><line x1="22" y1="44" x2="78" y2="44" stroke="#fecaca" stroke-width="2.5" stroke-dasharray="6,6"/></svg>'
    },
    {
      id: "neck_det_badge",
      slot: "neck",
      name: "det≠0 勋章",
      icon: "🏅",
      unlockLv: 3,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="52" r="24" fill="#eef2ff" stroke="#2f5bea" stroke-width="4"/><text x="50" y="58" text-anchor="middle" font-size="16" font-weight="800" fill="#2f5bea" font-family="sans-serif">det≠0</text></svg>'
    },
    {
      id: "neck_int_badge",
      slot: "neck",
      name: "积分 ∫ 徽章",
      icon: "💎",
      unlockLv: 5,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,18 82,50 50,82 18,50" fill="#ecfdf5" stroke="#0d9488" stroke-width="4" stroke-linejoin="round"/><text x="50" y="61" text-anchor="middle" font-size="34" font-weight="800" fill="#0f766e" font-family="serif">∫</text></svg>'
    },
    // ---- 背景光环 aura ----
    {
      id: "aura_matrix_ring",
      slot: "aura",
      name: "矩阵微光环",
      icon: "✨",
      unlockLv: 2,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="45" fill="none" stroke="#2f5bea" stroke-width="2" stroke-dasharray="6,5" opacity="0.45"/><circle cx="18" cy="22" r="3" fill="#60a5fa" opacity="0.8"/><circle cx="84" cy="28" r="2.5" fill="#818cf8" opacity="0.8"/><circle cx="82" cy="78" r="3" fill="#34d399" opacity="0.75"/></svg>'
    },
    {
      id: "aura_star_orbit",
      slot: "aura",
      name: "特征星轨",
      icon: "🌌",
      unlockLv: 6,
      svgFront: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="52" rx="46" ry="20" transform="rotate(-18 50 52)" fill="none" stroke="#6366f1" stroke-width="2.2" opacity="0.5"/><ellipse cx="50" cy="52" rx="46" ry="20" transform="rotate(18 50 52)" fill="none" stroke="#f59e0b" stroke-width="1.8" opacity="0.45"/><circle cx="88" cy="36" r="4" fill="#fbbf24"/><circle cx="14" cy="68" r="3" fill="#60a5fa"/></svg>'
    }
  ];

  const PAT_LINES = [
    "嘿嘿，摸摸鱼头，线代高分不发愁～",
    "咕噜咕噜…被夸奖了，今天也要一起稳稳通关！",
    "别戳太用力呀，我的行列式都要被戳成 0 啦！",
    "休息 30 秒再战，刚才那道题的思路已经刻进脑子咯～",
    "摸头成功！本鱼赐你「计算不抄错负号」buff ✨",
    "今天的学识又涨了一点，离期末满绩更近一步！"
  ];

  const DEFAULT_PET_STATE = {
    version: 1,
    name: "大肥鱼",
    knowledge: 0,
    hunger: 85,
    mood: 88,
    patsCount: 0,
    feedsCount: 0,
    lastDecayAt: Date.now(),
    lastPatAt: 0,
    equipped: { head: "", face: "", neck: "", aura: "" },
    customOutfits: [], // [{ id, slot, name, icon, svgFront, svgSide, createdAt, origin }]
    customAvatar: null, // null | { name, front, side, back, anchors }
    recentLogs: [] // [{ text, ts }]
  };

  function cloneAnchors(a) {
    const base = a || DEFAULT_ANCHORS;
    return JSON.parse(JSON.stringify({
      front: { ...DEFAULT_ANCHORS.front, ...(base.front || {}) },
      side:  { ...DEFAULT_ANCHORS.side,  ...(base.side  || {}) },
      back:  { ...DEFAULT_ANCHORS.back,  ...(base.back  || {}) }
    }));
  }

  function loadPetState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_PET_STATE);
      const parsed = JSON.parse(raw);
      const merged = {
        ...structuredClone(DEFAULT_PET_STATE),
        ...(parsed || {}),
        equipped: { ...DEFAULT_PET_STATE.equipped, ...((parsed && parsed.equipped) || {}) }
      };
      if (!Array.isArray(merged.customOutfits)) merged.customOutfits = [];
      if (!Array.isArray(merged.recentLogs)) merged.recentLogs = [];
      return merged;
    } catch {
      return structuredClone(DEFAULT_PET_STATE);
    }
  }

  let petState = loadPetState();
  const listeners = new Set();

  function savePetState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(petState));
    } catch {}
    listeners.forEach(fn => { try { fn(petState); } catch {} });
  }

  function subscribe(fn) {
    if (typeof fn === "function") listeners.add(fn);
    return () => listeners.delete(fn);
  }

  // 温和时间衰减（最低保底 25，绝不饿死或扣学识）
  function applyGentleDecay() {
    const now = Date.now();
    const hours = Math.max(0, (now - (petState.lastDecayAt || now)) / 3600000);
    if (hours >= 2) {
      const drop = Math.floor(hours * 1.2);
      if (drop > 0) {
        petState.hunger = Math.max(25, (petState.hunger || 80) - drop);
        petState.mood = Math.max(40, (petState.mood || 85) - Math.floor(drop * 0.6));
        petState.lastDecayAt = now;
        savePetState();
      }
    }
  }

  function getLevelInfo(know = petState.knowledge) {
    const k = Math.max(0, Math.floor(Number(know) || 0));
    let cur = LEVEL_RANKS[0];
    let next = LEVEL_RANKS[1] || null;
    for (let i = 0; i < LEVEL_RANKS.length; i++) {
      if (k >= LEVEL_RANKS[i].minKnow) {
        cur = LEVEL_RANKS[i];
        next = LEVEL_RANKS[i + 1] || null;
      }
    }
    const span = next ? Math.max(1, next.minKnow - cur.minKnow) : 1;
    const progressPct = next ? Math.min(100, Math.round(((k - cur.minKnow) / span) * 100)) : 100;
    return {
      lv: cur.lv,
      title: cur.title,
      knowledge: k,
      nextKnow: next ? next.minKnow : null,
      nextTitle: next ? next.title : null,
      progressPct
    };
  }

  function getAllOutfits() {
    return [...BUILTIN_OUTFITS, ...(petState.customOutfits || [])];
  }

  function isOutfitUnlocked(outfit) {
    if (!outfit) return false;
    if (outfit.origin === "ai" || outfit.origin === "custom") return true;
    const lv = getLevelInfo().lv;
    return lv >= (outfit.unlockLv || 1);
  }

  function pushLog(text) {
    petState.recentLogs = petState.recentLogs || [];
    petState.recentLogs.unshift({ text, ts: Date.now() });
    if (petState.recentLogs.length > 15) petState.recentLogs = petState.recentLogs.slice(0, 15);
  }

  // ==================== 1. 学识成长奖励（通关/做卷/点亮考点/清错题/存记忆） ====================
  function grantKnowledge(amount, reason = "完成学习任务") {
    const add = Math.max(1, Math.round(Number(amount) || 0));
    const before = getLevelInfo();
    petState.knowledge = (petState.knowledge || 0) + add;
    petState.mood = Math.min(100, (petState.mood || 80) + Math.min(6, Math.ceil(add / 15)));
    const after = getLevelInfo();
    const leveledUp = after.lv > before.lv;
    const newlyUnlocked = leveledUp
      ? BUILTIN_OUTFITS.filter(o => (o.unlockLv || 1) > before.lv && (o.unlockLv || 1) <= after.lv)
      : [];
    pushLog(`${reason} · 学识 +${add}${leveledUp ? `（升至 Lv.${after.lv} ${after.title}！）` : ""}`);
    savePetState();
    return { added: add, leveledUp, before, after, newlyUnlocked };
  }

  // ==================== 2. 轻量互动：摸头 & 免费领食物投喂 ====================
  function patPet() {
    applyGentleDecay();
    const now = Date.now();
    const cooled = now - (petState.lastPatAt || 0) >= 8000;
    petState.patsCount = (petState.patsCount || 0) + 1;
    let moodGain = 0;
    if (cooled) {
      moodGain = 4;
      petState.mood = Math.min(100, (petState.mood || 80) + moodGain);
      petState.lastPatAt = now;
    }
    savePetState();
    const line = PAT_LINES[petState.patsCount % PAT_LINES.length];
    return { line, moodGain, mood: petState.mood, patsCount: petState.patsCount };
  }

  function feedFreeFood(foodId) {
    applyGentleDecay();
    const food = FREE_FOODS.find(f => f.id === foodId) || FREE_FOODS[0];
    petState.hunger = Math.min(100, (petState.hunger || 70) + food.hunger);
    petState.mood = Math.min(100, (petState.mood || 80) + food.mood);
    petState.feedsCount = (petState.feedsCount || 0) + 1;
    petState.lastDecayAt = Date.now();
    pushLog(`领取并投喂了 ${food.icon} ${food.name}（饱食 ${petState.hunger}% · 心情 ${petState.mood}%）`);
    savePetState();
    return { food, hunger: petState.hunger, mood: petState.mood };
  }

  // ==================== 3. 装扮穿戴 & 安全 SVG 净化 & AI 定制装饰 ====================
  function equipOutfit(slot, outfitId) {
    if (!["head", "face", "neck", "aura"].includes(slot)) return false;
    if (!outfitId) {
      petState.equipped[slot] = "";
      savePetState();
      return true;
    }
    const found = getAllOutfits().find(o => o.id === outfitId && o.slot === slot);
    if (!found || !isOutfitUnlocked(found)) return false;
    petState.equipped[slot] = petState.equipped[slot] === outfitId ? "" : outfitId;
    savePetState();
    return true;
  }

  // 严格 SVG 安全净化：只保留纯矢量图形元素，剔除 script / foreignObject / on* 事件 / 外链 href
  function sanitizeSvg(rawText) {
    const str = String(rawText || "").trim();
    const m = str.match(/<svg[\s\S]*?<\/svg>/i);
    if (!m) return "";
    let svg = m[0]
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
      .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
      .replace(/(?:xlink:)?href\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*')/gi, "");

    if (!/viewBox\s*=/i.test(svg)) {
      svg = svg.replace(/<svg\b/i, '<svg viewBox="0 0 100 100"');
    }
    // 使用浏览器 DOMParser 二次白名单校验
    try {
      const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
      const root = doc.documentElement;
      if (!root || root.tagName.toLowerCase() !== "svg" || doc.querySelector("parsererror")) {
        return "";
      }
      const allowedTags = new Set([
        "svg", "g", "path", "circle", "ellipse", "rect", "polygon", "polyline", "line", "text", "tspan", "defs", "lineargradient", "radialgradient", "stop"
      ]);
      const walk = el => {
        Array.from(el.children).forEach(child => {
          const tag = child.tagName.toLowerCase();
          if (!allowedTags.has(tag)) {
            child.remove();
            return;
          }
          Array.from(child.attributes).forEach(attr => {
            const an = attr.name.toLowerCase();
            if (an.startsWith("on") || ((an === "href" || an === "xlink:href") && !/^#/.test(attr.value.trim()))) {
              child.removeAttribute(attr.name);
            }
          });
          walk(child);
        });
      };
      walk(root);
      root.removeAttribute("width");
      root.removeAttribute("height");
      return new XMLSerializer().serializeToString(root);
    } catch {
      return "";
    }
  }

  function addCustomOutfit({ slot, name, icon = "✨", svgFront, svgSide = "", origin = "ai" }) {
    if (!["head", "face", "neck", "aura"].includes(slot)) throw new Error("无效的装饰部位");
    const cleanFront = sanitizeSvg(svgFront);
    if (!cleanFront) throw new Error("SVG 格式无效或未包含合法 <svg> 图形");
    const cleanSide = svgSide ? sanitizeSvg(svgSide) : "";
    const item = {
      id: `custom_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      slot,
      name: String(name || "自定义装饰").trim().slice(0, 14),
      icon: icon || "✨",
      unlockLv: 1,
      svgFront: cleanFront,
      svgSide: cleanSide || "",
      origin,
      createdAt: Date.now()
    };
    petState.customOutfits.unshift(item);
    petState.equipped[slot] = item.id;
    pushLog(`AI 定制并穿戴了新装饰：${item.icon} ${item.name}`);
    savePetState();
    return item;
  }

  function deleteCustomOutfit(id) {
    const before = (petState.customOutfits || []).length;
    petState.customOutfits = (petState.customOutfits || []).filter(o => o.id !== id);
    Object.keys(petState.equipped).forEach(s => {
      if (petState.equipped[s] === id) petState.equipped[s] = "";
    });
    if (petState.customOutfits.length !== before) savePetState();
    return petState.customOutfits.length !== before;
  }

  function buildAiOutfitPrompt(slot, desc) {
    const slotMap = {
      head: "头顶饰品（如帽子、皇冠、蝴蝶结、发卡、耳机），画在 viewBox 0 0 100 100 的中下部以便贴合头顶",
      face: "眼部/脸部饰品（如眼镜、墨镜、单片镜、腮红），画在 viewBox 0 0 100 100 的居中位置",
      neck: "颈部/胸前饰品（如围巾、领结、数学徽章、项链），画在 viewBox 0 0 100 100 的居中位置",
      aura: "背景光环/漂浮装饰（如星轨、微光环、飘浮数学符号），环绕 viewBox 0 0 100 100 边缘"
    };
    return [
      "你是极简 Q 版矢量配饰设计师。请根据用户描述，设计一个可叠加在宠物角色上的透明背景 SVG 装饰。",
      `部位：${slotMap[slot] || slot}`,
      `用户描述：${desc}`,
      "严格要求：",
      "1. 使用 viewBox=\"0 0 100 100\"，透明背景，线条清晰（stroke-width 2.5~4），配色和谐清爽，不要复杂滤镜或外部资源；",
      "2. 只使用基础 SVG 标签（path/circle/ellipse/rect/polygon/line/text/g），绝对不要 script 或外链；",
      "3. 只输出严格合法的 JSON（不要任何前后解释文字）：",
      '{ "name": "6字内装饰名", "icon": "1个合适emoji", "svgFront": "<svg viewBox=\\"0 0 100 100\\" xmlns=\\"http://www.w3.org/2000/svg\\">...</svg>", "svgSide": "" }',
      "（如果是 face 脸部饰品，可额外给出适配侧面的 svgSide，否则留空字符串即可）"
    ].join("\n");
  }

  async function generateOutfitWithAI(slot, desc) {
    const TUTOR = window.LinalgAITutor;
    if (!TUTOR || !TUTOR.isConfigured()) {
      throw new Error("请先配置你的 AI Key（或点击「复制提示词」让外部 AI 生成后粘贴 SVG）");
    }
    const cfg = TUTOR.loadConfig();
    const endpoint = String(cfg.baseUrl || "").trim().replace(/\/+$/, "");
    const url = /\/chat\/completions$/i.test(endpoint) ? endpoint : `${endpoint}/chat/completions`;
    const headers = { "Content-Type": "application/json" };
    if (cfg.apiKey) headers["Authorization"] = `Bearer ${cfg.apiKey}`;
    const resp = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: cfg.model,
        temperature: 0.55,
        max_tokens: 900,
        stream: false,
        messages: [
          { role: "system", content: "你是 SVG 矢量配饰设计师，只输出严格合法的 JSON 对象。" },
          { role: "user", content: buildAiOutfitPrompt(slot, desc) }
        ]
      })
    });
    if (!resp.ok) {
      throw new Error(`AI 接口返回 HTTP ${resp.status}，请检查配置或稍后重试`);
    }
    const data = await resp.json();
    const content = (data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "";
    const fenced = content.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const cand = fenced ? fenced[1].trim() : content.trim();
    let parsed = null;
    try {
      parsed = JSON.parse(cand);
    } catch {
      const s = cand.indexOf("{");
      const e = cand.lastIndexOf("}");
      if (s !== -1 && e > s) parsed = JSON.parse(cand.slice(s, e + 1));
    }
    if (!parsed || !parsed.svgFront) {
      // 兜底：若模型直接吐了裸 <svg>
      const directSvg = sanitizeSvg(content);
      if (directSvg) {
        return addCustomOutfit({ slot, name: desc.slice(0, 10), icon: "✨", svgFront: directSvg, origin: "ai" });
      }
      throw new Error("AI 返回格式异常，请换个简短描述重试");
    }
    return addCustomOutfit({
      slot,
      name: parsed.name || desc.slice(0, 10),
      icon: parsed.icon || "✨",
      svgFront: parsed.svgFront,
      svgSide: parsed.svgSide || "",
      origin: "ai"
    });
  }

  // ==================== 4. 自定义三视图角色导入 & 锚点微调（100% 复用全部装饰） ====================
  function saveCustomAvatar(avatarPatch) {
    const prev = petState.customAvatar || {
      name: "自定义角色",
      front: defaultSprites.front,
      side: defaultSprites.side || defaultSprites.front,
      back: defaultSprites.back || defaultSprites.front,
      anchors: cloneAnchors(DEFAULT_ANCHORS)
    };
    petState.customAvatar = {
      ...prev,
      ...(avatarPatch || {}),
      anchors: avatarPatch && avatarPatch.anchors ? cloneAnchors(avatarPatch.anchors) : cloneAnchors(prev.anchors)
    };
    savePetState();
    return petState.customAvatar;
  }

  function updateAnchor(view, slot, patch) {
    const cur = petState.customAvatar
      ? cloneAnchors(petState.customAvatar.anchors)
      : cloneAnchors(DEFAULT_ANCHORS);
    if (!cur[view]) cur[view] = {};
    if (!cur[view][slot]) cur[view][slot] = { x: 50, y: 20, scale: 1 };
    cur[view][slot] = { ...cur[view][slot], ...(patch || {}) };
    if (petState.customAvatar) {
      petState.customAvatar.anchors = cur;
    } else {
      petState.customAvatar = {
        name: petState.name || "大肥鱼",
        front: defaultSprites.front,
        side: defaultSprites.side,
        back: defaultSprites.back || defaultSprites.front,
        anchors: cur
      };
    }
    savePetState();
    return cur;
  }

  function resetToDefaultAvatar() {
    petState.customAvatar = null;
    savePetState();
  }

  // 图片压缩为轻量 DataURL（支持单图压缩，以及横向三视图自动三等分裁切！）
  function compressImageFile(file, maxDim = 240) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("读取图片失败"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("图片格式不支持"));
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const cv = document.createElement("canvas");
          cv.width = w;
          cv.height = h;
          const ctx = cv.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(cv.toDataURL("image/webp", 0.86));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function splitThreeViewSheet(file, maxDim = 240) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("读取三视图失败"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("图片格式不支持"));
        img.onload = () => {
          const partW = Math.floor(img.width / 3);
          const partH = img.height;
          if (partW < 20) {
            reject(new Error("图片宽度过小，无法三等分"));
            return;
          }
          const slice = idx => {
            const scale = Math.min(1, maxDim / Math.max(partW, partH));
            const dw = Math.max(1, Math.round(partW * scale));
            const dh = Math.max(1, Math.round(partH * scale));
            const cv = document.createElement("canvas");
            cv.width = dw;
            cv.height = dh;
            const ctx = cv.getContext("2d");
            ctx.drawImage(img, idx * partW, 0, partW, partH, 0, 0, dw, dh);
            return cv.toDataURL("image/webp", 0.86);
          };
          resolve({ front: slice(0), side: slice(1), back: slice(2) });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // ==================== 5. 统一渲染器（角色底图 + 4 插槽通用 SVG 叠加层） ====================
  function registerDefaultSprites(front, side, back = "") {
    if (front) defaultSprites.front = front;
    if (side) defaultSprites.side = side;
    if (back) defaultSprites.back = back;
  }

  function getActiveAnchors() {
    return petState.customAvatar && petState.customAvatar.anchors
      ? petState.customAvatar.anchors
      : DEFAULT_ANCHORS;
  }

  function getSpriteSrc(view) {
    const av = petState.customAvatar;
    if (view === "side") return (av && av.side) || defaultSprites.side || (av && av.front) || defaultSprites.front;
    if (view === "back") return (av && av.back) || defaultSprites.back || (av && av.front) || defaultSprites.front;
    return (av && av.front) || defaultSprites.front;
  }

  function buildOverlayHtml(view, showAccessories) {
    if (!showAccessories) return { auraHtml: "", frontLayersHtml: "" };
    const all = getAllOutfits();
    const anchors = (getActiveAnchors()[view] || DEFAULT_ANCHORS[view] || DEFAULT_ANCHORS.front);
    let auraHtml = "";
    let frontLayersHtml = "";

    ["aura", "neck", "face", "head"].forEach(slot => {
      const id = petState.equipped && petState.equipped[slot];
      if (!id) return;
      const item = all.find(o => o.id === id);
      if (!item) return;
      const anc = anchors[slot];
      if (!anc) return; // 例如背面视图 face 为 null，自动隐藏不穿帮
      const svg = (view === "side" && item.svgSide) ? item.svgSide : item.svgFront;
      if (!svg) return;
      const baseSize = slot === "aura" ? 104 : (slot === "head" ? 56 : (slot === "face" ? 44 : 46));
      const sizePct = Math.round(baseSize * (Number(anc.scale) || 1));
      const style = `left:${anc.x}%;top:${anc.y}%;width:${sizePct}%;height:${sizePct}%;`;
      const layer = `<span class="pet-acc-layer slot-${slot}" style="${style}">${svg}</span>`;
      if (slot === "aura") auraHtml += layer;
      else frontLayersHtml += layer;
    });

    return { auraHtml, frontLayersHtml };
  }

  function renderMascot(mood = "happy", opts = {}) {
    const view = opts.view || (opts.side ? "side" : "front");
    const animClass =
      mood === "celebrate" ? "xj-anim-celebrate"
      : mood === "oops" ? "xj-anim-oops"
      : mood === "pat" ? "xj-anim-pat"
      : "xj-anim-idle";
    const sprite = getSpriteSrc(view);
    const flipClass = view === "side" && opts.flip ? " xj-sprite-flip" : "";
    const showAcc = opts.accessories !== false;
    const { auraHtml, frontLayersHtml } = buildOverlayHtml(view, showAcc);
    return `<span class="xj-sprite-root ${animClass}${flipClass}" aria-hidden="true">${auraHtml}<img class="xj-sprite-img" src="${sprite}" alt="" draggable="false">${frontLayersHtml}</span>`;
  }

  applyGentleDecay();

  return {
    SLOTS,
    FREE_FOODS,
    BUILTIN_OUTFITS,
    DEFAULT_ANCHORS,
    LEVEL_RANKS,
    registerDefaultSprites,
    getState: () => petState,
    saveState: savePetState,
    subscribe,
    applyGentleDecay,
    getLevelInfo,
    getAllOutfits,
    isOutfitUnlocked,
    grantKnowledge,
    patPet,
    feedFreeFood,
    equipOutfit,
    sanitizeSvg,
    addCustomOutfit,
    deleteCustomOutfit,
    buildAiOutfitPrompt,
    generateOutfitWithAI,
    saveCustomAvatar,
    updateAnchor,
    resetToDefaultAvatar,
    compressImageFile,
    splitThreeViewSheet,
    getActiveAnchors,
    renderMascot
  };
})();
