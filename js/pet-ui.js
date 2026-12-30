// 矩阵之下 / 分析之下 · 大肥鱼轻养成 UI 控制器（侧栏精简互动 + 宠物小屋 + AI 定制装饰 + 三视图复用校准）
window.LinalgPetUI = (function () {
  let activeTab = "interact"; // "interact" | "wardrobe" | "avatar"
  let activeSlot = "head";    // "head" | "face" | "neck" | "aura"
  let previewView = "front";  // "front" | "side" | "back"
  let aiGenerating = false;
  let initialized = false;

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(el._petToastTimer);
    el._petToastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
  }

  function copyText(text, okMsg) {
    const done = () => {
      if (window.DuoSound) window.DuoSound.click();
      showToast(okMsg || "📋 已复制到剪贴板！");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      done();
    } catch {
      showToast("复制失败，请手动复制");
    }
  }

  function spawnFloatParticle(anchorEl, text) {
    if (!anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const span = document.createElement("span");
    span.className = "pet-float-particle";
    span.textContent = text;
    span.style.left = `${rect.left + rect.width / 2}px`;
    span.style.top = `${rect.top + 8}px`;
    document.body.appendChild(span);
    setTimeout(() => span.remove(), 900);
  }

  // ==================== 1. 同步页面内所有大肥鱼立绘与双学科侧栏状态条 ====================
  function syncAllMascots(moodOverride = null) {
    const PET = window.LinalgPet;
    if (!PET) return;
    const mood = moodOverride || "happy";
    ["brandMascot", "maBrandMascot", "guideAvatar", "maGuideAvatar"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = PET.renderMascot(mood, { view: "front" });
    });
    // 答题页大肥鱼同步穿戴
    ["lessonMascot", "maLessonMascot"].forEach(id => {
      const el = document.getElementById(id);
      if (el && el.innerHTML) el.innerHTML = PET.renderMascot("happy", { view: "front" });
    });
    renderSidebarMiniBars();
    const modal = document.getElementById("petHouseModal");
    if (modal && !modal.classList.contains("hidden")) {
      renderPetStage(moodOverride || "happy");
    }
  }

  function renderSidebarMiniBars() {
    const PET = window.LinalgPet;
    if (!PET) return;
    const st = PET.getState();
    const lv = PET.getLevelInfo();

    ["linalgPetMiniBar", "mathanPetMiniBar"].forEach(id => {
      const box = document.getElementById(id);
      if (!box) return;
      box.innerHTML = `
        <div class="pet-mini-top">
          <span class="pet-mini-rank">Lv.${lv.lv} ${esc(lv.title)}</span>
          <span class="pet-mini-know">📚 学识 ${lv.knowledge}${lv.nextKnow ? ` / ${lv.nextKnow}` : ""}</span>
        </div>
        <div class="pet-mini-bar"><div class="pet-mini-bar-fill" style="width:${lv.progressPct}%"></div></div>
        <div class="pet-mini-stats">
          <span>🍗 饱食 ${st.hunger}%</span>
          <span>💖 心情 ${st.mood}%</span>
        </div>
        <div class="pet-mini-actions">
          <button type="button" class="pet-mini-btn" data-pet-quick="pat">👋 摸头</button>
          <button type="button" class="pet-mini-btn" data-pet-quick="feed">🐟 领零食</button>
          <button type="button" class="pet-mini-btn is-primary" data-pet-quick="house">🏠 小屋</button>
        </div>
      `;

      box.querySelectorAll("[data-pet-quick]").forEach(btn => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.petQuick;
          if (act === "pat") handleQuickPat(btn);
          else if (act === "feed") handleQuickFeed(btn);
          else if (act === "house") {
            if (window.DuoSound) window.DuoSound.click();
            openPetHouse("interact");
          }
        });
      });
    });
  }

  function handleQuickPat(triggerEl) {
    const PET = window.LinalgPet;
    if (!PET) return;
    if (window.DuoSound) window.DuoSound.click();
    const res = PET.patPet();
    spawnFloatParticle(triggerEl, res.moodGain ? `+${res.moodGain} 💖` : "💖");
    syncAllMascots("pat");
    const isMathan = document.body.dataset.subject === "mathan";
    const speechEl = document.getElementById(isMathan ? "maGuideSpeech" : "guideSpeech");
    if (speechEl) speechEl.textContent = res.line;
    setTimeout(() => syncAllMascots("happy"), 650);
  }

  function handleQuickFeed(triggerEl) {
    const PET = window.LinalgPet;
    if (!PET) return;
    if (window.DuoSound) window.DuoSound.correct();
    const foods = PET.FREE_FOODS;
    const pick = foods[Math.floor(Math.random() * foods.length)];
    const res = PET.feedFreeFood(pick.id);
    spawnFloatParticle(triggerEl, `${pick.icon} +${pick.hunger}`);
    syncAllMascots("celebrate");
    const isMathan = document.body.dataset.subject === "mathan";
    const speechEl = document.getElementById(isMathan ? "maGuideSpeech" : "guideSpeech");
    if (speechEl) speechEl.textContent = res.food.react;
    showToast(`${pick.icon} 免费领取并投喂了「${pick.name}」！饱食 ${res.hunger}% · 心情 ${res.mood}%`);
    setTimeout(() => syncAllMascots("happy"), 900);
  }

  function notifyKnowledgeGain(res) {
    if (!res || !res.added) return;
    syncAllMascots(res.leveledUp ? "celebrate" : "happy");
    if (res.leveledUp) {
      const unlockNames = (res.newlyUnlocked || []).map(o => `${o.icon}${o.name}`).join("、");
      showToast(
        `🎉 大肥鱼学识 +${res.added}，升至 Lv.${res.after.lv}「${res.after.title}」！` +
        (unlockNames ? ` 解锁新装扮：${unlockNames}` : "")
      );
    }
  }

  // ==================== 2. 🏠 宠物小屋弹窗 ====================
  function openPetHouse(tab = "interact") {
    const modal = document.getElementById("petHouseModal");
    if (!modal || !window.LinalgPet) return;
    window.LinalgPet.applyGentleDecay();
    activeTab = tab || "interact";
    renderPetHouse();
    modal.classList.remove("hidden");
  }

  function closePetHouse() {
    const modal = document.getElementById("petHouseModal");
    if (modal) modal.classList.add("hidden");
  }

  function renderPetStage(mood = "happy") {
    const PET = window.LinalgPet;
    if (!PET) return;
    const st = PET.getState();
    const lv = PET.getLevelInfo();
    const avName = (st.customAvatar && st.customAvatar.name) || st.name || "大肥鱼";

    const stageAvatar = document.getElementById("petStageAvatar");
    if (stageAvatar) {
      stageAvatar.innerHTML = PET.renderMascot(mood, { view: previewView });
    }
    const nameEl = document.getElementById("petStageName");
    if (nameEl) nameEl.textContent = `${avName} · Lv.${lv.lv} ${lv.title}`;

    const knowEl = document.getElementById("petStageKnowText");
    if (knowEl) {
      knowEl.textContent = lv.nextKnow
        ? `📚 学识 ${lv.knowledge} / ${lv.nextKnow}（下一头衔：${lv.nextTitle}）`
        : `📚 学识 ${lv.knowledge}（已达最高学术头衔！）`;
    }
    const fillEl = document.getElementById("petStageKnowFill");
    if (fillEl) fillEl.style.width = `${lv.progressPct}%`;

    const pillsEl = document.getElementById("petStageStatPills");
    if (pillsEl) {
      pillsEl.innerHTML = `
        <span class="pill">🍗 饱食 ${st.hunger}%</span>
        <span class="pill green">💖 心情 ${st.mood}%</span>
        <span class="pill blue">📚 学识 ${lv.knowledge}</span>
      `;
    }

    document.querySelectorAll("#petViewSwitch .pet-view-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.petView === previewView);
    });
  }

  function renderPetHouse() {
    renderPetStage("happy");
    document.querySelectorAll("#petHouseTabs .exam-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.petTab === activeTab);
    });
    const body = document.getElementById("petHouseBody");
    if (!body) return;

    if (activeTab === "interact") renderInteractTab(body);
    else if (activeTab === "wardrobe") renderWardrobeTab(body);
    else if (activeTab === "avatar") renderAvatarTab(body);
  }

  // ---- Tab 1：互动与免费零食 ----
  function renderInteractTab(body) {
    const PET = window.LinalgPet;
    const st = PET.getState();

    const foodsHtml = PET.FREE_FOODS.map(f => `
      <div class="pet-food-card">
        <div class="pet-food-top">
          <span class="pet-food-ico">${f.icon}</span>
          <div>
            <div class="pet-food-name">${esc(f.name)}</div>
            <div class="pet-food-meta">饱食 +${f.hunger} · 心情 +${f.mood}</div>
          </div>
        </div>
        <div class="pet-food-desc">${esc(f.desc)}</div>
        <button type="button" class="btn-duo btn-outline btn-xs btn-block" data-feed-food="${esc(f.id)}">🎁 免费领取并投喂</button>
      </div>
    `).join("");

    const logsHtml = (st.recentLogs || []).slice(0, 5).map(l => {
      const d = new Date(l.ts);
      const p = n => String(n).padStart(2, "0");
      return `<div class="pet-log-row"><span>${esc(l.text)}</span><span class="pet-log-time">${p(d.getHours())}:${p(d.getMinutes())}</span></div>`;
    }).join("") || `<div class="pet-log-empty">去刷一关天梯或做套整卷，大肥鱼的学识成长就会记录在这里～</div>`;

    body.innerHTML = `
      <div class="pet-sec-head">
        <strong>🍽️ 免费零食柜（随时直接领取）</strong>
        <span class="pet-sec-sub">饱食度随时间缓慢微降，最低停在 25% 绝不饿死</span>
      </div>
      <div class="pet-food-grid">${foodsHtml}</div>

      <div class="pet-know-guide">
        <div class="pet-sec-head" style="margin-bottom:6px;">
          <strong>📚 如何提升大肥鱼的学识值？</strong>
          <span class="pet-sec-sub">学识升级自动免费解锁高阶装扮</span>
        </div>
        <div class="pet-know-rules">
          <span>🗺️ 通关天梯关卡 <strong>+40~60</strong></span>
          <span>📝 完成大邮整卷 <strong>+90~150</strong></span>
          <span>✨ 点亮新细分考点 <strong>+15</strong></span>
          <span>🎯 消除错题 / 提炼 AI 记忆 <strong>+20~25</strong></span>
        </div>
      </div>

      <div class="pet-logs-box">
        <div class="pet-sec-head" style="margin-bottom:4px;"><strong>📔 最近成长记录</strong></div>
        ${logsHtml}
      </div>
    `;

    body.querySelectorAll("[data-feed-food]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.correct();
        const res = PET.feedFreeFood(btn.dataset.feedFood);
        spawnFloatParticle(document.getElementById("petStageAvatar"), `${res.food.icon} +${res.food.hunger}`);
        syncAllMascots("celebrate");
        const bubble = document.getElementById("petStageBubble");
        if (bubble) bubble.textContent = res.food.react;
        renderInteractTab(body);
        setTimeout(() => syncAllMascots("happy"), 850);
      });
    });
  }

  // ---- Tab 2：服装衣橱 + AI 定制 SVG 装饰 ----
  function renderWardrobeTab(body) {
    const PET = window.LinalgPet;
    const st = PET.getState();
    const lv = PET.getLevelInfo();
    const all = PET.getAllOutfits().filter(o => o.slot === activeSlot);
    const equippedId = (st.equipped && st.equipped[activeSlot]) || "";
    const hasAiKey = !!(window.LinalgAITutor && window.LinalgAITutor.isConfigured());

    const slotTabsHtml = PET.SLOTS.map(s => {
      const hasEq = !!(st.equipped && st.equipped[s.id]);
      return `<button type="button" class="exam-tab ${activeSlot === s.id ? "active" : ""}" data-pet-slot="${s.id}">${s.icon} ${s.label}${hasEq ? " · ✓" : ""}</button>`;
    }).join("");

    const cardsHtml = all.map(o => {
      const unlocked = PET.isOutfitUnlocked(o);
      const isEq = equippedId === o.id;
      const isCustom = o.origin === "ai" || o.origin === "custom";
      return `
        <div class="pet-outfit-card ${isEq ? "is-equipped" : ""} ${unlocked ? "" : "is-locked"}">
          <div class="pet-outfit-thumb">${o.svgFront}</div>
          <div class="pet-outfit-name">${esc(o.name)}</div>
          <div class="pet-outfit-meta">${isCustom ? "✨ 自定义" : (unlocked ? (isEq ? "穿戴中" : "已解锁") : `Lv.${o.unlockLv} 解锁`)}</div>
          <div class="pet-outfit-btns">
            <button type="button" class="btn-duo ${isEq ? "btn-blue" : "btn-outline"} btn-xs" data-equip-id="${esc(o.id)}" ${unlocked ? "" : "disabled"}>
              ${isEq ? "卸下" : (unlocked ? "穿戴" : "待解锁")}
            </button>
            ${isCustom ? `<button type="button" class="btn-duo btn-ghost btn-xs" data-del-outfit="${esc(o.id)}" title="删除此自定义装饰">🗑</button>` : ""}
          </div>
        </div>
      `;
    }).join("");

    body.innerHTML = `
      <div class="pet-wardrobe-head">
        <div class="exam-filter-tabs" style="margin:0;">${slotTabsHtml}</div>
        ${equippedId ? `<button type="button" class="btn-duo btn-ghost btn-xs" id="petUnequipSlotBtn">卸下当前部位</button>` : ""}
      </div>

      <div class="pet-outfit-grid">${cardsHtml}</div>

      <div class="pet-ai-studio">
        <div class="pet-sec-head" style="margin-bottom:6px;">
          <strong>✨ AI 定制当前部位装饰（所有三视图通用复用）</strong>
          <span class="pet-sec-sub">当前部位：${PET.SLOTS.find(s => s.id === activeSlot).label} · 当前学识 Lv.${lv.lv}</span>
        </div>
        <div class="pet-ai-row">
          <input type="text" id="petAiDescInput" class="duo-input-sm" placeholder="输入想要的装饰，例如：一顶天蓝色贝雷帽 / 金色星星发卡 / 发光的 Σ 胸针…" />
          <button type="button" class="btn-duo btn-blue btn-sm" id="petAiGenBtn" ${aiGenerating ? "disabled" : ""}>
            ${aiGenerating ? "⏳ 生成中…" : (hasAiKey ? "✨ AI 生成并试穿" : "⚙️ 配置 Key 生成")}
          </button>
        </div>
        <details class="pet-svg-manual">
          <summary>📋 无 Key 备选：复制提示词给外部 AI，或直接粘贴 SVG 导入</summary>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">
            <input type="text" id="petManualName" class="duo-input-sm" style="flex:1 1 140px;" placeholder="装饰名称（如：蓝色贝雷帽）" />
            <button type="button" class="btn-duo btn-outline btn-xs" id="petCopyPromptBtn">📋 复制给外部 AI 的提示词</button>
          </div>
          <textarea id="petManualSvg" class="duo-textarea-sm" rows="3" placeholder="把外部 AI 生成的 <svg viewBox='0 0 100 100'>...</svg> 粘贴到这里…"></textarea>
          <div style="display:flex;justify-content:flex-end;margin-top:6px;">
            <button type="button" class="btn-duo btn-green btn-xs" id="petImportSvgBtn">✓ 导入并试穿</button>
          </div>
        </details>
      </div>
    `;

    body.querySelectorAll("[data-pet-slot]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        activeSlot = btn.dataset.petSlot;
        renderWardrobeTab(body);
      });
    });

    const unBtn = body.querySelector("#petUnequipSlotBtn");
    if (unBtn) {
      unBtn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        PET.equipOutfit(activeSlot, "");
        syncAllMascots("happy");
        renderWardrobeTab(body);
      });
    }

    body.querySelectorAll("[data-equip-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        PET.equipOutfit(activeSlot, btn.dataset.equipId);
        syncAllMascots("celebrate");
        renderWardrobeTab(body);
        setTimeout(() => syncAllMascots("happy"), 700);
      });
    });

    body.querySelectorAll("[data-del-outfit]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        PET.deleteCustomOutfit(btn.dataset.delOutfit);
        syncAllMascots("happy");
        renderWardrobeTab(body);
        showToast("🗑 已删除该自定义装饰");
      });
    });

    const aiBtn = body.querySelector("#petAiGenBtn");
    if (aiBtn) {
      aiBtn.addEventListener("click", async () => {
        const desc = (body.querySelector("#petAiDescInput").value || "").trim();
        if (!hasAiKey) {
          if (window.LinalgMemoryUI && window.LinalgMemoryUI.openAiConfigModal) {
            window.LinalgMemoryUI.openAiConfigModal();
          } else {
            showToast("请先配置你的 AI Key，或展开下方「无 Key 备选」手动粘贴 SVG");
          }
          return;
        }
        if (!desc) {
          showToast("先写一句你想要的装饰描述吧（如：一顶蓝色贝雷帽）");
          return;
        }
        aiGenerating = true;
        renderWardrobeTab(body);
        try {
          const item = await PET.generateOutfitWithAI(activeSlot, desc);
          aiGenerating = false;
          if (window.DuoSound) window.DuoSound.fanfare();
          syncAllMascots("celebrate");
          renderWardrobeTab(body);
          showToast(`✨ 已生成并穿戴「${item.icon} ${item.name}」！所有三视图均可复用`);
        } catch (err) {
          aiGenerating = false;
          renderWardrobeTab(body);
          showToast(`❌ 生成失败：${err.message || err}`);
        }
      });
    }

    const copyPromptBtn = body.querySelector("#petCopyPromptBtn");
    if (copyPromptBtn) {
      copyPromptBtn.addEventListener("click", () => {
        const desc = (body.querySelector("#petAiDescInput").value || body.querySelector("#petManualName").value || "一顶可爱的蓝色学士贝雷帽").trim();
        copyText(PET.buildAiOutfitPrompt(activeSlot, desc), "📋 已复制定制装饰提示词！发给任意 AI 后把 SVG 贴回下方即可 ✨");
      });
    }

    const impBtn = body.querySelector("#petImportSvgBtn");
    if (impBtn) {
      impBtn.addEventListener("click", () => {
        const name = (body.querySelector("#petManualName").value || "自定义装饰").trim();
        const svg = (body.querySelector("#petManualSvg").value || "").trim();
        try {
          const item = PET.addCustomOutfit({ slot: activeSlot, name, icon: "✨", svgFront: svg, origin: "custom" });
          if (window.DuoSound) window.DuoSound.correct();
          syncAllMascots("celebrate");
          renderWardrobeTab(body);
          showToast(`✨ 已导入并试穿「${item.name}」！`);
        } catch (err) {
          showToast(`❌ ${err.message || "SVG 导入失败"}`);
        }
      });
    }
  }

  // ---- Tab 3：导入自定义角色三视图 & 装饰锚点微调 ----
  function renderAvatarTab(body) {
    const PET = window.LinalgPet;
    const st = PET.getState();
    const av = st.customAvatar;
    const anchors = PET.getActiveAnchors();
    const curViewAnc = anchors[previewView] || PET.DEFAULT_ANCHORS[previewView];
    const viewName = previewView === "side" ? "侧面" : (previewView === "back" ? "背面" : "正面");

    const sliderRow = (slot, label) => {
      const a = curViewAnc && curViewAnc[slot];
      if (!a) {
        return `<div class="pet-anchor-row"><span class="pet-anchor-label">${label}</span><span class="pet-sec-sub">背面视图自动隐藏，防止穿帮</span></div>`;
      }
      return `
        <div class="pet-anchor-row">
          <span class="pet-anchor-label">${label}</span>
          <label class="pet-slider-item">上下 <input type="range" min="0" max="90" value="${a.y}" data-anc-slot="${slot}" data-anc-prop="y" /> <span>${a.y}%</span></label>
          <label class="pet-slider-item">左右 <input type="range" min="15" max="85" value="${a.x}" data-anc-slot="${slot}" data-anc-prop="x" /> <span>${a.x}%</span></label>
          <label class="pet-slider-item">大小 <input type="range" min="50" max="150" value="${Math.round((a.scale || 1) * 100)}" data-anc-slot="${slot}" data-anc-prop="scale" /> <span>${Math.round((a.scale || 1) * 100)}%</span></label>
        </div>
      `;
    };

    body.innerHTML = `
      <div class="pet-avatar-intro">
        默认沿用 <strong>「大肥鱼」</strong>；如果你导入任意新角色的三视图（透明底 PNG/WebP 效果最佳），<strong>所有已解锁和 AI 定制的装饰都会通过下方锚点自动复用</strong>！
      </div>

      <div class="pet-avatar-actions">
        <button type="button" class="btn-duo btn-blue btn-sm" id="petUploadSheetBtn">🖼️ 上传横向三视图（自动三等分）</button>
        <input type="file" id="petUploadSheetFile" accept="image/*" class="hidden" />
        <button type="button" class="btn-duo btn-outline btn-sm" id="petResetAvatarBtn" ${av ? "" : "disabled"}>↩ 恢复默认大肥鱼</button>
      </div>

      <div class="pet-3view-uploads">
        ${[
          { key: "front", label: "正面 Front" },
          { key: "side",  label: "侧面 Side"  },
          { key: "back",  label: "背面 Back"  }
        ].map(v => `
          <div class="pet-view-upload-card">
            <div class="pet-view-upload-thumb">${PET.renderMascot("happy", { view: v.key, accessories: false })}</div>
            <div class="pet-view-upload-title">${v.label}</div>
            <button type="button" class="btn-duo btn-outline btn-xs" data-upload-view="${v.key}">更换单图</button>
            <input type="file" class="hidden" data-upload-view-input="${v.key}" accept="image/*" />
          </div>
        `).join("")}
      </div>

      <div class="pet-anchor-box">
        <div class="pet-sec-head" style="margin-bottom:6px;">
          <strong>🎯 装饰锚点微调（当前预览：${viewName}视图）</strong>
          <span class="pet-sec-sub">在上方切换正/侧/背视图，拖 3 秒对齐即可</span>
        </div>
        ${sliderRow("head", "🎩 头顶")}
        ${sliderRow("face", "👓 眼/脸")}
        ${sliderRow("neck", "🧣 胸前")}
      </div>
    `;

    // 横向三视图自动三等分
    const sheetBtn = body.querySelector("#petUploadSheetBtn");
    const sheetFile = body.querySelector("#petUploadSheetFile");
    if (sheetBtn && sheetFile) {
      sheetBtn.addEventListener("click", () => { sheetFile.value = ""; sheetFile.click(); });
      sheetFile.addEventListener("change", async e => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        try {
          const sliced = await PET.splitThreeViewSheet(f);
          PET.saveCustomAvatar({ name: f.name.replace(/\.[^.]+$/, "").slice(0, 10) || "自定义角色", ...sliced });
          if (window.DuoSound) window.DuoSound.correct();
          syncAllMascots("celebrate");
          renderAvatarTab(body);
          showToast("🎉 已自动三等分导入三视图！所有装饰已自动叠穿复用");
        } catch (err) {
          showToast(`❌ ${err.message || "三视图解析失败"}`);
        }
      });
    }

    // 单视图分别更换
    body.querySelectorAll("[data-upload-view]").forEach(btn => {
      const k = btn.dataset.uploadView;
      const inp = body.querySelector(`[data-upload-view-input="${k}"]`);
      if (!inp) return;
      btn.addEventListener("click", () => { inp.value = ""; inp.click(); });
      inp.addEventListener("change", async e => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        try {
          const dataUrl = await PET.compressImageFile(f);
          PET.saveCustomAvatar({ [k]: dataUrl });
          previewView = k;
          if (window.DuoSound) window.DuoSound.correct();
          syncAllMascots("happy");
          renderPetHouse();
          showToast(`✓ 已更新${k === "front" ? "正面" : k === "side" ? "侧面" : "背面"}视图！`);
        } catch (err) {
          showToast(`❌ ${err.message || "图片上传失败"}`);
        }
      });
    });

    // 恢复默认大肥鱼
    const resetBtn = body.querySelector("#petResetAvatarBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (window.DuoSound) window.DuoSound.click();
        PET.resetToDefaultAvatar();
        syncAllMascots("happy");
        renderPetHouse();
        showToast("↩ 已恢复默认「大肥鱼」外观与锚点");
      });
    }

    // 实时锚点微调滑条
    body.querySelectorAll("[data-anc-slot]").forEach(inp => {
      inp.addEventListener("input", () => {
        const slot = inp.dataset.ancSlot;
        const prop = inp.dataset.ancProp;
        const raw = Number(inp.value);
        const val = prop === "scale" ? raw / 100 : raw;
        PET.updateAnchor(previewView, slot, { [prop]: val });
        const labelSpan = inp.nextElementSibling;
        if (labelSpan) labelSpan.textContent = `${raw}%`;
        syncAllMascots("happy");
      });
    });
  }

  // ==================== 3. 初始化与事件绑定 ====================
  function init() {
    if (initialized || !window.LinalgPet) return;
    initialized = true;

    // 侧栏头像直接点击即可摸头
    ["guideAvatar", "maGuideAvatar"].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.style.cursor = "pointer";
        el.title = "点我摸摸大肥鱼～";
        el.addEventListener("click", () => handleQuickPat(el));
      }
    });

    // 手机顶栏快捷宠物入口
    ["linalgMobPetBtn", "mathanMobPetBtn"].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          openPetHouse("interact");
        });
      }
    });

    const modal = document.getElementById("petHouseModal");
    if (modal) {
      const closeBtn = document.getElementById("petHouseCloseBtn");
      if (closeBtn) closeBtn.addEventListener("click", closePetHouse);
      modal.addEventListener("click", e => { if (e.target === modal) closePetHouse(); });

      document.querySelectorAll("#petHouseTabs .exam-tab").forEach(btn => {
        btn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          activeTab = btn.dataset.petTab;
          renderPetHouse();
        });
      });

      document.querySelectorAll("#petViewSwitch .pet-view-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          if (window.DuoSound) window.DuoSound.click();
          previewView = btn.dataset.petView;
          renderPetHouse();
        });
      });

      const stagePatBtn = document.getElementById("petStagePatBtn");
      const stageAvatar = document.getElementById("petStageAvatar");
      const doStagePat = () => {
        if (window.DuoSound) window.DuoSound.click();
        const res = window.LinalgPet.patPet();
        spawnFloatParticle(stageAvatar, res.moodGain ? `+${res.moodGain} 💖` : "💖");
        const bubble = document.getElementById("petStageBubble");
        if (bubble) bubble.textContent = res.line;
        syncAllMascots("pat");
        setTimeout(() => syncAllMascots("happy"), 650);
      };
      if (stagePatBtn) stagePatBtn.addEventListener("click", doStagePat);
      if (stageAvatar) stageAvatar.addEventListener("click", doStagePat);
    }

    syncAllMascots("happy");
  }

  function hasOpenModal() {
    const m = document.getElementById("petHouseModal");
    return !!(m && !m.classList.contains("hidden"));
  }

  return {
    init,
    openPetHouse,
    closePetHouse,
    hasOpenModal,
    syncAllMascots,
    notifyKnowledgeGain
  };
})();
