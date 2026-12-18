// Game Engine for 《轉學攻略竟然!!!???》

const SAVE_STORAGE_KEY = "transfer_love_game_saves_v1";
const GALLERY_STORAGE_KEY = "transfer_love_unlocked_endings_v1";
const VOLUME_STORAGE_KEY = "transfer_love_volume_v1";

const state = {
  playerName: "阿明",
  nodeId: "act1_start",
  lineIndex: 0,
  affection: {
    崴崴: 0,
    孟孟: 0,
    瑋瑋: 0,
    哲哲: 0
  },
  tags: [],
  beRisk: 0,
  basketballWon: false,
  historyLog: [],
  autoPlay: false,
  fastForward: false,
  bgmMuted: false,
  bgmVolume: 0.55,
  currentBgm: null
};

// DOM References
const screens = {
  title: document.getElementById("title-screen"),
  game: document.getElementById("game-screen"),
  minigame: document.getElementById("minigame-screen"),
  ending: document.getElementById("ending-screen")
};

const bgmPlayer = document.getElementById("bgm-player");
const titleTopBarEl = document.getElementById("title-top-bar");
const toastEl = document.getElementById("toast");
const playerNameInput = document.getElementById("player-name-input");
const sceneBgEl = document.getElementById("scene-bg");
const hudSceneTitleEl = document.getElementById("hud-scene-title");
const charStageEl = document.getElementById("character-stage");
const dialogueBoxEl = document.getElementById("dialogue-box");
const speakerBadgeEl = document.getElementById("speaker-badge");
const dialogueTextEl = document.getElementById("dialogue-text");
const dialogueNextHintEl = document.getElementById("dialogue-next-hint");
const choiceOverlayEl = document.getElementById("choice-overlay");
const choicePromptEl = document.getElementById("choice-prompt-text");
const choiceListEl = document.getElementById("choice-list");

// Mini-game DOM
const minigameArenaEl = document.getElementById("minigame-arena");
const movingBasketballEl = document.getElementById("moving-basketball");
const minigameHitsEl = document.getElementById("minigame-hits");
const minigameChancesEl = document.getElementById("minigame-chances");
const minigameFeedbackEl = document.getElementById("minigame-feedback");

// Ending DOM
const endingBadgeEl = document.getElementById("ending-type-badge");
const endingTitleEl = document.getElementById("ending-title");
const endingCharsEl = document.getElementById("ending-characters");

// Modals DOM
const saveModalEl = document.getElementById("save-modal");
const saveSlotsListEl = document.getElementById("save-slots-list");
const galleryModalEl = document.getElementById("gallery-modal");
const galleryGridEl = document.getElementById("gallery-grid");
const galleryProgressEl = document.getElementById("gallery-progress-text");
const affectionModalEl = document.getElementById("affection-modal");
const affectionListEl = document.getElementById("affection-list");
const affectionTotalEl = document.getElementById("affection-total");
const historyModalEl = document.getElementById("history-modal");
const historyListEl = document.getElementById("history-list");
const btnAutoPlay = document.getElementById("btn-autoplay-toggle");
const btnFastForward = document.getElementById("btn-fastforward-toggle");
const btnFullscreenTitle = document.getElementById("btn-fullscreen-title");
const btnFullscreenGame = document.getElementById("btn-fullscreen-game");

let playbackTimer = null;

// Volume Controls
const volumeSliders = [
  document.getElementById("bgm-volume-title"),
  document.getElementById("bgm-volume"),
  document.getElementById("bgm-volume-mini")
];
const muteButtons = [
  document.getElementById("btn-bgm-toggle-title"),
  document.getElementById("btn-bgm-toggle"),
  document.getElementById("btn-bgm-toggle-mini")
];

let minigameState = {
  active: false,
  attemptsLeft: 5,
  hits: 0,
  hitsNeeded: 2,
  onWin: null,
  onLose: null
};

// ==================== IMAGE PRELOADER (ZERO LAG ON TRANSITIONS) ====================
const preloadedImages = [];
function preloadAssets() {
  const urls = new Set([
    "封面.png",
    "花園.jpg",
    "鋼琴教室.jpg",
    "籃球場.jpg",
    "舊圖書館後方・紫藤花架下.jpg",
    "校門.jpg",
    "籃球1.png"
  ]);
  Object.values(CHARACTERS).forEach((c) => {
    Object.values(c.images).forEach((src) => urls.add(src));
  });
  ENDING_CATALOG.forEach((e) => {
    e.photos.forEach((src) => urls.add(src));
  });
  urls.forEach((src) => {
    const img = new Image();
    img.src = src;
    preloadedImages.push(img);
  });
}

// ==================== SCREEN & AUDIO HELPERS ====================
function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[name].classList.add("active");
  if (titleTopBarEl) {
    titleTopBarEl.classList.toggle("hidden", name !== "title");
  }
  if (name !== "game") {
    stopAutoAndSkip();
  }
  if (name === "title") {
    stopBgm();
  }
}

function stopAutoAndSkip() {
  clearTimeout(playbackTimer);
  playbackTimer = null;
  state.autoPlay = false;
  state.fastForward = false;
  if (btnAutoPlay) btnAutoPlay.classList.remove("active");
  if (btnFastForward) btnFastForward.classList.remove("active");
}

function toggleAutoPlay() {
  const next = !state.autoPlay;
  stopAutoAndSkip();
  state.autoPlay = next;
  if (btnAutoPlay) btnAutoPlay.classList.toggle("active", next);
  if (next) scheduleNextPlayback();
}

function toggleFastForward() {
  const next = !state.fastForward;
  stopAutoAndSkip();
  state.fastForward = next;
  if (btnFastForward) btnFastForward.classList.toggle("active", next);
  if (next) scheduleNextPlayback();
}

function scheduleNextPlayback() {
  clearTimeout(playbackTimer);
  if (!screens.game.classList.contains("active")) return;
  if (!choiceOverlayEl.classList.contains("hidden")) {
    stopAutoAndSkip();
    return;
  }
  if (state.fastForward) {
    playbackTimer = setTimeout(() => {
      advanceDialogue();
    }, 140);
  } else if (state.autoPlay) {
    const textLen = (dialogueTextEl.textContent || "").length;
    const delay = Math.max(1800, Math.min(4500, textLen * 95));
    playbackTimer = setTimeout(() => {
      advanceDialogue();
    }, delay);
  }
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 1800);
}

function initVolume() {
  try {
    const saved = JSON.parse(localStorage.getItem(VOLUME_STORAGE_KEY));
    if (saved && typeof saved.volume === "number") {
      state.bgmVolume = Math.max(0, Math.min(1, saved.volume));
      state.bgmMuted = Boolean(saved.muted);
    }
  } catch {
    // ignore storage errors
  }
  syncVolumeUI();
}

function syncVolumeUI() {
  const pct = Math.round(state.bgmVolume * 100);
  bgmPlayer.volume = state.bgmVolume;
  bgmPlayer.muted = state.bgmMuted;

  volumeSliders.forEach((slider) => {
    if (slider) slider.value = String(pct);
  });
  muteButtons.forEach((btn) => {
    if (btn) btn.textContent = state.bgmMuted || state.bgmVolume === 0 ? "🔇" : "🔊";
  });

  try {
    localStorage.setItem(
      VOLUME_STORAGE_KEY,
      JSON.stringify({ volume: state.bgmVolume, muted: state.bgmMuted })
    );
  } catch {
    // ignore
  }
}

function setVolumePercent(pct) {
  state.bgmVolume = Math.max(0, Math.min(1, pct / 100));
  if (state.bgmVolume > 0 && state.bgmMuted) {
    state.bgmMuted = false;
  }
  syncVolumeUI();
}

function toggleFullscreen() {
  const doc = document;
  const docEl = doc.documentElement;
  const isFull = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);

  if (!isFull) {
    const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
    if (req) {
      Promise.resolve(req.call(docEl))
        .then(() => {
          if (screen.orientation && typeof screen.orientation.lock === "function") {
            screen.orientation.lock("landscape").catch(() => {});
          }
        })
        .catch(() => {});
    }
  } else {
    const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
    if (exit) {
      Promise.resolve(exit.call(doc)).catch(() => {});
    }
  }
}

function updateFullscreenButtons() {
  const isFull = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  const label = isFull ? "🗗 退出全螢幕" : "⛶ 全螢幕";
  if (btnFullscreenTitle) btnFullscreenTitle.textContent = label;
  if (btnFullscreenGame) btnFullscreenGame.textContent = label;
}

function toggleBgm() {
  state.bgmMuted = !state.bgmMuted;
  syncVolumeUI();
}

function stopBgm() {
  bgmPlayer.pause();
  bgmPlayer.currentTime = 0;
  bgmPlayer.removeAttribute("src");
  bgmPlayer.load();
  state.currentBgm = null;
}

function playBgm(src) {
  if (!src) return;
  if (state.currentBgm === src && !bgmPlayer.paused) return;
  state.currentBgm = src;
  bgmPlayer.src = src;
  bgmPlayer.muted = state.bgmMuted;
  bgmPlayer.volume = state.bgmVolume;
  const playPromise = bgmPlayer.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      // Autoplay may be blocked before user interaction
    });
  }
}

// ==================== TEXT & CHARACTER RENDERING (SMOOTH, NO STUTTER) ====================
function formatText(text) {
  return text.replace(/\{P\}/g, state.playerName);
}

function renderCharacters(node, activeLine) {
  let charsToShow = node.chars || [];
  if (activeLine && Array.isArray(activeLine.chars)) {
    charsToShow = activeLine.chars;
  }

  const desiredIds = charsToShow.map((c) => c.id);
  const existingNodes = Array.from(charStageEl.children);
  const existingIds = existingNodes.map((el) => el.dataset.charId);
  const sameCast =
    desiredIds.length === existingIds.length &&
    desiredIds.every((id, idx) => id === existingIds[idx]);

  if (!sameCast) {
    charStageEl.innerHTML = "";
  }

  charsToShow.forEach((c, idx) => {
    const charId = c.id;
    const charDef = CHARACTERS[charId];
    if (!charDef) return;

    // Default emotion is 預設; only switch when matching line expresses emotion
    let emotion = c.emotion || "預設";
    if (activeLine && activeLine.char === charId && activeLine.emotion) {
      emotion = activeLine.emotion;
    }

    const imgSrc = charDef.images[emotion] || charDef.images["預設"];
    const speakerName = activeLine && activeLine.speaker ? formatText(activeLine.speaker) : null;
    const isSpeaking = speakerName === charId;
    const isSomeoneElseSpeaking =
      speakerName && speakerName !== charId && speakerName !== state.playerName;
    const cls =
      "char-standee" + (isSpeaking ? " speaking" : isSomeoneElseSpeaking ? " dimmed" : "");

    if (sameCast) {
      const standee = existingNodes[idx];
      standee.className = cls;
      const imgEl = standee.querySelector("img");
      if (imgEl && imgEl.getAttribute("src") !== imgSrc) {
        imgEl.setAttribute("src", imgSrc);
      }
    } else {
      const standee = document.createElement("div");
      standee.className = cls;
      standee.dataset.charId = charId;
      standee.innerHTML = `
        <img class="char-cutout-img" src="${imgSrc}" alt="${charDef.name}" draggable="false" />
        <div class="standee-name-pill">${charDef.name}</div>
      `;
      charStageEl.appendChild(standee);
    }
  });
}

function renderCurrentNode() {
  const node = STORY_NODES[state.nodeId];
  if (!node) return;

  if (node.type === "minigame") {
    startMiniGame(node);
    return;
  }

  if (node.type === "branch") {
    const nextId = node.evaluate(state);
    state.nodeId = nextId;
    state.lineIndex = 0;
    renderCurrentNode();
    return;
  }

  showScreen("game");
  choiceOverlayEl.classList.add("hidden");

  if (node.sceneTitle) hudSceneTitleEl.textContent = node.sceneTitle;
  if (node.bg) sceneBgEl.className = "scene-bg " + node.bg;
  if (node.bgm) playBgm(node.bgm);

  const lines = node.lines || [];
  const currentLine = lines[state.lineIndex];

  if (!currentLine) {
    handleNodeEnd(node);
    return;
  }

  renderCharacters(node, currentLine);

  const formattedText = formatText(currentLine.text);
  const formattedSpeaker = currentLine.speaker ? formatText(currentLine.speaker) : null;

  if (formattedSpeaker) {
    speakerBadgeEl.textContent = formattedSpeaker;
    speakerBadgeEl.classList.remove("hidden");
  } else {
    speakerBadgeEl.classList.add("hidden");
  }

  dialogueTextEl.textContent = formattedText;
  dialogueNextHintEl.classList.remove("hidden");

  // Append to history log if not duplicate of the immediate last entry
  const lastEntry = state.historyLog[state.historyLog.length - 1];
  const entryKey = `${state.nodeId}:${state.lineIndex}`;
  if (!lastEntry || lastEntry.key !== entryKey) {
    state.historyLog.push({
      key: entryKey,
      speaker: formattedSpeaker,
      text: formattedText
    });
  }

  scheduleNextPlayback();
}

function advanceDialogue() {
  if (!choiceOverlayEl.classList.contains("hidden")) return;
  const node = STORY_NODES[state.nodeId];
  if (!node || !node.lines) return;

  if (state.lineIndex < node.lines.length - 1) {
    state.lineIndex += 1;
    renderCurrentNode();
  } else {
    handleNodeEnd(node);
  }
}

function handleNodeEnd(node) {
  if (node.ending) {
    showEnding(node.ending);
    return;
  }

  if (node.choice) {
    showChoices(node.choice);
    return;
  }

  if (node.next) {
    state.nodeId = node.next;
    state.lineIndex = 0;
    renderCurrentNode();
  }
}

// ==================== CHOICES & AUTO-SAVE ====================
function showChoices(choiceObj) {
  stopAutoAndSkip();
  dialogueNextHintEl.classList.add("hidden");
  choicePromptEl.textContent = formatText(choiceObj.prompt || "請做出你的選擇：");
  choiceListEl.innerHTML = "";

  const options = choiceObj.dynamicGenerator ? choiceObj.dynamicGenerator(state) : choiceObj.options;

  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = formatText(opt.label);
    btn.addEventListener("click", () => {
      saveToSlot("auto", true);
      applyChoiceEffects(opt.effects);
      state.nodeId = opt.next;
      state.lineIndex = 0;
      choiceOverlayEl.classList.add("hidden");
      renderCurrentNode();
    });
    choiceListEl.appendChild(btn);
  });

  choiceOverlayEl.classList.remove("hidden");
}

function applyChoiceEffects(effects) {
  if (!effects) return;
  if (effects.affection) {
    Object.entries(effects.affection).forEach(([charId, delta]) => {
      state.affection[charId] = (state.affection[charId] || 0) + delta;
    });
  }
  if (Array.isArray(effects.tags)) {
    effects.tags.forEach((t) => {
      if (!state.tags.includes(t)) state.tags.push(t);
    });
  }
  if (effects.beRisk) {
    state.beRisk += effects.beRisk;
  }
}

// ==================== BASKETBALL MINI-GAME (2 HITS WITHIN 5 ATTEMPTS) ====================
function startMiniGame(node) {
  showScreen("minigame");
  playBgm(node.bgm || BGM_TRACKS.basketball);

  minigameState = {
    active: true,
    attemptsLeft: 5,
    hits: 0,
    hitsNeeded: 2,
    onWin: node.onWin,
    onLose: node.onLose
  };

  minigameFeedbackEl.classList.add("hidden");
  updateChancesUI();
}

function updateChancesUI() {
  if (minigameHitsEl) {
    minigameHitsEl.textContent = `${minigameState.hits} / ${minigameState.hitsNeeded}`;
  }
  const icons = [];
  for (let i = 0; i < minigameState.attemptsLeft; i++) {
    icons.push("🏀");
  }
  minigameChancesEl.textContent = icons.length > 0 ? icons.join(" ") : "無";
}

function finishMiniGame(won) {
  minigameState.active = false;
  state.basketballWon = won;
  if (won) {
    state.affection["哲哲"] = (state.affection["哲哲"] || 0) + 10;
    minigameFeedbackEl.textContent = "🎉 成功搶到球權！";
    minigameFeedbackEl.style.color = "#ffd166";
  } else {
    minigameFeedbackEl.textContent = "💦 搶球失敗，被對手抄截了……";
    minigameFeedbackEl.style.color = "#ff6b9d";
  }
  minigameFeedbackEl.classList.remove("hidden");

  setTimeout(() => {
    state.nodeId = won ? minigameState.onWin : minigameState.onLose;
    state.lineIndex = 0;
    renderCurrentNode();
  }, 1150);
}

movingBasketballEl.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!minigameState.active) return;

  minigameState.hits += 1;
  minigameState.attemptsLeft -= 1;
  updateChancesUI();

  if (minigameState.hits >= minigameState.hitsNeeded) {
    finishMiniGame(true);
  } else if (minigameState.attemptsLeft <= 0) {
    finishMiniGame(false);
  } else {
    showToast(`🏀 打中第 ${minigameState.hits} 次！再打中 ${minigameState.hitsNeeded - minigameState.hits} 次就獲勝！`);
  }
});

minigameArenaEl.addEventListener("click", () => {
  if (!minigameState.active) return;

  minigameState.attemptsLeft -= 1;
  updateChancesUI();

  if (minigameState.attemptsLeft <= 0) {
    finishMiniGame(false);
  } else {
    showToast(`沒點中！還剩 ${minigameState.attemptsLeft} 次機會`);
  }
});

// ==================== ENDING SCREEN & GALLERY ====================
function getUnlockedEndings() {
  try {
    return JSON.parse(localStorage.getItem(GALLERY_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function unlockEnding(endingId) {
  if (!endingId) return;
  const unlocked = getUnlockedEndings();
  if (!unlocked.includes(endingId)) {
    unlocked.push(endingId);
    try {
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(unlocked));
    } catch {
      // ignore
    }
  }
}

function showEnding(ending) {
  unlockEnding(ending.id);
  showScreen("ending");
  endingBadgeEl.textContent = ending.badge;
  endingTitleEl.textContent = ending.title;
  endingCharsEl.innerHTML = "";

  // Requirement: 結局只需顯示角色照片及名稱
  ending.chars.forEach((c) => {
    const card = document.createElement("div");
    card.className = "ending-char-card";
    card.innerHTML = `
      <div class="ending-photo">
        <img src="${c.photo}" alt="${c.name}" />
      </div>
      <div class="ending-char-name">${c.name}</div>
    `;
    endingCharsEl.appendChild(card);
  });
}

function renderGallery() {
  const unlocked = getUnlockedEndings();
  galleryProgressEl.textContent = `已解鎖結局：${unlocked.length} / ${ENDING_CATALOG.length}`;
  galleryGridEl.innerHTML = "";

  ENDING_CATALOG.forEach((item) => {
    const isUnlocked = unlocked.includes(item.id);
    const card = document.createElement("div");
    card.className = "gallery-card" + (isUnlocked ? " unlocked" : "");

    const thumbClass = "gallery-thumb";
    const thumbContent = isUnlocked
      ? item.photos.map((src) => `<img src="${src}" alt="${item.title}" />`).join("")
      : `<span class="gallery-locked-icon">?</span>`;

    card.innerHTML = `
      <div class="${thumbClass}">${thumbContent}</div>
      <div class="gallery-badge">${item.badge}</div>
      <div class="gallery-name">${isUnlocked ? item.title : "尚未解鎖"}</div>
    `;
    galleryGridEl.appendChild(card);
  });
}

function openGalleryModal() {
  renderGallery();
  galleryModalEl.classList.remove("hidden");
}

function closeGalleryModal() {
  galleryModalEl.classList.add("hidden");
}

// ==================== AFFECTION LOOKUP MODAL ====================
function renderAffectionModal() {
  const charOrder = ["崴崴", "孟孟", "瑋瑋", "哲哲"];
  affectionListEl.innerHTML = "";

  charOrder.forEach((charId) => {
    const val = state.affection[charId] ?? 0;
    const pct = Math.max(0, Math.min(100, (val / 45) * 100));
    const avatar = CHARACTERS[charId]?.images["預設"] || "";

    const row = document.createElement("div");
    row.className = "affection-row";
    row.innerHTML = `
      <img class="affection-avatar" src="${avatar}" alt="${charId}" />
      <div class="affection-info">
        <div class="affection-name-row">
          <span>${charId}</span>
          <span>${val}</span>
        </div>
        <div class="affection-bar-bg">
          <div class="affection-bar-fill" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
    affectionListEl.appendChild(row);
  });

  affectionTotalEl.textContent = `總好感度：${getTotalAffection(state)}`;
}

function openAffectionModal() {
  stopAutoAndSkip();
  renderAffectionModal();
  affectionModalEl.classList.remove("hidden");
}

function closeAffectionModal() {
  affectionModalEl.classList.add("hidden");
}

// ==================== HISTORY MODAL ====================
function renderHistoryModal() {
  historyListEl.innerHTML = "";
  if (state.historyLog.length === 0) {
    historyListEl.innerHTML = `<div class="history-item"><div class="history-text">目前尚無對話紀錄。</div></div>`;
    return;
  }
  state.historyLog.forEach((item) => {
    const row = document.createElement("div");
    row.className = "history-item";
    row.innerHTML = `
      ${item.speaker ? `<div class="history-speaker">${item.speaker}</div>` : ""}
      <div class="history-text">${item.text}</div>
    `;
    historyListEl.appendChild(row);
  });
  historyListEl.scrollTop = historyListEl.scrollHeight;
}

function openHistoryModal() {
  stopAutoAndSkip();
  renderHistoryModal();
  historyModalEl.classList.remove("hidden");
}

function closeHistoryModal() {
  historyModalEl.classList.add("hidden");
}

// ==================== SAVE & LOAD SYSTEM ====================
function getAllSaves() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveToSlot(slotId, isAuto = false) {
  const saves = getAllSaves();
  const node = STORY_NODES[state.nodeId];
  saves[slotId] = {
    savedAt: new Date().toLocaleString("zh-TW"),
    sceneTitle: node ? node.sceneTitle : "遊戲進度",
    snapshot: {
      playerName: state.playerName,
      nodeId: state.nodeId,
      lineIndex: state.lineIndex,
      affection: { ...state.affection },
      tags: [...state.tags],
      beRisk: state.beRisk,
      basketballWon: state.basketballWon,
      historyLog: [...state.historyLog]
    }
  };
  localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(saves));
  showToast(isAuto ? "💾 已於選項處自動存檔" : "💾 存檔成功！");
  if (!saveModalEl.classList.contains("hidden")) {
    renderSaveSlots();
  }
}

function loadFromSlot(slotId) {
  const saves = getAllSaves();
  const record = saves[slotId];
  if (!record || !record.snapshot) return;

  const s = record.snapshot;
  state.playerName = s.playerName;
  state.nodeId = s.nodeId;
  state.lineIndex = s.lineIndex;
  state.affection = { ...s.affection };
  state.tags = [...s.tags];
  state.beRisk = s.beRisk;
  state.basketballWon = s.basketballWon;
  state.historyLog = Array.isArray(s.historyLog) ? [...s.historyLog] : [];

  closeSaveModal();
  renderCurrentNode();
  showToast("📂 已讀取存檔");
}

function renderSaveSlots() {
  const saves = getAllSaves();
  const slotDefs = [
    { id: "auto", label: "自動存檔（選項前）", canManualSave: false },
    { id: "slot1", label: "存檔欄位 1", canManualSave: true },
    { id: "slot2", label: "存檔欄位 2", canManualSave: true },
    { id: "slot3", label: "存檔欄位 3", canManualSave: true },
    { id: "slot4", label: "存檔欄位 4", canManualSave: true }
  ];

  saveSlotsListEl.innerHTML = "";
  const inGame = screens.game.classList.contains("active");

  slotDefs.forEach((slot) => {
    const data = saves[slot.id];
    const row = document.createElement("div");
    row.className = "save-slot-item";

    const infoHtml = data
      ? `<div class="save-slot-title">${slot.label} — ${data.snapshot.playerName}</div>
         <div class="save-slot-meta">${data.sceneTitle}｜${data.savedAt}</div>`
      : `<div class="save-slot-title">${slot.label}</div>
         <div class="save-slot-meta">尚無存檔紀錄</div>`;

    row.innerHTML = `<div class="save-slot-info">${infoHtml}</div><div class="save-slot-actions"></div>`;
    const actionsEl = row.querySelector(".save-slot-actions");

    if (slot.canManualSave && inGame) {
      const saveBtn = document.createElement("button");
      saveBtn.className = "slot-btn save";
      saveBtn.textContent = "儲存";
      saveBtn.addEventListener("click", () => saveToSlot(slot.id, false));
      actionsEl.appendChild(saveBtn);
    }

    if (data) {
      const loadBtn = document.createElement("button");
      loadBtn.className = "slot-btn load";
      loadBtn.textContent = "讀取";
      loadBtn.addEventListener("click", () => loadFromSlot(slot.id));
      actionsEl.appendChild(loadBtn);
    }

    saveSlotsListEl.appendChild(row);
  });
}

function openSaveModal() {
  renderSaveSlots();
  saveModalEl.classList.remove("hidden");
}

function closeSaveModal() {
  saveModalEl.classList.add("hidden");
}

// ==================== GAME LIFECYCLE & EVENTS ====================
function startNewGame() {
  const rawName = playerNameInput.value.trim();
  state.playerName = rawName || "阿明";
  state.nodeId = "act1_start";
  state.lineIndex = 0;
  state.affection = { 崴崴: 0, 孟孟: 0, 瑋瑋: 0, 哲哲: 0 };
  state.tags = [];
  state.beRisk = 0;
  state.basketballWon = false;
  state.historyLog = [];
  stopAutoAndSkip();

  renderCurrentNode();
}

document.getElementById("btn-start-game").addEventListener("click", startNewGame);
document.getElementById("btn-open-load-title").addEventListener("click", openSaveModal);
document.getElementById("btn-save-menu").addEventListener("click", openSaveModal);
document.getElementById("btn-back-title").addEventListener("click", () => {
  showScreen("title");
});

document.getElementById("btn-open-gallery-title").addEventListener("click", openGalleryModal);
document.getElementById("btn-open-gallery").addEventListener("click", openGalleryModal);
document.getElementById("btn-ending-gallery").addEventListener("click", openGalleryModal);
document.getElementById("btn-affection-menu").addEventListener("click", openAffectionModal);
document.getElementById("btn-history-menu").addEventListener("click", openHistoryModal);
btnAutoPlay.addEventListener("click", toggleAutoPlay);
btnFastForward.addEventListener("click", toggleFastForward);
if (btnFullscreenTitle) btnFullscreenTitle.addEventListener("click", toggleFullscreen);
if (btnFullscreenGame) btnFullscreenGame.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", updateFullscreenButtons);
document.addEventListener("webkitfullscreenchange", updateFullscreenButtons);

document.getElementById("btn-ending-load").addEventListener("click", openSaveModal);
document.getElementById("btn-ending-restart").addEventListener("click", () => {
  showScreen("title");
});

document.getElementById("btn-close-modal").addEventListener("click", closeSaveModal);
saveModalEl.querySelector(".modal-backdrop").addEventListener("click", closeSaveModal);

document.getElementById("btn-close-gallery").addEventListener("click", closeGalleryModal);
galleryModalEl.querySelector(".modal-backdrop").addEventListener("click", closeGalleryModal);

document.getElementById("btn-close-affection").addEventListener("click", closeAffectionModal);
affectionModalEl.querySelector(".modal-backdrop").addEventListener("click", closeAffectionModal);

document.getElementById("btn-close-history").addEventListener("click", closeHistoryModal);
historyModalEl.querySelector(".modal-backdrop").addEventListener("click", closeHistoryModal);

volumeSliders.forEach((slider) => {
  if (slider) {
    slider.addEventListener("input", (e) => setVolumePercent(Number(e.target.value)));
  }
});
muteButtons.forEach((btn) => {
  if (btn) {
    btn.addEventListener("click", toggleBgm);
  }
});

dialogueBoxEl.addEventListener("click", advanceDialogue);
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "Enter") {
    if (
      screens.game.classList.contains("active") &&
      saveModalEl.classList.contains("hidden") &&
      galleryModalEl.classList.contains("hidden") &&
      affectionModalEl.classList.contains("hidden") &&
      historyModalEl.classList.contains("hidden")
    ) {
      advanceDialogue();
    }
  }
});

// Initialize volume & preload all images immediately
initVolume();
preloadAssets();
