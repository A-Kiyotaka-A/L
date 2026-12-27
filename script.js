const ENCODED_API_KEY = "QVEuQWI4Uk42S0ZzZnJyVDA2TjdhY3hXSTdhbEdrazR0RTRIQ0Ffc09ELU9zYll0d21YS3c=";
const d = ".";
const API_BASE_URL = "https://generativelanguage" + d + "googleapis" + d + "com/v1beta/models";
const MODEL_NAME = "gemini-3.5-flash-lite";
const API_URL = API_BASE_URL + "/" + MODEL_NAME + ":generateContent?key=" + atob(ENCODED_API_KEY);

let chats = JSON.parse(localStorage.getItem("lai_dynamic_chats")) || [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
if (!Array.isArray(chats) || chats.length === 0) chats = [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
let activeChatId = chats[0].id;
let isDrawMode = false;
let isBusy = false;
let currentAbortController = null;
let attachedMediaBase64 = null;
let attachedMediaMime = null;
let attachedMediaType = null;
let openDropdownId = null;
let videoTooltipTimer = null;

const sidebarEl = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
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
const previewThumb = document.getElementById("previewThumb");
const previewLabel = document.getElementById("previewLabel");
const removeAttachedMedia = document.getElementById("removeAttachedMedia");

if (localStorage.getItem("lai_theme") === "light") {
  document.body.classList.add("light_mode");
  const icon = document.getElementById("themeIcon");
  if (icon) icon.className = "bx bx-moon";
}

// إغلاق القوائم المنبثقة عند الضغط في أي مكان خارجها
document.addEventListener("click", (e) => {
  if (openDropdownId !== null) {
    openDropdownId = null;
    renderSidebar();
  }
  if (plusDropdown && !plusDropdown.classList.contains("hide")) {
    if (!plusMenuBtn.contains(e.target) && !plusDropdown.contains(e.target)) {
      plusDropdown.classList.add("hide");
    }
  }
});

// التحكم في القائمة الجانبية والإغلاق عند الضغط خارجها
function closeMobileSidebar() {
  sidebarEl.classList.remove("open");
  if (sidebarOverlay) sidebarOverlay.classList.add("hide");
}
if (sidebarOverlay) sidebarOverlay.onclick = closeMobileSidebar;

document.getElementById("openSidebarMobile").onclick = () => {
  sidebarEl.classList.add("open");
  if (sidebarOverlay) sidebarOverlay.classList.remove("hide");
};

document.getElementById("toggleSidebar").onclick = () => {
  if (window.innerWidth <= 820) {
    closeMobileSidebar();
  } else {
    sidebarEl.classList.toggle("collapsed");
  }
};

// فتح وإغلاق قائمة زر +
plusMenuBtn.onclick = (e) => {
  e.stopPropagation();
  plusDropdown.classList.toggle("hide");
};

// تفعيل وإلغاء الشارة الزرقاء لإنشاء الصور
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
  videoTooltipTimer = setTimeout(() => videoTooltip.classList.add("hide"), 3500);
};

// رفع ملف أو التقاط صورة بالكاميرا
function handleFileSelect(file) {
  if (!file) return;
  if (file.size > 15 * 1024 * 1024) {
    alert("⚠️ حجم الملف كبير جدًا! يرجى اختيار ملف أقل من 15 ميجابايت.");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    attachedMediaMime = file.type || "image/jpeg";
    attachedMediaType = attachedMediaMime.startsWith("video/") ? "video" : "image";
    attachedMediaBase64 = reader.result.split(",")[1];
    if (attachedMediaType === "video") {
      previewThumb.src = "assets/logo.png";
      previewLabel.innerText = "🎬 فيديو جاهز للإرسال (" + file.name + ")";
    } else {
      previewThumb.src = reader.result;
      previewLabel.innerText = "🖼️ صورة جاهزة للإرسال";
    }
    mediaPreviewBar.classList.remove("hide");
    promptInput.focus();
  };
  reader.readAsDataURL(file);
}

optUploadMedia.onclick = () => {
  plusDropdown.classList.add("hide");
  mediaUploadInput.click();
};
mediaUploadInput.onchange = (e) => handleFileSelect(e.target.files[0]);

if (optCameraCapture && cameraCaptureInput) {
  optCameraCapture.onclick = () => {
    plusDropdown.classList.add("hide");
    cameraCaptureInput.click();
  };
  cameraCaptureInput.onchange = (e) => handleFileSelect(e.target.files[0]);
}

function clearAttachment() {
  attachedMediaBase64 = null;
  attachedMediaMime = null;
  attachedMediaType = null;
  mediaUploadInput.value = "";
  if (cameraCaptureInput) cameraCaptureInput.value = "";
  mediaPreviewBar.classList.add("hide");
}
removeAttachedMedia.onclick = clearAttachment;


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
    const html = marked.parse(cleaned);
    return html.replace(/<a href=/g, '<a target="_blank" rel="noopener noreferrer" href=');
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
      renderSidebar();
      renderMessages();
      if (window.innerWidth <= 820) closeMobileSidebar();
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
        const n = prompt("أدخل الاسم الجديد للمحادثة:", chat.title);
        if (n && n.trim()) { chat.title = n.trim(); saveChats(); }
        renderSidebar();
      };
      div.querySelector(".del-opt").onclick = (e) => {
        e.stopPropagation();
        openDropdownId = null;
        if (confirm("هل تريد حذف هذه المحادثة؟")) {
          chats = chats.filter(c => c.id !== chat.id);
          if (chats.length === 0) chats = [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
          if (activeChatId === chat.id) activeChatId = chats[0].id;
          saveChats();
          renderMessages();
        }
        renderSidebar();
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
      if (m.userImagePreview) userHtml += '<img src="' + m.userImagePreview + '" style="max-width:220px; border-radius:12px; display:block; margin-bottom:8px;" />';
      if (m.userVideoBadge) userHtml += '<div style="background:rgba(255,255,255,0.1); padding:6px 10px; border-radius:8px; font-size:0.82rem; margin-bottom:6px;">🎬 ملف فيديو مرفق</div>';
      userHtml += '<div>' + m.text + '</div>';

      msgDiv.innerHTML = '<div class="msg__user-bubble">' + userHtml + '</div>' +
        '<div class="msg-actions-row"><button type="button" class="action-chip-btn copy-btn" title="نسخ"><i class="bx bx-copy"></i></button></div>';
    } else {
      let botHtml = "";
      if (!m.isError) {
        botHtml += '<div class="thought-done-header"><i class="bx bx-bulb"></i><span>انتهى التفكير &lt;</span></div>';
      }

      if (m.imageUrl) {
        botHtml += '<div class="msg__bot-content"><img src="' + m.imageUrl + '" style="max-width:100%; max-height:420px; border-radius:14px; display:block; margin-bottom:8px;" /><a href="' + m.imageUrl + '" target="_blank" download="L-ai.jpg">⬇️ تحميل الصورة</a></div>';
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

      const likeBtn = msgDiv.querySelector(".like-btn");
      if (likeBtn) {
        likeBtn.onclick = () => {
          m.liked = !m.liked;
          saveChats();
          renderMessages();
        };
      }

      const regenBtn = msgDiv.querySelector(".regen-btn");
      if (regenBtn) {
        regenBtn.onclick = () => {
          if (isBusy) return;
          const prevUserMsg = chat.messages[idx - 1];
          if (prevUserMsg && prevUserMsg.role === "user") {
            chat.messages.splice(idx - 1, 2);
            saveChats();
            handleSend(prevUserMsg.text, true);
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
  if (chats.length >= 3) { alert("⚠️ 3 محادثات هو أقصى حد مسموح به! احذف محادثة أولًا."); return; }
  const nc = { id: Date.now(), title: "محادثة " + (chats.length + 1), messages: [] };
  chats.push(nc); activeChatId = nc.id; saveChats(); renderSidebar(); renderMessages();
};

document.getElementById("themeToggler").onclick = () => {
  const isLight = document.body.classList.toggle("light_mode");
  localStorage.setItem("lai_theme", isLight ? "light" : "dark");
  const icon = document.getElementById("themeIcon");
  if (icon) icon.className = isLight ? "bx bx-moon" : "bx bx-sun";
};

function setBusyState(busy) {
  isBusy = busy;
  if (busy) {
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
  if (isBusy && currentAbortController) {
    e.preventDefault();
    currentAbortController.abort();
  }
};

function createThinkingRow(customLabel) {
  const row = document.createElement("div");
  row.className = "thinking-row";
  row.innerHTML = '<div class="white-orbs"><span></span><span></span><span></span></div>' +
    '<span class="thinking-label">' + (customLabel || "L يفكر...") + '</span>';
  return row;
}

async function generateAndShowImage(promptEn, label, chat) {
  const seed = Math.floor(Math.random() * 999999);
  const imgUrl = "https://image" + d + "pollinations" + d + "ai/prompt/" + encodeURIComponent(promptEn) + "?width=768&height=768&model=flux&nologo=true&seed=" + seed;
  await new Promise((res, rej) => {
    const im = new Image();
    im.onload = res;
    im.onerror = () => rej(new Error("تعذر توليد الصورة حاليًا، يرجى المحاولة بعد قليل."));
    im.src = imgUrl;
  });
  chat.messages.push({ role: "model", text: label, imageUrl: imgUrl });
}

async function handleSend(rawText, isRegen) {
  const text = (rawText || "").trim();
  if ((!text && !attachedMediaBase64) || isBusy) return;

  setBusyState(true);
  currentAbortController = new AbortController();
  const signal = currentAbortController.signal;

  const chat = getActiveChat();
  const mB64 = attachedMediaBase64, mMime = attachedMediaMime, mType = attachedMediaType;
  const imgPrev = (mB64 && mType === "image") ? previewThumb.src : null;
  const vidBadge = (mB64 && mType === "video");
  clearAttachment();

  const userText = text || (vidBadge ? "حلل هذا الفيديو واشرح أحداثه بالتفصيل" : "حلل هذه الصورة واشرح ما فيها");
  if (chat.messages.length === 0) chat.title = userText.slice(0, 22);

  chat.messages.push({ role: "user", text: userText, userImagePreview: imgPrev, userVideoBadge: vidBadge });
  saveChats(); renderSidebar(); renderMessages();

  const isDirectImg = isDrawMode && !mB64;
  const thinkingRow = createThinkingRow(isDirectImg ? "L يرسم صورتك الآن (حوالي 45 ثانية)..." : "L يفكر...");
  chatMessagesEl.appendChild(thinkingRow);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;

  try {
    if (isDirectImg) {
      const trRes = await fetch(API_URL, {
        method: "POST", signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Translate to detailed English image prompt only (no extra words): " + text }] }] })
      });
      const trData = await trRes.json();
      const eng = trData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || text;
      await generateAndShowImage(eng, text, chat);
    } else {
      const rules = "أنت L.ai، مساعد ذكي متطور. مطورك وصانعك هو أنس زديرة (Anes.Zedira)، ولا تذكر اسمه أبداً إلا إذا سألك المستخدم صراحةً من صنعك أو من مطورك. التزم بدقة بهذه القواعد:\n1. مطابقة اللغة وعلامات الترقيم: اكتشف لغة رسالة المستخدم (عربية، فرنسية، إنجليزية، إلخ) وأجب بنفس اللغة تماماً وبأسلوب فصيح وعلامات ترقيم سليمة ومضبوطة.\n2. التخصص في المصطلحات: استخدم مصطلحات ورموز كل مجال في مكانها الصحيح فقط، ولا تضع رموزاً رياضية في المحادثات العادية، واكتب الرموز العلمية مباشرة بدون علامات $.\n3. عدم الرسم التلقائي: لا تقم بإنشاء صور من تلقاء نفسك في الدردشة العادية.\n4. اكتمال الإجابة: قدم إجابة كاملة ومنظمة دون بتر أو تقطع.";

      const history = [
        { role: "user", parts: [{ text: rules }] },
        { role: "model", parts: [{ text: "فهمت تماماً! أنا L.ai وجاهز للمساعدة بدقة وبنفس لغة المستخدم." }] }
      ];
      chat.messages.slice(-6, -1).forEach(m => {
        if (!m.imageUrl && !m.isError) {
          history.push({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] });
        }
      });

      const parts = [{ text: userText }];
      if (mB64) parts.push({ inline_data: { mime_type: mMime, data: mB64 } });
      history.push({ role: "user", parts: parts });

      const res = await fetch(API_URL, {
        method: "POST", signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: history,
          generationConfig: { maxOutputTokens: 8192, temperature: mB64 ? 0.4 : 0.7 }
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "حدث خطأ في الاتصال بالخادم.");
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "لم يصل رد من النموذج.";
      chat.messages.push({ role: "model", text: reply });
    }
  } catch (err) {
    if (err.name === "AbortError") {
      chat.messages.push({ role: "model", text: "تم إيقاف الرد بناءً على طلبك.", isError: true });
    } else {
      chat.messages.push({ role: "model", text: err.message, isError: true });
    }
  } finally {
    setBusyState(false);
    currentAbortController = null;
    saveChats();
    renderMessages();
  }
}

if (promptForm) {
  promptForm.onsubmit = (e) => {
    e.preventDefault();
    if (isBusy) return;
    const v = promptInput.value;
    promptInput.value = "";
    handleSend(v, false);
  };
}

renderSidebar();
renderMessages();
