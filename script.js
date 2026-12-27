const ENCODED_API_KEY = "QVEuQWI4Uk42S0ZzZnJyVDA2TjdhY3hXSTdhbEdrazR0RTRIQ0Ffc09ELU9zYll0d21YS3c=";
const d = ".";
const API_BASE_URL = "https://generativelanguage" + d + "googleapis" + d + "com/v1beta/models";
const MODEL_NAME = "gemini-3.5-flash-lite";
const API_URL = API_BASE_URL + "/" + MODEL_NAME + ":generateContent?key=" + atob(ENCODED_API_KEY);

const I18N = {
  ar: {
    dir: "rtl",
    langName: "العربية",
    settingsTitle: "الإعدادات",
    themeSection: "المظهر والألوان",
    darkMode: "الوضع الداكن",
    lightMode: "الوضع المنير",
    langSection: "اللغة",
    newChat: "محادثة جديدة",
    chatsCount: "المحادثات",
    welcomeTitle: "كيف أساعدك؟",
    askPlaceholder: "اسأل  L",
    drawPlaceholder: "صف الصورة التي تريد إنشاءها...",
    uploadMedia: "رفع مرفق (حتى 3)",
    cameraCapture: "التقاط صورة بالكاميرا",
    createImage: "إنشاء صورة",
    createVideo: "إنشاء فيديو",
    videoProMsg: "صناعة الفيديو تتطلب تصريح مطوّر (Pro)",
    footerNote: "قد يعطي الذكاء الاصطناعي نتائج غير دقيقة أحيانًا",
    thinking: "فهم المطلوب وتحليل السياق...",
    thinkingSearch: "جاري البحث في الإنترنت وقراءة المصادر...",
    thinkingChart: "تحليل المعطيات وبناء المخطط البياني...",
    thinkingCode: "تحليل المنطق وهيكلة الكود البرمجي...",
    thinkingMedia: "فحص المرفقات واستخراج التفاصيل...",
    drawing: "جاري صناعة الصورة...",
    thoughtDone: "انتهى التفكير >",
    sourcesTitle: "المصادر:",
    cancel: "إلغاء",
    confirm: "تأكيد",
    renameTitle: "إعادة تسمية المحادثة",
    deleteTitle: "حذف المحادثة",
    deleteDesc: "هل أنت متأكد من رغبتك في حذف هذه المحادثة نهائياً؟",
    maxChatsErr: "الحد الأقصى هو 3 محادثات! احذف محادثة أولاً.",
    waitImgErr: "عليك انتظار {s} ثانية لإعادة إنشاء صورة",
    stoppedMsg: "تم إيقاف الرد بناءً على طلبك."
  },
  en: {
    dir: "ltr",
    langName: "English",
    settingsTitle: "Settings",
    themeSection: "Theme & Colors",
    darkMode: "Dark Mode",
    lightMode: "Light Mode",
    langSection: "Language",
    newChat: "New Chat",
    chatsCount: "Chats",
    welcomeTitle: "How can I help you?",
    askPlaceholder: "Ask  L",
    drawPlaceholder: "Describe the image to create...",
    uploadMedia: "Upload files (up to 3)",
    cameraCapture: "Take photo with camera",
    createImage: "Create image",
    createVideo: "Create video",
    videoProMsg: "Video generation requires Developer (Pro) access",
    footerNote: "AI may occasionally produce inaccurate results",
    thinking: "Understanding request...",
    thinkingSearch: "Searching the web & reading sources...",
    thinkingChart: "Analyzing data & building chart...",
    thinkingCode: "Structuring code & logic...",
    thinkingMedia: "Analyzing attachments...",
    drawing: "Generating image...",
    thoughtDone: "Thought process completed >",
    sourcesTitle: "Sources:",
    cancel: "Cancel",
    confirm: "Confirm",
    renameTitle: "Rename Chat",
    deleteTitle: "Delete Chat",
    deleteDesc: "Are you sure you want to permanently delete this chat?",
    maxChatsErr: "Maximum 3 chats allowed! Delete one first.",
    waitImgErr: "Please wait {s}s before creating another image",
    stoppedMsg: "Response stopped as requested."
  },
  fr: {
    dir: "ltr",
    langName: "Français",
    settingsTitle: "Paramètres",
    themeSection: "Thème et Couleurs",
    darkMode: "Mode Sombre",
    lightMode: "Mode Clair",
    langSection: "Langue",
    newChat: "Nouvelle discussion",
    chatsCount: "Discussions",
    welcomeTitle: "Comment puis-je vous aider ?",
    askPlaceholder: "Demander à  L",
    drawPlaceholder: "Décrivez l'image à créer...",
    uploadMedia: "Joindre fichiers (max 3)",
    cameraCapture: "Prendre une photo",
    createImage: "Créer une image",
    createVideo: "Créer une vidéo",
    videoProMsg: "La création vidéo nécessite un accès Développeur (Pro)",
    footerNote: "L'IA peut parfois donner des résultats inexacts",
    thinking: "Compréhension de la demande...",
    thinkingSearch: "Recherche sur le web et lecture des sources...",
    thinkingChart: "Analyse des données et création du graphique...",
    thinkingCode: "Structuration du code...",
    thinkingMedia: "Analyse des pièces jointes...",
    drawing: "Création de l'image...",
    thoughtDone: "Réflexion terminée >",
    sourcesTitle: "Sources :",
    cancel: "Annuler",
    confirm: "Confirmer",
    renameTitle: "Renommer la discussion",
    deleteTitle: "Supprimer la discussion",
    deleteDesc: "Voulez-vous vraiment supprimer définitivement cette discussion ?",
    maxChatsErr: "Maximum 3 discussions autorisées ! Supprimez-en une d'abord.",
    waitImgErr: "Veuillez attendre {s}s avant de créer une nouvelle image",
    stoppedMsg: "Réponse arrêtée à votre demande."
  },
  ja: {
    dir: "ltr",
    langName: "日本語",
    settingsTitle: "設定",
    themeSection: "テーマとカラー",
    darkMode: "ダークモード",
    lightMode: "ライトモード",
    langSection: "言語",
    newChat: "新しいチャット",
    chatsCount: "チャット履歴",
    welcomeTitle: "どのようなご用件でしょうか？",
    askPlaceholder: "L  に質問する",
    drawPlaceholder: "作成したい画像の説明を入力...",
    uploadMedia: "ファイルを添付 (最大3つ)",
    cameraCapture: "カメラで撮影",
    createImage: "画像を作成",
    createVideo: "動画を作成",
    videoProMsg: "動画生成には開発者 (Pro) 権限が必要です",
    footerNote: "AIは不正確な情報を表示することがあります",
    thinking: "リクエストを解析中...",
    thinkingSearch: "ウェブ検索とソースの読み込み中...",
    thinkingChart: "データ分析とグラフ作成中...",
    thinkingCode: "コード構造を設計中...",
    thinkingMedia: "添付ファイルを解析中...",
    drawing: "画像を生成中...",
    thoughtDone: "思考完了 >",
    sourcesTitle: "ソース:",
    cancel: "キャンセル",
    confirm: "確認",
    renameTitle: "チャット名の変更",
    deleteTitle: "チャットの削除",
    deleteDesc: "このチャットを完全に削除してもよろしいですか？",
    maxChatsErr: "チャットは最大3つまでです！先に1つ削除してください。",
    waitImgErr: "次の画像を生成するまで {s} 秒お待ちください",
    stoppedMsg: "リクエストにより応答を停止しました。"
  }
};

const SOFT_ACCENTS = [
  "#ffffff", "#93c5fd", "#fca5a5", "#86efac", "#fde047",
  "#d8b4fe", "#f9a8d4", "#5eead4", "#fdba74", "#a5b4fc",
  "#cbd5e1", "#67e8f9", "#bef264", "#f0abfc", "#fda4af",
  "#7dd3fc", "#fcd34d", "#c4b5fd", "#6ee7b7", "#fed7aa"
];

let currentLang = localStorage.getItem("lai_lang") || "ar";
if (!I18N[currentLang]) currentLang = "ar";
let currentAccent = localStorage.getItem("lai_accent") || "#ffffff";
let currentMode = localStorage.getItem("lai_theme") || "dark";

let chats = JSON.parse(localStorage.getItem("lai_dynamic_chats")) || [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
if (!Array.isArray(chats) || chats.length === 0) chats = [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
let activeChatId = chats[0].id;
let isDrawMode = false;
let thinkingChatId = null;
let currentAbortController = null;
let lastImageCreatedAt = Number(localStorage.getItem("lai_last_img_ts")) || 0;

let attachedFiles = [];
let openDropdownId = null;
let videoTooltipTimer = null;
let toastTimer = null;

function t(key) { return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ar[key] || key; }


const sidebarEl = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const mainArea = document.getElementById("mainArea");
const chatSlotsEl = document.getElementById("chatSlots");
const chatCounterEl = document.getElementById("chatCounter");
const welcomeScreen = document.getElementById("welcomeScreen");
const chatMessagesEl = document.getElementById("chatMessages");
const promptForm = document.getElementById("promptForm");
const promptInput = document.getElementById("promptInput");
const sendBtn = document.getElementById("sendBtn");
const sendBtnIcon = document.getElementById("sendBtnIcon");

const plusMenuBtn = document.getElementById("plusMenuBtn");
const plusDropdown = document.getElementById("plusDropdown");
const optUploadMedia = document.getElementById("optUploadMedia");
const optCameraCapture = document.getElementById("optCameraCapture");
const optCreateImage = document.getElementById("optCreateImage");
const optCreateVideo = document.getElementById("optCreateVideo");
const imageModeChip = document.getElementById("imageModeChip");
const closeImageModeBtn = document.getElementById("closeImageModeBtn");
const videoTooltip = document.getElementById("videoTooltip");

const mediaUploadInput = document.getElementById("mediaUploadInput");
const cameraCaptureInput = document.getElementById("cameraCaptureInput");
const mediaPreviewBar = document.getElementById("mediaPreviewBar");

function applyAccentColor(hex) {
  currentAccent = hex;
  localStorage.setItem("lai_accent", hex);
  const effectiveHex = (currentMode === "light" && hex.toLowerCase() === "#ffffff") ? "#0f172a" : hex;
  document.documentElement.style.setProperty("--theme-accent", effectiveHex);
  document.documentElement.style.setProperty("--theme-accent-contrast", currentMode === "light" ? "#ffffff" : "#0f0f0f");
  document.documentElement.style.setProperty("--theme-accent-soft", effectiveHex + "26");

  document.querySelectorAll(".swatch-circle").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-color") === hex);
  });
}

function applyThemeMode(mode) {
  currentMode = mode;
  localStorage.setItem("lai_theme", mode);
  document.body.classList.toggle("light_mode", mode === "light");
  document.getElementById("modeDarkBtn").classList.toggle("active", mode === "dark");
  document.getElementById("modeLightBtn").classList.toggle("active", mode === "light");
  applyAccentColor(currentAccent);
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem("lai_lang", lang);
  const dir = I18N[lang].dir;
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;

  const toggleIcon = document.getElementById("toggleSidebarIcon");
  if (toggleIcon) toggleIcon.className = dir === "rtl" ? "bx bx-dock-right" : "bx bx-dock-left";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) el.innerText = I18N[lang][key];
  });

  promptInput.placeholder = isDrawMode ? t("drawPlaceholder") : t("askPlaceholder");

  document.querySelectorAll(".lang-choice-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  renderSidebar();
  renderMessages();
}

const swatchesGrid = document.getElementById("colorSwatchesGrid");
if (swatchesGrid) {
  SOFT_ACCENTS.forEach((colorHex) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "swatch-circle" + (colorHex === currentAccent ? " active" : "");
    btn.style.background = colorHex;
    btn.setAttribute("data-color", colorHex);
    btn.onclick = () => applyAccentColor(colorHex);
    swatchesGrid.appendChild(btn);
  });
}

const settingsModal = document.getElementById("settingsModal");
document.getElementById("openSettingsBtn").onclick = () => {
  if (window.innerWidth <= 820) collapseSidebarOutside();
  settingsModal.classList.remove("hide");
};
document.getElementById("closeSettingsBtn").onclick = () => settingsModal.classList.add("hide");
settingsModal.onclick = (e) => { if (e.target === settingsModal) settingsModal.classList.add("hide"); };

document.getElementById("modeDarkBtn").onclick = () => applyThemeMode("dark");
document.getElementById("modeLightBtn").onclick = () => applyThemeMode("light");

document.querySelectorAll(".lang-choice-btn").forEach((btn) => {
  btn.onclick = () => applyLanguage(btn.getAttribute("data-lang"));
});

function showAppToast(msg, isError) {
  const toast = document.getElementById("appToast");
  if (!toast) return;
  toast.className = "app-toast" + (isError ? " error-toast" : "");
  toast.innerHTML = '<i class="bx ' + (isError ? 'bx-error-circle' : 'bx-info-circle') + '"></i><span>' + msg + '</span>';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hide"), 2200);
}

function openCustomModal({ title, desc, showInput, defaultValue, isDanger, onConfirm }) {
  const modal = document.getElementById("customModal");
  const mTitle = document.getElementById("modalTitle");
  const mDesc = document.getElementById("modalDesc");
  const mInput = document.getElementById("modalInput");
  const cancelBtn = document.getElementById("modalCancelBtn");
  const confirmBtn = document.getElementById("modalConfirmBtn");

  mTitle.innerText = title;
  if (desc) { mDesc.innerText = desc; mDesc.classList.remove("hide"); } else { mDesc.classList.add("hide"); }
  if (showInput) {
    mInput.value = defaultValue || "";
    mInput.classList.remove("hide");
  } else {
    mInput.classList.add("hide");
  }

  confirmBtn.className = "modal-btn " + (isDanger ? "danger" : "confirm");
  modal.classList.remove("hide");
  if (showInput) setTimeout(() => mInput.focus(), 50);

  const close = () => modal.classList.add("hide");
  cancelBtn.onclick = close;
  modal.onclick = (e) => { if (e.target === modal) close(); };
  confirmBtn.onclick = () => {
    close();
    onConfirm(showInput ? mInput.value.trim() : true);
  };
}

function collapseSidebarOutside() {
  if (window.innerWidth <= 820) {
    sidebarEl.classList.remove("open");
    if (sidebarOverlay) sidebarOverlay.classList.add("hide");
  } else if (!sidebarEl.classList.contains("collapsed")) {
    sidebarEl.classList.add("collapsed");
  }
}

if (sidebarOverlay) sidebarOverlay.onclick = collapseSidebarOutside;
if (mainArea) {
  mainArea.addEventListener("click", (e) => {
    if (!e.target.closest("#openSidebarMobile") && !e.target.closest("#sidebar")) {
      collapseSidebarOutside();
    }
  });
}

document.getElementById("openSidebarMobile").onclick = (e) => {
  e.stopPropagation();
  sidebarEl.classList.remove("collapsed");
  sidebarEl.classList.add("open");
  if (sidebarOverlay) sidebarOverlay.classList.remove("hide");
};

document.getElementById("toggleSidebar").onclick = (e) => {
  e.stopPropagation();
  if (window.innerWidth <= 820) {
    collapseSidebarOutside();
  } else {
    sidebarEl.classList.toggle("collapsed");
  }
};


document.addEventListener("click", (e) => {
  if (openDropdownId !== null && !e.target.closest(".dots-menu-btn") && !e.target.closest(".slot-dropdown")) {
    openDropdownId = null;
    renderSidebar();
  }
  if (plusDropdown && !plusDropdown.classList.contains("hide")) {
    if (!plusMenuBtn.contains(e.target) && !plusDropdown.contains(e.target)) {
      plusDropdown.classList.add("hide");
    }
  }
});

plusMenuBtn.onclick = (e) => {
  e.stopPropagation();
  plusDropdown.classList.toggle("hide");
};

function setDrawMode(enabled) {
  isDrawMode = enabled;
  imageModeChip.classList.toggle("hide", !enabled);
  promptInput.placeholder = enabled ? t("drawPlaceholder") : t("askPlaceholder");
  if (enabled) promptInput.focus();
}

optCreateImage.onclick = () => {
  plusDropdown.classList.add("hide");
  setDrawMode(true);
};

closeImageModeBtn.onclick = () => setDrawMode(false);

optCreateVideo.onclick = () => {
  plusDropdown.classList.add("hide");
  videoTooltip.classList.remove("hide");
  clearTimeout(videoTooltipTimer);
  videoTooltipTimer = setTimeout(() => videoTooltip.classList.add("hide"), 3000);
};

function renderAttachmentPreviews() {
  if (attachedFiles.length === 0) {
    mediaPreviewBar.classList.add("hide");
    mediaPreviewBar.innerHTML = "";
    return;
  }
  mediaPreviewBar.classList.remove("hide");
  mediaPreviewBar.innerHTML = "";
  attachedFiles.forEach((f, idx) => {
    const card = document.createElement("div");
    card.className = "preview-card";
    const thumbHtml = f.type === "image"
      ? '<img src="' + f.previewUrl + '" alt="preview" />'
      : '<div class="preview-card-icon"><i class="bx bx-video"></i></div>';
    card.innerHTML = thumbHtml +
      '<span class="preview-card-name">' + f.name + '</span>' +
      '<button type="button" class="preview-card-remove"><i class="bx bx-x"></i></button>';
    card.querySelector(".preview-card-remove").onclick = () => {
      attachedFiles.splice(idx, 1);
      renderAttachmentPreviews();
    };
    mediaPreviewBar.appendChild(card);
  });
}

function handleFilesSelect(fileList) {
  if (!fileList || fileList.length === 0) return;
  for (let i = 0; i < fileList.length; i++) {
    if (attachedFiles.length >= 3) break;
    const file = fileList[i];
    if (file.size > 15 * 1024 * 1024) continue;
    const reader = new FileReader();
    reader.onload = () => {
      const mime = file.type || "image/jpeg";
      const type = mime.startsWith("video/") ? "video" : "image";
      attachedFiles.push({
        name: file.name || "file",
        mime: mime,
        type: type,
        base64: reader.result.split(",")[1],
        previewUrl: reader.result
      });
      renderAttachmentPreviews();
      promptInput.focus();
    };
    reader.readAsDataURL(file);
  }
  mediaUploadInput.value = "";
  if (cameraCaptureInput) cameraCaptureInput.value = "";
}

optUploadMedia.onclick = () => { plusDropdown.classList.add("hide"); mediaUploadInput.click(); };
mediaUploadInput.onchange = (e) => handleFilesSelect(e.target.files);

if (optCameraCapture && cameraCaptureInput) {
  optCameraCapture.onclick = () => { plusDropdown.classList.add("hide"); cameraCaptureInput.click(); };
  cameraCaptureInput.onchange = (e) => handleFilesSelect(e.target.files);
}

const imageStudioModal = document.getElementById("imageStudioModal");
const imageStudioCanvas = document.getElementById("imageStudioCanvas");
const studioCtx = imageStudioCanvas ? imageStudioCanvas.getContext("2d") : null;
const toggleBrushToolBtn = document.getElementById("toggleBrushToolBtn");
const undoBrushBtn = document.getElementById("undoBrushBtn");
const brushControlsBar = document.getElementById("brushControlsBar");
const brushSizeSlider = document.getElementById("brushSizeSlider");

let isBrushActive = false;
let isDrawingStroke = false;
let brushColor = "#3b82f6";
let canvasHistory = [];

function openImageStudio(imgUrl) {
  if (!imageStudioModal || !studioCtx) return;
  isBrushActive = false;
  canvasHistory = [];
  toggleBrushToolBtn.classList.remove("active");
  brushControlsBar.classList.add("hide");
  undoBrushBtn.classList.add("hide");
  imageStudioCanvas.style.cursor = "default";

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    imageStudioCanvas.width = img.naturalWidth || 768;
    imageStudioCanvas.height = img.naturalHeight || 768;
    studioCtx.drawImage(img, 0, 0);
    canvasHistory.push(studioCtx.getImageData(0, 0, imageStudioCanvas.width, imageStudioCanvas.height));
    imageStudioModal.classList.remove("hide");
  };
  img.src = imgUrl;
}

if (document.getElementById("closeImgStudioBtn")) {
  document.getElementById("closeImgStudioBtn").onclick = () => imageStudioModal.classList.add("hide");
}

if (toggleBrushToolBtn) {
  toggleBrushToolBtn.onclick = () => {
    isBrushActive = !isBrushActive;
    toggleBrushToolBtn.classList.toggle("active", isBrushActive);
    brushControlsBar.classList.toggle("hide", !isBrushActive);
    undoBrushBtn.classList.toggle("hide", !isBrushActive);
    imageStudioCanvas.style.cursor = isBrushActive ? "crosshair" : "default";
  };
}

document.querySelectorAll(".color-dot").forEach((dot) => {
  dot.onclick = () => {
    document.querySelectorAll(".color-dot").forEach((d) => d.classList.remove("active"));
    dot.classList.add("active");
    brushColor = dot.getAttribute("data-color");
  };
});

if (undoBrushBtn) {
  undoBrushBtn.onclick = () => {
    if (canvasHistory.length > 1) {
      canvasHistory.pop();
      studioCtx.putImageData(canvasHistory[canvasHistory.length - 1], 0, 0);
    }
  };
}

function getCanvasCoords(e) {
  const rect = imageStudioCanvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (imageStudioCanvas.width / rect.width),
    y: (clientY - rect.top) * (imageStudioCanvas.height / rect.height)
  };
}

if (imageStudioCanvas) {
  const startDraw = (e) => {
    if (!isBrushActive) return;
    isDrawingStroke = true;
    const pos = getCanvasCoords(e);
    studioCtx.beginPath();
    studioCtx.moveTo(pos.x, pos.y);
    studioCtx.strokeStyle = brushColor;
    studioCtx.lineWidth = Number(brushSizeSlider.value) * (imageStudioCanvas.width / 400);
    studioCtx.lineCap = "round";
    studioCtx.lineJoin = "round";
  };
  const moveDraw = (e) => {
    if (!isDrawingStroke || !isBrushActive) return;
    e.preventDefault();
    const pos = getCanvasCoords(e);
    studioCtx.lineTo(pos.x, pos.y);
    studioCtx.stroke();
  };
  const endDraw = () => {
    if (!isDrawingStroke) return;
    isDrawingStroke = false;
    canvasHistory.push(studioCtx.getImageData(0, 0, imageStudioCanvas.width, imageStudioCanvas.height));
  };

  imageStudioCanvas.addEventListener("mousedown", startDraw);
  imageStudioCanvas.addEventListener("mousemove", moveDraw);
  window.addEventListener("mouseup", endDraw);
  imageStudioCanvas.addEventListener("touchstart", startDraw, { passive: false });
  imageStudioCanvas.addEventListener("touchmove", moveDraw, { passive: false });
  imageStudioCanvas.addEventListener("touchend", endDraw);
}

if (document.getElementById("downloadStudioImgBtn")) {
  document.getElementById("downloadStudioImgBtn").onclick = () => {
    try {
      const dataUrl = imageStudioCanvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = "L-ai-" + Date.now() + ".png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (e) {}
  };
}


function saveChats() { localStorage.setItem("lai_dynamic_chats", JSON.stringify(chats)); }
function getActiveChat() { return chats.find(c => c.id === activeChatId) || chats[0]; }

function cleanScientificText(txt) {
  return txt.replace(/\$\$([\s\S]*?)\$\$/g, "$1").replace(/\$([^$]+)\$/g, "$1")
    .replace(/\\pi/g, "π").replace(/\\Delta/g, "Δ").replace(/\\sum/g, "∑")
    .replace(/\\infty/g, "∞").replace(/\\sqrt/g, "√").replace(/\\approx/g, "≈")
    .replace(/\\rightarrow/g, "→").replace(/\\times/g, "×").replace(/\\div/g, "÷")
    .replace(/H_2O/g, "H₂O").replace(/CO_2/g, "CO₂").replace(/O_2/g, "O₂");
}

function parseText(txt) {
  const cleaned = cleanScientificText(txt);
  if (typeof marked !== "undefined") {
    return marked.parse(cleaned).replace(/<a href=/g, '<a target="_blank" rel="noopener noreferrer" href=');
  }
  return cleaned;
}

function renderInteractiveCharts(containerEl) {
  if (typeof Chart === "undefined") return;
  containerEl.querySelectorAll("pre code.language-chart").forEach((codeEl) => {
    try {
      const cfg = JSON.parse(codeEl.innerText.trim());
      const pre = codeEl.parentElement;
      const wrap = document.createElement("div");
      wrap.className = "chart-box-wrap";
      const canvas = document.createElement("canvas");
      wrap.appendChild(canvas);
      pre.replaceWith(wrap);

      const accent = getComputedStyle(document.documentElement).getPropertyValue("--theme-accent").trim() || "#60a5fa";
      const palette = [accent, "#60a5fa", "#34d399", "#f87171", "#fbbf24", "#a78bfa", "#f472b6"];

      (cfg.datasets || []).forEach((ds, i) => {
        if (!ds.borderColor) ds.borderColor = palette[i % palette.length];
        if (!ds.backgroundColor) {
          ds.backgroundColor = (cfg.type === "pie" || cfg.type === "doughnut") ? palette : palette[i % palette.length] + "33";
        }
        if (cfg.type === "line" && ds.tension === undefined) ds.tension = 0.35;
      });

      new Chart(canvas, {
        type: cfg.type || "line",
        data: { labels: cfg.labels || [], datasets: cfg.datasets || [] },
        options: {
          responsive: true,
          plugins: {
            legend: { labels: { color: "#9ca3af" } },
            title: { display: !!cfg.title, text: cfg.title || "", color: "#ffffff", font: { size: 14 } }
          },
          scales: (cfg.type === "pie" || cfg.type === "doughnut") ? {} : {
            x: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255,255,255,0.06)" } },
            y: { ticks: { color: "#9ca3af" }, grid: { color: "rgba(255,255,255,0.06)" } }
          }
        }
      });
    } catch (e) {}
  });
}

async function hydrateWikiImages(containerEl) {
  const html = containerEl.innerHTML;
  const regex = /\[WIKI_IMG:\s*([^\]]+)\]/g;
  const matches = [...html.matchAll(regex)];
  if (matches.length === 0) return;

  for (const m of matches) {
    const query = m[1].trim();
    let replacement = "";
    try {
      const url = "https://en" + d + "wikipedia" + d + "org/w/api.php?action=query&generator=search&gsrsearch=" +
        encodeURIComponent(query) + "&gsrlimit=1&prop=pageimages&pithumbsize=640&format=json&origin=*";
      const res = await fetch(url);
      const data = await res.json();
      const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
      const thumb = pages[0]?.thumbnail?.source;
      if (thumb) {
        replacement = '<div class="wiki-inline-card"><img src="' + thumb + '" alt="' + query + '" /><div class="wiki-inline-caption">' + query + '</div></div>';
      }
    } catch (e) {}
    containerEl.innerHTML = containerEl.innerHTML.replace(m[0], replacement);
  }
}

function enhanceCodeBlocks() {
  document.querySelectorAll("pre").forEach((pre) => {
    if (pre.querySelector(".code-copy-header") || pre.querySelector("code.language-chart")) return;
    const codeEl = pre.querySelector("code");
    if (!codeEl) return;
    const lang = [...codeEl.classList].find(c => c.startsWith("language-"))?.replace("language-", "") || "Code";
    const header = document.createElement("div");
    header.className = "code-copy-header";
    header.innerHTML = '<span>' + lang.toUpperCase() + '</span><button type="button" class="code-copy-btn"><i class="bx bx-copy"></i> Copy</button>';
    const btn = header.querySelector(".code-copy-btn");
    btn.onclick = () => {
      navigator.clipboard.writeText(codeEl.innerText);
      btn.innerHTML = '<i class="bx bx-check" style="color:#34d399;"></i> Copied';
      setTimeout(() => { btn.innerHTML = '<i class="bx bx-copy"></i> Copy'; }, 1800);
    };
    pre.appendChild(header);
  });
}


function renderSidebar() {
  chatCounterEl.innerText = t("chatsCount") + " (" + chats.length + "/3)";
  chatSlotsEl.innerHTML = "";
  chats.forEach((chat) => {
    const div = document.createElement("div");
    div.className = "chat-slot" + (chat.id === activeChatId ? " active" : "");
    const isMenuOpen = openDropdownId === chat.id;
    const dropdownHtml = isMenuOpen
      ? '<div class="slot-dropdown"><button type="button" class="rename-opt"><i class="bx bx-pencil"></i> ' + t("renameTitle") + '</button><button type="button" class="del-opt"><i class="bx bx-trash"></i> ' + t("deleteTitle") + '</button></div>'
      : '';
    div.innerHTML = '<div class="chat-slot__left"><i class="bx bx-message-square-detail"></i><span class="chat-slot__title hide-on-collapse">' + chat.title + '</span></div><button type="button" class="dots-menu-btn hide-on-collapse"><i class="bx bx-dots-vertical-rounded"></i></button>' + dropdownHtml;

    div.onclick = () => {
      activeChatId = chat.id;
      openDropdownId = null;
      syncSendButtonForActiveChat();
      renderSidebar();
      renderMessages();
      if (window.innerWidth <= 820) collapseSidebarOutside();
    };

    div.querySelector(".dots-menu-btn").onclick = (e) => {
      e.stopPropagation();
      openDropdownId = isMenuOpen ? null : chat.id;
      renderSidebar();
    };

    if (isMenuOpen) {
      div.querySelector(".rename-opt").onclick = (e) => {
        e.stopPropagation();
        openDropdownId = null;
        renderSidebar();
        openCustomModal({
          title: t("renameTitle"),
          showInput: true,
          defaultValue: chat.title,
          onConfirm: (newName) => {
            if (newName) { chat.title = newName; saveChats(); renderSidebar(); }
          }
        });
      };
      div.querySelector(".del-opt").onclick = (e) => {
        e.stopPropagation();
        openDropdownId = null;
        renderSidebar();
        openCustomModal({
          title: t("deleteTitle"),
          desc: t("deleteDesc"),
          isDanger: true,
          onConfirm: () => {
            chats = chats.filter(c => c.id !== chat.id);
            if (chats.length === 0) chats = [{ id: Date.now(), title: t("newChat"), messages: [] }];
            if (activeChatId === chat.id) activeChatId = chats[0].id;
            saveChats(); syncSendButtonForActiveChat(); renderSidebar(); renderMessages();
          }
        });
      };
    }
    chatSlotsEl.appendChild(div);
  });
}

function renderMessages() {
  const chat = getActiveChat();
  if (!chat || chat.messages.length === 0) {
    welcomeScreen.classList.remove("hide");
    chatMessagesEl.classList.add("hide");
    chatMessagesEl.innerHTML = "";
    return;
  }
  welcomeScreen.classList.add("hide");
  chatMessagesEl.classList.remove("hide");
  chatMessagesEl.innerHTML = "";

  chat.messages.forEach((m, idx) => {
    const msgDiv = document.createElement("div");
    msgDiv.className = "msg " + (m.role === "user" ? "msg--user" : "msg--bot");

    if (m.role === "user") {
      let userHtml = "";
      if (m.attachments && m.attachments.length > 0) {
        m.attachments.forEach((att) => {
          if (att.type === "image" && att.previewUrl) {
            userHtml += '<img src="' + att.previewUrl + '" style="max-width:210px; border-radius:12px; display:block; margin-bottom:8px;" />';
          } else {
            userHtml += '<div style="background:rgba(255,255,255,0.1); padding:6px 10px; border-radius:8px; font-size:0.82rem; margin-bottom:6px;">' + att.name + '</div>';
          }
        });
      }
      userHtml += '<div>' + m.text + '</div>';
      msgDiv.innerHTML = '<div class="msg__user-bubble">' + userHtml + '</div>' +
        '<div class="msg-actions-row"><button type="button" class="action-chip-btn copy-btn"><i class="bx bx-copy"></i></button></div>';
    } else {
      let botHtml = "";
      if (!m.isError) {
        botHtml += '<div class="thought-done-header"><i class="bx bx-bulb bulb-icon"></i><span>' + t("thoughtDone") + '</span></div>';
      }

      if (m.imageUrl) {
        botHtml += '<div class="msg__bot-content"><img src="' + m.imageUrl + '" class="chat-generated-img" /></div>';
      } else if (m.isError) {
        botHtml += '<div class="msg__error-box"><i class="bx bx-error-circle" style="font-size:1.25rem;"></i><span>' + m.text + '</span></div>';
      } else {
        botHtml += '<div class="msg__bot-content">' + parseText(m.text) + '</div>';
        if (m.sources && m.sources.length > 0) {
          let srcLinks = m.sources.map(s => '<a href="' + s.uri + '" target="_blank" rel="noopener noreferrer" class="source-pill-link"><i class="bx bx-link-alt"></i><span>' + s.title + '</span></a>').join("");
          botHtml += '<div class="sources-dock"><span class="sources-label"><i class="bx bx-globe"></i> ' + t("sourcesTitle") + '</span>' + srcLinks + '</div>';
        }
      }

      const likeClass = m.liked ? "action-chip-btn like-btn liked" : "action-chip-btn like-btn";
      const actionsHtml = !m.imageUrl ? '<div class="msg-actions-row">' +
        '<button type="button" class="action-chip-btn copy-btn"><i class="bx bx-copy"></i></button>' +
        '<button type="button" class="' + likeClass + '"><i class="bx ' + (m.liked ? 'bxs-like' : 'bx-like') + '"></i></button>' +
        '<button type="button" class="action-chip-btn regen-btn"><i class="bx bx-refresh"></i></button>' +
        '</div>' : '';

      msgDiv.innerHTML = botHtml + actionsHtml;

      const botContentEl = msgDiv.querySelector(".msg__bot-content");
      if (botContentEl && !m.imageUrl && !m.isError) {
        renderInteractiveCharts(botContentEl);
        hydrateWikiImages(botContentEl);
      }

      const genImg = msgDiv.querySelector(".chat-generated-img");
      if (genImg) genImg.onclick = () => openImageStudio(m.imageUrl);

      const likeBtn = msgDiv.querySelector(".like-btn");
      if (likeBtn) likeBtn.onclick = () => { m.liked = !m.liked; saveChats(); renderMessages(); };

      const regenBtn = msgDiv.querySelector(".regen-btn");
      if (regenBtn) {
        regenBtn.onclick = () => {
          if (thinkingChatId !== null) return;
          const prevUserMsg = chat.messages[idx - 1];
          if (prevUserMsg && prevUserMsg.role === "user") {
            chat.messages.splice(idx - 1, 2);
            saveChats();
            handleSend(prevUserMsg.text);
          }
        };
      }
    }

    const copyBtn = msgDiv.querySelector(".copy-btn");
    if (copyBtn) {
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(m.text);
        copyBtn.innerHTML = '<i class="bx bx-check" style="color:#34d399;"></i>';
        setTimeout(() => { copyBtn.innerHTML = '<i class="bx bx-copy"></i>'; }, 1600);
      };
    }

    chatMessagesEl.appendChild(msgDiv);
  });

  if (typeof hljs !== "undefined") hljs.highlightAll();
  enhanceCodeBlocks();
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}


document.getElementById("newChatBtn").onclick = () => {
  if (chats.length >= 3) {
    showAppToast(t("maxChatsErr"), true);
    return;
  }
  const nc = { id: Date.now(), title: t("newChat"), messages: [] };
  chats.push(nc); activeChatId = nc.id; saveChats(); syncSendButtonForActiveChat(); renderSidebar(); renderMessages();
};

function syncSendButtonForActiveChat() {
  const isThisChatThinking = (thinkingChatId !== null && thinkingChatId === activeChatId);
  if (isThisChatThinking) {
    sendBtn.type = "button";
    sendBtnIcon.className = "bx bx-stop";
  } else {
    sendBtn.type = "submit";
    sendBtnIcon.className = "bx bx-up-arrow-alt";
  }
}

sendBtn.onclick = (e) => {
  if (thinkingChatId !== null && thinkingChatId === activeChatId && currentAbortController) {
    e.preventDefault();
    currentAbortController.abort();
  }
};

function detectThinkingContext(text, hasAttachments) {
  if (hasAttachments) return t("thinkingMedia");
  if (/(ارسم|منحنى|رسم بياني|أعمدة|دائرة نسبية|إحصائيات|دالة|chart|graph|plot|courbe|graphique|グラフ)/i.test(text)) return t("thinkingChart");
  if (/(كود|برمجة|بايثون|جافا|html|css|js|python|code|function|script|プログラム)/i.test(text)) return t("thinkingCode");
  if (/(أخبار|اليوم|سعر|الآن|متى|من هو|تاريخ|بحث|مباراة|weather|news|price|today|search|actualité|ニュース)/i.test(text)) return t("thinkingSearch");
  return t("thinking");
}

function createThinkingRow(isImageMode, contextLabel) {
  const wrap = document.createElement("div");
  wrap.className = "msg msg--bot";
  let html = '<div class="thinking-row">' +
    '<div class="white-orbs"><span></span><span></span><span></span></div>' +
    '<span class="thinking-label">' + (isImageMode ? t("drawing") : (contextLabel || t("thinking"))) + '</span>' +
    '</div>';
  if (isImageMode) {
    html += '<div class="image-gen-skeleton"></div>';
  }
  wrap.innerHTML = html;
  return wrap;
}

async function generateAndShowImage(promptEn, label, chat) {
  const seed = Math.floor(Math.random() * 999999);
  const imgUrl = "https://image" + d + "pollinations" + d + "ai/prompt/" + encodeURIComponent(promptEn) + "?width=768&height=768&model=flux&nologo=true&seed=" + seed;

  const res = await fetch(imgUrl);
  if (!res.ok) throw new Error("Image server busy");
  const blob = await res.blob();
  if (blob.size < 45000) throw new Error("Image server busy");

  lastImageCreatedAt = Date.now();
  localStorage.setItem("lai_last_img_ts", String(lastImageCreatedAt));
  chat.messages.push({ role: "model", text: label, imageUrl: imgUrl });
}

async function handleSend(rawText) {
  const text = (rawText || "").trim();
  if ((!text && attachedFiles.length === 0) || thinkingChatId !== null) return;

  const isDirectImg = isDrawMode && attachedFiles.length === 0;

  if (isDirectImg && lastImageCreatedAt > 0) {
    const elapsedSec = Math.floor((Date.now() - lastImageCreatedAt) / 1000);
    if (elapsedSec < 45) {
      const remaining = 45 - elapsedSec;
      showAppToast(t("waitImgErr").replace("{s}", remaining), true);
      return;
    }
  }

  promptInput.value = "";
  const targetChat = getActiveChat();
  thinkingChatId = targetChat.id;
  syncSendButtonForActiveChat();

  currentAbortController = new AbortController();
  const signal = currentAbortController.signal;

  const currentAttachments = [...attachedFiles];
  attachedFiles = [];
  renderAttachmentPreviews();

  const userText = text || "Analyze attachments";
  if (targetChat.messages.length === 0) targetChat.title = userText.slice(0, 22);

  targetChat.messages.push({
    role: "user",
    text: userText,
    attachments: currentAttachments.map((a) => ({ name: a.name, type: a.type, previewUrl: a.previewUrl }))
  });
  saveChats(); renderSidebar(); renderMessages();

  const contextLabel = detectThinkingContext(userText, currentAttachments.length > 0);
  const thinkingRow = createThinkingRow(isDirectImg, contextLabel);
  if (activeChatId === targetChat.id) {
    chatMessagesEl.appendChild(thinkingRow);
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  try {
    if (isDirectImg) {
      const trRes = await fetch(API_URL, {
        method: "POST", signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Translate to detailed English image prompt only (no extra words): " + text }] }] })
      });
      const trData = await trRes.json();
      const eng = trData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || text;
      await generateAndShowImage(eng, text, targetChat);
    } else {
      const selectedLangName = t("langName");
      const rules = "You are L2.1-Plus (L.ai), an advanced AI assistant developed by Anes Zedira (أنس زديرة). Never mention your developer's name unless explicitly asked who created or developed you. Strictly follow these rules:\n1. Language: Respond in " + selectedLangName + " with proper grammar and punctuation.\n2. Interactive Charts: When the user asks to plot a mathematical function (like f(x)), curve, bar chart, or pie chart, output a valid JSON block wrapped in ```chart ... ``` with structure: {\"type\":\"line|bar|pie|doughnut\",\"title\":\"Chart Title\",\"labels\":[\"x1\",\"x2\"],\"datasets\":[{\"label\":\"Series\",\"data\":[10,20]}]}. Calculate accurate points.\n3. Real-World Visuals: When explaining real people, landmarks, animals, or scientific objects that benefit from a real photo, include [WIKI_IMG: Exact English Wikipedia Search Term] on its own line.\n4. Tables & Formatting: Use clean Markdown tables for comparisons and structured data. Write math/science symbols directly without $ signs.\n5. Web Search: Use Google Search whenever real-time info, news, prices, or facts are needed.";

      const history = [
        { role: "user", parts: [{ text: rules }] },
        { role: "model", parts: [{ text: "Understood! Ready to assist with charts, tables, web search, and visuals in " + selectedLangName + "." }] }
      ];
      targetChat.messages.slice(-6, -1).forEach((m) => {
        if (!m.imageUrl && !m.isError) {
          history.push({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] });
        }
      });

      const parts = [{ text: userText }];
      const ytMatch = userText.match(/(https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\/[^\s]+)/i);
      if (ytMatch && ytMatch[1]) parts.push({ file_data: { file_uri: ytMatch[1] } });

      currentAttachments.forEach((att) => {
        parts.push({ inline_data: { mime_type: att.mime, data: att.base64 } });
      });
      history.push({ role: "user", parts: parts });

      const res = await fetch(API_URL, {
        method: "POST", signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: history,
          tools: [{ googleSearch: {} }],
          generationConfig: {
            maxOutputTokens: 8192,
            temperature: currentAttachments.length > 0 ? 0.4 : 0.7,
            thinkingConfig: { thinkingBudget: 1024 }
          }
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "Connection error");
      const candidate = data?.candidates?.[0];
      const reply = candidate?.content?.parts?.[0]?.text || "No response";

      const chunks = candidate?.groundingMetadata?.groundingChunks || [];
      const sources = [];
      chunks.forEach((ch) => {
        if (ch.web && ch.web.uri && !sources.some(s => s.uri === ch.web.uri)) {
          sources.push({ title: ch.web.title || "Source", uri: ch.web.uri });
        }
      });

      targetChat.messages.push({ role: "model", text: reply, sources: sources.slice(0, 5) });
    }
  } catch (err) {
    if (err.name === "AbortError") {
      targetChat.messages.push({ role: "model", text: t("stoppedMsg"), isError: true });
    } else {
      targetChat.messages.push({ role: "model", text: err.message, isError: true });
    }
  } finally {
    thinkingChatId = null;
    currentAbortController = null;
    syncSendButtonForActiveChat();
    saveChats();
    if (activeChatId === targetChat.id) renderMessages();
  }
}

if (promptForm) {
  promptForm.onsubmit = (e) => {
    e.preventDefault();
    if (thinkingChatId !== null) return;
    handleSend(promptInput.value);
  };
}

applyThemeMode(currentMode);
applyLanguage(currentLang);

(function maximizeTabFavicon() {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let minX = c.width, minY = c.height, maxX = 0, maxY = 0;
    for (let y = 0; y < c.height; y++) {
      for (let x = 0; x < c.width; x++) {
        if (data[(y * c.width + x) * 4 + 3] > 15) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX > minX && maxY > minY) {
      const w = maxX - minX + 1, h = maxY - minY + 1;
      const size = Math.max(w, h);
      const out = document.createElement("canvas");
      out.width = 64;
      out.height = 64;
      const octx = out.getContext("2d");
      const scale = 60 / size;
      octx.drawImage(c, minX, minY, w, h, (64 - w * scale) / 2, (64 - h * scale) / 2, w * scale, h * scale);
      let link = document.querySelector("link[rel*='icon']");
      if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
      link.href = out.toDataURL("image/png");
    }
  };
  img.src = "assets/logo.png?v=30";
})();
