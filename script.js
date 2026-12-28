const ENCODED_API_KEY = "QVEuQWI4Uk42S0ZzZnJyVDA2TjdhY3hXSTdhbEdrazR0RTRIQ0Ffc09ELU9zYll0d21YS3c=";
const d = ".";
const API_BASE_URL = "https://generativelanguage" + d + "googleapis" + d + "com/v1beta/models";
const MODEL_LIST = ["gemini-3.5-flash-lite", "gemini-3-flash-preview"];

function getModelUrl(modelName) {
  return API_BASE_URL + "/" + modelName + ":generateContent?key=" + atob(ENCODED_API_KEY);
}

const I18N = {
  ar: {
    dir: "rtl", langName: "العربية", settingsTitle: "الإعدادات", themeSection: "المظهر والألوان",
    darkMode: "الوضع الداكن", lightMode: "الوضع المنير", langSection: "اللغة", newChat: "محادثة جديدة",
    chatsCount: "المحادثات", welcomeTitle: "كيف أساعدك؟", askPlaceholder: "اسأل L",
    drawPlaceholder: "صف الصورة التي تريد إنشاءها...", uploadMedia: "رفع مرفق (حتى 3)",
    cameraCapture: "التقاط صورة بالكاميرا", createImage: "إنشاء صورة", createVideo: "إنشاء فيديو",
    videoProMsg: "صناعة الفيديو تتطلب تصريح مطوّر (Pro)",
    footerNote: "قد يعطي الذكاء الاصطناعي نتائج غير دقيقة أحيانًا",
    thinking: "في التفكير...", drawing: "جاري صناعة الصورة...",
    thoughtDone: "انتهى التفكير >", cancel: "إلغاء", confirm: "تأكيد",
    renameTitle: "إعادة تسمية المحادثة", deleteTitle: "حذف المحادثة",
    deleteDesc: "هل أنت متأكد من رغبتك في حذف هذه المحادثة نهائياً؟",
    maxChatsErr: "الحد الأقصى هو 3 محادثات! احذف محادثة أولاً.",
    waitImgErr: "عليك انتظار {s} ثانية لإعادة إنشاء صورة", stoppedMsg: "تم إيقاف الرد بناءً على طلبك."
  },
  en: {
    dir: "ltr", langName: "English", settingsTitle: "Settings", themeSection: "Theme & Colors",
    darkMode: "Dark Mode", lightMode: "Light Mode", langSection: "Language", newChat: "New Chat",
    chatsCount: "Chats", welcomeTitle: "How can I help you?", askPlaceholder: "Ask L",
    drawPlaceholder: "Describe the image to create...", uploadMedia: "Upload files (up to 3)",
    cameraCapture: "Take photo with camera", createImage: "Create image", createVideo: "Create video",
    videoProMsg: "Video generation requires Developer (Pro) access",
    footerNote: "AI may occasionally produce inaccurate results",
    thinking: "Thinking...", drawing: "Generating image...",
    thoughtDone: "Thought process completed >", cancel: "Cancel", confirm: "Confirm",
    renameTitle: "Rename Chat", deleteTitle: "Delete Chat",
    deleteDesc: "Are you sure you want to permanently delete this chat?",
    maxChatsErr: "Maximum 3 chats allowed! Delete one first.",
    waitImgErr: "Please wait {s}s before creating another image", stoppedMsg: "Response stopped as requested."
  }
};


I18N.fr = {
  dir: "ltr", langName: "Français", settingsTitle: "Paramètres", themeSection: "Thème et Couleurs",
  darkMode: "Mode Sombre", lightMode: "Mode Clair", langSection: "Langue", newChat: "Nouvelle discussion",
  chatsCount: "Discussions", welcomeTitle: "Comment puis-je vous aider ?", askPlaceholder: "Demander à L",
  drawPlaceholder: "Décrivez l'image à créer...", uploadMedia: "Joindre fichiers (max 3)",
  cameraCapture: "Prendre une photo", createImage: "Créer une image", createVideo: "Créer une vidéo",
  videoProMsg: "La création vidéo nécessite un accès Développeur (Pro)",
  footerNote: "L'IA peut parfois donner des résultats inexacts",
  thinking: "Réflexion en cours...", drawing: "Création de l'image...",
  thoughtDone: "Réflexion terminée >", cancel: "Annuler", confirm: "Confirmer",
  renameTitle: "Renommer la discussion", deleteTitle: "Supprimer la discussion",
  deleteDesc: "Voulez-vous vraiment supprimer définitivement cette discussion ?",
  maxChatsErr: "Maximum 3 discussions autorisées ! Supprimez-en une d'abord.",
  waitImgErr: "Veuillez attendre {s}s avant de créer une nouvelle image", stoppedMsg: "Réponse arrêtée à votre demande."
};

I18N.ja = {
  dir: "ltr", langName: "日本語", settingsTitle: "設定", themeSection: "テーマとカラー",
  darkMode: "ダークモード", lightMode: "ライトモード", langSection: "言語", newChat: "新しいチャット",
  chatsCount: "チャット履歴", welcomeTitle: "どのようなご用件でしょうか？", askPlaceholder: "L に質問する",
  drawPlaceholder: "作成したい画像の説明を入力...", uploadMedia: "ファイルを添付 (最大3つ)",
  cameraCapture: "カメラで撮影", createImage: "画像を作成", createVideo: "動画を作成",
  videoProMsg: "動画生成には開発者 (Pro) 権限が必要です",
  footerNote: "AIは不正確な情報を表示することがあります",
  thinking: "思考中...", drawing: "画像を生成中...",
  thoughtDone: "思考完了 >", cancel: "キャンセル", confirm: "確認",
  renameTitle: "チャット名の変更", deleteTitle: "チャットの削除",
  deleteDesc: "このチャットを完全に削除してもよろしいですか？",
  maxChatsErr: "チャットは最大3つまでです！先に1つ削除してください。",
  waitImgErr: "次の画像を生成するまで {s} 秒お待ちください", stoppedMsg: "リクエストにより応答を停止しました。"
};

const DELETED_LABELS = { ar: "تم إزالة الرسالة", en: "Message removed", fr: "Message supprimé", ja: "メッセージが削除されました" };
const SOFT_ACCENTS = ["#ffffff", "#93c5fd", "#fca5a5", "#86efac", "#fde047", "#d8b4fe", "#f9a8d4", "#5eead4", "#fdba74", "#a5b4fc", "#cbd5e1", "#67e8f9", "#bef264", "#f0abfc", "#fda4af", "#7dd3fc", "#fcd34d", "#c4b5fd", "#6ee7b7", "#fed7aa"];

let currentLang = localStorage.getItem("lai_lang") || "ar";
if (!I18N[currentLang]) currentLang = "ar";
let currentAccent = localStorage.getItem("lai_accent") || "#ffffff";
let currentMode = localStorage.getItem("lai_theme") || "dark";
let chats = JSON.parse(localStorage.getItem("lai_dynamic_chats")) || [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
if (!Array.isArray(chats) || chats.length === 0) chats = [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
let activeChatId = chats[0].id;
let isDrawMode = false, thinkingChatId = null, currentAbortController = null;
let lastImageCreatedAt = Number(localStorage.getItem("lai_last_img_ts")) || 0;
let attachedFiles = [], openDropdownId = null, videoTooltipTimer = null, toastTimer = null;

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
  document.querySelectorAll(".swatch-circle").forEach((el) => el.classList.toggle("active", el.getAttribute("data-color") === hex));
}

function applyThemeMode(mode) {
  currentMode = mode;
  localStorage.setItem("lai_theme", mode);
  document.body.classList.toggle("light_mode", mode === "light");
  document.getElementById("modeDarkBtn").classList.toggle("active", mode === "dark");
  document.getElementById("modeLightBtn").classList.toggle("active", mode === "light");
  applyAccentColor(currentAccent);
}

function applyLanguage(lang, skipRender) {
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
  document.querySelectorAll(".lang-choice-btn").forEach((btn) => btn.classList.toggle("active", btn.getAttribute("data-lang") === lang));
  if (!skipRender) { renderSidebar(); renderMessages(); }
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
document.getElementById("openSettingsBtn").onclick = () => { if (window.innerWidth <= 820) collapseSidebarOutside(); settingsModal.classList.remove("hide"); };
document.getElementById("closeSettingsBtn").onclick = () => settingsModal.classList.add("hide");
settingsModal.onclick = (e) => { if (e.target === settingsModal) settingsModal.classList.add("hide"); };
document.getElementById("modeDarkBtn").onclick = () => applyThemeMode("dark");
document.getElementById("modeLightBtn").onclick = () => applyThemeMode("light");
document.querySelectorAll(".lang-choice-btn").forEach((btn) => { btn.onclick = () => applyLanguage(btn.getAttribute("data-lang")); });

function showAppToast(msg, isError) {
  const toast = document.getElementById("appToast");
  if (!toast) return;
  toast.className = "app-toast" + (isError ? " error-toast" : "");
  toast.innerHTML = '<i class="bx ' + (isError ? 'bx-error-circle' : 'bx-info-circle') + '"></i><span>' + msg + '</span>';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hide"), 2200);
}

function openCustomModal({ title, desc, showInput, defaultValue, isDanger, onConfirm }) {
  const modal = document.getElementById("customModal"), mTitle = document.getElementById("modalTitle"), mDesc = document.getElementById("modalDesc"), mInput = document.getElementById("modalInput"), cancelBtn = document.getElementById("modalCancelBtn"), confirmBtn = document.getElementById("modalConfirmBtn");
  mTitle.innerText = title;
  if (desc) { mDesc.innerText = desc; mDesc.classList.remove("hide"); } else { mDesc.classList.add("hide"); }
  if (showInput) { mInput.value = defaultValue || ""; mInput.classList.remove("hide"); } else { mInput.classList.add("hide"); }
  confirmBtn.className = "modal-btn " + (isDanger ? "danger" : "confirm");
  modal.classList.remove("hide");
  if (showInput) setTimeout(() => mInput.focus(), 50);
  const close = () => modal.classList.add("hide");
  cancelBtn.onclick = close;
  modal.onclick = (e) => { if (e.target === modal) close(); };
  confirmBtn.onclick = () => { close(); if (onConfirm) onConfirm(showInput ? mInput.value.trim() : true); };
}

function collapseSidebarOutside() {
  if (window.innerWidth <= 820) { sidebarEl.classList.remove("open"); if (sidebarOverlay) sidebarOverlay.classList.add("hide"); }
  else if (!sidebarEl.classList.contains("collapsed")) { sidebarEl.classList.add("collapsed"); }
}

if (sidebarOverlay) sidebarOverlay.onclick = collapseSidebarOutside;
if (mainArea) mainArea.addEventListener("click", (e) => { if (!e.target.closest("#openSidebarMobile") && !e.target.closest("#sidebar")) collapseSidebarOutside(); });
document.getElementById("openSidebarMobile").onclick = (e) => { e.stopPropagation(); sidebarEl.classList.remove("collapsed"); sidebarEl.classList.add("open"); if (sidebarOverlay) sidebarOverlay.classList.remove("hide"); };
document.getElementById("toggleSidebar").onclick = (e) => { e.stopPropagation(); if (window.innerWidth <= 820) collapseSidebarOutside(); else sidebarEl.classList.toggle("collapsed"); };


document.addEventListener("click", (e) => {
  if (openDropdownId !== null && !e.target.closest(".dots-menu-btn") && !e.target.closest(".slot-dropdown")) {
    openDropdownId = null;
    renderSidebar();
  }
  if (plusDropdown && !plusDropdown.classList.contains("hide")) {
    if (!plusMenuBtn.contains(e.target) && !plusDropdown.contains(e.target)) plusDropdown.classList.add("hide");
  }
});

plusMenuBtn.onclick = (e) => { e.stopPropagation(); plusDropdown.classList.toggle("hide"); };

function setDrawMode(enabled) {
  isDrawMode = enabled;
  imageModeChip.classList.toggle("hide", !enabled);
  promptInput.placeholder = enabled ? t("drawPlaceholder") : t("askPlaceholder");
  if (enabled) promptInput.focus();
}

optCreateImage.onclick = () => { plusDropdown.classList.add("hide"); setDrawMode(true); };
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
const videoStudioPlayer = document.getElementById("videoStudioPlayer");
const toggleBrushToolBtn = document.getElementById("toggleBrushToolBtn");
const undoBrushBtn = document.getElementById("undoBrushBtn");
const brushControlsBar = document.getElementById("brushControlsBar");
const brushSizeSlider = document.getElementById("brushSizeSlider");

let isBrushActive = false, isDrawingStroke = false, brushColor = "#3b82f6", canvasHistory = [];
let currentStudioMediaType = "image", currentStudioVideoUrl = "";

function openMediaStudio(src, mediaType = "image") {
  if (!imageStudioModal) return;
  currentStudioMediaType = mediaType;
  isBrushActive = false;
  canvasHistory = [];
  toggleBrushToolBtn.classList.remove("active");
  brushControlsBar.classList.add("hide");
  undoBrushBtn.classList.add("hide");

  if (mediaType === "video") {
    currentStudioVideoUrl = src;
    imageStudioCanvas.classList.add("hide");
    toggleBrushToolBtn.classList.add("hide");
    if (videoStudioPlayer) {
      videoStudioPlayer.src = src;
      videoStudioPlayer.classList.remove("hide");
    }
    imageStudioModal.classList.remove("hide");
    return;
  }

  if (videoStudioPlayer) {
    videoStudioPlayer.pause();
    videoStudioPlayer.src = "";
    videoStudioPlayer.classList.add("hide");
  }
  imageStudioCanvas.classList.remove("hide");
  toggleBrushToolBtn.classList.remove("hide");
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
  img.src = src;
}

function openImageStudio(imgUrl) { openMediaStudio(imgUrl, "image"); }

if (document.getElementById("closeImgStudioBtn")) {
  document.getElementById("closeImgStudioBtn").onclick = () => {
    if (videoStudioPlayer) { videoStudioPlayer.pause(); videoStudioPlayer.src = ""; }
    imageStudioModal.classList.add("hide");
  };
}

if (toggleBrushToolBtn) {
  toggleBrushToolBtn.onclick = () => {
    if (currentStudioMediaType === "video") return;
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
  const cx = e.touches ? e.touches[0].clientX : e.clientX;
  const cy = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (cx - rect.left) * (imageStudioCanvas.width / rect.width),
    y: (cy - rect.top) * (imageStudioCanvas.height / rect.height)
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
      const a = document.createElement("a");
      if (currentStudioMediaType === "video" && currentStudioVideoUrl) {
        a.href = currentStudioVideoUrl;
        a.download = "L2.1-Video-" + Date.now() + ".mp4";
      } else {
        a.href = imageStudioCanvas.toDataURL("image/png");
        a.download = "L2.1-Image-" + Date.now() + ".png";
      }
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
  let cleaned = cleanScientificText(txt);
  const markerColors = ["hl-accent", "hl-accent", "hl-blue", "hl-green", "hl-pink", "hl-purple", "hl-yellow"];
  let mIdx = 0;
  cleaned = cleaned.replace(/==([^=\n]+)==/g, (_, word) => {
    const cls = markerColors[mIdx++ % markerColors.length];
    return '<mark class="hl-marker ' + cls + '">' + word + '</mark>';
  });
  cleaned = cleaned.replace(/\[\[([^\[\]\n]+)\]\]/g, '<span class="mini-frame-box">$1</span>');
  cleaned = cleaned.replace(/\{classic:([^}]+)\}/g, '<span class="font-classic">$1</span>');
  cleaned = cleaned.replace(/\{mono:([^}]+)\}/g, '<span class="font-mono">$1</span>');
  if (typeof marked !== "undefined") {
    marked.setOptions({ gfm: true, breaks: true });
    return marked.parse(cleaned).replace(/<a href=/g, '<a target="_blank" rel="noopener noreferrer" href=');
  }
  return cleaned;
}


function svgToPngAndOpen(svgEl) {
  try {
    const xml = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = (img.width || 400) * 2;
      c.height = (img.height || 300) * 2;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#171717";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      openMediaStudio(c.toDataURL("image/png"), "image");
    };
    img.src = url;
  } catch (e) {}
}

function renderInteractiveCharts(containerEl) {
  containerEl.querySelectorAll("pre").forEach((pre) => {
    const codeEl = pre.querySelector("code");
    const raw = (codeEl ? codeEl.textContent : pre.textContent).trim();

    if ((codeEl && codeEl.className.includes("svg")) || (raw.startsWith("<svg") && raw.endsWith("</svg>"))) {
      const wrap = document.createElement("div");
      wrap.className = "svg-shape-wrap";
      wrap.style.cursor = "zoom-in";
      wrap.innerHTML = raw;
      const svgEl = wrap.querySelector("svg");
      if (svgEl) wrap.onclick = () => svgToPngAndOpen(svgEl);
      pre.replaceWith(wrap);
      return;
    }

    const isChartLang = (codeEl && codeEl.className.includes("chart")) || (raw.includes("{") && raw.includes('"datasets"') && raw.includes('"labels"'));
    if (!isChartLang) return;
    try {
      const jsonStart = raw.indexOf("{"), jsonEnd = raw.lastIndexOf("}");
      if (jsonStart === -1 || jsonEnd === -1) return;
      const cfg = JSON.parse(raw.slice(jsonStart, jsonEnd + 1).replace(/,\s*([}\]])/g, "$1"));

      const wrap = document.createElement("div");
      wrap.className = "chart-box-wrap";
      wrap.dir = "ltr";
      wrap.style.cursor = "zoom-in";
      const dpr = Math.max(2, window.devicePixelRatio || 2);
      const cssW = 520, cssH = 270;
      const canvas = document.createElement("canvas");
      canvas.width = cssW * dpr; canvas.height = cssH * dpr;
      canvas.style.width = "100%"; canvas.style.maxWidth = cssW + "px"; canvas.style.height = "auto";
      wrap.appendChild(canvas);
      pre.replaceWith(wrap);

      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      const isLight = document.body.classList.contains("light_mode");
      const textCol = isLight ? "#1e293b" : "#f1f5f9";
      const gridCol = isLight ? "rgba(0,0,0,0.09)" : "rgba(255,255,255,0.09)";
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--theme-accent").trim() || "#60a5fa";
      const lineCol = accent === "#ffffff" ? "#60a5fa" : accent;
      const palette = [lineCol, "#10b981", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4", "#ef4444"];

      ctx.fillStyle = isLight ? "#ffffff" : "#1e1f22";
      ctx.fillRect(0, 0, cssW, cssH);

      const labels = cfg.labels || [], ds = (cfg.datasets && cfg.datasets[0]) || { data: [] }, vals = (ds.data || []).map(Number);
      ctx.fillStyle = textCol; ctx.font = "bold 14px Cairo, sans-serif"; ctx.textAlign = "center";
      if (cfg.title) ctx.fillText(cfg.title, cssW / 2, 22);

      if (cfg.type === "pie" || cfg.type === "doughnut") {
        const total = vals.reduce((a, b) => a + Math.max(0, b), 0) || 1;
        const cx = cssW * 0.36, cy = cssH * 0.56, r = Math.min(cssW, cssH) * 0.34;
        let startAng = -Math.PI / 2;
        vals.forEach((v, i) => {
          const slice = (Math.max(0, v) / total) * Math.PI * 2;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, startAng, startAng + slice); ctx.closePath();
          ctx.fillStyle = palette[i % palette.length]; ctx.fill();
          ctx.strokeStyle = isLight ? "#ffffff" : "#1e1f22"; ctx.lineWidth = 2; ctx.stroke();
          startAng += slice;
        });
        if (cfg.type === "doughnut") { ctx.beginPath(); ctx.arc(cx, cy, r * 0.52, 0, Math.PI * 2); ctx.fillStyle = isLight ? "#ffffff" : "#1e1f22"; ctx.fill(); }
        vals.forEach((v, i) => {
          const ly = 54 + i * 24; if (ly > cssH - 12) return;
          const pct = Math.round((Math.max(0, v) / total) * 100);
          ctx.fillStyle = palette[i % palette.length]; ctx.fillRect(cssW * 0.64, ly - 10, 12, 12);
          ctx.fillStyle = textCol; ctx.font = "600 12px Cairo, sans-serif"; ctx.textAlign = "left";
          ctx.fillText((labels[i] || ("Item " + (i + 1))) + " (" + pct + "%)", cssW * 0.64 + 18, ly);
        });
      } else {
        const padL = 48, padR = 22, padT = 38, padB = 34, w = cssW - padL - padR, h = cssH - padT - padB;
        const minV = Math.min(0, ...vals), maxV = Math.max(1, ...vals), range = (maxV - minV) || 1;
        ctx.strokeStyle = gridCol; ctx.lineWidth = 1;
        for (let g = 0; g <= 4; g++) {
          const gy = padT + (h * g) / 4;
          ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + w, gy); ctx.stroke();
          ctx.fillStyle = textCol; ctx.font = "11px sans-serif"; ctx.textAlign = "right";
          ctx.fillText((maxV - (range * g) / 4).toFixed(1).replace(/\.0$/, ""), padL - 6, gy + 4);
        }
        const stepX = vals.length > 1 ? w / (vals.length - 1) : w / 2;
        if (cfg.type === "bar") {
          const bw = Math.min(38, (w / Math.max(1, vals.length)) * 0.58);
          vals.forEach((v, i) => {
            const x = padL + (w / vals.length) * i + (w / vals.length - bw) / 2;
            const y = padT + h - ((v - minV) / range) * h, y0 = padT + h - ((0 - minV) / range) * h;
            ctx.fillStyle = palette[i % palette.length]; ctx.fillRect(x, Math.min(y, y0), bw, Math.abs(y0 - y) || 2);
            ctx.fillStyle = textCol; ctx.textAlign = "center";
            if (labels[i] !== undefined) ctx.fillText(String(labels[i]), x + bw / 2, padT + h + 18);
          });
        } else {
          ctx.strokeStyle = lineCol; ctx.lineWidth = 2.8; ctx.lineJoin = "round"; ctx.lineCap = "round";
          ctx.beginPath();
          vals.forEach((v, i) => {
            const x = padL + i * stepX, y = padT + h - ((v - minV) / range) * h;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          });
          ctx.stroke();
          vals.forEach((v, i) => {
            const x = padL + i * stepX, y = padT + h - ((v - minV) / range) * h;
            ctx.fillStyle = lineCol; ctx.beginPath(); ctx.arc(x, y, 4.2, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = textCol; ctx.textAlign = "center";
            if (labels[i] !== undefined) ctx.fillText(String(labels[i]), x, padT + h + 18);
          });
        }
      }
      wrap.onclick = () => openMediaStudio(canvas.toDataURL("image/png"), "image");
    } catch (e) {}
  });
}



async function hydrateWikiImages(containerEl) {
  const matches = [...containerEl.textContent.matchAll(/\[WIKI_IMG:\s*([^\]]+)\]/g)];
  if (matches.length === 0) return;

  const walker = document.createTreeWalker(containerEl, NodeFilter.SHOW_TEXT);
  const textNodes = []; let node;
  while ((node = walker.nextNode())) textNodes.push(node);
  textNodes.forEach((tn) => { tn.nodeValue = tn.nodeValue.replace(/\[WIKI_IMG:\s*[^\]]+\]/g, "").trim(); });

  const limited = matches.slice(0, 7);
  const fetchedItems = [];
  for (const m of limited) {
    const query = m[1].trim();
    try {
      const url = "https://commons" + d + "wikimedia" + d + "org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap+" + encodeURIComponent(query) + "&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=600&format=json&origin=*";
      const data = await (await fetch(url)).json();
      const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
      const info = pages[0]?.imageinfo?.[0];
      if (info?.thumburl || info?.url) fetchedItems.push({ src: info.thumburl || info.url, title: query });
    } catch (e) {}
  }
  if (fetchedItems.length === 0) return;

  const gallery = document.createElement("div");
  gallery.className = "wiki-gallery-grid";
  fetchedItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "wiki-thumb-item";
    card.innerHTML = '<img src="' + item.src + '" alt="' + item.title + '" /><div class="wiki-thumb-caption">' + item.title + '</div>';
    card.onclick = () => openMediaStudio(item.src, "image");
    gallery.appendChild(card);
  });
  containerEl.prepend(gallery);
}

function enhanceCodeBlocks() {
  document.querySelectorAll("pre").forEach((pre) => {
    if (pre.querySelector(".code-copy-header") || pre.querySelector("code.language-chart") || pre.querySelector("code.language-svg") || pre.innerText.includes('"datasets"')) return;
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
    div.onclick = () => { activeChatId = chat.id; openDropdownId = null; syncSendButtonForActiveChat(); renderSidebar(); renderMessages(); if (window.innerWidth <= 820) collapseSidebarOutside(); };
    div.querySelector(".dots-menu-btn").onclick = (e) => { e.stopPropagation(); openDropdownId = isMenuOpen ? null : chat.id; renderSidebar(); };
    if (isMenuOpen) {
      div.querySelector(".rename-opt").onclick = (e) => {
        e.stopPropagation(); openDropdownId = null; renderSidebar();
        openCustomModal({ title: t("renameTitle"), showInput: true, defaultValue: chat.title, onConfirm: (newName) => { if (newName) { chat.title = newName; saveChats(); renderSidebar(); } } });
      };
      div.querySelector(".del-opt").onclick = (e) => {
        e.stopPropagation(); openDropdownId = null; renderSidebar();
        openCustomModal({ title: t("deleteTitle"), desc: t("deleteDesc"), isDanger: true, onConfirm: () => {
          chats = chats.filter(c => c.id !== chat.id);
          if (chats.length === 0) chats = [{ id: Date.now(), title: t("newChat"), messages: [] }];
          if (activeChatId === chat.id) activeChatId = chats[0].id;
          saveChats(); syncSendButtonForActiveChat(); renderSidebar(); renderMessages();
        }});
      };
    }
    chatSlotsEl.appendChild(div);
  });
}

function renderMessages() {
  const chat = getActiveChat();
  if (!chat || chat.messages.length === 0) { welcomeScreen.classList.remove("hide"); chatMessagesEl.classList.add("hide"); chatMessagesEl.innerHTML = ""; return; }
  welcomeScreen.classList.add("hide"); chatMessagesEl.classList.remove("hide"); chatMessagesEl.innerHTML = "";

  chat.messages.forEach((m, idx) => {
    const msgDiv = document.createElement("div");

    if (m.role === "deleted_notice") {
      msgDiv.className = "msg msg--user";
      msgDiv.innerHTML = '<div class="deleted-msg-banner"><span>' + (DELETED_LABELS[currentLang] || DELETED_LABELS.ar) + '</span><button type="button" class="deleted-banner-close" title="إخفاء"><i class="bx bx-x"></i></button></div>';
      msgDiv.querySelector(".deleted-banner-close").onclick = () => { chat.messages.splice(idx, 1); saveChats(); renderMessages(); };
      chatMessagesEl.appendChild(msgDiv);
      return;
    }

    msgDiv.className = "msg " + (m.role === "user" ? "msg--user" : "msg--bot");

    if (m.role === "user") {
      let userHtml = "";
      if (m.attachments && m.attachments.length > 0) {
        m.attachments.forEach((att, aIdx) => {
          if (att.type === "image" && att.previewUrl) {
            userHtml += '<img src="' + att.previewUrl + '" class="user-att-media" data-aidx="' + aIdx + '" style="max-width:210px; border-radius:12px; display:block; margin-bottom:8px; cursor:zoom-in;" />';
          } else if (att.previewUrl) {
            userHtml += '<div class="user-att-video" data-aidx="' + aIdx + '" style="background:rgba(255,255,255,0.12); padding:8px 12px; border-radius:10px; font-size:0.84rem; margin-bottom:8px; cursor:pointer; display:flex; align-items:center; gap:6px;"><i class="bx bx-play-circle" style="font-size:1.2rem;"></i><span>' + att.name + '</span></div>';
          }
        });
      }
      userHtml += '<div>' + m.text + '</div>';

      const hasBotReply = chat.messages[idx + 1] && chat.messages[idx + 1].role === "model";
      const delBtnHtml = hasBotReply ? '<button type="button" class="action-chip-btn del-user-msg-btn" title="حذف الرسالة"><i class="bx bx-trash"></i></button>' : '';

      msgDiv.innerHTML = '<div class="msg__user-bubble">' + userHtml + '</div>' +
        '<div class="msg-actions-row"><button type="button" class="action-chip-btn copy-btn"><i class="bx bx-copy"></i></button>' + delBtnHtml + '</div>';

      msgDiv.querySelectorAll(".user-att-media").forEach((imgEl) => {
        imgEl.onclick = () => openMediaStudio(imgEl.src, "image");
      });
      msgDiv.querySelectorAll(".user-att-video").forEach((vidEl) => {
        vidEl.onclick = () => {
          const att = m.attachments[Number(vidEl.getAttribute("data-aidx"))];
          if (att && att.previewUrl) openMediaStudio(att.previewUrl, "video");
        };
      });

      const delBtn = msgDiv.querySelector(".del-user-msg-btn");
      if (delBtn) delBtn.onclick = () => { if (thinkingChatId !== null) return; chat.messages.splice(idx, 2, { role: "deleted_notice" }); saveChats(); renderMessages(); };
    } else {
      let botHtml = "";
      if (!m.isError) botHtml += '<div class="thought-done-header"><i class="bx bx-bulb bulb-icon"></i><span>' + t("thoughtDone") + '</span></div>';
      if (m.imageUrl) botHtml += '<div class="msg__bot-content"><img src="' + m.imageUrl + '" class="chat-generated-img" /></div>';
      else if (m.isError) botHtml += '<div class="msg__error-box"><i class="bx bx-error-circle" style="font-size:1.25rem;"></i><span>' + m.text + '</span></div>';
      else botHtml += '<div class="msg__bot-content">' + parseText(m.text) + '</div>';

      const likeClass = m.liked ? "action-chip-btn like-btn liked" : "action-chip-btn like-btn";
      const actionsHtml = !m.imageUrl ? '<div class="msg-actions-row"><button type="button" class="action-chip-btn copy-btn"><i class="bx bx-copy"></i></button><button type="button" class="' + likeClass + '"><i class="bx ' + (m.liked ? 'bxs-like' : 'bx-like') + '"></i></button><button type="button" class="action-chip-btn regen-btn"><i class="bx bx-refresh"></i></button></div>' : '';

      msgDiv.innerHTML = botHtml + actionsHtml;
      const botContentEl = msgDiv.querySelector(".msg__bot-content");
      if (botContentEl && !m.imageUrl && !m.isError) { renderInteractiveCharts(botContentEl); hydrateWikiImages(botContentEl); }

      const genImg = msgDiv.querySelector(".chat-generated-img");
      if (genImg) genImg.onclick = () => openMediaStudio(m.imageUrl, "image");
      const likeBtn = msgDiv.querySelector(".like-btn");
      if (likeBtn) likeBtn.onclick = () => { m.liked = !m.liked; saveChats(); renderMessages(); };
      const regenBtn = msgDiv.querySelector(".regen-btn");
      if (regenBtn) regenBtn.onclick = () => {
        if (thinkingChatId !== null) return;
        const prevUserMsg = chat.messages[idx - 1];


        async function hydrateWikiImages(containerEl) {
  const matches = [...containerEl.textContent.matchAll(/\[WIKI_IMG:\s*([^\]]+)\]/g)];
  if (matches.length === 0) return;

  const walker = document.createTreeWalker(containerEl, NodeFilter.SHOW_TEXT);
  const textNodes = new Array();
  let node;
  while ((node = walker.nextNode())) textNodes.push(node);
  textNodes.forEach((tn) => { tn.nodeValue = tn.nodeValue.replace(/\[WIKI_IMG:\s*[^\]]+\]/g, "").trim(); });

  const limited = matches.slice(0, 7);
  const fetchedItems = new Array();
  for (const m of limited) {
    const query = m[1].trim();
    try {
      const url = "https://commons" + d + "wikimedia" + d + "org/w/api.php?action=query&generator=search&gsrsearch=filetype:bitmap+" + encodeURIComponent(query) + "&gsrnamespace=6&gsrlimit=1&prop=imageinfo&iiprop=url&iiurlwidth=600&format=json&origin=*";
      const data = await (await fetch(url)).json();
      const pages = data?.query?.pages ? Object.values(data.query.pages) : new Array();
      const info = pages[0]?.imageinfo?.[0];
      if (info?.thumburl || info?.url) fetchedItems.push({ src: info.thumburl || info.url, title: query });
    } catch (e) {}
  }
  if (fetchedItems.length === 0) return;

  const gallery = document.createElement("div");
  gallery.className = "wiki-gallery-grid";
  fetchedItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "wiki-thumb-item";
    card.innerHTML = '<img src="' + item.src + '" alt="' + item.title + '" /><div class="wiki-thumb-caption">' + item.title + '</div>';
    card.onclick = () => openMediaStudio(item.src, "image");
    gallery.appendChild(card);
  });
  containerEl.prepend(gallery);
}


        function enhanceCodeBlocks() {
  document.querySelectorAll("pre").forEach((pre) => {
    if (pre.querySelector(".code-copy-header") || pre.querySelector("code.language-chart") || pre.querySelector("code.language-svg") || pre.innerText.includes('"datasets"')) return;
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
    div.onclick = () => { activeChatId = chat.id; openDropdownId = null; syncSendButtonForActiveChat(); renderSidebar(); renderMessages(); if (window.innerWidth <= 820) collapseSidebarOutside(); };
    div.querySelector(".dots-menu-btn").onclick = (e) => { e.stopPropagation(); openDropdownId = isMenuOpen ? null : chat.id; renderSidebar(); };
    if (isMenuOpen) {
      div.querySelector(".rename-opt").onclick = (e) => {
        e.stopPropagation(); openDropdownId = null; renderSidebar();
        openCustomModal({ title: t("renameTitle"), showInput: true, defaultValue: chat.title, onConfirm: (newName) => { if (newName) { chat.title = newName; saveChats(); renderSidebar(); } } });
      };
      div.querySelector(".del-opt").onclick = (e) => {
        e.stopPropagation(); openDropdownId = null; renderSidebar();
        openCustomModal({ title: t("deleteTitle"), desc: t("deleteDesc"), isDanger: true, onConfirm: () => {
          chats = chats.filter(c => c.id !== chat.id);
          if (chats.length === 0) chats = [{ id: Date.now(), title: t("newChat"), messages: new Array() }];
          if (activeChatId === chat.id) activeChatId = chats[0].id;
          saveChats(); syncSendButtonForActiveChat(); renderSidebar(); renderMessages();
        }});
      };
    }
    chatSlotsEl.appendChild(div);
  });
}


        function renderMessages() {
  const chat = getActiveChat();
  if (!chat || chat.messages.length === 0) { welcomeScreen.classList.remove("hide"); chatMessagesEl.classList.add("hide"); chatMessagesEl.innerHTML = ""; return; }
  welcomeScreen.classList.add("hide"); chatMessagesEl.classList.remove("hide"); chatMessagesEl.innerHTML = "";

  chat.messages.forEach((m, idx) => {
    const msgDiv = document.createElement("div");
    if (m.role === "deleted_notice") {
      msgDiv.className = "msg msg--user";
      msgDiv.innerHTML = '<div class="deleted-msg-banner"><span>' + (DELETED_LABELS[currentLang] || DELETED_LABELS.ar) + '</span><button type="button" class="deleted-banner-close" title="إخفاء"><i class="bx bx-x"></i></button></div>';
      msgDiv.querySelector(".deleted-banner-close").onclick = () => { chat.messages.splice(idx, 1); saveChats(); renderMessages(); };
      chatMessagesEl.appendChild(msgDiv);
      return;
    }

    msgDiv.className = "msg " + (m.role === "user" ? "msg--user" : "msg--bot");
    if (m.role === "user") {
      let userHtml = "";
      if (m.attachments && m.attachments.length > 0) {
        m.attachments.forEach((att, aIdx) => {
          if (att.type === "image" && att.previewUrl) userHtml += '<img src="' + att.previewUrl + '" class="user-att-media" data-aidx="' + aIdx + '" style="max-width:210px; border-radius:12px; display:block; margin-bottom:8px; cursor:zoom-in;" />';
          else if (att.previewUrl) userHtml += '<div class="user-att-video" data-aidx="' + aIdx + '" style="background:rgba(255,255,255,0.12); padding:8px 12px; border-radius:10px; font-size:0.84rem; margin-bottom:8px; cursor:pointer; display:flex; align-items:center; gap:6px;"><i class="bx bx-play-circle" style="font-size:1.2rem;"></i><span>' + att.name + '</span></div>';
        });
      }
      userHtml += '<div>' + m.text + '</div>';
      const hasBotReply = chat.messages[idx + 1] && chat.messages[idx + 1].role === "model";
      const delBtnHtml = hasBotReply ? '<button type="button" class="action-chip-btn del-user-msg-btn" title="حذف الرسالة"><i class="bx bx-trash"></i></button>' : '';
      msgDiv.innerHTML = '<div class="msg__user-bubble">' + userHtml + '</div><div class="msg-actions-row"><button type="button" class="action-chip-btn copy-btn"><i class="bx bx-copy"></i></button>' + delBtnHtml + '</div>';

      msgDiv.querySelectorAll(".user-att-media").forEach((imgEl) => { imgEl.onclick = () => openMediaStudio(imgEl.src, "image"); });
      msgDiv.querySelectorAll(".user-att-video").forEach((vidEl) => {
        vidEl.onclick = () => { const att = m.attachments[Number(vidEl.getAttribute("data-aidx"))]; if (att && att.previewUrl) openMediaStudio(att.previewUrl, "video"); };
      });
      const delBtn = msgDiv.querySelector(".del-user-msg-btn");
      if (delBtn) delBtn.onclick = () => { if (thinkingChatId !== null) return; chat.messages.splice(idx, 2, { role: "deleted_notice" }); saveChats(); renderMessages(); };
    } else {
      let botHtml = "";
      if (!m.isError) botHtml += '<div class="thought-done-header"><i class="bx bx-bulb bulb-icon"></i><span>' + t("thoughtDone") + '</span></div>';
      if (m.imageUrl) botHtml += '<div class="msg__bot-content"><img src="' + m.imageUrl + '" class="chat-generated-img" /></div>';
      else if (m.isError) botHtml += '<div class="msg__error-box"><i class="bx bx-error-circle" style="font-size:1.25rem;"></i><span>' + m.text + '</span></div>';
      else botHtml += '<div class="msg__bot-content">' + parseText(m.text) + '</div>';

      const likeClass = m.liked ? "action-chip-btn like-btn liked" : "action-chip-btn like-btn";
      const actionsHtml = !m.imageUrl ? '<div class="msg-actions-row"><button type="button" class="action-chip-btn copy-btn"><i class="bx bx-copy"></i></button><button type="button" class="' + likeClass + '"><i class="bx ' + (m.liked ? 'bxs-like' : 'bx-like') + '"></i></button><button type="button" class="action-chip-btn regen-btn"><i class="bx bx-refresh"></i></button></div>' : '';
      msgDiv.innerHTML = botHtml + actionsHtml;

      const botContentEl = msgDiv.querySelector(".msg__bot-content");
      if (botContentEl && !m.imageUrl && !m.isError) { renderInteractiveCharts(botContentEl); hydrateWikiImages(botContentEl); }
      const genImg = msgDiv.querySelector(".chat-generated-img");
      if (genImg) genImg.onclick = () => openMediaStudio(m.imageUrl, "image");
      const likeBtn = msgDiv.querySelector(".like-btn");
      if (likeBtn) likeBtn.onclick = () => { m.liked = !m.liked; saveChats(); renderMessages(); };
      const regenBtn = msgDiv.querySelector(".regen-btn");
      if (regenBtn) regenBtn.onclick = () => {
        if (thinkingChatId !== null) return;
        const prevUserMsg = chat.messages[idx - 1];
        if (prevUserMsg && prevUserMsg.role === "user") { chat.messages.splice(idx - 1, 2); saveChats(); handleSend(prevUserMsg.text); }
      };
    }

    const copyBtn = msgDiv.querySelector(".copy-btn");
    if (copyBtn) copyBtn.onclick = () => { navigator.clipboard.writeText(m.text); copyBtn.innerHTML = '<i class="bx bx-check" style="color:#34d399;"></i>'; setTimeout(() => { copyBtn.innerHTML = '<i class="bx bx-copy"></i>'; }, 1600); };
    chatMessagesEl.appendChild(msgDiv);
  });

  if (typeof hljs !== "undefined") hljs.highlightAll();
  enhanceCodeBlocks();
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}


        document.getElementById("newChatBtn").onclick = () => {
  if (chats.length >= 3) { showAppToast(t("maxChatsErr"), true); return; }
  const nc = { id: Date.now(), title: t("newChat"), messages: new Array() };
  chats.push(nc); activeChatId = nc.id; saveChats(); syncSendButtonForActiveChat(); renderSidebar(); renderMessages();
};

function syncSendButtonForActiveChat() {
  const isThisChatThinking = (thinkingChatId !== null && thinkingChatId === activeChatId);
  sendBtn.type = isThisChatThinking ? "button" : "submit";
  sendBtnIcon.className = isThisChatThinking ? "bx bx-stop" : "bx bx-up-arrow-alt";
}

sendBtn.onclick = (e) => {
  if (thinkingChatId !== null && thinkingChatId === activeChatId && currentAbortController) { e.preventDefault(); currentAbortController.abort(); }
};

function createThinkingRow(isImageMode) {
  const wrap = document.createElement("div"); wrap.className = "msg msg--bot";
  let html = '<div class="thinking-row"><div class="white-orbs"><span></span><span></span><span></span></div><span class="thinking-label">' + (isImageMode ? t("drawing") : t("thinking")) + '</span></div>';
  if (isImageMode) html += '<div class="image-gen-skeleton"></div>';
  wrap.innerHTML = html;
  return wrap;
}

function stampImageWithBrand(rawImgUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const w = img.naturalWidth || 768, h = img.naturalHeight || 768;
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        const ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);

        const boxW = Math.round(w * 0.27), boxH = Math.round(h * 0.068);
        const bx = w - boxW, by = h - boxH;
        const accent = getComputedStyle(document.documentElement).getPropertyValue("--theme-accent").trim() || "#60a5fa";

        ctx.fillStyle = "#000000";
        ctx.beginPath();
        ctx.roundRect(bx, by, boxW, boxH, [Math.round(boxH * 0.35), 0, 0, 0]);
        ctx.fill();

        ctx.strokeStyle = accent;
        ctx.lineWidth = Math.max(2, Math.round(w * 0.0025));
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = "800 " + Math.round(boxH * 0.46) + "px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("L2.1-Plus", bx + boxW / 2, by + boxH / 2 + 1);

        resolve(c.toDataURL("image/png"));
      } catch (e) { resolve(rawImgUrl); }
    };
    img.onerror = () => resolve(rawImgUrl);
    img.src = rawImgUrl;
  });
}

async function generateAndShowImage(promptEn, label, chat) {
  const seed = Math.floor(Math.random() * 999999);
  const imgUrl = "https://image" + d + "pollinations" + d + "ai/prompt/" + encodeURIComponent(promptEn) + "?width=768&height=768&model=flux&nologo=true&seed=" + seed;
  const res = await fetch(imgUrl);
  if (!res.ok) throw new Error("Image server busy");
  const blob = await res.blob();
  if (blob.size < 45000) throw new Error("Image server busy");
  const blobUrl = URL.createObjectURL(blob);
  const stampedUrl = await stampImageWithBrand(blobUrl);
  lastImageCreatedAt = Date.now();
  localStorage.setItem("lai_last_img_ts", String(lastImageCreatedAt));
  chat.messages.push({ role: "model", text: label, imageUrl: stampedUrl });
}


       async function handleSend(rawText) {
  const text = (rawText || "").trim();
  if ((!text && attachedFiles.length === 0) || thinkingChatId !== null) return;

  const enRegex = new RegExp("^[a-zA-Z0-9\\s.,?!'\"-]+$");
  if (/[\u3040-\u30ff\u4e00-\u9faf]/.test(text) && currentLang !== "ja") applyLanguage("ja");
  else if (/[\u0600-\u06FF]/.test(text) && currentLang !== "ar") applyLanguage("ar");
  else if (/[éèêëàâîïôùûüçœ]|\b(bonjour|salut|merci|comment|pourquoi|avec|dans)\b/i.test(text) && currentLang !== "fr") applyLanguage("fr");
  else if (enRegex.test(text) && /[a-zA-Z]{3,}/.test(text) && currentLang !== "en") applyLanguage("en");

  const isDirectImg = isDrawMode && attachedFiles.length === 0;
  if (isDirectImg && lastImageCreatedAt > 0) {
    const elapsedSec = Math.floor((Date.now() - lastImageCreatedAt) / 1000);
    if (elapsedSec < 45) { showAppToast(t("waitImgErr").replace("{s}", 45 - elapsedSec), true); return; }
  }

  promptInput.value = "";
  const targetChat = getActiveChat();
  thinkingChatId = targetChat.id;
  syncSendButtonForActiveChat();
  currentAbortController = new AbortController();
  const signal = currentAbortController.signal;

  const currentAttachments = [...attachedFiles];
  attachedFiles = new Array();
  renderAttachmentPreviews();

  const userText = text || "Analyze attachments";
  if (targetChat.messages.length === 0) targetChat.title = userText.slice(0, 22);

  targetChat.messages.push({
    role: "user",
    text: userText,
    attachments: currentAttachments.map((a) => ({ name: a.name, type: a.type, previewUrl: a.previewUrl }))
  });
  saveChats();
  renderSidebar();
  renderMessages();

  const thinkingRow = createThinkingRow(isDirectImg);
  if (activeChatId === targetChat.id) {
    chatMessagesEl.appendChild(thinkingRow);
    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
  }

  const FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-3-flash-preview"];

  try {
    if (isDirectImg) {
      const trRes = await fetch(getModelUrl(FALLBACK_MODELS.at(0)), {
        method: "POST", signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Translate to detailed English image prompt only: " + text }] }] })
      });
      const trData = await trRes.json();
      const eng = trData?.candidates?.at(0)?.content?.parts?.at(0)?.text?.trim() || text;
      await generateAndShowImage(eng, text, targetChat);
    } else {
      const selectedLangName = t("langName");
      const rules = "You are L2.1-Plus (L.ai), an advanced AI assistant developed by Anes Zedira (أنس زديرة). Never mention your developer's name unless explicitly asked who created or developed you.\n\nStrict Rules:\n1. Language & Completeness: Respond in " + selectedLangName + " with proper grammar and punctuation. Always provide complete answers without truncation.\n2. Clickable Blue Links: Whenever mentioning websites, resources, or search results, include real clickable Markdown links [Site Name](https://url) naturally.\n3. Optional Web Photos (Up to 7): Only when the user asks for photos/images OR when visual examples truly help explain a hard concept, output 1 to 7 tags in exact format: [WIKI_IMG: Exact English Subject Name]. Do NOT include image tags in normal chat.\n4. Visual Highlighting Tools: Use ==key term== for colorful highlighter marker, [[short note]] for a small frame, and <u>underlined</u> or **bold** text.\n5. Charts, Pie Charts, Tables & Shapes ONLY ON REQUEST: NEVER draw tables, charts, curves, bar graphs, pie charts, or SVG shapes unless EXPLICITLY requested. When requested, output ONLY valid JSON wrapped in ```chart and ```:\n   - Line: {\"type\":\"line\",\"title\":\"f(x) = x²\",\"labels\":[\"-2\",\"-1\",\"0\",\"1\",\"2\"],\"datasets\":[{\"label\":\"f(x)\",\"data\":[4,1,0,1,4]}]}\n   - Bar: {\"type\":\"bar\",\"title\":\"Title\",\"labels\":[\"A\",\"B\",\"C\"],\"datasets\":[{\"label\":\"Values\",\"data\":[10,25,15]}]}\n   - Pie: {\"type\":\"pie\",\"title\":\"Title\",\"labels\":[\"Part 1\",\"Part 2\",\"Part 3\"],\"datasets\":[{\"data\":[50,30,20]}]}\n6. Symbols: Write math/chemistry symbols directly in Unicode (π, √, x², H₂O) without $ signs.";

      const history = new Array();
      targetChat.messages.slice(-8, -1).forEach((m) => {
        if (m.role !== "deleted_notice" && !m.imageUrl && !m.isError) {
          history.push({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] });
        }
      });

      const parts = [{ text: userText }];
      const ytMatch = userText.match(/(https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\/[^\s]+)/i);
      if (ytMatch && ytMatch.at(1)) parts.push({ file_data: { file_uri: ytMatch.at(1) } });
      currentAttachments.forEach((att) => parts.push({ inline_data: { mime_type: att.mime, data: att.base64 } }));
      history.push({ role: "user", parts: parts });

      let reply = null, lastErrMsg = "Connection error";
      for (let i = 0; i < FALLBACK_MODELS.length; i++) {
        const res = await fetch(getModelUrl(FALLBACK_MODELS.at(i)), {
          method: "POST", signal, headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: rules }] },
            contents: history,
            generationConfig: { maxOutputTokens: 8192, temperature: currentAttachments.length > 0 ? 0.4 : 0.7 }
          })
        });
        const data = await res.json();
        const candidate = data?.candidates?.at(0);
        if (res.ok && candidate?.content?.parts?.at(0)?.text) {
          reply = candidate.content.parts.at(0).text;
          break;
        }
        lastErrMsg = data.error?.message || lastErrMsg;
      }
      if (!reply) throw new Error(lastErrMsg);
      targetChat.messages.push({ role: "model", text: reply });
    }
  } catch (err) {
    targetChat.messages.push({
      role: "model",
      text: err.name === "AbortError" ? t("stoppedMsg") : err.message,
      isError: true
    });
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
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let minX = c.width, minY = c.height, maxX = 0, maxY = 0;
    for (let y = 0; y < c.height; y++) {
      for (let x = 0; x < c.width; x++) {
        if (data[(y * c.width + x) * 4 + 3] > 10) {
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX > minX && maxY > minY) {
      const w = maxX - minX + 1, h = maxY - minY + 1, size = Math.max(w, h);
      const out = document.createElement("canvas");
      out.width = 64; out.height = 64;
      const octx = out.getContext("2d");
      const scale = 64 / size;
      octx.drawImage(c, minX, minY, w, h, (64 - w * scale) / 2, (64 - h * scale) / 2, w * scale, h * scale);
      let link = document.querySelector("link[rel*='icon']");
      if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
      link.href = out.toDataURL("image/png");
    }
  };
  img.src = "assets/logo.png?v=35";
})();
