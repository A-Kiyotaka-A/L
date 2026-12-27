const ENCODED_API_KEY = "QVEuQWI4Uk42S0ZzZnJyVDA2TjdhY3hXSTdhbEdrazR0RTRIQ0Ffc09ELU9zYll0d21YS3c=";
const d = ".";
const API_BASE_URL = "https://generativelanguage" + d + "googleapis" + d + "com/v1beta/models";
const MODEL_NAME = "gemini-3.5-flash-lite";
const API_URL = API_BASE_URL + "/" + MODEL_NAME + ":generateContent?key=" + atob(ENCODED_API_KEY);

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

if (localStorage.getItem("lai_theme") === "light") {
  document.body.classList.add("light_mode");
  const icon = document.getElementById("themeIcon");
  if (icon) icon.className = "bx bx-moon";
}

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
  promptInput.placeholder = enabled ? "صف الصورة التي تريد إنشاءها..." : "اسأل L";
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
      '<button type="button" class="preview-card-remove" title="إزالة"><i class="bx bx-x"></i></button>';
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
    if (attachedFiles.length >= 3) {
      showAppToast("الحد الأقصى هو 3 مرفقات في الرسالة الواحدة", true);
      break;
    }
    const file = fileList[i];
    if (file.size > 15 * 1024 * 1024) {
      showAppToast("حجم الملف يتجاوز 15 ميجابايت: " + file.name, true);
      continue;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const mime = file.type || "image/jpeg";
      const type = mime.startsWith("video/") ? "video" : "image";
      attachedFiles.push({
        name: file.name || "ملف مرفق",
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

// عارض ومحرر الصور الكامل (Image Studio Lightbox + الرسم بالقلم)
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
  img.onerror = () => showAppToast("تعذر فتح الصورة في المحرر", true);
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
      a.download = "L-ai-studio-" + Date.now() + ".png";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showAppToast("تم حفظ الصورة بنجاح");
    } catch (e) {
      showAppToast("تعذر حفظ الصورة", true);
    }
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

function enhanceCodeBlocks() {
  document.querySelectorAll("pre").forEach((pre) => {
    if (pre.querySelector(".code-copy-header")) return;
    const codeEl = pre.querySelector("code");
    if (!codeEl) return;
    const lang = [...codeEl.classList].find(c => c.startsWith("language-"))?.replace("language-", "") || "Code";
    const header = document.createElement("div");
    header.className = "code-copy-header";
    header.innerHTML = '<span>' + lang.toUpperCase() + '</span><button type="button" class="code-copy-btn"><i class="bx bx-copy"></i> نسخ الكود</button>';
    const btn = header.querySelector(".code-copy-btn");
    btn.onclick = () => {
      navigator.clipboard.writeText(codeEl.innerText);
      btn.innerHTML = '<i class="bx bx-check" style="color:#34d399;"></i> تم النسخ';
      setTimeout(() => { btn.innerHTML = '<i class="bx bx-copy"></i> نسخ الكود'; }, 1800);
    };
    pre.appendChild(header);
  });
}

function renderSidebar() {
  chatCounterEl.innerText = "المحادثات (" + chats.length + "/3)";
  chatSlotsEl.innerHTML = "";
  chats.forEach((chat) => {
    const div = document.createElement("div");
    div.className = "chat-slot" + (chat.id === activeChatId ? " active" : "");
    const isMenuOpen = openDropdownId === chat.id;
    const dropdownHtml = isMenuOpen
      ? '<div class="slot-dropdown"><button type="button" class="rename-opt"><i class="bx bx-pencil"></i> إعادة التسمية</button><button type="button" class="del-opt"><i class="bx bx-trash"></i> حذف المحادثة</button></div>'
      : '';
    div.innerHTML = '<div class="chat-slot__left"><i class="bx bx-message-square-detail"></i><span class="chat-slot__title hide-on-collapse">' + chat.title + '</span></div><button type="button" class="dots-menu-btn hide-on-collapse" title="خيارات"><i class="bx bx-dots-vertical-rounded"></i></button>' + dropdownHtml;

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
          title: "إعادة تسمية المحادثة",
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
          title: "حذف المحادثة",
          desc: "هل أنت متأكد من رغبتك في حذف هذه المحادثة نهائياً؟",
          isDanger: true,
          onConfirm: () => {
            chats = chats.filter(c => c.id !== chat.id);
            if (chats.length === 0) chats = [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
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
            userHtml += '<div style="background:rgba(255,255,255,0.1); padding:6px 10px; border-radius:8px; font-size:0.82rem; margin-bottom:6px;">مرفق: ' + att.name + '</div>';
          }
        });
      }
      userHtml += '<div>' + m.text + '</div>';
      msgDiv.innerHTML = '<div class="msg__user-bubble">' + userHtml + '</div>' +
        '<div class="msg-actions-row"><button type="button" class="action-chip-btn copy-btn" title="نسخ"><i class="bx bx-copy"></i></button></div>';
    } else {
      let botHtml = "";
      if (!m.isError) {
        botHtml += '<div class="thought-done-header"><i class="bx bx-bulb bulb-icon"></i><span>انتهى التفكير &gt;</span></div>';
      }

      if (m.imageUrl) {
        botHtml += '<div class="msg__bot-content"><img src="' + m.imageUrl + '" class="chat-generated-img" title="اضغط للتكبير أو التعديل بالقلم" /></div>';
      } else if (m.isError) {
        botHtml += '<div class="msg__error-box"><i class="bx bx-error-circle" style="font-size:1.25rem;"></i><span>' + m.text + '</span></div>';
      } else {
        botHtml += '<div class="msg__bot-content">' + parseText(m.text) + '</div>';
      }

      const likeClass = m.liked ? "action-chip-btn like-btn liked" : "action-chip-btn like-btn";
      const actionsHtml = !m.imageUrl ? '<div class="msg-actions-row">' +
        '<button type="button" class="action-chip-btn copy-btn" title="نسخ الرد"><i class="bx bx-copy"></i></button>' +
        '<button type="button" class="' + likeClass + '" title="إعجاب"><i class="bx ' + (m.liked ? 'bxs-like' : 'bx-like') + '"></i></button>' +
        '<button type="button" class="action-chip-btn regen-btn" title="إعادة توليد الرد"><i class="bx bx-refresh"></i></button>' +
        '</div>' : '';

      msgDiv.innerHTML = botHtml + actionsHtml;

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
    showAppToast("الحد الأقصى هو 3 محادثات! احذف محادثة أولاً.", true);
    return;
  }
  const nc = { id: Date.now(), title: "محادثة " + (chats.length + 1), messages: [] };
  chats.push(nc); activeChatId = nc.id; saveChats(); syncSendButtonForActiveChat(); renderSidebar(); renderMessages();
};

document.getElementById("themeToggler").onclick = () => {
  const isLight = document.body.classList.toggle("light_mode");
  localStorage.setItem("lai_theme", isLight ? "light" : "dark");
  const icon = document.getElementById("themeIcon");
  if (icon) icon.className = isLight ? "bx bx-moon" : "bx bx-sun";
};

function syncSendButtonForActiveChat() {
  const isThisChatThinking = (thinkingChatId !== null && thinkingChatId === activeChatId);
  if (isThisChatThinking) {
    sendBtn.classList.add("stop-state");
    sendBtn.type = "button";
    sendBtn.title = "إيقاف التفكير";
    sendBtnIcon.className = "bx bx-stop";
  } else {
    sendBtn.classList.remove("stop-state");
    sendBtn.type = "submit";
    sendBtn.title = "إرسال";
    sendBtnIcon.className = "bx bx-up-arrow-alt";
  }
}

sendBtn.onclick = (e) => {
  if (thinkingChatId !== null && thinkingChatId === activeChatId && currentAbortController) {
    e.preventDefault();
    currentAbortController.abort();
  }
};

function createThinkingRow(isImageMode) {
  const wrap = document.createElement("div");
  wrap.className = "msg msg--bot";
  let html = '<div class="thinking-row">' +
    '<div class="white-orbs"><span></span><span></span><span></span></div>' +
    '<span class="thinking-label">' + (isImageMode ? "جاري صناعة الصورة..." : "في التفكير...") + '</span>' +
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
  if (!res.ok) throw new Error("خادم الصور مشغول حالياً، يرجى المحاولة بعد قليل.");
  const blob = await res.blob();
  if (blob.size < 45000) {
    throw new Error("خادم الصور مزدحم حالياً، يرجى الانتظار قليلاً والمحاولة مجدداً.");
  }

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
      showAppToast("عليك انتظار " + remaining + " ثانية لإعادة إنشاء صورة", true);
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

  const userText = text || "حلل هذه المرفقات واشرح محتواها بالتفصيل";
  if (targetChat.messages.length === 0) targetChat.title = userText.slice(0, 22);

  targetChat.messages.push({
    role: "user",
    text: userText,
    attachments: currentAttachments.map((a) => ({ name: a.name, type: a.type, previewUrl: a.previewUrl }))
  });
  saveChats(); renderSidebar(); renderMessages();

  const thinkingRow = createThinkingRow(isDirectImg);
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
      const rules = "أنت L.ai، مساعد ذكي متطور. مطورك وصانعك هو أنس زديرة (Anes.Zedira)، ولا تذكر اسمه أبداً إلا إذا سألك المستخدم صراحةً من صنعك أو من مطورك. التزم بدقة بهذه القواعد:\n1. مطابقة اللغة وعلامات الترقيم: اكتشف لغة رسالة المستخدم (عربية، فرنسية، إنجليزية، إلخ) وأجب بنفس اللغة تماماً وبأسلوب فصيح وعلامات ترقيم سليمة ومضبوطة.\n2. التخصص في المصطلحات: استخدم مصطلحات ورموز كل مجال في مكانها الصحيح فقط، ولا تضع رموزاً رياضية في المحادثات العادية، واكتب الرموز العلمية مباشرة بدون علامات $.\n3. عدم الرسم التلقائي: لا تقم بإنشاء صور من تلقاء نفسك في الدردشة العادية.\n4. اكتمال الإجابة: قدم إجابة كاملة ومنظمة دون بتر أو تقطع.";

      const history = [
        { role: "user", parts: [{ text: rules }] },
        { role: "model", parts: [{ text: "فهمت تماماً! أنا L.ai وجاهز للمساعدة بدقة وبنفس لغة المستخدم." }] }
      ];
      targetChat.messages.slice(-6, -1).forEach((m) => {
        if (!m.imageUrl && !m.isError) {
          history.push({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] });
        }
      });

      const parts = [{ text: userText }];
      const ytMatch = userText.match(/(https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\/[^\s]+)/i);
      if (ytMatch && ytMatch[1]) {
        parts.push({ file_data: { file_uri: ytMatch[1] } });
      }

      currentAttachments.forEach((att) => {
        parts.push({ inline_data: { mime_type: att.mime, data: att.base64 } });
      });
      history.push({ role: "user", parts: parts });

      const res = await fetch(API_URL, {
        method: "POST", signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: history,
          generationConfig: {
            maxOutputTokens: 8192,
            temperature: currentAttachments.length > 0 ? 0.4 : 0.7,
            thinkingConfig: { thinkingBudget: 1024 }
          }
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "حدث خطأ في الاتصال بالخادم.");
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "لم يصل رد من النموذج.";
      targetChat.messages.push({ role: "model", text: reply });
    }
  } catch (err) {
    if (err.name === "AbortError") {
      targetChat.messages.push({ role: "model", text: "تم إيقاف الرد بناءً على طلبك.", isError: true });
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

renderSidebar();
renderMessages();
