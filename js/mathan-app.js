// 分析之下 · 数学分析独立前端模块（《大邮数学集》数学分析内容）
// 与线代 app.js 完全隔离：独立命名空间（MATHAN_*）、独立 localStorage（linalg_mathan_state_v1）、独立会话与键盘监听
(function () {
  "use strict";

  const MathRender = window.MathRender;
  const format = t => MathRender.format(t || "");
  const MEM_ENGINE = window.LearningMemory || null;
  const TAGS_ENGINE = window.MATHAN_TAGS || null;
  const MEM_UI = window.LinalgMemoryUI || null;

  const CURRICULUM = window.MATHAN_CURRICULUM || { chapters: [] };
  const PATHS = window.MATHAN_PATHS || [];
  const MA_EXAMS = window.MATHAN_BUPT_EXAMS || [];
  const EXAM_SPRINT = window.MATHAN_EXAM_SPRINT_META || { notePacks: {}, levels: [] };
  const QUESTIONS = window.MATHAN_QUESTIONS || {};
  const KP_CATALOG = window.MATHAN_KP_CATALOG || {
    GROUPS: [],
    ITEMS: [],
    ITEM_MAP: {},
    LEVEL_DEFAULT_KP: {},
    SPRINT_ITEMS: [],
    BOOK_HALF: 0,
    COVERAGE_ACHIEVEMENTS: [],
    resolveQuestionKpId: () => ""
  };
  const ITEMS = KP_CATALOG.ITEMS || [];
  const TYPE_LABELS = {
    choice: "选择题",
    truefalse: "判断题",
    numeric: "计算填空",
    matrix_fill: "填表/分步填空",
    pair_match: "概念配对"
  };
  const TYPE_ORDER = ["choice", "truefalse", "numeric", "matrix_fill", "pair_match"];
  const TYPE_ICONS = { choice: "🔘", truefalse: "⚖️", numeric: "🔢", matrix_fill: "🧮", pair_match: "🔗" };

  const STORAGE_KEY = "linalg_mathan_state_v1";
  const SUBJECT_KEY = "linalg_subject_v1";
  const TITLE_LINALG = "矩阵之下 · Under the Matrix — 线性代数关卡天梯";
  const TITLE_MATHAN = "分析之下 · Under the Analysis — 数学分析关卡天梯";

  const DEFAULT_STATE = {
    activePath: "ma-standard",
    xp: 0,
    gems: 60,
    completedLevels: {},
    openedChests: {},
    examRecords: {},
    examProgress: {},
    examMistakes: [],
    mistakes: [],
    mistakeMeta: {},
    questionNotes: {},
    aiMemory: null,
    discoveredKps: {},
    discoveredTypes: {},
    starredQuestions: [],
    starredFormulas: [],
    perfectCount: 0,
    maxCombo: 0,
    todayCorrect: 0,
    todayLessons: 0,
    streak: 1,
    freeExplore: false,
    soundEnabled: true,
    onboarded: false
  };

  function loadState() {
    let loaded;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      loaded = raw ? Object.assign(structuredClone(DEFAULT_STATE), JSON.parse(raw)) : structuredClone(DEFAULT_STATE);
    } catch (e) {
      loaded = structuredClone(DEFAULT_STATE);
    }
    if (MEM_ENGINE) MEM_ENGINE.ensureStore(loaded, "mathan");
    return loaded;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  let state = loadState();
  let currentSubject = "linalg";

  // ==================== 关卡索引（40 个天梯关 + 6 个备考快车道专项） ====================
  const ALL_LEVELS = [];
  const LEVEL_MAP = {};

  (CURRICULUM.chapters || []).forEach(ch => {
    (ch.levels || []).forEach(lv => {
      const full = { ...lv, chapter: ch };
      ALL_LEVELS.push(full);
      LEVEL_MAP[lv.id] = full;
    });
  });

  (EXAM_SPRINT.levels || []).forEach(lv => {
    const pack =
      (EXAM_SPRINT.notePacks && EXAM_SPRINT.notePacks[lv.notePackId]) ||
      { code: "备考快车道", title: "北邮期末高频专项", kp: "期末必考", guideIntro: "", keyNotes: [] };
    const full = {
      ...lv,
      isSprint: true,
      chapter: { id: lv.notePackId, code: pack.code, title: pack.title, kp: pack.kp }
    };
    ALL_LEVELS.push(full);
    LEVEL_MAP[lv.id] = full;
  });

  const renderMascot = (mood, opts) =>
    window.LinalgApp && window.LinalgApp.renderMascot ? window.LinalgApp.renderMascot(mood, opts) : "";

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  function cleanMathForAI(text) {
    if (!text) return "";
    return String(text)
      .replace(/\[\[([^\]]+)\]\]/g, (_, inner) => `[ ${inner.replace(/;/g, " ; ")} ]`)
      .replace(/vec\(([^)]+)\)/g, (_, inner) => `(${inner})^T`);
  }

  function fallbackCopyText(text, onOk) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      onOk();
    } catch (e) {
      showToast("复制失败，请手动选中题目复制");
    }
  }

  function copyQuestionForAI(sourceLabel, prompt, options = null, qid = "", levelId = "") {
    const payload = MEM_ENGINE
      ? MEM_ENGINE.buildSmartQuestionPrompt(state, {
          qid,
          source: "ladder",
          levelId,
          sourceLabel,
          prompt,
          options
        })
      : (() => {
          const lines = [`【数学分析求助 · 来源：${sourceLabel}】`, `题目：${cleanMathForAI(prompt)}`];
          if (Array.isArray(options) && options.length) {
            lines.push("选项：");
            options.forEach((opt, i) => {
              lines.push(`${String.fromCharCode(65 + i)}. ${cleanMathForAI(opt)}`);
            });
          }
          lines.push("请帮我分步讲解这道题的解题思路、核心知识点与最终答案。");
          return lines.join("\n");
        })();
    const onOk = () => {
      window.DuoSound.click();
      showToast("📋 已复制带历史记忆上下文的题目！直接粘贴发给外部 AI 即可 ✨");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload).then(onOk).catch(() => fallbackCopyText(payload, onOk));
    } else {
      fallbackCopyText(payload, onOk);
    }
  }

  // ==================== 路径与关卡查询 ====================
  function getActivePath() {
    return PATHS.find(p => p.id === state.activePath) || PATHS[0];
  }

  function getPathStages(pathObj) {
    if (!pathObj || pathObj.useAllChapters) {
      return (CURRICULUM.chapters || []).map(ch => ({
        id: ch.id,
        chestKey: ch.id,
        code: ch.code,
        title: `第 ${ch.order} 章 · ${ch.title}`,
        kp: ch.kp,
        color: ch.color,
        colorDark: ch.colorDark,
        icon: ch.icon,
        guideIntro: ch.guideIntro,
        noteChapterId: ch.id,
        chestReward: ch.chestReward,
        levels: ch.levels.map(lv => LEVEL_MAP[lv.id]).filter(Boolean)
      }));
    }
    return (pathObj.stages || []).map(st => ({
      ...st,
      chestKey: `${pathObj.id}:${st.id}`,
      levels: (st.levelIds || []).map(id => LEVEL_MAP[id]).filter(Boolean)
    }));
  }

  function getPathLevels(pathObj) {
    return getPathStages(pathObj).flatMap(st => st.levels);
  }

  function getQuestionById(qid) {
    for (const lvId of Object.keys(QUESTIONS)) {
      const found = (QUESTIONS[lvId] || []).find(q => q.id === qid);
      if (found) return { question: found, levelId: lvId };
    }
    return null;
  }

  function getFirstUncompletedLevel() {
    const levels = getPathLevels(getActivePath());
    return levels.find(l => !state.completedLevels[l.id]) || levels[levels.length - 1];
  }

  function isLevelUnlocked(levelIndex, pathLevels) {
    if (state.freeExplore) return true;
    if (levelIndex === 0) return true;
    const prev = pathLevels[levelIndex - 1];
    return prev ? !!state.completedLevels[prev.id] : true;
  }

  function isStageChestReady(stage) {
    return stage.levels.length > 0 && stage.levels.every(lv => !!state.completedLevels[lv.id]);
  }

  // ==================== 知识点与题型点亮 ====================
  function recordKnowledgeUnlock(levelId, q, silent = false) {
    const kpId = KP_CATALOG.resolveQuestionKpId(levelId, q);
    const kpItem = KP_CATALOG.ITEM_MAP[kpId];
    if (!kpItem) return null;
    const isNew = !state.discoveredKps[kpId];
    if (!state.discoveredKps[kpId]) state.discoveredKps[kpId] = { count: 0, types: {} };
    const rec = state.discoveredKps[kpId];
    rec.count += 1;
    rec.types[q.type] = (rec.types[q.type] || 0) + 1;
    state.discoveredTypes[q.type] = (state.discoveredTypes[q.type] || 0) + 1;
    if (isNew && !silent) showToast(`✨ 点亮新知识点：【${kpItem.name}】！`);
    return isNew ? kpItem : null;
  }

  function syncDiscoveredFromCompletedLevels() {
    if (Object.keys(state.discoveredKps || {}).length > 0) return;
    const doneIds = Object.keys(state.completedLevels || {});
    if (!doneIds.length) return;
    doneIds.forEach(lvId => {
      (QUESTIONS[lvId] || []).forEach(q => recordKnowledgeUnlock(lvId, q, true));
    });
    saveState();
  }

  // ==================== 收藏 ====================
  function toggleStarQuestion(qid) {
    state.starredQuestions = state.starredQuestions || [];
    const idx = state.starredQuestions.indexOf(qid);
    if (idx >= 0) {
      state.starredQuestions.splice(idx, 1);
      showToast("已取消收藏本题");
    } else {
      state.starredQuestions.unshift(qid);
      showToast("⭐ 已将本题加入收藏！");
    }
    saveState();
    syncLessonStarBtn();
  }

  function syncLessonStarBtn() {
    const btn = document.getElementById("maLessonStarBtn");
    if (!btn || !session || !session.queue[0]) return;
    const starred = (state.starredQuestions || []).includes(session.queue[0].id);
    btn.textContent = starred ? "★ 已收藏" : "☆ 收藏本题";
    btn.classList.toggle("is-starred", starred);
  }

  // ==================== 答案摘要（按题型） ====================
  function formatQuestionAnswerSummary(q) {
    if (q.type === "choice") {
      return `正确答案：${String.fromCharCode(65 + q.answer)}. ${format(q.options[q.answer])}`;
    }
    if (q.type === "truefalse") {
      return `正确答案：${q.answer ? "正确 ✓" : "错误 ✕"}`;
    }
    if (q.type === "numeric") {
      return `参考答案：${Array.isArray(q.answer) ? q.answer.join(" 或 ") : q.answer}`;
    }
    if (q.type === "matrix_fill") {
      const parts = [];
      for (let r = 0; r < q.rows; r++) {
        const labels = [];
        const vals = [];
        for (let c = 0; c < q.cols; c++) {
          const tpl = q.template && q.template[r] ? q.template[r][c] : null;
          if (tpl !== null && tpl !== undefined) {
            labels.push(tpl);
          } else {
            const cellVal = q.answer && q.answer[r] ? q.answer[r][c] : "";
            vals.push(typeof cellVal === "number" ? String(cellVal) : cellVal);
          }
        }
        if (!vals.length) continue;
        if (labels.length) parts.push(`${labels.join(" · ")} → ${vals.join("，")}`);
        else parts.push(`第 ${r + 1} 行：${vals.join("，")}`);
      }
      if (parts.length) return `标准答案：${parts.join("；")}`;
      try {
        return `标准答案：${q.answer.map(row => `[ ${row.join(", ")} ]`).join(" ")}`;
      } catch (e) {
        return "标准答案见解析";
      }
    }
    if (q.type === "pair_match" && Array.isArray(q.pairs)) {
      return "配对关系：" + q.pairs.map(p => `${p.left} ⇄ ${p.right}`).join("；");
    }
    return "";
  }

  // ==================== 笔记存储 ====================
  function hasQuestionNote(key) {
    const rec = state.questionNotes && state.questionNotes[key];
    return !!(rec && rec.text && rec.text.trim());
  }

  function getQuestionNote(key) {
    const rec = state.questionNotes && state.questionNotes[key];
    if (!rec || !rec.text || !rec.text.trim()) return null;
    return rec;
  }

  function formatNoteTime(ts) {
    const d = new Date(ts || Date.now());
    const pad = n => String(n).padStart(2, "0");
    const now = new Date();
    const base = `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    return d.getFullYear() === now.getFullYear() ? base : `${d.getFullYear()}-${base}`;
  }

  function buildLadderNoteMeta(q, levelId) {
    const lvId = levelId || "";
    const lv = LEVEL_MAP[lvId];
    return {
      source: "ladder",
      levelId: lvId,
      title: lv ? `关卡 ${lvId} · ${lv.title}` : `关卡 ${lvId || "天梯"}`,
      prompt: (q && q.prompt) || "",
      tag: (q && q.tag) || ""
    };
  }

  function pickNoteMeta(note) {
    if (!note) return {};
    const { text, updatedAt, ...rest } = note;
    return rest;
  }

  function saveQuestionNote(key, text, meta) {
    if (!state.questionNotes) state.questionNotes = {};
    const trimmed = String(text == null ? "" : text).trim();
    const prev = state.questionNotes[key];
    if (!trimmed) {
      if (prev) {
        delete state.questionNotes[key];
        saveState();
        return "deleted";
      }
      return null;
    }
    state.questionNotes[key] = {
      ...(prev || {}),
      ...(meta || {}),
      text: trimmed,
      updatedAt: Date.now()
    };
    saveState();
    return "saved";
  }

  function deleteQuestionNote(key) {
    if (!state.questionNotes || !state.questionNotes[key]) return false;
    delete state.questionNotes[key];
    saveState();
    return true;
  }

  function isKeyInMistakes(key) {
    return (state.mistakes || []).includes(key);
  }

  function updateNotesBadge() {
    if (MEM_UI) {
      MEM_UI.updateNavBadge("mathan");
      return;
    }
    const el = document.getElementById("maNavNotesCount");
    if (!el) return;
    const cnt = Object.keys(state.questionNotes || {}).filter(k => hasQuestionNote(k)).length;
    el.textContent = String(cnt);
    el.classList.toggle("hidden", cnt === 0);
  }

  function refreshNotesUI() {
    updateNotesBadge();
    const sec = document.getElementById("ma-view-notes");
    if (sec && sec.classList.contains("active")) renderNotes();
  }

  function buildQuestionTutorCtx(q, levelId, opts = {}) {
    const lv = LEVEL_MAP[levelId];
    const isSprint = !!(lv && lv.isSprint) || String(levelId || "").startsWith("ex-");
    return {
      subject: "mathan",
      qid: q.id,
      source: "ladder",
      viewKind: opts.viewKind || (isSprint ? "exam" : "ladder"),
      levelId: levelId || "",
      title: lv ? `关卡 ${levelId} · ${lv.title}` : `关卡 ${levelId || "数分天梯"}`,
      prompt: q.prompt || "",
      options: q.options || null,
      tag: q.tag || "",
      answerSummary: formatQuestionAnswerSummary(q),
      explanation: q.explanation || ""
    };
  }

  function resolveQuestionContextById(qid) {
    const info = getQuestionById(qid);
    if (info) {
      return buildQuestionTutorCtx(info.question, info.levelId, { viewKind: "review" });
    }
    for (const ex of MA_EXAMS) {
      const hit = (ex.items || []).find(it => it.id === qid);
      if (hit) {
        const ansSummary = hit.kind === "choice" && Array.isArray(hit.options)
          ? `${String.fromCharCode(65 + hit.answer)}. ${hit.options[hit.answer] || ""}`
          : String(hit.answer || "");
        return {
          subject: "mathan",
          qid: hit.id,
          source: "exam",
          examId: ex.id,
          viewKind: "review",
          title: `#${ex.num} ${ex.title} · ${hit.no || ""}`,
          prompt: hit.prompt || "",
          figureSvg: hit.figureSvg || "",
          options: hit.options || null,
          tag: ex.category || "大邮整卷",
          answerSummary: ansSummary,
          explanation: hit.kind === "choice" ? (hit.explanation || "") : String(hit.answer || "")
        };
      }
    }
    return null;
  }

  function openCurrentLessonTutor() {
    if (!session || !session.queue[0] || !MEM_UI) return;
    const q = session.queue[0];
    const lvId = q._diagLevelId || session.levelId || (getQuestionById(q.id) || {}).levelId || "";
    const ctx = buildQuestionTutorCtx(q, lvId);
    MEM_UI.openTutorForQuestion(ctx, {
      subject: "mathan",
      spoilerFree: session.phase === "answering",
      viewKind: ctx.viewKind,
      onChanged: () => {
        syncLessonNoteBtn();
        refreshNotesUI();
        if (session && session.queue[0] && session.queue[0].id === q.id && session.currentTags) {
          MEM_UI.renderLessonRecall(q, session.currentTags, { subject: "mathan", autoExpand: false });
        }
      }
    });
  }

  function escapeHtmlText(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderNoteBlockHtml(key) {
    const note = getQuestionNote(key);
    return `
      <div class="mistake-note-box ${note ? "has-note" : ""}">
        <div class="mistake-note-head">
          <span class="mistake-note-title">📝 我的错题笔记</span>
          <span class="mistake-note-meta">${note ? `更新于 ${formatNoteTime(note.updatedAt)}` : "记下这道题的易错点、卡壳步骤或自己的标记"}</span>
          <button type="button" class="note-edit-btn ${note ? "has-note" : ""}" data-edit-ladder-note="${escapeHtmlText(key)}">${note ? "✏️ 编辑笔记" : "📝 写笔记"}</button>
        </div>
        ${note ? `<div class="mistake-note-text">${escapeHtmlText(note.text).replace(/\n/g, "<br/>")}</div>` : ""}
      </div>`;
  }

  let noteModalCtx = null;
  let noteModalDirty = false;
  let noteModalTimer = null;

  function syncNoteModalStatus() {
    const statusEl = document.getElementById("maNoteModalStatus");
    const delBtn = document.getElementById("maNoteModalDeleteBtn");
    if (!statusEl || !delBtn || !noteModalCtx) return;
    const note = getQuestionNote(noteModalCtx.key);
    if (note) {
      statusEl.textContent = `✓ 已保存 · ${formatNoteTime(note.updatedAt)}（保存在本机浏览器，可在笔记墙统一查看）`;
      statusEl.classList.add("saved");
      delBtn.disabled = false;
    } else {
      statusEl.textContent = "尚未保存笔记";
      statusEl.classList.remove("saved");
      delBtn.disabled = true;
    }
  }

  function openNoteModal(key, meta, opts = {}) {
    const modal = document.getElementById("maNoteModal");
    const ta = document.getElementById("maNoteModalTextarea");
    if (!modal || !ta) return;
    if (noteModalTimer) {
      clearTimeout(noteModalTimer);
      noteModalTimer = null;
    }
    const note = getQuestionNote(key);
    const merged = { ...(note || {}), ...(meta || {}) };
    if (!merged.source) merged.source = "ladder";
    delete merged.text;
    delete merged.updatedAt;
    noteModalCtx = { key, meta: merged, onChanged: opts.onChanged || null };
    noteModalDirty = false;

    document.getElementById("maNoteModalTitle").textContent = merged.title || "题目笔记";
    document.getElementById("maNoteModalPrompt").innerHTML = format(merged.prompt || "");
    ta.value = note ? note.text : "";
    modal.classList.remove("hidden");
    syncNoteModalStatus();
    setTimeout(() => {
      try {
        ta.focus();
      } catch (e) {}
    }, 60);
  }

  function commitNoteModal(notify) {
    if (noteModalTimer) {
      clearTimeout(noteModalTimer);
      noteModalTimer = null;
    }
    if (!noteModalCtx) return false;
    const ta = document.getElementById("maNoteModalTextarea");
    const trimmed = (ta ? ta.value : "").trim();
    const prev = getQuestionNote(noteModalCtx.key);
    const beforeText = prev ? prev.text : "";
    if (trimmed === beforeText) {
      syncNoteModalStatus();
      return false;
    }
    const result = saveQuestionNote(noteModalCtx.key, trimmed, noteModalCtx.meta);
    noteModalDirty = false;
    syncNoteModalStatus();
    if (notify) {
      if (result === "saved") showToast("📝 笔记已保存！");
      else if (result === "deleted") showToast("🗑 已清空这道题的笔记");
    }
    if (noteModalCtx && noteModalCtx.onChanged) noteModalCtx.onChanged(result);
    return true;
  }

  function closeNoteModal() {
    if (!noteModalCtx) {
      const modal = document.getElementById("maNoteModal");
      if (modal) modal.classList.add("hidden");
      return;
    }
    commitNoteModal(false);
    noteModalCtx = null;
    const modal = document.getElementById("maNoteModal");
    if (modal) modal.classList.add("hidden");
  }

  function deleteNoteFromModal() {
    if (noteModalTimer) {
      clearTimeout(noteModalTimer);
      noteModalTimer = null;
    }
    if (!noteModalCtx) return;
    const had = deleteQuestionNote(noteModalCtx.key);
    const ta = document.getElementById("maNoteModalTextarea");
    if (ta) ta.value = "";
    noteModalDirty = false;
    syncNoteModalStatus();
    if (had) showToast("🗑 已删除这道题的笔记");
    if (noteModalCtx && noteModalCtx.onChanged) noteModalCtx.onChanged("deleted");
  }

  function syncLessonNoteBtn() {
    const btn = document.getElementById("maLessonNoteBtn");
    if (!btn || !session || !session.queue[0]) return;
    const qid = session.queue[0].id;
    const hasMem = MEM_ENGINE ? MEM_ENGINE.hasQuestionMemoryOrThread(state, qid) : hasQuestionNote(qid);
    btn.textContent = hasMem ? "🐳 问 AI / 记忆 ✓" : "🐳 问 AI / 记忆";
    btn.classList.toggle("is-noted", hasMem);
  }

  // ==================== 存档导入导出 ====================
  function getExportDateStr() {
    const d = new Date();
    const pad = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function downloadBlobFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportStateJSON() {
    const payload = {
      app: "under-the-analysis-mathan-ladder",
      version: "1.0.0",
      exportedAt: new Date().toISOString(),
      state: state
    };
    downloadBlobFile(JSON.stringify(payload, null, 2), `under-the-analysis-backup-${getExportDateStr()}.json`, "application/json");
    showToast("💾 进度存档已导出为 JSON 文件！");
  }

  function importStateJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const imported = parsed && parsed.state && typeof parsed.state === "object" ? parsed.state : parsed;
        if (!imported || typeof imported !== "object" || !("xp" in imported || "completedLevels" in imported)) {
          showToast("❌ 存档文件格式不正确，请选择本应用导出的 JSON");
          return;
        }
        state = Object.assign(structuredClone(DEFAULT_STATE), imported);
        if (MEM_ENGINE) MEM_ENGINE.ensureStore(state, "mathan");
        syncDiscoveredFromCompletedLevels();
        saveState();
        renderMathanAll();
        window.DuoSound.fanfare();
        showToast("📂 存档导入成功！全部进度与错题本已恢复");
      } catch (e) {
        showToast("❌ JSON 解析失败，请检查文件是否损坏");
      }
    };
    reader.onerror = () => showToast("❌ 文件读取失败，请重试");
    reader.readAsText(file, "utf-8");
  }

  // ==================== 统计与侧栏 ====================
  function renderStats() {
    if (!PATHS.length) return;
    const totalKps = ITEMS.length || 46;
    const discKps = state.discoveredKps || {};
    const litKps = ITEMS.filter(it => !!discKps[it.id]).length;
    const litLadderTypes = TYPE_ORDER.filter(t => ((state.discoveredTypes || {})[t] || 0) > 0).length;
    const kpText = `${litKps}/${totalKps}`;
    const typeText = `${litLadderTypes}/5`;

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("maStatKpCov", kpText);
    setText("maStatTypeCov", typeText);
    setText("maStatStreak", `${state.maxCombo || 0} 连击`);
    setText("maMobKp", `🧩 ${kpText}`);
    setText("maMobTypes", `🎯 ${typeText}`);
    setText("maNavCodexCount", kpText);

    const activePath = getActivePath();
    const pathLevels = getPathLevels(activePath);
    const doneCount = pathLevels.filter(lv => !!state.completedLevels[lv.id]).length;
    setText("maOverallProgressText", `${doneCount} / ${pathLevels.length} 关`);
    const fillEl = document.getElementById("maOverallProgressFill");
    if (fillEl) fillEl.style.width = `${Math.round((doneCount / Math.max(1, pathLevels.length)) * 100)}%`;
    setText("maActivePathSource", activePath.source || "");
    setText("maActivePathTitle", `${activePath.icon} ${activePath.name}`);
    setText("maActivePathDesc", activePath.desc || "");

    const bookItems = ITEMS.filter(it => it.inBook);
    const litBook = bookItems.filter(it => !!discKps[it.id]).length;
    const bookPct = Math.round((litBook / Math.max(1, bookItems.length)) * 100);
    setText("maSideBookCovText", `${litBook} / ${bookItems.length} (${bookPct}%)`);
    const bookFill = document.getElementById("maSideBookCovFill");
    if (bookFill) bookFill.style.width = `${bookPct}%`;
    setText(
      "maSideBookCovHint",
      litBook >= bookItems.length
        ? `🎓 恭喜！《大邮数学集》数学分析 ${bookItems.length} 项考纲考点已 100% 点亮！`
        : `还有 ${bookItems.length - litBook} 项考纲核心考点尚未点亮，刷天梯或备考专项均可覆盖。`
    );
    setText("maSideTypesText", `${litLadderTypes} / 5`);

    const typesList = document.getElementById("maSideTypesList");
    if (typesList) {
      typesList.innerHTML = TYPE_ORDER.map(t => {
        const cnt = (state.discoveredTypes || {})[t] || 0;
        const lit = cnt > 0;
        return `<div class="side-exam-type-pill ${lit ? "lit" : ""}"><span>${TYPE_ICONS[t]} ${TYPE_LABELS[t]}</span><span>${lit ? `✓ ${cnt}` : "未涉"}</span></div>`;
      }).join("");
    }

    const totalMistakes = (state.mistakes || []).length + (state.examMistakes || []).length;
    const mBadge = document.getElementById("maNavMistakesCount");
    if (mBadge) {
      mBadge.textContent = String(totalMistakes);
      mBadge.classList.toggle("hidden", totalMistakes === 0);
    }
    const freeToggle = document.getElementById("maFreeExploreToggle");
    if (freeToggle) freeToggle.checked = !!state.freeExplore;
    const sndBtn = document.getElementById("maSoundToggleBtn");
    if (sndBtn) sndBtn.textContent = state.soundEnabled ? "🔊 音效开" : "🔇 静音";
    if (window.DuoSound) window.DuoSound.setEnabled(state.soundEnabled);
  }

  // ==================== 路径切换卡 ====================
  function renderPathCardsInto(containerEl, list) {
    if (!containerEl) return;
    containerEl.innerHTML = list
      .map(p => {
        const levels = getPathLevels(p);
        const done = levels.filter(l => !!state.completedLevels[l.id]).length;
        const isActive = p.id === state.activePath;
        return `<button class="path-card ${isActive ? "active" : ""}" style="--path-color:${p.color};" data-path-id="${p.id}" title="${escapeHtmlText(p.desc || "")}">
          <div class="path-card-top"><span class="path-card-icon">${p.icon}</span><span class="path-card-count">${done}/${levels.length}</span></div>
          <div class="path-card-name">${escapeHtmlText(p.name)}</div>
        </button>`;
      })
      .join("");
    containerEl.querySelectorAll(".path-card").forEach(btn => {
      btn.addEventListener("click", () => {
        const pid = btn.dataset.pathId;
        if (pid === state.activePath) return;
        window.DuoSound.click();
        state.activePath = pid;
        guideTipCursor = 0;
        saveState();
        renderMathanAll();
        const p = getActivePath();
        updateGuideDialog(p.guideWelcome, "happy");
        showToast(`${p.icon} 已切换至「${p.name}」`);
      });
    });
  }

  function renderPathSwitcher() {
    if (!PATHS.length) return;
    renderPathCardsInto(
      document.getElementById("maPathSwitcherEng"),
      PATHS.filter(p => p.track !== "exam")
    );
    renderPathCardsInto(
      document.getElementById("maPathSwitcherExam"),
      PATHS.filter(p => p.track === "exam")
    );
  }

  // ==================== 学习天梯 ====================
  const S_OFFSETS = [0, 1, 2, 1, 4, 5, 4, 0];

  function renderLadder() {
    const container = document.getElementById("maLadderContainer");
    if (!container) return;
    const activePath = getActivePath();
    const stages = getPathStages(activePath);
    const pathLevels = stages.flatMap(st => st.levels);
    const nextLv = getFirstUncompletedLevel();
    let globalIdx = 0;
    let html = "";

    stages.forEach((st, stIdx) => {
      let nodesHtml = "";
      st.levels.forEach((lv, lvIdx) => {
        const idx = globalIdx++;
        const doneInfo = state.completedLevels[lv.id];
        const unlocked = isLevelUnlocked(idx, pathLevels);
        const isCurrent = nextLv && nextLv.id === lv.id;
        let stateClass = "state-locked";
        if (doneInfo) stateClass = "state-completed";
        else if (unlocked) stateClass = "state-active";
        const offsetClass = `offset-${S_OFFSETS[(stIdx * 4 + lvIdx) % S_OFFSETS.length]}`;
        const icon = doneInfo ? "★" : lv.isBoss ? "👑" : st.icon;
        const starsHtml = doneInfo ? `<span class="node-stars">${"★".repeat(doneInfo.stars)}</span>` : "";
        const calloutHtml = isCurrent && !doneInfo ? `<div class="start-callout">开始闯关!</div>` : "";

        nodesHtml += `
          <div class="path-row ${offsetClass}">
            ${calloutHtml}
            <button class="node-btn ${stateClass} ${lv.isBoss ? "is-boss" : ""}" style="--node-dark: ${st.colorDark}; background: ${stateClass === "state-active" ? st.color : ""};" data-level-id="${lv.id}" ${unlocked ? "" : "disabled"} title="${lv.id} ${lv.title}">
              <span>${icon}</span>${starsHtml}
            </button>
            <div class="node-caption">
              <div class="node-caption-title">${lv.id} ${lv.title}</div>
              <div class="node-caption-meta">${lv.type} · ${(QUESTIONS[lv.id] || []).length} 题</div>
            </div>
          </div>`;
      });
      const stageDone = isStageChestReady(st);
      const mascotSide = stIdx % 2 === 0 ? "side-right" : "side-left";

      html += `
        <div class="unit-section" id="stage-${st.id}">
          <div class="unit-banner" style="background: ${st.color};">
            <div>
              <div class="unit-banner-code">${st.code} · ${st.kp}</div>
              <div class="unit-banner-title">${st.icon} ${st.title}</div>
              <div class="unit-banner-kp">${st.guideIntro || ""}</div>
            </div>
            <button class="unit-guidebook-btn" data-guidebook="${st.noteChapterId}">📖 知识点笔记</button>
          </div>
          <div class="unit-path">
            <div class="unit-side-mascot ${mascotSide}">
              ${renderMascot(stageDone ? "celebrate" : "happy", { side: true, flip: mascotSide === "side-left" })}
              <div class="mascot-caption">${st.code}</div>
            </div>
            ${nodesHtml}
          </div>
        </div>`;
    });

    container.innerHTML = html;
    container.querySelectorAll(".node-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        window.DuoSound.click();
        openLevelPreview(btn.dataset.levelId);
      });
    });
    container.querySelectorAll(".unit-guidebook-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        window.DuoSound.click();
        openGuidebook(btn.dataset.guidebook);
      });
    });
  }

  // ==================== 侧栏大肥鱼指引 ====================
  let guideTipCursor = 0;

  function updateGuideDialog(customMsg, mood = "happy") {
    const guideAvatar = document.getElementById("maGuideAvatar");
    const guideSpeech = document.getElementById("maGuideSpeech");
    const guideMoodLabel = document.getElementById("maGuideMoodLabel");
    if (!guideAvatar || !guideSpeech || !guideMoodLabel) return;
    const activePath = getActivePath();
    guideAvatar.innerHTML = renderMascot(mood);

    if (customMsg) {
      guideSpeech.textContent = customMsg;
      guideMoodLabel.textContent = mood === "celebrate" ? "🎉 大肥鱼为你鼓掌！" : `🐳 ${activePath.shortName}`;
      return;
    }

    const pathLevels = getPathLevels(activePath);
    const nextLv = getFirstUncompletedLevel();
    const pathDoneCount = pathLevels.filter(lv => !!state.completedLevels[lv.id]).length;

    const dynamicTips = [
      pathDoneCount === 0
        ? `${activePath.guideWelcome} 第一关是「${nextLv.id} ${nextLv.title}」，点击发光节点出发吧！`
        : pathDoneCount >= pathLevels.length
        ? `哇塞太强啦！你已经通关了「${activePath.name}」全部 ${pathLevels.length} 关！试试切换到其他视角路径，解锁全新学习顺序哟～`
        : `【${activePath.shortName}】下一站是「${nextLv.id} ${nextLv.title}」。${nextLv.guideTip || ""}`,
      "大肥鱼贴士：天梯上方支持 4 条数分路径随时切换（综合进阶 / 计算强攻 / 证明理论 + 🎓 北邮期末备考快车道），同一关卡的通关进度完全互通哒！",
      (state.mistakes || []).length > 0
        ? `你错题本里还有 ${state.mistakes.length} 道待攻克的题，去左侧「🎯 错题强化」把它们一网打尽吧！`
        : `目前错题本干干净净哒！多刷天梯或备考专项，把 ${ITEMS.length} 个细分考点和 5 类题型全点亮吧 🏆`,
      "想提前挑战傅里叶级数或斯托克斯公式？打开左下角的「自由跳关模式」就能一键解锁全部关卡哟！"
    ];

    guideSpeech.textContent = dynamicTips[guideTipCursor % dynamicTips.length];
    guideMoodLabel.textContent = `📍 ${activePath.shortName} · ${nextLv.id}`;
  }

  // ==================== 新手引导 ====================
  const ONBOARDING_STEPS = [
    {
      title: "你好呀，我是大肥鱼！🐳",
      body: "欢迎来到「分析之下」！这里提供 10 大模块 40 关的「综合进阶路线」，还有计算强攻线、证明理论线与 🎓 北邮期末·备考快车道，带你从极限 ε–N 一路闯到无穷级数～",
      mood: "happy"
    },
    {
      title: "184 道天梯题 + 6 个备考专项 📚",
      body: "天梯含 10 章 40 个标准关 + 6 个备考快车道专属专项（共 184 题），覆盖极限、导数、中值定理、积分、微分方程、多元微分、重积分、曲线曲面积分与无穷级数，不限次无限畅刷！",
      mood: "happy"
    },
    {
      title: "纯粹的题型与知识点收集成就墙 🏆",
      body: "没有花哨的金币/生命值限制！每做对一题都会自动点亮对应的细分知识点、5 大题型图鉴与 7 项覆盖里程碑成就，一眼看清数分备考盲区～",
      mood: "celebrate"
    }
  ];
  let onboardingIdx = 0;

  function renderMathanOnboardingStep() {
    const step = ONBOARDING_STEPS[onboardingIdx];
    document.getElementById("maOnboardingMascot").innerHTML = renderMascot(step.mood);
    document.getElementById("maOnboardingTitle").textContent = step.title;
    document.getElementById("maOnboardingBody").textContent = step.body;
    document.getElementById("maOnboardingDots").innerHTML = ONBOARDING_STEPS.map(
      (_, i) => `<span class="step-dot ${i === onboardingIdx ? "active" : ""}"></span>`
    ).join("");
    document.getElementById("maOnboardingNextBtn").textContent =
      onboardingIdx === ONBOARDING_STEPS.length - 1 ? "出发闯关！🚀" : "下一步 →";
  }

  function openMathanOnboarding() {
    onboardingIdx = 0;
    renderMathanOnboardingStep();
    document.getElementById("maOnboardingModal").classList.remove("hidden");
  }

  // ==================== 题库总览 ====================
  function initMathanBankFilters() {
    const totalQ = Object.values(QUESTIONS).reduce((s, arr) => s + arr.length, 0);
    const sprintQ = (EXAM_SPRINT.levels || []).reduce((s, lv) => s + (QUESTIONS[lv.id] || []).length, 0);
    const chSel = document.getElementById("maBankChapterSelect");
    if (chSel) {
      chSel.innerHTML =
        `<option value="all">全部题库（${totalQ} 题）</option>` +
        `<option value="exam-sprint">🎓 备考快车道专属专项（${sprintQ} 题）</option>` +
        (CURRICULUM.chapters || [])
          .map(c => `<option value="${c.id}">第 ${c.order} 章 · ${c.title}</option>`)
          .join("");
      chSel.addEventListener("change", renderBank);
    }
    const typeSel = document.getElementById("maBankTypeSelect");
    if (typeSel) typeSel.addEventListener("change", renderBank);
    const totalEl = document.getElementById("maNavTotalQ");
    if (totalEl) totalEl.textContent = String(totalQ);
  }

  function renderBank() {
    const listEl = document.getElementById("maBankList");
    if (!listEl) return;
    const chFilter = (document.getElementById("maBankChapterSelect") || {}).value || "all";
    const typeFilter = (document.getElementById("maBankTypeSelect") || {}).value || "all";
    let html = "";

    ALL_LEVELS.forEach(lv => {
      const isSprint = !!lv.isSprint;
      const matchChapter =
        chFilter === "all"
          ? true
          : chFilter === "exam-sprint"
          ? isSprint
          : !isSprint && lv.chapter && lv.chapter.id === chFilter;
      if (!matchChapter) return;
      const qs = QUESTIONS[lv.id] || [];
      const pill = isSprint
        ? `<span class="pill red">🎓 备考快车道 · ${lv.id}</span>`
        : `<span class="pill blue">${lv.chapter.code} · 关卡 ${lv.id}</span>`;

      qs.forEach(q => {
        if (typeFilter !== "all" && q.type !== typeFilter) return;
        const hasMem = MEM_ENGINE ? MEM_ENGINE.hasQuestionMemoryOrThread(state, q.id) : hasQuestionNote(q.id);
        html += `
          <div class="bank-card">
            <div class="bank-card-top">
              <div class="bank-pills">${pill}<span class="pill green">${TYPE_LABELS[q.type] || q.type}</span><span class="pill">${q.tag || ""}</span></div>
              <div class="exam-q-tools-right">
                <button class="note-mini-btn ${hasMem ? "has-note" : ""}" data-note-bank="${q.id}" title="打开大肥鱼 AI 答疑与记忆抽屉">${hasMem ? "🐳 问 AI / 记忆 ✓" : "🐳 问 AI / 记忆"}</button>
                <button class="btn-duo btn-outline btn-sm" data-quick-start="${lv.id}">挑战本关 ▶</button>
              </div>
            </div>
            <div class="bank-q-prompt">${format(q.prompt)}</div>
            <div class="bank-answer-box"><div><strong>${formatQuestionAnswerSummary(q)}</strong></div><div style="margin-top:4px;">解析：${format(q.explanation)}</div></div>
          </div>`;
      });
    });

    listEl.innerHTML = html || `<div class="bank-card">当前筛选条件下暂无题目。</div>`;

    listEl.querySelectorAll("[data-note-bank]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.DuoSound.click();
        const qid = btn.dataset.noteBank;
        const info = getQuestionById(qid);
        if (!info) return;
        if (MEM_UI) {
          MEM_UI.openTutorForQuestion(buildQuestionTutorCtx(info.question, info.levelId, { viewKind: "review" }), {
            subject: "mathan",
            spoilerFree: false,
            viewKind: "review",
            onChanged: () => {
              renderBank();
              refreshNotesUI();
              renderMistakes();
            }
          });
          return;
        }
        openNoteModal(qid, buildLadderNoteMeta(info.question, info.levelId), {
          onChanged: () => {
            renderBank();
            refreshNotesUI();
            renderMistakes();
          }
        });
      });
    });
    listEl.querySelectorAll("[data-quick-start]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.DuoSound.click();
        startLesson(btn.dataset.quickStart);
      });
    });
  }

  // ==================== 考点图鉴 / 收集成就墙（分级编排：L1 快速扫描 + L2 点开看公式与避坑） ====================
  let activeMathanCodexCat = "all";
  let mathanCodexQuery = "";
  const maExpandedCodexKpIds = new Set();
  const maExpandedMistakeIds = new Set();

  function renderCodex() {
    const groupsEl = document.getElementById("maCodexGroups");
    const typesBar = document.getElementById("maCodexTypesBar");
    const achGrid = document.getElementById("maCodexAchGrid");
    if (!groupsEl) return;

    const discKps = state.discoveredKps || {};
    const litAll = ITEMS.filter(it => !!discKps[it.id]).length;
    const bookItems = ITEMS.filter(it => it.inBook);
    const litBook = bookItems.filter(it => !!discKps[it.id]).length;
    const unlitCnt = ITEMS.length - litAll;
    const sprintItems = KP_CATALOG.SPRINT_ITEMS || [];

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setText("maCodexLitText", `${litAll} / ${ITEMS.length}`);
    setText("maCodexBookText", `${litBook} / ${bookItems.length}`);

    // 7 项覆盖里程碑成就（L1 紧凑徽章行 + 点击展开 L2 达成说明）
    if (achGrid) {
      const achList = KP_CATALOG.COVERAGE_ACHIEVEMENTS || [];
      let unlockedCnt = 0;
      achGrid.innerHTML = achList
        .map(ach => {
          const { cur, total } = ach.getProgress(state);
          const unlocked = cur >= total;
          if (unlocked) unlockedCnt += 1;
          const pct = Math.min(100, Math.round((cur / Math.max(1, total)) * 100));
          return `
            <details class="codex-ach-card ${unlocked ? "unlocked" : ""}">
              <summary class="codex-ach-summary">
                <div class="codex-ach-top">
                  <div class="codex-ach-title">${ach.icon} ${ach.title}</div>
                  <span class="codex-status-badge ${unlocked ? "lit" : "unlit"}">${unlocked ? "✓" : `${cur}/${total}`}</span>
                </div>
                <div class="codex-ach-bar"><div class="codex-ach-bar-fill" style="width:${pct}%"></div></div>
              </summary>
              <div class="codex-ach-desc">${ach.desc}</div>
            </details>`;
        })
        .join("");
      setText("maCodexAchText", `${unlockedCnt} / ${achList.length}`);
      setText("maCodexAchCountText", `已达成 ${unlockedCnt} / ${achList.length}`);
    }

    // 5 大题型图鉴
    if (typesBar) {
      typesBar.innerHTML = TYPE_ORDER.map(t => {
        const cnt = (state.discoveredTypes || {})[t] || 0;
        const lit = cnt > 0;
        return `
          <div class="codex-type-chip ${lit ? "lit" : ""}">
            <div class="codex-type-chip-top"><span>${TYPE_ICONS[t]} ${TYPE_LABELS[t]}</span><span>${lit ? "✅" : "🔒"}</span></div>
            <div class="codex-type-chip-sub">${lit ? `天梯已攻克 ${cnt} 题` : "尚未涉及此题型"}</div>
          </div>`;
      }).join("");
    }

    // 标签页文字与高亮
    setText("maCodexTabAll", `全部细分考点 (${ITEMS.length})`);
    setText("maCodexTabUnlit", `💡 仅看未点亮 (${unlitCnt})`);
    setText("maCodexTabLit", `✨ 仅看已点亮 (${litAll})`);
    setText("maCodexTabSprint", `🎓 备考快车道专项 (${sprintItems.length})`);
    document.querySelectorAll("#maCodexFilterTabs .exam-tab").forEach(b => {
      b.classList.toggle("active", (b.dataset.maCodexCat || "all") === activeMathanCodexCat);
    });
    setText("maCodexWallHeading", `🧩 ${ITEMS.length} 个题型级细分知识点收集墙（${(KP_CATALOG.GROUPS || []).length} 大板块）`);

    const q = (mathanCodexQuery || "").trim().toLowerCase();
    const visibleKpIds = [];
    let groupsHtml = "";

    (KP_CATALOG.GROUPS || []).forEach(g => {
      const groupAll = ITEMS.filter(it => it.group === g.id);
      const groupItems = groupAll.filter(it => {
        if (activeMathanCodexCat === "sprint" && !it.sprint) return false;
        const isLit = !!discKps[it.id];
        if (activeMathanCodexCat === "unlit" && isLit) return false;
        if (activeMathanCodexCat === "lit" && !isLit) return false;
        if (q) {
          const hay = `${it.name || ""} ${it.archetype || ""} ${it.formula || ""} ${it.pitfall || ""} ${it.bookFreq || ""} ${it.bookTag || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      if (!groupItems.length) return;

      const groupLit = groupItems.filter(it => !!discKps[it.id]).length;
      const cardsHtml = groupItems
        .map(it => {
          visibleKpIds.push(it.id);
          const isLit = !!discKps[it.id];
          const isOpen = maExpandedCodexKpIds.has(it.id);
          const rec = discKps[it.id];
          const ladderCnt = rec ? rec.count || 0 : 0;
          const metaLine = [
            it.sprint ? `🎓 备考专项 ${it.levelId}` : `关卡 ${it.levelId}`,
            it.bookFreq || ""
          ].filter(Boolean).join(" · ");
          const badges = isLit && rec && rec.types
            ? Object.keys(rec.types)
                .map(t => `<span class="codex-mini-type">${TYPE_LABELS[t] || t} ×${rec.types[t]}</span>`)
                .join("")
            : "";
          return `
            <div class="codex-card ${isLit ? "is-lit" : "is-unlit"} ${isOpen ? "is-expanded" : ""}" data-ma-kp-card="${it.id}" style="--kp-color:${g.color};">
              <div class="codex-card-l1" data-ma-kp-toggle="${it.id}">
                <div class="codex-card-top">
                  <div class="codex-card-name"><span class="kp-dot ${isLit ? "lit" : ""}"></span>${it.name}</div>
                  <span class="codex-status-badge ${isLit ? "lit" : "unlit"}">${isLit ? `✓ ${ladderCnt}题` : "未点亮"}</span>
                </div>
                <div class="codex-card-meta-line">${escapeHtmlText(metaLine)}</div>
              </div>
              <div class="codex-card-l1-bar">
                <button type="button" class="card-detail-toggle" data-ma-kp-toggle="${it.id}">${isOpen ? "▴ 收起详情" : "▾ 公式与避坑"}</button>
                <button type="button" class="btn-duo btn-outline btn-xs" data-codex-start="${it.levelId}">${isLit ? "再练 ▶" : "去点亮 ▶"}</button>
              </div>
              <div class="codex-card-drawer ${isOpen ? "" : "hidden"}">
                ${it.archetype ? `<div class="codex-drawer-arch">🎯 ${it.archetype}</div>` : ""}
                <div class="codex-card-formula">${format(it.formula || "")}</div>
                ${it.pitfall ? `<div class="codex-card-pitfall">⚠️ <strong>避坑：</strong>${format(it.pitfall)}</div>` : ""}
                ${badges ? `<div class="codex-card-types">${badges}</div>` : ""}
              </div>
            </div>`;
        })
        .join("");

      groupsHtml += `
        <div class="codex-group" id="codex-group-${g.id}">
          <div class="codex-group-head">
            <div class="codex-group-title"><span>${g.icon}</span><span>${g.name}</span></div>
            <div class="codex-group-count">本板块已点亮 ${groupLit} / ${groupItems.length}</div>
          </div>
          <div class="codex-grid">${cardsHtml}</div>
        </div>`;
    });

    const expAllBtn = document.getElementById("maCodexExpandAllBtn");
    if (expAllBtn) {
      const allOpen = visibleKpIds.length > 0 && visibleKpIds.every(id => maExpandedCodexKpIds.has(id));
      expAllBtn.textContent = allOpen ? "▴ 全部收起" : "▾ 全部展开";
      expAllBtn.dataset.allOpen = allOpen ? "1" : "0";
      expAllBtn._visibleIds = visibleKpIds;
    }

    groupsEl.innerHTML = groupsHtml || `<div class="bank-card">当前筛选条件下暂无知识点卡片。</div>`;
    groupsEl.querySelectorAll("[data-ma-kp-toggle]").forEach(el => {
      el.addEventListener("click", () => {
        window.DuoSound.click();
        const kid = el.dataset.maKpToggle;
        if (maExpandedCodexKpIds.has(kid)) maExpandedCodexKpIds.delete(kid);
        else maExpandedCodexKpIds.add(kid);
        renderCodex();
      });
    });
    groupsEl.querySelectorAll("[data-codex-start]").forEach(btn => {
      btn.addEventListener("click", () => {
        window.DuoSound.click();
        startLesson(btn.dataset.codexStart);
      });
    });
  }

  // ==================== 错题本（多维度分类筛选 + 分组 + AI 记忆集成） ====================
  let activeMathanMistakeCat = "all"; // "all" | "standard" | "sprint"
  let maMistakeFilterChapter = "all";
  let maMistakeFilterKp = "all";
  let maMistakeFilterSize = "all";
  let maMistakeFilterTime = "all";
  let maMistakeGroupBy = "time"; // "time" | "chapter" | "kp" | "size"
  let maMistakeSearchQuery = "";
  let maLastFilteredMistakeIds = [];

  const MA_FINE_TYPE_META = {
    choice:      { label: "🔘 选择题",         size: "small" },
    truefalse:   { label: "⚖️ 判断题",         size: "small" },
    fill:        { label: "🔢 计算填空",       size: "small" },
    pair_match:  { label: "🔗 概念配对",       size: "small" },
    matrix_fill: { label: "🧊 表格 / 矩阵填表", size: "big"   }
  };

  function getMistakeTimeBucket(ts) {
    if (!ts) return "older";
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    if (ts >= startOfToday) return "today";
    const diffDays = (Date.now() - ts) / 86400000;
    if (diffDays <= 7) return "7d";
    if (diffDays <= 30) return "30d";
    return "older";
  }

  function formatMistakeTimeLabel(ts) {
    if (!ts) return "较早收录";
    const b = getMistakeTimeBucket(ts);
    const d = new Date(ts);
    const p = n => String(n).padStart(2, "0");
    const hm = `${p(d.getHours())}:${p(d.getMinutes())}`;
    if (b === "today") return `今天 ${hm}`;
    return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${hm}`;
  }

  function buildAllMathanMistakeEntries() {
    const entries = [];
    const ladderIds = state.mistakes || [];
    const metaMap = state.mistakeMeta || {};
    const groupMap = Object.fromEntries((KP_CATALOG.GROUPS || []).map(g => [g.id, g]));

    ladderIds.forEach(qid => {
      const info = getQuestionById(qid);
      if (!info) return;
      const { question: q, levelId } = info;
      const lv = LEVEL_MAP[levelId];
      const ch = lv && lv.chapter;
      const isSprint = !!(lv && lv.isSprint) || String(levelId || "").startsWith("ex-");
      const chapterKey = isSprint ? `sp:${levelId}` : `ch:${ch ? ch.id : "ladder"}`;
      const chapterLabel = isSprint
        ? `🎓 备考专项 · ${levelId} ${lv ? lv.title : ""}`
        : (ch ? `🗺️ ${ch.code} · ${ch.title}` : `🗺️ 关卡 ${levelId}`);
      const tags = TAGS_ENGINE
        ? TAGS_ENGINE.resolveMathanTags({ source: "ladder", levelId, ...q })
        : { kpIds: [KP_CATALOG.resolveQuestionKpId(levelId, q)].filter(Boolean), patternTags: [] };
      const primaryKpId = tags.kpIds[0] || "";
      const kpObj = primaryKpId ? KP_CATALOG.ITEM_MAP[primaryKpId] : null;
      const kpGroup = kpObj && kpObj.group ? groupMap[kpObj.group] : null;
      const fineType = q.type === "numeric" ? "fill" : (MA_FINE_TYPE_META[q.type] ? q.type : "choice");
      const ftMeta = MA_FINE_TYPE_META[fineType] || MA_FINE_TYPE_META.choice;
      const addedAt = Number((metaMap[qid] && metaMap[qid].addedAt) || 0);
      entries.push({
        id: qid,
        levelId,
        isSprint,
        raw: q,
        chapterKey,
        chapterLabel,
        kpIds: tags.kpIds || [],
        primaryKpId,
        kpName: kpObj ? kpObj.name : (q.tag || "数分考点"),
        kpGroupId: kpGroup ? kpGroup.id : "other",
        kpGroupLabel: kpGroup ? `${kpGroup.icon} ${kpGroup.name}` : "🧩 其他知识点",
        patternTags: tags.patternTags || [],
        fineType,
        fineTypeLabel: ftMeta.label,
        sizeBucket: ftMeta.size,
        addedAt,
        timeBucket: getMistakeTimeBucket(addedAt),
        searchHay: `${q.prompt || ""} ${q.tag || ""} ${levelId} ${chapterLabel} ${kpObj ? kpObj.name : ""} ${kpGroup ? kpGroup.name : ""}`.toLowerCase()
      });
    });

    // 同时纳入「大邮数学集」97 套数分整卷错题（state.examMistakes）
    (state.examMistakes || []).forEach(m => {
      if (!m || !m.id) return;
      const tags = TAGS_ENGINE
        ? TAGS_ENGINE.resolveMathanTags({ source: "exam", examId: m.examId, prompt: m.prompt, tag: m.category })
        : { kpIds: [], primaryKpId: "", patternTags: [] };
      const primaryKpId = tags.primaryKpId || "";
      const kpObj = primaryKpId ? KP_CATALOG.ITEM_MAP[primaryKpId] : null;
      const kpGroup = kpObj ? KP_CATALOG.GROUPS.find(g => g.id === kpObj.groupId) : null;
      const isChoice = m.kind === "choice";
      const isFill = !isChoice && /^(填空|判断)/.test(String(m.no || ""));
      const fineType = isChoice ? "choice" : (isFill ? "numeric" : "subjective");
      const fineTypeLabel = isChoice ? "🔘 整卷选择" : (isFill ? "🔢 整卷填空" : "📝 整卷大题");
      const sizeBucket = (isChoice || isFill) ? "small" : "big";
      const addedAt = Number(m.addedAt || 0);
      entries.push({
        id: m.id,
        levelId: m.no || "整卷",
        isSprint: false,
        isExam: true,
        examId: m.examId || "",
        examTitle: m.examTitle || "大邮数分整卷",
        raw: m,
        chapterKey: `exam:${m.examId || m.category || "all"}`,
        chapterLabel: `📝 ${m.examTitle || m.category || "大邮整卷"}`,
        kpIds: tags.kpIds || [],
        primaryKpId,
        kpName: kpObj ? kpObj.name : (m.category || "数分整卷"),
        kpGroupId: kpGroup ? kpGroup.id : "other",
        kpGroupLabel: kpGroup ? `${kpGroup.icon} ${kpGroup.name}` : "🧩 其他知识点",
        patternTags: tags.patternTags || [],
        fineType,
        fineTypeLabel,
        sizeBucket,
        addedAt,
        timeBucket: getMistakeTimeBucket(addedAt),
        searchHay: `${m.prompt || ""} ${m.examTitle || ""} ${m.category || ""} ${m.no || ""} ${kpObj ? kpObj.name : ""}`.toLowerCase()
      });
    });

    entries.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    return entries;
  }

  function syncMathanMistakeFilterDropdowns(allEntries) {
    const cntAll = allEntries.length;
    const cntExam = allEntries.filter(e => e.isExam).length;
    const cntSprint = allEntries.filter(e => e.isSprint).length;
    const cntStandard = cntAll - cntSprint - cntExam;
    const tabNames = {
      all: `全部错题 (${cntAll})`,
      standard: `🗺️ 10 章正课错题 (${cntStandard})`,
      sprint: `🎓 备考快车道错题 (${cntSprint})`,
      exam: `📝 大邮整卷错题 (${cntExam})`
    };
    document.querySelectorAll("#maMistakeFilterTabs .exam-tab").forEach(btn => {
      const c = btn.dataset.maMCat;
      if (c in tabNames) btn.textContent = tabNames[c];
      btn.classList.toggle("active", c === activeMathanMistakeCat);
    });

    const chSel = document.getElementById("maMistakeFilterChapter");
    if (chSel) {
      const chCounts = new Map();
      allEntries.forEach(e => {
        const cur = chCounts.get(e.chapterKey) || { label: e.chapterLabel, count: 0, isSprint: e.isSprint };
        cur.count += 1;
        chCounts.set(e.chapterKey, cur);
      });
      const opts = ['<option value="all">📄 全部章节 / 专项</option>'];
      Array.from(chCounts.entries())
        .sort((a, b) => {
          if (a[1].isSprint !== b[1].isSprint) return a[1].isSprint ? -1 : 1;
          return b[1].count - a[1].count;
        })
        .forEach(([k, v]) => {
          opts.push(`<option value="${escapeHtmlText(k)}">${escapeHtmlText(v.label)} (${v.count})</option>`);
        });
      chSel.innerHTML = opts.join("");
      chSel.value = chCounts.has(maMistakeFilterChapter) ? maMistakeFilterChapter : "all";
      if (chSel.value === "all" && maMistakeFilterChapter !== "all") maMistakeFilterChapter = "all";
    }

    const kpSel = document.getElementById("maMistakeFilterKp");
    if (kpSel) {
      const grpCounts = new Map();
      const kpCounts = new Map();
      allEntries.forEach(e => {
        const gCur = grpCounts.get(e.kpGroupId) || { label: e.kpGroupLabel, count: 0 };
        gCur.count += 1;
        grpCounts.set(e.kpGroupId, gCur);
        (e.kpIds || []).forEach(kid => {
          const item = KP_CATALOG.ITEM_MAP[kid];
          const kCur = kpCounts.get(kid) || { label: item ? item.name : kid, count: 0 };
          kCur.count += 1;
          kpCounts.set(kid, kCur);
        });
      });
      const opts = ['<option value="all">🧩 全部知识点（板块 / 细分考点）</option>'];
      if (grpCounts.size) {
        opts.push('<optgroup label="按知识大板块筛选">');
        Array.from(grpCounts.entries()).forEach(([gid, v]) => {
          opts.push(`<option value="grp:${escapeHtmlText(gid)}">${escapeHtmlText(v.label)} (${v.count})</option>`);
        });
        opts.push("</optgroup>");
      }
      if (kpCounts.size) {
        opts.push('<optgroup label="按细分考点筛选">');
        Array.from(kpCounts.entries())
          .sort((a, b) => b[1].count - a[1].count)
          .forEach(([kid, v]) => {
            opts.push(`<option value="kp:${escapeHtmlText(kid)}">🧩 ${escapeHtmlText(v.label)} (${v.count})</option>`);
          });
        opts.push("</optgroup>");
      }
      kpSel.innerHTML = opts.join("");
      const validVals = new Set(["all", ...Array.from(grpCounts.keys()).map(g => `grp:${g}`), ...Array.from(kpCounts.keys()).map(k => `kp:${k}`)]);
      if (!validVals.has(maMistakeFilterKp)) maMistakeFilterKp = "all";
      kpSel.value = maMistakeFilterKp;
    }

    const sizeSel = document.getElementById("maMistakeFilterSize");
    if (sizeSel) sizeSel.value = maMistakeFilterSize;
    const timeSel = document.getElementById("maMistakeFilterTime");
    if (timeSel) timeSel.value = maMistakeFilterTime;
    document.querySelectorAll("#maMistakeGroupSwitch .m-grp-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.maMGroup === maMistakeGroupBy);
    });
  }

  function renderMathanMistakeCardHtml(e) {
    const q = e.raw;
    const isOpen = maExpandedMistakeIds.has(e.id);
    const fineName = e.fineTypeLabel.replace(/^[^\s]+\s*/, "");
    const sizeText = `${e.sizeBucket === "big" ? "大题" : "小题"}·${fineName}`;
    const timeText = formatMistakeTimeLabel(e.addedAt);
    const metaLine = [sizeText, e.kpName, timeText].filter(Boolean).join(" · ");
    const mems = MEM_ENGINE ? MEM_ENGINE.getQuestionMemories(state, e.id) : [];
    const thread = MEM_ENGINE ? MEM_ENGINE.getThread(state, e.id) : null;
    const hasThread = !!(thread && ((thread.messages && thread.messages.length) || thread.summary));
    const memChip = mems.length
      ? `<span class="mistake-mem-dot" title="已沉淀 ${mems.length} 条 AI 记忆">🧠 ${mems.length}</span>`
      : (hasThread ? `<span class="mistake-mem-dot" title="已有 AI 答疑记录">💬</span>` : "");
    const aiBtnLabel = mems.length ? `🐳 AI 记忆 (${mems.length})` : (hasThread ? "🐳 继续追问" : "🐳 问 AI");
    const patBadges = (e.patternTags || []).map(pid => {
      const info = TAGS_ENGINE ? TAGS_ENGINE.getPatternInfo(pid) : null;
      return info ? `<span class="pill">${info.icon} ${escapeHtmlText(info.name)}</span>` : "";
    }).join("");

    const badgeCls = e.isExam ? "amber" : (e.isSprint ? "red" : "blue");
    const badgeTxt = e.isExam
      ? `${escapeHtmlText(e.examTitle || "大邮整卷")} · ${escapeHtmlText(e.levelId)}`
      : (e.isSprint ? `专项 ${escapeHtmlText(e.levelId)}` : `天梯 ${escapeHtmlText(e.levelId)}`);
    const ansHtml = e.isExam
      ? `<div><strong>参考答案：</strong>${q.kind === "choice" && Array.isArray(q.options) ? `${String.fromCharCode(65 + q.answer)}. ${format(q.options[q.answer] || "")}` : format(String(q.answer || ""))}</div>`
      : `<div><strong>${formatQuestionAnswerSummary(q)}</strong></div><div style="margin-top:4px;">解析：${format(q.explanation)}</div>`;

    return `
      <div class="bank-card mistake-card ${isOpen ? "is-expanded" : ""}" data-ma-mistake-card="${escapeHtmlText(e.id)}">
        <div class="mistake-card-l1" data-ma-mistake-toggle="${escapeHtmlText(e.id)}">
          <div class="mistake-card-head">
            <div class="mistake-head-left">
              <span class="pill ${badgeCls}">${badgeTxt}</span>
              <span class="mistake-meta-line">${escapeHtmlText(metaLine)}</span>
            </div>
            <div class="mistake-head-right">
              ${memChip}
              <span class="mistake-expand-caret">${isOpen ? "▴" : "▾"}</span>
            </div>
          </div>
          <div class="bank-q-prompt mistake-card-prompt ${isOpen ? "" : "is-clamped"}">${format(q.prompt)}</div>
        </div>
        <div class="mistake-card-foot">
          <button type="button" class="card-detail-toggle" data-ma-mistake-toggle="${escapeHtmlText(e.id)}">${isOpen ? "▴ 收起解析与记忆" : "📖 展开答案与记忆 ▾"}</button>
          <div class="mistake-foot-actions">
            <button type="button" class="note-edit-btn ${getQuestionNote(e.id) ? "has-note" : ""}" data-edit-ladder-note="${escapeHtmlText(e.id)}">${getQuestionNote(e.id) ? "✏️ 笔记" : "📝 写笔记"}</button>
            <button type="button" class="note-edit-btn ${mems.length || hasThread ? "has-note" : ""}" data-open-tutor-ladder="${escapeHtmlText(e.id)}">${aiBtnLabel}</button>
            <button type="button" class="btn-duo btn-outline btn-xs" data-remove-mistake="${escapeHtmlText(e.id)}">✓ 已掌握</button>
          </div>
        </div>
        <div class="mistake-card-drawer ${isOpen ? "" : "hidden"}">
          <div class="bank-answer-box">
            ${ansHtml}
          </div>
          ${renderNoteBlockHtml(e.id)}
          <div class="mistake-drawer-tools">
            <div class="bank-pills">${e.isExam && q.reason ? `<span class="pill red">🎯 错因：${escapeHtmlText(q.reason)}</span>` : ""}${patBadges}</div>
            <div class="exam-q-tools-right">
              <button type="button" class="copy-ai-btn" data-copy-lm="${escapeHtmlText(e.id)}">📋 复制问 AI</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderMistakes() {
    const listEl = document.getElementById("maMistakesList");
    if (!listEl) return;
    const allEntries = buildAllMathanMistakeEntries();
    syncMathanMistakeFilterDropdowns(allEntries);

    const qStr = (maMistakeSearchQuery || "").trim().toLowerCase();
    const filtered = allEntries.filter(e => {
      if (activeMathanMistakeCat === "standard" && (e.isSprint || e.isExam)) return false;
      if (activeMathanMistakeCat === "sprint" && !e.isSprint) return false;
      if (activeMathanMistakeCat === "exam" && !e.isExam) return false;
      if (maMistakeFilterChapter !== "all" && e.chapterKey !== maMistakeFilterChapter) return false;
      if (maMistakeFilterKp !== "all") {
        if (maMistakeFilterKp.startsWith("grp:")) {
          if (e.kpGroupId !== maMistakeFilterKp.slice(4)) return false;
        } else if (maMistakeFilterKp.startsWith("kp:")) {
          if (!(e.kpIds || []).includes(maMistakeFilterKp.slice(3))) return false;
        }
      }
      if (maMistakeFilterSize !== "all") {
        if (maMistakeFilterSize === "small" && e.sizeBucket !== "small") return false;
        if (maMistakeFilterSize === "big" && e.sizeBucket !== "big") return false;
        if (maMistakeFilterSize.startsWith("type:") && e.fineType !== maMistakeFilterSize.slice(5)) return false;
      }
      if (maMistakeFilterTime !== "all" && e.timeBucket !== maMistakeFilterTime) return false;
      if (qStr && !e.searchHay.includes(qStr)) return false;
      return true;
    });

    maLastFilteredMistakeIds = filtered.map(e => e.id);
    const totalCount = allEntries.length;
    const btn = document.getElementById("maStartMistakeQuizBtn");
    if (btn) {
      btn.disabled = totalCount === 0;
      btn.textContent = maLastFilteredMistakeIds.length && maLastFilteredMistakeIds.length < totalCount
        ? `特训筛选错题 (${maLastFilteredMistakeIds.length})`
        : "开始错题特训";
    }

    const hasActiveFilter = activeMathanMistakeCat !== "all" || maMistakeFilterChapter !== "all" || maMistakeFilterKp !== "all" || maMistakeFilterSize !== "all" || maMistakeFilterTime !== "all" || !!qStr;
    const cntTextEl = document.getElementById("maMistakeFilterCountText");
    if (cntTextEl) {
      const bigCnt = filtered.filter(e => e.sizeBucket === "big").length;
      const smallCnt = filtered.length - bigCnt;
      cntTextEl.textContent = hasActiveFilter
        ? `筛选命中 ${filtered.length} / ${totalCount} 道错题（小题 ${smallCnt} · 大题 ${bigCnt}）`
        : `共 ${totalCount} 道错题（小题 ${smallCnt} · 大题 ${bigCnt}）`;
    }
    const resetBtn = document.getElementById("maMistakeResetFilterBtn");
    if (resetBtn) resetBtn.classList.toggle("hidden", !hasActiveFilter);

    const expBtn = document.getElementById("maMistakeExpandAllBtn");
    if (expBtn) {
      const visibleIds = filtered.map(e => e.id);
      const allOpen = visibleIds.length > 0 && visibleIds.every(id => maExpandedMistakeIds.has(id));
      expBtn.textContent = allOpen ? "▴ 全部收起" : "▾ 全部展开";
      expBtn.classList.toggle("hidden", visibleIds.length === 0);
      expBtn.dataset.allOpen = allOpen ? "1" : "0";
      expBtn._visibleIds = visibleIds;
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="bank-card" style="text-align:center;padding:36px;">
          <div style="font-size:44px;margin-bottom:8px;">${totalCount ? "🔍" : "🌟"}</div>
          <h3>${totalCount ? "当前筛选条件下没有匹配的错题" : "当前还没有错题！"}</h3>
          <p style="color:var(--text-muted);margin-top:6px;">${totalCount ? "换个章节、知识点、题型或时间条件试试，或点上方「↺ 重置筛选」。" : "天梯与备考专项答错的题会自动收录；在错题特训中答对后会自动移出。"}</p>
        </div>`;
      return;
    }

    const groups = new Map();
    const TIME_GROUP_LABELS = {
      today: "🕒 今天收录",
      "7d": "📅 近 7 天收录",
      "30d": "🗓️ 近 30 天收录",
      older: "📦 较早收录"
    };
    const TIME_GROUP_ORDER = { today: 0, "7d": 1, "30d": 2, older: 3 };

    filtered.forEach(e => {
      let gKey = "";
      let gLabel = "";
      let gOrder = 0;
      if (maMistakeGroupBy === "chapter") {
        gKey = e.chapterKey;
        gLabel = e.chapterLabel;
        gOrder = e.isSprint ? 0 : 1;
      } else if (maMistakeGroupBy === "kp") {
        gKey = e.kpGroupId;
        gLabel = e.kpGroupLabel;
      } else if (maMistakeGroupBy === "size") {
        gKey = e.sizeBucket;
        gLabel = e.sizeBucket === "big" ? "🔸 大题（表格 / 综合填表）" : "🔹 小题（选择 / 判断 / 填空 / 概念配对）";
        gOrder = e.sizeBucket === "big" ? 0 : 1;
      } else {
        gKey = e.timeBucket;
        gLabel = TIME_GROUP_LABELS[e.timeBucket] || "📦 较早收录";
        gOrder = TIME_GROUP_ORDER[e.timeBucket] ?? 9;
      }
      if (!groups.has(gKey)) groups.set(gKey, { key: gKey, label: gLabel, order: gOrder, items: [] });
      groups.get(gKey).items.push(e);
    });

    const sortedGroups = Array.from(groups.values()).sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return b.items.length - a.items.length;
    });

    listEl.innerHTML = sortedGroups.map(g => `
      <div class="mistake-group-block">
        <div class="mistake-group-head">
          <span class="mistake-group-title">${escapeHtmlText(g.label)}</span>
          <span class="pill blue">${g.items.length} 题</span>
        </div>
        <div class="mistake-group-items">
          ${g.items.map(renderMathanMistakeCardHtml).join("")}
        </div>
      </div>
    `).join("");

    listEl.querySelectorAll("[data-ma-mistake-toggle]").forEach(el => {
      el.addEventListener("click", () => {
        window.DuoSound.click();
        const mid = el.dataset.maMistakeToggle;
        if (maExpandedMistakeIds.has(mid)) maExpandedMistakeIds.delete(mid);
        else maExpandedMistakeIds.add(mid);
        renderMistakes();
      });
    });

    listEl.querySelectorAll("[data-remove-mistake]").forEach(b => {
      b.addEventListener("click", () => {
        const qid = b.dataset.removeMistake;
        window.DuoSound.click();
        state.mistakes = (state.mistakes || []).filter(id => id !== qid);
        state.examMistakes = (state.examMistakes || []).filter(m => m.id !== qid);
        saveState();
        renderMathanAll();
        if (window.LinalgPet) {
          const kRes = window.LinalgPet.grantKnowledge(20, "攻克一道数分错题");
          if (window.LinalgPetUI) window.LinalgPetUI.notifyKnowledgeGain(kRes);
        }
        showToast("已移出错题本！大肥鱼学识 +20 📚");
      });
    });
    listEl.querySelectorAll("[data-copy-lm]").forEach(b => {
      b.addEventListener("click", () => {
        const qid = b.dataset.copyLm;
        const info = getQuestionById(qid);
        if (info) {
          copyQuestionForAI(`关卡 ${info.levelId}`, info.question.prompt, info.question.options, qid, info.levelId);
          return;
        }
        const ctx = resolveQuestionContextById(qid);
        if (ctx) copyQuestionForAI(ctx.title, ctx.prompt, ctx.options, qid, "");
      });
    });
    listEl.querySelectorAll("[data-open-tutor-ladder]").forEach(b => {
      b.addEventListener("click", () => {
        window.DuoSound.click();
        const qid = b.dataset.openTutorLadder;
        const ctx = resolveQuestionContextById(qid);
        if (ctx && MEM_UI) {
          MEM_UI.openTutorForQuestion(ctx, {
            subject: "mathan",
            spoilerFree: false,
            viewKind: "review",
            onChanged: () => {
              renderMistakes();
              refreshNotesUI();
            }
          });
        }
      });
    });
    listEl.querySelectorAll("[data-edit-ladder-note]").forEach(b => {
      b.addEventListener("click", () => {
        window.DuoSound.click();
        const noteKey = b.dataset.editLadderNote;
        const info = getQuestionById(noteKey);
        if (info) {
          openNoteModal(noteKey, buildLadderNoteMeta(info.question, info.levelId), {
            onChanged: () => {
              renderMistakes();
              refreshNotesUI();
            }
          });
          return;
        }
        const ctx = resolveQuestionContextById(noteKey);
        if (ctx) {
          openNoteModal(noteKey, {
            source: "exam",
            examId: ctx.examId || "",
            title: ctx.title || "大邮整卷错题",
            prompt: ctx.prompt || "",
            tag: ctx.tag || "大邮整卷"
          }, {
            onChanged: () => {
              renderMistakes();
              refreshNotesUI();
            }
          });
        }
      });
    });
  }

  // ==================== AI 记忆与学习画像中枢（委托给 LinalgMemoryUI 多学科渲染） ====================
  function renderNotes() {
    updateNotesBadge();
    if (MEM_UI) {
      MEM_UI.renderMemoryHub("mathan");
    }
  }

  // ==================== 关卡预览 / 知识点笔记弹窗 ====================
  let previewLevelId = null;

  function openLevelPreview(levelId) {
    const lv = LEVEL_MAP[levelId];
    if (!lv) return;
    previewLevelId = levelId;
    const qs = QUESTIONS[levelId] || [];
    const kpNames = [
      ...new Set(
        qs
          .map(q => {
            const kpId = KP_CATALOG.resolveQuestionKpId(levelId, q);
            const it = KP_CATALOG.ITEM_MAP[kpId];
            return it ? it.name : "";
          })
          .filter(Boolean)
      )
    ];

    document.getElementById("maPreviewUnitCode").textContent = `${lv.chapter.code} · 关卡 ${lv.id}`;
    document.getElementById("maPreviewTitle").textContent = lv.title;
    document.getElementById("maPreviewType").textContent = `${lv.type} · 共 ${qs.length} 题`;
    document.getElementById("maPreviewMascot").innerHTML = renderMascot("happy");
    document.getElementById("maPreviewTip").textContent = lv.guideTip || "";
    const kpListEl = document.getElementById("maPreviewKpList");
    if (kpListEl) kpListEl.textContent = kpNames.length ? kpNames.join(" / ") : lv.title;

    document.getElementById("maLevelPreviewModal").classList.remove("hidden");
  }

  function openGuidebook(chapterId) {
    const ch = (CURRICULUM.chapters || []).find(c => c.id === chapterId);
    const pack = !ch && EXAM_SPRINT.notePacks ? EXAM_SPRINT.notePacks[chapterId] : null;
    if (!ch && !pack) return;
    const item = ch || pack;
    document.getElementById("maGbCode").textContent = `${item.code} · ${item.kp}`;
    document.getElementById("maGbTitle").textContent = ch ? `第 ${ch.order} 章 · ${ch.title}` : pack.title;
    document.getElementById("maGbIntro").textContent = item.guideIntro || "";
    document.getElementById("maGbNotes").innerHTML = (item.keyNotes || [])
      .map((n, i) => `<div class="gb-note-item"><strong>要点 ${i + 1}：</strong>${format(n)}</div>`)
      .join("");
    document.getElementById("maGuidebookModal").classList.remove("hidden");
  }

  // ==================== 全屏闯关答题引擎 ====================
  let session = null;

  function startLesson(levelId, customQuestions = null, customMeta = null) {
    const lv = levelId ? LEVEL_MAP[levelId] : null;
    const rawQs = customQuestions || (QUESTIONS[levelId] ? [...QUESTIONS[levelId]] : []);
    if (!rawQs.length) return;

    session = {
      levelId,
      meta: customMeta || lv,
      queue: [...rawQs],
      totalInitial: rawQs.length,
      solvedCount: 0,
      firstTryCorrect: 0,
      wrongIds: new Set(),
      newlyLitKps: [],
      combo: 0,
      maxCombo: 0,
      phase: "answering",
      currentAnswer: null,
      matchState: null
    };

    document.getElementById("maLevelPreviewModal").classList.add("hidden");
    document.getElementById("maLessonOverlay").classList.remove("hidden");
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const q = session.queue[0];
    if (!q) {
      finishLesson();
      return;
    }

    session.phase = "answering";
    session.currentAnswer = null;
    session.matchState = null;

    const pct = Math.round((session.solvedCount / Math.max(1, session.totalInitial)) * 100);
    document.getElementById("maLessonProgressFill").style.width = `${pct}%`;
    const covPill = document.getElementById("maLessonCovPill");
    if (covPill) {
      covPill.textContent = `🧩 ${Object.keys(state.discoveredKps || {}).length}/${ITEMS.length}`;
    }

    const comboEl = document.getElementById("maLessonCombo");
    if (comboEl) {
      if (session.combo >= 2) {
        comboEl.textContent = `🔥 ${session.combo} 连击`;
        comboEl.classList.remove("hidden");
      } else {
        comboEl.classList.add("hidden");
      }
    }

    document.getElementById("maQTag").textContent = `${q.tag || ""} · ${TYPE_LABELS[q.type] || q.type}`;
    document.getElementById("maQCounter").textContent = session.wrongIds.has(q.id)
      ? `错题回炉重做 · 剩余 ${session.queue.length} 题`
      : `第 ${Math.min(session.solvedCount + 1, session.totalInitial)} / ${session.totalInitial} 题`;

    document.getElementById("maLessonMascot").innerHTML = renderMascot("happy");
    document.getElementById("maQPrompt").innerHTML = format(q.prompt);

    document.getElementById("maQHintDrawer").classList.add("hidden");
    document.getElementById("maQHintText").innerHTML = format(q.hint || "仔细审题，回顾本节定义！");

    const qLevelId = q._diagLevelId || session.levelId || (getQuestionById(q.id) || {}).levelId;
    const kpId = KP_CATALOG.resolveQuestionKpId(qLevelId, q);
    const kp = KP_CATALOG.ITEM_MAP[kpId];
    const hintMetaEl = document.getElementById("maQHintMeta");
    const hintFormulaEl = document.getElementById("maQHintFormula");
    const hintPitfallEl = document.getElementById("maQHintPitfall");
    if (kp && hintMetaEl && hintFormulaEl && hintPitfallEl) {
      hintMetaEl.innerHTML = `
        <span class="pill ${kp.inBook ? "red" : "blue"}">${kp.inBook ? "📖" : "🛠️"} ${kp.bookTag}（${kp.bookFreq}）</span>
        <span class="pill green">🧩 ${kp.name}</span>
        ${kp.archetype ? `<span class="pill">🎯 ${kp.archetype}</span>` : ""}`;
      hintFormulaEl.innerHTML = `<strong>🔑 核心公式：</strong>${format(kp.formula)}`;
      hintPitfallEl.innerHTML = `<strong>⚠️ 考场避坑：</strong>${format(kp.pitfall)}`;
    }

    // 防剧透轻量版：同类错题 / 同考点历史 Memory 规则匹配跳出（答题时默认折叠）
    session.currentTags = TAGS_ENGINE
      ? TAGS_ENGINE.resolveMathanTags({ source: "ladder", levelId: qLevelId || "", ...q })
      : { kpIds: kpId ? [kpId] : [], patternTags: [] };
    if (MEM_UI) {
      MEM_UI.renderLessonRecall(q, session.currentTags, { subject: "mathan", autoExpand: false });
    }

    syncLessonStarBtn();
    syncLessonNoteBtn();

    const footer = document.getElementById("maLessonFooter");
    footer.classList.remove("is-correct", "is-wrong");
    document.getElementById("maFeedbackLeft").classList.add("hidden");
    const actionBtn = document.getElementById("maLessonActionBtn");
    actionBtn.textContent = "检查答案";
    actionBtn.className = "btn-duo btn-green btn-lg";
    actionBtn.disabled = true;

    const area = document.getElementById("maQInteractive");
    area.innerHTML = "";

    if (q.type === "choice") {
      renderChoiceUI(q, area);
    } else if (q.type === "truefalse") {
      renderTrueFalseUI(q, area);
    } else if (q.type === "numeric") {
      renderNumericUI(q, area);
    } else if (q.type === "matrix_fill") {
      renderMatrixFillUI(q, area);
    } else if (q.type === "pair_match") {
      renderPairMatchUI(q, area);
    }
  }

  function renderChoiceUI(q, area) {
    const grid = document.createElement("div");
    grid.className = "options-grid";
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-card";
      btn.dataset.idx = idx;
      btn.innerHTML = `<span class="option-key">${idx + 1}</span><span>${format(opt)}</span>`;
      btn.addEventListener("click", () => {
        if (!session || session.phase !== "answering") return;
        window.DuoSound.click();
        grid.querySelectorAll(".option-card").forEach(c => c.classList.remove("selected"));
        btn.classList.add("selected");
        session.currentAnswer = idx;
        document.getElementById("maLessonActionBtn").disabled = false;
      });
      grid.appendChild(btn);
    });
    area.appendChild(grid);
  }

  function renderTrueFalseUI(q, area) {
    const grid = document.createElement("div");
    grid.className = "options-grid cols-2";
    [
      { val: true, label: "✓ 正确（成立）", key: "1" },
      { val: false, label: "✕ 错误（不成立）", key: "2" }
    ].forEach(item => {
      const btn = document.createElement("button");
      btn.className = "option-card";
      btn.dataset.val = String(item.val);
      btn.innerHTML = `<span class="option-key">${item.key}</span><span>${item.label}</span>`;
      btn.addEventListener("click", () => {
        if (!session || session.phase !== "answering") return;
        window.DuoSound.click();
        grid.querySelectorAll(".option-card").forEach(c => c.classList.remove("selected"));
        btn.classList.add("selected");
        session.currentAnswer = item.val;
        document.getElementById("maLessonActionBtn").disabled = false;
      });
      grid.appendChild(btn);
    });
    area.appendChild(grid);
  }

  function renderNumericUI(q, area) {
    const wrap = document.createElement("div");
    wrap.className = "numeric-wrap";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "duo-input";
    input.placeholder = q.placeholder || "输入答案";
    input.autocomplete = "off";
    input.addEventListener("input", () => {
      if (!session) return;
      session.currentAnswer = input.value.trim();
      document.getElementById("maLessonActionBtn").disabled = !session.currentAnswer;
    });

    const chips = document.createElement("div");
    chips.className = "quick-chips";
    ["-", "/", "0", "1", "2", "3", "4", "5"].forEach(ch => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip-btn";
      b.textContent = ch;
      b.addEventListener("click", () => {
        if (!session || session.phase !== "answering") return;
        input.value += ch;
        input.focus();
        session.currentAnswer = input.value.trim();
        document.getElementById("maLessonActionBtn").disabled = !session.currentAnswer;
      });
      chips.appendChild(b);
    });

    wrap.appendChild(input);
    wrap.appendChild(chips);
    area.appendChild(wrap);
    setTimeout(() => {
      try {
        input.focus();
      } catch (e) {}
    }, 50);
  }

  function renderMatrixFillUI(q, area) {
    const wrap = document.createElement("div");
    wrap.className = "matrix-fill-wrap";

    const box = document.createElement("div");
    box.className = "matrix-fill-bracket";
    box.style.gridTemplateColumns = `repeat(${q.cols}, auto)`;

    const inputs = [];
    for (let r = 0; r < q.rows; r++) {
      for (let c = 0; c < q.cols; c++) {
        const preset = q.template[r][c];
        if (preset !== null && preset !== undefined) {
          const fixed = document.createElement("div");
          fixed.className = "matrix-cell-fixed";
          fixed.textContent = preset;
          box.appendChild(fixed);
        } else {
          const inp = document.createElement("input");
          inp.type = "text";
          inp.className = "matrix-cell-input";
          inp.dataset.r = r;
          inp.dataset.c = c;
          inp.placeholder = "?";
          inp.addEventListener("input", () => {
            if (!session) return;
            const allFilled = inputs.every(el => el.value.trim() !== "");
            session.currentAnswer = inputs.map(el => ({
              r: Number(el.dataset.r),
              c: Number(el.dataset.c),
              val: el.value.trim()
            }));
            document.getElementById("maLessonActionBtn").disabled = !allFilled;
          });
          inputs.push(inp);
          box.appendChild(inp);
        }
      }
    }

    wrap.appendChild(box);
    area.appendChild(wrap);
    if (inputs[0]) {
      setTimeout(() => {
        try {
          inputs[0].focus();
        } catch (e) {}
      }, 50);
    }
  }

  function renderPairMatchUI(q, area) {
    const leftItems = q.pairs.map((p, i) => ({ id: i, text: p.left }));
    const rightItems = q.pairs
      .map((p, i) => ({ id: i, text: p.right }))
      .sort(() => Math.random() - 0.5);

    session.matchState = {
      selectedLeft: null,
      selectedRight: null,
      matchedIds: new Set(),
      hadError: false
    };

    const grid = document.createElement("div");
    grid.className = "match-grid";
    const colL = document.createElement("div");
    colL.className = "match-col";
    const colR = document.createElement("div");
    colR.className = "match-col";

    function tryMatch() {
      if (!session || !session.matchState) return;
      const st = session.matchState;
      if (st.selectedLeft === null || st.selectedRight === null) return;
      const btnL = colL.querySelector(`[data-id="${st.selectedLeft}"]`);
      const btnR = colR.querySelector(`[data-id="${st.selectedRight}"]`);
      if (!btnL || !btnR) return;

      if (st.selectedLeft === st.selectedRight) {
        window.DuoSound.correct();
        st.matchedIds.add(st.selectedLeft);
        btnL.classList.remove("selected");
        btnR.classList.remove("selected");
        btnL.classList.add("matched");
        btnR.classList.add("matched");
        btnL.disabled = true;
        btnR.disabled = true;
        st.selectedLeft = null;
        st.selectedRight = null;

        if (st.matchedIds.size === q.pairs.length) {
          session.currentAnswer = "ALL_MATCHED";
          document.getElementById("maLessonActionBtn").disabled = false;
          checkCurrentAnswer();
        }
      } else {
        window.DuoSound.wrong();
        st.hadError = true;
        btnL.classList.add("shake");
        btnR.classList.add("shake");
        setTimeout(() => {
          btnL.classList.remove("shake", "selected");
          btnR.classList.remove("shake", "selected");
          st.selectedLeft = null;
          st.selectedRight = null;
        }, 320);
      }
    }

    leftItems.forEach(item => {
      const b = document.createElement("button");
      b.className = "match-tile";
      b.dataset.id = item.id;
      b.innerHTML = format(item.text);
      b.addEventListener("click", () => {
        if (!session || session.phase !== "answering" || b.disabled) return;
        window.DuoSound.click();
        colL.querySelectorAll(".match-tile").forEach(t => t.classList.remove("selected"));
        b.classList.add("selected");
        session.matchState.selectedLeft = item.id;
        tryMatch();
      });
      colL.appendChild(b);
    });

    rightItems.forEach(item => {
      const b = document.createElement("button");
      b.className = "match-tile";
      b.dataset.id = item.id;
      b.innerHTML = format(item.text);
      b.addEventListener("click", () => {
        if (!session || session.phase !== "answering" || b.disabled) return;
        window.DuoSound.click();
        colR.querySelectorAll(".match-tile").forEach(t => t.classList.remove("selected"));
        b.classList.add("selected");
        session.matchState.selectedRight = item.id;
        tryMatch();
      });
      colR.appendChild(b);
    });

    grid.appendChild(colL);
    grid.appendChild(colR);
    area.appendChild(grid);
  }

  function checkCurrentAnswer() {
    if (!session || session.phase !== "answering") return;
    const q = session.queue[0];
    let isCorrect = false;

    if (q.type === "choice") {
      isCorrect = session.currentAnswer === q.answer;
      document.querySelectorAll("#maQInteractive .option-card").forEach(c => {
        const idx = Number(c.dataset.idx);
        c.disabled = true;
        if (idx === q.answer) c.classList.add("correct");
        else if (idx === session.currentAnswer && !isCorrect) c.classList.add("wrong");
      });
    } else if (q.type === "truefalse") {
      isCorrect = session.currentAnswer === q.answer;
      document.querySelectorAll("#maQInteractive .option-card").forEach(c => {
        const val = c.dataset.val === "true";
        c.disabled = true;
        if (val === q.answer) c.classList.add("correct");
        else if (val === session.currentAnswer && !isCorrect) c.classList.add("wrong");
      });
    } else if (q.type === "numeric") {
      isCorrect = Array.isArray(q.answer)
        ? q.answer.some(ans => MathRender.isNumericEqual(session.currentAnswer, ans))
        : MathRender.isNumericEqual(session.currentAnswer, q.answer);
      const inp = document.querySelector("#maQInteractive .duo-input");
      if (inp) inp.disabled = true;
    } else if (q.type === "matrix_fill") {
      isCorrect =
        Array.isArray(session.currentAnswer) &&
        session.currentAnswer.every(cell => MathRender.isNumericEqual(cell.val, q.answer[cell.r][cell.c]));
      document.querySelectorAll("#maQInteractive .matrix-cell-input").forEach(el => {
        el.disabled = true;
        const ok = MathRender.isNumericEqual(el.value, q.answer[Number(el.dataset.r)][Number(el.dataset.c)]);
        el.style.borderColor = ok ? "var(--green)" : "var(--red)";
        el.style.background = ok ? "var(--green-light)" : "var(--red-light)";
      });
    } else if (q.type === "pair_match") {
      isCorrect = session.currentAnswer === "ALL_MATCHED";
    }

    session.phase = "feedback";
    const footer = document.getElementById("maLessonFooter");
    const fbLeft = document.getElementById("maFeedbackLeft");
    const fbIcon = document.getElementById("maFeedbackIcon");
    const fbTitle = document.getElementById("maFeedbackTitle");
    const fbExp = document.getElementById("maFeedbackExp");
    const actionBtn = document.getElementById("maLessonActionBtn");

    fbLeft.classList.remove("hidden");

    // 客观行为信号采集 + 同考点连对毕业检测
    let pickedText = "";
    if (!isCorrect) {
      if (q.type === "choice" && Array.isArray(q.options) && session.currentAnswer != null) {
        pickedText = `${String.fromCharCode(65 + session.currentAnswer)}. ${cleanMathForAI(q.options[session.currentAnswer] || "")}`;
      } else if (q.type === "truefalse") {
        pickedText = session.currentAnswer ? "正确" : "错误";
      } else if (q.type === "numeric" && session.currentAnswer != null) {
        pickedText = String(session.currentAnswer);
      }
    }
    const curTags = session.currentTags || { kpIds: [], patternTags: [] };
    const recRes = MEM_ENGINE
      ? MEM_ENGINE.recordAttempt(state, {
          qid: q.id,
          kpIds: curTags.kpIds,
          patternTags: curTags.patternTags,
          isCorrect,
          pickedText
        })
      : null;

    if (isCorrect) {
      window.DuoSound.correct();
      footer.classList.add("is-correct");
      fbIcon.textContent = "✓";
      const praises = ["太棒啦！", "精准命中！", "漂亮！完全正确！", "大肥鱼为你鼓掌拍鳍！"];
      fbTitle.textContent = praises[Math.floor(Math.random() * praises.length)];
      fbExp.innerHTML = format(q.explanation);
      document.getElementById("maLessonMascot").innerHTML = renderMascot("celebrate");

      session.solvedCount += 1;
      if (!session.wrongIds.has(q.id)) {
        session.firstTryCorrect += 1;
      }
      session.combo += 1;
      session.maxCombo = Math.max(session.maxCombo, session.combo);
      state.maxCombo = Math.max(state.maxCombo || 0, session.maxCombo);
      state.todayCorrect = (state.todayCorrect || 0) + 1;

      const solvedLvId = q._diagLevelId || session.levelId || (getQuestionById(q.id) || {}).levelId;
      const unlockedKp = solvedLvId ? recordKnowledgeUnlock(solvedLvId, q) : null;
      if (unlockedKp) {
        session.newlyLitKps.push(unlockedKp.name);
        const pill = document.getElementById("maLessonCovPill");
        if (pill) pill.textContent = `🧩 ${Object.keys(state.discoveredKps || {}).length}/${ITEMS.length}`;
      }

      if (recRes && recRes.readyToGraduate && recRes.readyToGraduate.length) {
        showToast(`🎓 恭喜！记忆「${recRes.readyToGraduate[0].summary.slice(0, 18)}…」同考点连对 3 次，可去 AI 记忆库标记毕业！`);
      }

      if (!session.levelId && (state.mistakes || []).includes(q.id)) {
        state.mistakes = state.mistakes.filter(id => id !== q.id);
      }

      session.queue.shift();
      actionBtn.textContent = session.queue.length ? "继续 →" : "查看通关奖励 🎉";
      actionBtn.className = "btn-duo btn-green btn-lg";
      actionBtn.disabled = false;
    } else {
      window.DuoSound.wrong();
      footer.classList.add("is-wrong");
      fbIcon.textContent = "✕";
      fbTitle.textContent = "差一点点，看看解析：";
      fbExp.innerHTML = `<strong>${formatQuestionAnswerSummary(q)}</strong><br/>${format(q.explanation)}`;
      document.getElementById("maLessonMascot").innerHTML = renderMascot("oops");

      session.combo = 0;
      session.wrongIds.add(q.id);
      if (!(state.mistakes || []).includes(q.id)) {
        state.mistakes = state.mistakes || [];
        state.mistakes.push(q.id);
      }
      state.mistakeMeta = state.mistakeMeta || {};
      const prevM = state.mistakeMeta[q.id] || { wrongCount: 0 };
      state.mistakeMeta[q.id] = { addedAt: Date.now(), wrongCount: (prevM.wrongCount || 0) + 1 };

      // 答错时：若命中同类历史 Memory，自动温和展开提醒防重踩！
      if (MEM_UI && session.currentTags) {
        MEM_UI.renderLessonRecall(q, session.currentTags, { subject: "mathan", autoExpand: true, triggerReason: "wrong" });
      }

      const missed = session.queue.shift();
      session.queue.push(missed);

      actionBtn.textContent = "知道了，继续";
      actionBtn.className = "btn-duo btn-red btn-lg";
      actionBtn.disabled = false;
    }

    saveState();
  }

  function finishLesson() {
    document.getElementById("maLessonOverlay").classList.add("hidden");
    window.DuoSound.fanfare();

    const acc = Math.round((session.firstTryCorrect / Math.max(1, session.totalInitial)) * 100);
    const stars = acc === 100 ? 3 : acc >= 75 ? 2 : 1;
    state.todayLessons = (state.todayLessons || 0) + 1;
    if (acc === 100) state.perfectCount = (state.perfectCount || 0) + 1;

    if (session.levelId) {
      const prev = state.completedLevels[session.levelId];
      state.completedLevels[session.levelId] = {
        stars: prev ? Math.max(prev.stars, stars) : stars,
        bestAcc: prev ? Math.max(prev.bestAcc, acc) : acc
      };
    }

    saveState();
    renderMathanAll();

    const litTotal = ITEMS.filter(it => !!state.discoveredKps[it.id]).length;
    const newKps = session.newlyLitKps || [];

    let petKnowText = "";
    if (window.LinalgPet) {
      const knowGain = (acc === 100 ? 55 : 40) + newKps.length * 15;
      const lvLabel = session.levelId ? `通关数分关卡 ${session.levelId}` : "完成数分错题特训";
      const kRes = window.LinalgPet.grantKnowledge(knowGain, lvLabel);
      if (window.LinalgPetUI) window.LinalgPetUI.notifyKnowledgeGain(kRes);
      petKnowText = `<div style="margin-top:4px;">📚 大肥鱼学识 <strong>+${knowGain}</strong>${kRes.leveledUp ? ` · 升至 <strong>Lv.${kRes.after.lv} ${kRes.after.title}</strong>！` : `（当前 Lv.${kRes.after.lv} ${kRes.after.title}）`}</div>`;
    }

    document.getElementById("maCelMascot").innerHTML = renderMascot("celebrate");
    document.getElementById("maCelTitle").textContent = acc === 100 ? "完美通关！零失误 🌟" : "本关完成！🎉";
    document.getElementById("maCelSub").textContent = session.levelId
      ? `已完成「${session.meta.id} ${session.meta.title}」，评级 ${"★".repeat(stars)}`
      : "特训完成，对应考点与题型覆盖已更新！";

    document.getElementById("maCelAcc").textContent = `${acc}%`;
    document.getElementById("maCelNewKps").textContent = newKps.length ? `+${newKps.length} 个` : "已巩固";
    document.getElementById("maCelTotalCov").textContent = `${litTotal} / ${ITEMS.length}`;

    const bonusEl = document.getElementById("maCelBonusList");
    if (bonusEl) {
      bonusEl.innerHTML = newKps.length
        ? `✨ 本次新点亮知识点：<strong>${newKps.join("、")}</strong>${petKnowText}`
        : `🧩 本关涉及知识点均已点亮，熟练度 +1！${petKnowText}`;
      bonusEl.classList.remove("hidden");
    }

    document.getElementById("maCelebrationModal").classList.remove("hidden");
    updateGuideDialog(
      newKps.length
        ? `太棒啦！刚刚新点亮了【${newKps.join("、")}】，总考点覆盖已达 ${litTotal}/${ITEMS.length}！`
        : `漂亮！本关准确率 ${acc}%，当前已覆盖 ${litTotal}/${ITEMS.length} 个细分考点！`,
      "celebrate"
    );
  }

  // ==================== 大邮数学集 · 97 套数学分析整卷试炼 ====================
  let activeMaExamCat = "all";
  let activeMaExamStatus = "all";
  let maExamSearchQuery = "";

  const MA_EXAM_HOST = {
    subject: "mathan",
    getExams: () => MA_EXAMS,
    getState: () => state,
    saveState: () => saveState(),
    onChanged: () => {
      renderStats();
      renderMaExamsHall();
      renderMistakes();
      renderNotes();
    },
    onArchived: () => {
      renderMathanAll();
    }
  };

  function renderMaExamResumeBanner() {
    const slot = document.getElementById("maExamResumeSlot");
    if (!slot || !window.LinalgApp || !window.LinalgApp.examProgressSummary) return;
    const candidates = Object.keys(state.examProgress || {})
      .map(id => ({ ex: MA_EXAMS.find(e => e.id === id), snap: state.examProgress[id] }))
      .filter(x => x.ex && x.snap && !(x.snap.submitted && x.snap.rewardClaimed))
      .sort((a, b) => (b.snap.updatedAt || 0) - (a.snap.updatedAt || 0));
    const top = candidates[0];
    if (!top) {
      slot.innerHTML = "";
      return;
    }
    const info = window.LinalgApp.examProgressSummary(top.snap, top.ex);
    const fmtClock = sec => {
      const s = Math.max(0, Math.round(Number(sec) || 0));
      return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    };
    const subText = info.submitted
      ? `已交卷待归档 · 预计 ${info.score} 分（${info.grade} 级）`
      : `做到第 ${info.index + 1} / ${info.total} 题 · 已作答 ${info.answered} 题 · 剩余 ${fmtClock(info.remainingSec)}`;
    slot.innerHTML = `
      <div class="exam-resume-card">
        <div class="exam-resume-info">
          <span class="pill amber">⏸ 上次考场进度${candidates.length > 1 ? ` · 另有 ${candidates.length - 1} 套待续` : ""}</span>
          <div class="exam-resume-title">#${top.ex.num} ${top.ex.title}</div>
          <div class="exam-resume-sub">${subText}</div>
        </div>
        <div class="exam-resume-actions">
          <button class="btn-duo btn-green btn-sm" id="maExamResumeGoBtn">${info.submitted ? "▶ 恢复并归档成绩" : "▶ 一键恢复进度"}</button>
          <button class="btn-duo btn-ghost btn-sm" id="maExamResumeDropBtn">放弃</button>
        </div>
      </div>
    `;
    document.getElementById("maExamResumeGoBtn").addEventListener("click", () => {
      if (window.DuoSound) window.DuoSound.click();
      window.LinalgApp.restoreSubjectExam(top.ex.id, MA_EXAM_HOST);
    });
    document.getElementById("maExamResumeDropBtn").addEventListener("click", () => {
      if (state.examProgress && state.examProgress[top.ex.id]) {
        delete state.examProgress[top.ex.id];
        saveState();
        showToast("🗑 已放弃该卷上次进度");
        renderMaExamsHall();
      }
    });
  }

  function renderMaExamsHall() {
    const grid = document.getElementById("maExamsGrid");
    if (!grid) return;

    const navBadge = document.getElementById("maNavExamsCount");
    if (navBadge) navBadge.textContent = String(MA_EXAMS.length);

    const getSt = (ex) => {
      if (window.LinalgApp && window.LinalgApp.getExamStatus) {
        return window.LinalgApp.getExamStatus(ex, state.examRecords, state.examProgress);
      }
      const total = (ex.items || []).length;
      const rec = state.examRecords && state.examRecords[ex.id];
      return {
        total,
        answered: rec ? total : 0,
        pct: rec ? 100 : 0,
        status: rec ? "completed" : "todo",
        isCompleted: !!rec,
        isArchived: !!rec,
        isSubmitted: false,
        isInProgress: false,
        hasActiveRetry: false,
        score: rec ? rec.bestScore : null,
        grade: rec ? rec.grade : null,
        rec,
        snapInfo: null
      };
    };

    const allStatuses = MA_EXAMS.map(ex => ({ ex, st: getSt(ex) }));
    const completedAll = allStatuses.filter(x => x.st.isCompleted);
    const inProgressAll = allStatuses.filter(x => x.st.isInProgress);
    const totalQuestionsAll = allStatuses.reduce((s, x) => s + x.st.total, 0);
    const answeredQuestionsAll = allStatuses.reduce((s, x) => s + x.st.answered, 0);
    const overallPct = MA_EXAMS.length > 0 ? Math.round((completedAll.length / MA_EXAMS.length) * 100) : 0;

    const clearedEl = document.getElementById("maExamsClearedText");
    if (clearedEl) clearedEl.textContent = `${completedAll.length} / ${MA_EXAMS.length} 套`;
    const avgEl = document.getElementById("maExamsAvgScoreText");
    if (avgEl) {
      const scoredList = completedAll.filter(x => x.st.score !== null);
      if (scoredList.length > 0) {
        const avg = Math.round(
          scoredList.reduce((sum, x) => sum + (x.st.score || 0), 0) / scoredList.length
        );
        avgEl.textContent = `${avg} 分`;
      } else {
        avgEl.textContent = "-- 分";
      }
    }

    const progSumEl = document.getElementById("maExamProgressSummary");
    if (progSumEl) {
      progSumEl.textContent = `整卷进度：已完成 ${completedAll.length} / ${MA_EXAMS.length} 套（${overallPct}%）· 进行中 ${inProgressAll.length} 套`;
    }
    const progQEl = document.getElementById("maExamQuestionProgress");
    if (progQEl) {
      const qPct = totalQuestionsAll > 0 ? Math.round((answeredQuestionsAll / totalQuestionsAll) * 100) : 0;
      progQEl.textContent = `累计作答 ${answeredQuestionsAll} / ${totalQuestionsAll} 题（${qPct}%）`;
    }
    const progFillEl = document.getElementById("maExamProgressFill");
    if (progFillEl) {
      progFillEl.style.width = `${overallPct}%`;
    }

    const intTab = document.getElementById("maExamTabInteractive");
    if (intTab) {
      const intCnt = MA_EXAMS.filter(e => e.interactive).length;
      intTab.textContent = `⚡ 互动自动判分 (${intCnt})`;
    }

    renderMaExamResumeBanner();

    const kw = (maExamSearchQuery || "").trim().toLowerCase();
    const catFiltered = allStatuses.filter(({ ex }) => {
      if (activeMaExamCat === "interactive" && !ex.interactive) return false;
      if (activeMaExamCat !== "all" && activeMaExamCat !== "interactive" && ex.category !== activeMaExamCat) return false;
      if (kw) {
        const hay = `#${ex.num} ${ex.title} ${ex.school} ${ex.category} ${(ex.summary && ex.summary.highlights ? ex.summary.highlights.join(" ") : "")}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    const catCompleted = catFiltered.filter(x => x.st.isCompleted).length;
    const catInProg = catFiltered.filter(x => x.st.isInProgress).length;
    const catTodo = catFiltered.length - catCompleted - catInProg;
    document.querySelectorAll("#maExamStatusTabs .exam-status-pill").forEach(btn => {
      const s = btn.dataset.maExamStatus;
      if (s === "all") btn.textContent = `全部 (${catFiltered.length})`;
      else if (s === "completed") btn.textContent = `✅ 已完成 (${catCompleted})`;
      else if (s === "in_progress") btn.textContent = `⏳ 进行中 (${catInProg})`;
      else if (s === "todo") btn.textContent = `📝 未开始 (${catTodo})`;
      btn.classList.toggle("active", s === activeMaExamStatus);
    });

    const filtered = catFiltered.filter(({ st }) => {
      if (activeMaExamStatus === "all") return true;
      return st.status === activeMaExamStatus;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state"><div class="empty-emoji">🔍</div><h3>没有找到匹配的真卷</h3><p>换个关键词、分类或做题进度标签试试吧～</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map(({ ex, st }) => {
      const sum = ex.summary || { difficulty: 3, brief: "", highlights: [] };
      const stars = "★".repeat(sum.difficulty || 3) + "☆".repeat(5 - (sum.difficulty || 3));
      const cardCls = [
        "exam-card",
        st.isCompleted ? "is-cleared" : "",
        st.isInProgress ? "is-in-progress" : ""
      ].filter(Boolean).join(" ");

      const statusBadge = st.isCompleted
        ? `<div class="exam-card-badges"><span class="exam-done-pill">✅ 已完成</span>${
            st.score !== null
              ? `<span class="exam-grade-badge grade-${st.grade}">${st.grade} 级 · ${st.score}分</span>`
              : ""
          }</div>`
        : st.isInProgress
          ? `<span class="pill amber">⏳ 进行中 · ${st.answered}/${st.total} 题</span>`
          : `<span class="pill">未开始</span>`;

      const progressLabel = st.isCompleted
        ? st.hasActiveRetry
          ? `已完成（二刷中：第 ${st.snapInfo.index + 1} / ${st.total} 题）`
          : st.isArchived
            ? `已完成 · 共 ${st.total} 题`
            : `已交卷待归档 · 共 ${st.total} 题`
        : st.isInProgress
          ? `已作答 ${st.answered} / ${st.total} 题（停在第 ${st.snapInfo.index + 1} 题）`
          : `尚未开始 · 共 ${st.total} 题`;

      const btnCls = st.isCompleted ? "btn-green" : "btn-blue";
      const btnText = st.isCompleted
        ? (st.hasActiveRetry ? "继续二刷" : "✓ 已完成 · 再刷")
        : (st.isInProgress ? "继续作答" : "进入考场");

      return `
        <article class="${cardCls}" data-ma-exam-id="${ex.id}">
          <div class="exam-card-head">
            <div class="exam-card-badges">
              <span class="pill blue">#${ex.num}</span>
              <span class="pill">${ex.category}</span>
              ${ex.interactive ? '<span class="pill green">⚡ 自动判分</span>' : ""}
            </div>
            ${statusBadge}
          </div>
          <h3 class="exam-card-title">${ex.title}</h3>
          <p class="exam-card-brief">${sum.brief || ""}</p>
          <div class="exam-card-tags">
            ${(sum.highlights || []).map(h => `<span class="pill">${h}</span>`).join("")}
          </div>
          <div class="exam-card-progress">
            <div class="exam-card-progress-row">
              <span>${progressLabel}</span>
              <span>${st.pct}%</span>
            </div>
            <div class="exam-progress-track">
              <div class="exam-progress-fill ${st.isCompleted ? "is-done" : (st.isInProgress ? "is-prog" : "")}" style="width:${st.pct}%"></div>
            </div>
          </div>
          <div class="exam-card-foot">
            <span class="exam-card-meta">难度 ${stars} · 共 ${st.total} 题 · ${ex.durationMin} 分钟</span>
            <button type="button" class="btn-duo ${btnCls} btn-sm" data-ma-open-exam="${ex.id}">${btnText}</button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-ma-open-exam]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        if (window.DuoSound) window.DuoSound.click();
        if (window.LinalgApp && window.LinalgApp.openSubjectExamBrief) {
          window.LinalgApp.openSubjectExamBrief(btn.dataset.maOpenExam, MA_EXAM_HOST);
        }
      });
    });
    grid.querySelectorAll(".exam-card").forEach(card => {
      card.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        if (window.LinalgApp && window.LinalgApp.openSubjectExamBrief) {
          window.LinalgApp.openSubjectExamBrief(card.dataset.maExamId, MA_EXAM_HOST);
        }
      });
    });
  }

  // ==================== 视图切换 ====================
  function switchMathanView(viewName) {
    document.querySelectorAll("#maMainNav .ma-nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.maView === viewName);
    });
    document.querySelectorAll(".ma-view").forEach(sec => {
      sec.classList.toggle("active", sec.id === `ma-view-${viewName}`);
    });
    if (viewName === "exams") renderMaExamsHall();
    if (viewName === "bank") renderBank();
    if (viewName === "mistakes") renderMistakes();
    if (viewName === "notes") renderNotes();
    if (viewName === "codex") renderCodex();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMathanAll() {
    renderStats();
    renderPathSwitcher();
    renderLadder();
    renderMaExamsHall();
    renderBank();
    renderCodex();
    renderMistakes();
    renderNotes();
    updateGuideDialog();
  }

  // ==================== 学科切换（线代 ↔ 数分，状态完全隔离） ====================
  function closeMathanTransient() {
    if (MEM_UI) MEM_UI.closeAllModals();
    if (window.LinalgPetUI) window.LinalgPetUI.closePetHouse();
    if (noteModalTimer) {
      clearTimeout(noteModalTimer);
      noteModalTimer = null;
    }
    if (noteModalCtx) {
      commitNoteModal(false);
      noteModalCtx = null;
    }
    noteModalDirty = false;
    ["maOnboardingModal", "maLevelPreviewModal", "maGuidebookModal", "maCelebrationModal", "maNoteModal", "maLessonOverlay"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add("hidden");
    });
    session = null;
    previewLevelId = null;
  }

  function setSubject(subject) {
    if (subject === "mathan") {
      if (currentSubject === "mathan") return;
      if (window.LinalgApp && window.LinalgApp.closeTransient) window.LinalgApp.closeTransient();
      const ls = document.getElementById("linalgShell");
      const ms = document.getElementById("mathanShell");
      if (ls) ls.classList.add("hidden");
      if (ms) ms.classList.remove("hidden");
      currentSubject = "mathan";
      try {
        localStorage.setItem(SUBJECT_KEY, "mathan");
      } catch (e) {}
      document.body.dataset.subject = "mathan";
      document.title = TITLE_MATHAN;
      if (MEM_UI) MEM_UI.setActiveHost("mathan");
      if (window.DuoSound) window.DuoSound.setEnabled(state.soundEnabled);
      renderMathanAll();
      window.scrollTo({ top: 0 });
      if (!state.onboarded) openMathanOnboarding();
    } else {
      if (currentSubject !== "mathan") return;
      closeMathanTransient();
      const ms = document.getElementById("mathanShell");
      const ls = document.getElementById("linalgShell");
      if (ms) ms.classList.add("hidden");
      if (ls) ls.classList.remove("hidden");
      currentSubject = "linalg";
      try {
        localStorage.setItem(SUBJECT_KEY, "linalg");
      } catch (e) {}
      document.body.dataset.subject = "linalg";
      document.title = TITLE_LINALG;
      if (MEM_UI) MEM_UI.setActiveHost("linalg");
      if (window.LinalgApp && window.LinalgApp.syncSound) window.LinalgApp.syncSound();
      window.scrollTo({ top: 0 });
    }
  }

  function applySavedSubject() {
    let saved = "linalg";
    try {
      saved = localStorage.getItem(SUBJECT_KEY) || "linalg";
    } catch (e) {}
    if (saved === "mathan") {
      if (window.LinalgApp && window.LinalgApp.closeTransient) window.LinalgApp.closeTransient();
      const ls = document.getElementById("linalgShell");
      const ms = document.getElementById("mathanShell");
      if (ls) ls.classList.add("hidden");
      if (ms) ms.classList.remove("hidden");
      currentSubject = "mathan";
      document.body.dataset.subject = "mathan";
      document.title = TITLE_MATHAN;
      if (MEM_UI) MEM_UI.setActiveHost("mathan");
      if (window.DuoSound) window.DuoSound.setEnabled(state.soundEnabled);
    } else {
      currentSubject = "linalg";
      document.body.dataset.subject = "linalg";
      if (MEM_UI) MEM_UI.setActiveHost("linalg");
    }
  }

  // ==================== 事件绑定 ====================
  function bindMathanEvents() {
    // 学科切换按钮（线代侧 → 数分；数分侧 → 线代）
    const toMathanBtn = document.getElementById("linalgSwitchToMathan");
    if (toMathanBtn) {
      toMathanBtn.addEventListener("click", () => {
        window.DuoSound.click();
        setSubject("mathan");
      });
    }
    const toMathanMobBtn = document.getElementById("linalgMobSwitchBtn");
    if (toMathanMobBtn) {
      toMathanMobBtn.addEventListener("click", () => {
        window.DuoSound.click();
        setSubject("mathan");
      });
    }
    const toLinalgBtn = document.getElementById("mathanSwitchToLinalg");
    if (toLinalgBtn) {
      toLinalgBtn.addEventListener("click", () => {
        window.DuoSound.click();
        setSubject("linalg");
      });
    }
    const toLinalgMobBtn = document.getElementById("mathanMobSwitchBtn");
    if (toLinalgMobBtn) {
      toLinalgMobBtn.addEventListener("click", () => {
        window.DuoSound.click();
        setSubject("linalg");
      });
    }

    const brandLogo = document.getElementById("maBrandLogo");
    if (brandLogo) {
      brandLogo.addEventListener("click", () => {
        window.DuoSound.click();
        switchMathanView("ladder");
      });
    }

    // 左侧导航
    document.querySelectorAll("#maMainNav .ma-nav-item").forEach(btn => {
      btn.addEventListener("click", () => {
        window.DuoSound.click();
        switchMathanView(btn.dataset.maView);
      });
    });

    // 大邮数分整卷试炼：分类筛选 + 关键词搜索
    document.querySelectorAll("#maExamFilterTabs .exam-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        activeMaExamCat = btn.dataset.maExamCat || "all";
        document.querySelectorAll("#maExamFilterTabs .exam-tab").forEach(b => b.classList.toggle("active", b === btn));
        renderMaExamsHall();
      });
    });
    document.querySelectorAll("#maExamStatusTabs .exam-status-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        activeMaExamStatus = btn.dataset.maExamStatus || "all";
        renderMaExamsHall();
      });
    });
    const maExamSearch = document.getElementById("maExamSearchInput");
    if (maExamSearch) {
      maExamSearch.addEventListener("input", e => {
        maExamSearchQuery = e.target.value || "";
        renderMaExamsHall();
      });
    }

    // 自由跳关开关
    const freeToggle = document.getElementById("maFreeExploreToggle");
    if (freeToggle) {
      freeToggle.addEventListener("change", e => {
        state.freeExplore = e.target.checked;
        saveState();
        renderLadder();
        showToast(
          state.freeExplore
            ? "🔓 已开启自由跳关模式，全部关卡（含 6 个备考快车道专项）已解锁！"
            : "🔒 已恢复天梯顺序闯关模式"
        );
      });
    }

    // 音效开关
    const soundBtn = document.getElementById("maSoundToggleBtn");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        state.soundEnabled = !state.soundEnabled;
        saveState();
        renderStats();
      });
    }

    // 重新打开新手引导
    const replayBtn = document.getElementById("maReplayIntroBtn");
    if (replayBtn) replayBtn.addEventListener("click", openMathanOnboarding);

    // 前往下一关 / 本关笔记 / 换条提示
    const jumpNextBtn = document.getElementById("maJumpNextBtn");
    if (jumpNextBtn) {
      jumpNextBtn.addEventListener("click", () => {
        window.DuoSound.click();
        const lv = getFirstUncompletedLevel();
        if (lv) openLevelPreview(lv.id);
      });
    }
    const guideStartBtn = document.getElementById("maGuideStartNextBtn");
    if (guideStartBtn) {
      guideStartBtn.addEventListener("click", () => {
        window.DuoSound.click();
        const lv = getFirstUncompletedLevel();
        if (lv) openLevelPreview(lv.id);
      });
    }
    const guideNotesBtn = document.getElementById("maGuideOpenNotesBtn");
    if (guideNotesBtn) {
      guideNotesBtn.addEventListener("click", () => {
        window.DuoSound.click();
        const lv = getFirstUncompletedLevel();
        if (lv && lv.chapter) openGuidebook(lv.chapter.id);
      });
    }
    const guideTipBtn = document.getElementById("maGuideNextTipBtn");
    if (guideTipBtn) {
      guideTipBtn.addEventListener("click", () => {
        window.DuoSound.click();
        guideTipCursor += 1;
        updateGuideDialog();
      });
    }
    const sideCodexBtn = document.getElementById("maSideOpenCodexBtn");
    if (sideCodexBtn) {
      sideCodexBtn.addEventListener("click", () => {
        window.DuoSound.click();
        switchMathanView("codex");
      });
    }

    // 存档导入导出
    const exportBtn = document.getElementById("maExportStateBtn");
    const importBtn = document.getElementById("maImportStateBtn");
    const importFile = document.getElementById("maImportStateFile");
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        window.DuoSound.click();
        exportStateJSON();
      });
    }
    if (importBtn && importFile) {
      importBtn.addEventListener("click", () => {
        window.DuoSound.click();
        importFile.value = "";
        importFile.click();
      });
      importFile.addEventListener("change", e => {
        if (e.target.files && e.target.files[0]) {
          importStateJSON(e.target.files[0]);
        }
      });
    }

    // 关卡预览弹窗
    const previewStartBtn = document.getElementById("maPreviewStartBtn");
    if (previewStartBtn) {
      previewStartBtn.addEventListener("click", () => {
        if (previewLevelId) startLesson(previewLevelId);
      });
    }
    const previewCloseBtn = document.getElementById("maPreviewCloseBtn");
    if (previewCloseBtn) {
      previewCloseBtn.addEventListener("click", () => {
        window.DuoSound.click();
        document.getElementById("maLevelPreviewModal").classList.add("hidden");
      });
    }

    // 知识点笔记（guidebook）弹窗
    const closeGb = () => {
      window.DuoSound.click();
      document.getElementById("maGuidebookModal").classList.add("hidden");
    };
    const gbCloseBtn = document.getElementById("maGbCloseBtn");
    if (gbCloseBtn) gbCloseBtn.addEventListener("click", closeGb);
    const gbGotItBtn = document.getElementById("maGbGotItBtn");
    if (gbGotItBtn) gbGotItBtn.addEventListener("click", closeGb);

    // 新手引导弹窗
    const closeOnboard = () => {
      state.onboarded = true;
      saveState();
      document.getElementById("maOnboardingModal").classList.add("hidden");
    };
    const onboardSkipBtn = document.getElementById("maOnboardingSkipBtn");
    if (onboardSkipBtn) onboardSkipBtn.addEventListener("click", closeOnboard);
    const onboardNextBtn = document.getElementById("maOnboardingNextBtn");
    if (onboardNextBtn) {
      onboardNextBtn.addEventListener("click", () => {
        window.DuoSound.click();
        if (onboardingIdx < ONBOARDING_STEPS.length - 1) {
          onboardingIdx += 1;
          renderMathanOnboardingStep();
        } else {
          closeOnboard();
        }
      });
    }

    // 答题界面按钮
    const exitBtn = document.getElementById("maLessonExitBtn");
    if (exitBtn) {
      exitBtn.addEventListener("click", () => {
        window.DuoSound.click();
        document.getElementById("maLessonOverlay").classList.add("hidden");
        session = null;
        renderMathanAll();
      });
    }
    const hintBtn = document.getElementById("maQHintBtn");
    if (hintBtn) {
      hintBtn.addEventListener("click", () => {
        window.DuoSound.click();
        const drawer = document.getElementById("maQHintDrawer");
        const willOpen = drawer.classList.contains("hidden");
        drawer.classList.toggle("hidden");
        if (willOpen && session && session.queue[0]) {
          const curQ = session.queue[0];
          const tags = session.currentTags || { kpIds: [], patternTags: [] };
          if (MEM_ENGINE) {
            MEM_ENGINE.recordHintOpened(state, tags.kpIds);
            saveState();
          }
          if (MEM_UI) {
            MEM_UI.renderLessonRecall(curQ, tags, { subject: "mathan", autoExpand: true, triggerReason: "hint" });
          }
        }
      });
    }
    const starBtn = document.getElementById("maLessonStarBtn");
    if (starBtn) {
      starBtn.addEventListener("click", () => {
        if (!session || !session.queue[0]) return;
        window.DuoSound.click();
        toggleStarQuestion(session.queue[0].id);
      });
    }
    const noteBtn = document.getElementById("maLessonNoteBtn");
    if (noteBtn) {
      noteBtn.addEventListener("click", () => {
        if (!session || !session.queue[0]) return;
        window.DuoSound.click();
        if (MEM_UI) {
          openCurrentLessonTutor();
          return;
        }
        const q = session.queue[0];
        const lvId = q._diagLevelId || session.levelId || (getQuestionById(q.id) || {}).levelId;
        openNoteModal(q.id, buildLadderNoteMeta(q, lvId), {
          onChanged: () => {
            syncLessonNoteBtn();
            refreshNotesUI();
          }
        });
      });
    }
    const copyAiBtn = document.getElementById("maLessonCopyAiBtn");
    if (copyAiBtn) {
      copyAiBtn.addEventListener("click", () => {
        if (!session || !session.queue[0]) return;
        const q = session.queue[0];
        const lvId = q._diagLevelId || session.levelId || (getQuestionById(q.id) || {}).levelId || "";
        const src = session.meta ? `${session.meta.id} ${session.meta.title}` : "分析之下闯关";
        copyQuestionForAI(src, q.prompt, q.options, q.id, lvId);
      });
    }
    const actionBtn = document.getElementById("maLessonActionBtn");
    if (actionBtn) {
      actionBtn.addEventListener("click", () => {
        if (!session) return;
        if (session.phase === "answering") {
          checkCurrentAnswer();
        } else {
          renderCurrentQuestion();
        }
      });
    }

    // 庆祝弹窗按钮
    const celContinueBtn = document.getElementById("maCelContinueBtn");
    if (celContinueBtn) {
      celContinueBtn.addEventListener("click", () => {
        window.DuoSound.click();
        document.getElementById("maCelebrationModal").classList.add("hidden");
      });
    }
    const celCodexBtn = document.getElementById("maCelViewCodexBtn");
    if (celCodexBtn) {
      celCodexBtn.addEventListener("click", () => {
        window.DuoSound.click();
        document.getElementById("maCelebrationModal").classList.add("hidden");
        switchMathanView("codex");
      });
    }

    // 考点收集墙：搜索 + 全部展开 + 筛选标签
    const codexSearch = document.getElementById("maCodexSearchInput");
    if (codexSearch) {
      codexSearch.addEventListener("input", () => {
        mathanCodexQuery = codexSearch.value || "";
        renderCodex();
      });
    }
    const maCodexExpandAllBtn = document.getElementById("maCodexExpandAllBtn");
    if (maCodexExpandAllBtn) {
      maCodexExpandAllBtn.addEventListener("click", () => {
        window.DuoSound.click();
        const ids = maCodexExpandAllBtn._visibleIds || [];
        if (maCodexExpandAllBtn.dataset.allOpen === "1") {
          ids.forEach(id => maExpandedCodexKpIds.delete(id));
        } else {
          ids.forEach(id => maExpandedCodexKpIds.add(id));
        }
        renderCodex();
      });
    }
    document.querySelectorAll("#maCodexFilterTabs .exam-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        window.DuoSound.click();
        activeMathanCodexCat = btn.dataset.maCodexCat || "all";
        renderCodex();
      });
    });

    // AI 记忆库头部快捷跳转错题本
    const maNotesGoMistakesBtn = document.getElementById("maNotesGoMistakesBtn");
    if (maNotesGoMistakesBtn) {
      maNotesGoMistakesBtn.addEventListener("click", () => {
        window.DuoSound.click();
        switchMathanView("mistakes");
      });
    }

    // 错题本：多维度分类筛选 + 分组切换 + 错题特训
    document.querySelectorAll("#maMistakeFilterTabs .exam-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        window.DuoSound.click();
        activeMathanMistakeCat = btn.dataset.maMCat || "all";
        renderMistakes();
      });
    });
    const maMSearch = document.getElementById("maMistakeSearchInput");
    if (maMSearch) {
      maMSearch.addEventListener("input", () => {
        maMistakeSearchQuery = maMSearch.value || "";
        renderMistakes();
      });
    }
    document.querySelectorAll("#maMistakeGroupSwitch .m-grp-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        window.DuoSound.click();
        maMistakeGroupBy = btn.dataset.maMGroup || "time";
        renderMistakes();
      });
    });
    const maMChSel = document.getElementById("maMistakeFilterChapter");
    if (maMChSel) maMChSel.addEventListener("change", () => { maMistakeFilterChapter = maMChSel.value || "all"; renderMistakes(); });
    const maMKpSel = document.getElementById("maMistakeFilterKp");
    if (maMKpSel) maMKpSel.addEventListener("change", () => { maMistakeFilterKp = maMKpSel.value || "all"; renderMistakes(); });
    const maMSizeSel = document.getElementById("maMistakeFilterSize");
    if (maMSizeSel) maMSizeSel.addEventListener("change", () => { maMistakeFilterSize = maMSizeSel.value || "all"; renderMistakes(); });
    const maMTimeSel = document.getElementById("maMistakeFilterTime");
    if (maMTimeSel) maMTimeSel.addEventListener("change", () => { maMistakeFilterTime = maMTimeSel.value || "all"; renderMistakes(); });
    const maMExpandAll = document.getElementById("maMistakeExpandAllBtn");
    if (maMExpandAll) {
      maMExpandAll.addEventListener("click", () => {
        window.DuoSound.click();
        const ids = maMExpandAll._visibleIds || [];
        if (maMExpandAll.dataset.allOpen === "1") {
          ids.forEach(id => maExpandedMistakeIds.delete(id));
        } else {
          ids.forEach(id => maExpandedMistakeIds.add(id));
        }
        renderMistakes();
      });
    }
    const maMResetBtn = document.getElementById("maMistakeResetFilterBtn");
    if (maMResetBtn) {
      maMResetBtn.addEventListener("click", () => {
        window.DuoSound.click();
        activeMathanMistakeCat = "all";
        maMistakeFilterChapter = "all";
        maMistakeFilterKp = "all";
        maMistakeFilterSize = "all";
        maMistakeFilterTime = "all";
        maMistakeSearchQuery = "";
        if (maMSearch) maMSearch.value = "";
        renderMistakes();
      });
    }

    const startMistakeBtn = document.getElementById("maStartMistakeQuizBtn");
    if (startMistakeBtn) {
      startMistakeBtn.addEventListener("click", () => {
        const sourceIds = maLastFilteredMistakeIds.length ? maLastFilteredMistakeIds : (state.mistakes || []);
        const qs = sourceIds
          .map(id => {
            const info = getQuestionById(id);
            return info ? { ...info.question, _diagLevelId: info.levelId } : null;
          })
          .filter(Boolean)
          .slice(0, 6);
        if (qs.length) {
          window.DuoSound.click();
          startLesson(null, qs, { id: "错题特训", title: "薄弱知识点强化" });
        }
      });
    }

    // 笔记弹窗
    const noteModalEl = document.getElementById("maNoteModal");
    const noteTa = document.getElementById("maNoteModalTextarea");
    if (noteModalEl && noteTa) {
      const closeBtn = document.getElementById("maNoteModalCloseBtn");
      if (closeBtn) closeBtn.addEventListener("click", closeNoteModal);
      noteModalEl.addEventListener("click", e => {
        if (e.target === noteModalEl) closeNoteModal();
      });
      const saveBtn = document.getElementById("maNoteModalSaveBtn");
      if (saveBtn) {
        saveBtn.addEventListener("click", () => {
          window.DuoSound.click();
          commitNoteModal(true);
          closeNoteModal();
        });
      }
      const delBtn = document.getElementById("maNoteModalDeleteBtn");
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          window.DuoSound.click();
          deleteNoteFromModal();
        });
      }
      noteTa.addEventListener("input", () => {
        if (!noteModalCtx) return;
        noteModalDirty = true;
        const statusEl = document.getElementById("maNoteModalStatus");
        if (statusEl) {
          statusEl.textContent = "正在输入…（停顿后自动保存）";
          statusEl.classList.remove("saved");
        }
        if (noteModalTimer) clearTimeout(noteModalTimer);
        noteModalTimer = setTimeout(() => {
          noteModalTimer = null;
          if (!noteModalCtx || !noteModalDirty) return;
          commitNoteModal(false);
        }, 600);
      });
    }

    // 键盘快捷键（仅数分界面生效，与线代键盘监听互不干扰）
    document.addEventListener("keydown", e => {
      if (currentSubject !== "mathan") return;

      if (e.key === "Escape") {
        if (window.LinalgPetUI && window.LinalgPetUI.hasOpenModal()) {
          window.LinalgPetUI.closePetHouse();
          return;
        }
        if (MEM_UI && MEM_UI.hasOpenModal()) {
          MEM_UI.closeAllModals();
          return;
        }
        const noteModalEl = document.getElementById("maNoteModal");
        if (noteModalEl && !noteModalEl.classList.contains("hidden")) {
          closeNoteModal();
          return;
        }
        let closedAny = false;
        ["maOnboardingModal", "maLevelPreviewModal", "maGuidebookModal", "maCelebrationModal"].forEach(id => {
          const el = document.getElementById(id);
          if (el && !el.classList.contains("hidden")) {
            el.classList.add("hidden");
            closedAny = true;
          }
        });
        if (closedAny) return;
        const overlay = document.getElementById("maLessonOverlay");
        if (overlay && !overlay.classList.contains("hidden")) {
          overlay.classList.add("hidden");
          session = null;
          renderMathanAll();
        }
        return;
      }

      if (MEM_UI && MEM_UI.hasOpenModal()) return;

      const noteModalEl = document.getElementById("maNoteModal");
      if (noteModalEl && !noteModalEl.classList.contains("hidden")) return;

      const overlay = document.getElementById("maLessonOverlay");
      if (!session || !overlay || overlay.classList.contains("hidden")) return;
      const q = session.queue[0];
      if (!q) return;

      const tag = (document.activeElement && document.activeElement.tagName) || "";
      const isTyping = tag === "INPUT" || tag === "TEXTAREA";
      const key = e.key.toLowerCase();

      if (!isTyping) {
        if (key === "h") {
          e.preventDefault();
          const hb = document.getElementById("maQHintBtn");
          if (hb) hb.click();
          return;
        }
        if (key === "s") {
          e.preventDefault();
          const sb = document.getElementById("maLessonStarBtn");
          if (sb) sb.click();
          return;
        }
        if (session.phase === "answering" && q.type === "choice") {
          const mapIdx = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
          if (key in mapIdx) {
            const cards = document.querySelectorAll("#maQInteractive .option-card");
            if (cards[mapIdx[key]]) cards[mapIdx[key]].click();
          }
        } else if (session.phase === "answering" && q.type === "truefalse") {
          const cards = document.querySelectorAll("#maQInteractive .option-card");
          if (key === "1" || key === "t") {
            if (cards[0]) cards[0].click();
          } else if (key === "2" || key === "f") {
            if (cards[1]) cards[1].click();
          }
        }
      }

      if (e.key === "Enter") {
        const activeTag = (document.activeElement && document.activeElement.tagName) || "";
        if (activeTag === "TEXTAREA") return;
        const btn = document.getElementById("maLessonActionBtn");
        if (btn && !btn.disabled) btn.click();
      }
    });
  }

  // ==================== 启动 ====================
  const brandMascotEl = document.getElementById("maBrandMascot");
  if (brandMascotEl) brandMascotEl.innerHTML = renderMascot("happy");

  // 向多学科 AI 记忆控制器注册「分析之下（mathan）」宿主
  if (MEM_UI) {
    MEM_UI.registerHost("mathan", {
      getState: () => state,
      saveState,
      showToast,
      openLevelPreview,
      openExamBrief: id => window.LinalgApp && window.LinalgApp.openSubjectExamBrief(id, MA_EXAM_HOST),
      switchView: switchMathanView,
      resolveQuestionContextById,
      openLessonTutor: openCurrentLessonTutor,
      onMemoryChanged: () => {
        syncLessonNoteBtn();
        const mView = document.getElementById("ma-view-mistakes");
        if (mView && mView.classList.contains("active")) renderMistakes();
        const bView = document.getElementById("ma-view-bank");
        if (bView && bView.classList.contains("active")) renderBank();
      }
    });
  }

  syncDiscoveredFromCompletedLevels();
  initMathanBankFilters();
  bindMathanEvents();
  applySavedSubject();
  renderMathanAll();
  if (window.LinalgPetUI) window.LinalgPetUI.syncAllMascots();
  if (currentSubject === "mathan" && !state.onboarded) openMathanOnboarding();

  window.MathanApp = {
    closeTransient: closeMathanTransient
  };
})();
