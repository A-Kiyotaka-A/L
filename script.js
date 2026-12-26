const ENCODED_API_KEY = "QVEuQWI4Uk42S0ZzZnJyVDA2TjdhY3hXSTdhbEdrazR0RTRIQ0Ffc09ELU9zYll0d21YS3c=";
const d = ".";
const API_BASE_URL = "https://generativelanguage" + d + "googleapis" + d + "com/v1beta/models";
const MODEL_NAME = "gemini-3.5-flash-lite";
const API_URL = API_BASE_URL + "/" + MODEL_NAME + ":generateContent?key=" + atob(ENCODED_API_KEY);

let chats = JSON.parse(localStorage.getItem("lai_dynamic_chats")) || [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
if (!Array.isArray(chats) || chats.length === 0) {
  chats = [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
}
let activeChatId = chats[0].id;
let activeMediaMode = "chat";
let isBusy = false;
let attachedMediaBase64 = null;
let attachedMediaMime = null;
let attachedMediaType = null;
let openDropdownId = null;
let currentAudio = null;

const sidebarEl = document.getElementById("sidebar");
const chatSlotsEl = document.getElementById("chatSlots");
const chatCounterEl = document.getElementById("chatCounter");
const welcomeScreen = document.getElementById("welcomeScreen");
const chatMessagesEl = document.getElementById("chatMessages");
const promptForm = document.getElementById("promptForm");
const promptInput = document.getElementById("promptInput");
const toggleDrawModeBtn = document.getElementById("toggleDrawModeBtn");
const toggleVideoModeBtn = document.getElementById("toggleVideoModeBtn");
const mediaUploadInput = document.getElementById("mediaUploadInput");
const attachMediaBtn = document.getElementById("attachMediaBtn");
const mediaPreviewBar = document.getElementById("mediaPreviewBar");
const previewThumb = document.getElementById("previewThumb");
const previewLabel = document.getElementById("previewLabel");
const removeAttachedMedia = document.getElementById("removeAttachedMedia");

if (localStorage.getItem("lai_theme") === "light") {
  document.body.classList.add("light_mode");
  const icon = document.getElementById("themeIcon");
  if (icon) icon.className = "bx bx-moon";
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
}

document.addEventListener("click", () => {
  if (openDropdownId !== null) {
    openDropdownId = null;
    renderSidebar();
  }
});

function updateModeButtons() {
  toggleDrawModeBtn.classList.toggle("active", activeMediaMode === "image");
  toggleVideoModeBtn.classList.toggle("active", activeMediaMode === "video");
  promptForm.classList.toggle("draw-active", activeMediaMode !== "chat");

  if (activeMediaMode === "image") {
    promptInput.placeholder = "🎨 وضع رسم الصور مُفعّل: اكتب وصف الصورة هنا...";
  } else if (activeMediaMode === "video") {
    promptInput.placeholder = "🎬 وضع صناعة الفيديو مُفعّل: اكتب مشهد الفيديو هنا...";
  } else {
    promptInput.placeholder = "اسأل، ارفع صورة/فيديو (+), أو فعّل الرسم/الفيديو...";
  }
}

toggleDrawModeBtn.onclick = () => {
  activeMediaMode = activeMediaMode === "image" ? "chat" : "image";
  updateModeButtons();
  promptInput.focus();
};

toggleVideoModeBtn.onclick = () => {
  activeMediaMode = activeMediaMode === "video" ? "chat" : "video";
  updateModeButtons();
  promptInput.focus();
};

attachMediaBtn.onclick = () => mediaUploadInput.click();
mediaUploadInput.onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 15 * 1024 * 1024) {
    alert("⚠️ حجم الملف كبير جدًا! يرجى اختيار صورة أو فيديو أقل من 15 ميجابايت.");
    mediaUploadInput.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    attachedMediaMime = file.type || "image/jpeg";
    attachedMediaType = attachedMediaMime.startsWith("video/") ? "video" : "image";
    attachedMediaBase64 = reader.result.split(",")[1];
    if (attachedMediaType === "video") {
      previewThumb.src = "assets/logo.png";
      previewLabel.innerText = "🎬 فيديو جاهز للإرسال والتحليل (" + file.name + ")";
    } else {
      previewThumb.src = reader.result;
      previewLabel.innerText = "🖼️ صورة جاهزة للإرسال والتحليل";
    }
    mediaPreviewBar.classList.remove("hide");
    promptInput.focus();
  };
  reader.readAsDataURL(file);
};

function clearAttachment() {
  attachedMediaBase64 = null;
  attachedMediaMime = null;
  attachedMediaType = null;
  mediaUploadInput.value = "";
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
  return typeof marked !== "undefined" ? marked.parse(cleaned) : cleaned;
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

function toggleSpeakText(text, btnElement) {
  if (currentAudio || ("speechSynthesis" in window && window.speechSynthesis.speaking)) {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document.querySelectorAll(".speak-btn").forEach(b => {
      b.innerHTML = '<i class="bx bx-volume-full"></i> <span>استماع</span>';
    });
    return;
  }

  const cleanText = text
    .replace(/```[\s\(\S\)]*?```/g, " كود برمجي ")
    .replace(/[#*`_~[\]()]/g, "")
    .replace(/[\u{1F600}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}]/gu, "")
    .trim();

  if (!cleanText) return;

  btnElement.innerHTML = '<i class="bx bx-stop-circle" style="color:#f87171;"></i> <span style="color:#f87171;">إيقاف</span>';

  const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  const arabicVoice = voices.find(v => v.lang.includes("ar"));

  if (arabicVoice) {
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.voice = arabicVoice;
    utter.lang = arabicVoice.lang;
    utter.onend = () => {
      btnElement.innerHTML = '<i class="bx bx-volume-full"></i> <span>استماع</span>';
    };
    window.speechSynthesis.speak(utter);
    return;
  }

  const chunks = cleanText.match(/.{1,160}(\s|$)/g) || [cleanText];
  let idx = 0;

  function playCloudChunk() {
    if (idx >= chunks.length) {
      currentAudio = null;
      btnElement.innerHTML = '<i class="bx bx-volume-full"></i> <span>استماع</span>';
      return;
    }
    const q = encodeURIComponent(chunks[idx++].trim());
    const url = "https://api" + d + "streamelements" + d + "com/kappa/v2/speech?voice=Zeina&text=" + q;

    currentAudio = new Audio(url);
    currentAudio.onended = playCloudChunk;
    currentAudio.onerror = () => {
      currentAudio = null;
      btnElement.innerHTML = '<i class="bx bx-volume-full"></i> <span>استماع</span>';
      alert("⚠️ متصفحك يمنع الصوت الخارجي ولا يحتوي على حزمة صوت عربي.");
    };
    currentAudio.play();
  }

  playCloudChunk();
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
      if (window.innerWidth <= 820) sidebarEl.classList.remove("open");
    };

    const dotsBtn = div.querySelector(".dots-menu-btn");
    dotsBtn.onclick = (e) => {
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

  chat.messages.forEach(m => {
    const msgDiv = document.createElement("div");
    msgDiv.className = "msg " + (m.role === "user" ? "msg--user" : "msg--bot");
    const avatar = m.role === "user" ? '<div class="msg__avatar">A</div>' : '<img src="assets/logo.png" class="msg__avatar" />';

    let bodyHtml = "";
    if (m.userImagePreview) bodyHtml += '<img src="' + m.userImagePreview + '" style="max-width:220px; border-radius:10px; display:block; margin-bottom:8px;" />';
    if (m.userVideoBadge) bodyHtml += '<div style="background:rgba(255,255,255,0.12); padding:6px 10px; border-radius:8px; font-size:0.82rem; margin-bottom:6px;">🎬 ملف فيديو مرفق للتحليل</div>';
    if (m.imageUrl) {
      bodyHtml += '<p style="margin-bottom:8px; color:#93c5fd; font-size:0.9rem;">✨ تم رسم صورتك بنجاح:</p><img src="' + m.imageUrl + '" style="max-width:100%; border-radius:12px; display:block; margin-bottom:8px;" /><a href="' + m.imageUrl + '" target="_blank" download="L-ai.jpg" style="color:#60a5fa; font-size:0.85rem;">⬇️ تحميل الصورة</a>';
    } else if (m.videoUrl) {
      bodyHtml += '<p style="margin-bottom:8px; color:#93c5fd; font-size:0.9rem;">🎬 تم إنشاء الفيديو بنجاح:</p><video src="' + m.videoUrl + '" controls autoplay loop muted playsinline style="max-width:100%; border-radius:12px; display:block; margin-bottom:8px;"></video><a href="' + m.videoUrl + '" target="_blank" download="L-ai-video.mp4" style="color:#60a5fa; font-size:0.85rem;">⬇️ تحميل الفيديو</a>';
    } else if (m.isError) {
      bodyHtml += '<i class="bx bx-error-circle" style="font-size:1.25rem; flex-shrink:0;"></i><span>' + m.text + '</span>';
    } else if (m.text) {
      bodyHtml += parseText(m.text);
    }

    const bubbleClass = m.isError ? "msg__bubble error-box" : "msg__bubble";
    let actionsHtml = "";
    if (!m.imageUrl && !m.videoUrl && m.text) {
      const speakBtn = m.role === "model" && !m.isError
        ? '<button type="button" class="copy-msg-btn speak-btn" title="قراءة الرد صوتيًا"><i class="bx bx-volume-full"></i> <span>استماع</span></button>'
        : '';
      actionsHtml = '<div class="msg-actions-row"><button type="button" class="copy-msg-btn copy-btn" title="نسخ النص"><i class="bx bx-copy"></i> <span>نسخ</span></button>' + speakBtn + '</div>';
    }

    msgDiv.innerHTML = avatar + '<div class="msg__body-col"><div class="' + bubbleClass + '">' + bodyHtml + '</div>' + actionsHtml + '</div>';

    const copyBtn = msgDiv.querySelector(".copy-btn");
    if (copyBtn) {
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(m.text);
        copyBtn.innerHTML = '<i class="bx bx-check" style="color:#34d399;"></i> <span style="color:#34d399;">تم النسخ</span>';
        setTimeout(() => { copyBtn.innerHTML = '<i class="bx bx-copy"></i> <span>نسخ</span>'; }, 1800);
      };
    }

    const speakBtn = msgDiv.querySelector(".speak-btn");
    if (speakBtn) {
      speakBtn.onclick = () => toggleSpeakText(m.text, speakBtn);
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
document.getElementById("toggleSidebar").onclick = () => { window.innerWidth <= 820 ? sidebarEl.classList.remove("open") : sidebarEl.classList.toggle("collapsed"); };
document.getElementById("openSidebarMobile").onclick = () => sidebarEl.classList.toggle("open");
document.getElementById("themeToggler").onclick = () => {
  const isLight = document.body.classList.toggle("light_mode");
  localStorage.setItem("lai_theme", isLight ? "light" : "dark");
  const icon = document.getElementById("themeIcon");
  if (icon) icon.className = isLight ? "bx bx-moon" : "bx bx-sun";
};

function createThinkingBox(modeText) {
  const wrap = document.createElement("div");
  wrap.className = "thinking-wrapper";
  const spin = document.createElement("div");
  spin.className = "neon-spinner-avatar";
  const img = document.createElement("img");
  img.src = "assets/logo.png";
  spin.appendChild(img);
  wrap.appendChild(spin);

  if (modeText) {
    const b = document.createElement("div");
    b.className = "msg__bubble";
    b.style.borderColor = "rgba(56, 189, 248, 0.35)";
    b.innerHTML = modeText;
    wrap.appendChild(b);
  } else {
    const dots = document.createElement("div");
    dots.className = "neon-dots";
    dots.innerHTML = "<span></span><span></span><span></span>";
    wrap.appendChild(dots);
  }
  return wrap;
}

async function generateAndShowImage(promptEn, label, chat) {
  const seed = Math.floor(Math.random() * 999999);
  const imgUrl = "https://image" + d + "pollinations" + d + "ai/prompt/" + encodeURIComponent(promptEn) + "?width=768&height=768&model=flux&nologo=true&seed=" + seed;
  await new Promise((res, rej) => { const im = new Image(); im.onload = res; im.onerror = () => rej(new Error("تعذر توليد الصورة حاليًا، يرجى المحاولة بعد قليل.")); im.src = imgUrl; });
  chat.messages.push({ role: "model", text: label, imageUrl: imgUrl });
}

async function generateAndShowVideo(promptEn, label, chat) {
  const seed = Math.floor(Math.random() * 999999);
  const vidUrl = "https://video" + d + "pollinations" + d + "ai/prompt/" + encodeURIComponent(promptEn) + "?model=mochi&seed=" + seed;
  await new Promise((res, rej) => {
    const v = document.createElement("video");
    v.onloadeddata = res;
    v.onerror = () => rej(new Error("خادم توليد الفيديو المجاني مزدحم حاليًا، يرجى المحاولة لاحقًا أو استخدام وضع الصور."));
    v.src = vidUrl;
  });
  chat.messages.push({ role: "model", text: label, videoUrl: vidUrl });
}

async function handleSend(rawText) {
  const text = (rawText || "").trim();
  if ((!text && !attachedMediaBase64) || isBusy) return;
  isBusy = true;
  const chat = getActiveChat();
  const mB64 = attachedMediaBase64, mMime = attachedMediaMime, mType = attachedMediaType;
  const imgPrev = (mB64 && mType === "image") ? previewThumb.src : null;
  const vidBadge = (mB64 && mType === "video");
  clearAttachment();

  const userText = text || (vidBadge ? "حلل هذا الفيديو واشرح أحداثه بالتفصيل" : "حلل هذه الصورة واشرح ما فيها");
  if (chat.messages.length === 0) chat.title = userText.slice(0, 22);
  chat.messages.push({ role: "user", text: userText, userImagePreview: imgPrev, userVideoBadge: vidBadge });
  saveChats(); renderSidebar(); renderMessages();

  const isDirectImg = activeMediaMode === "image" && !mB64;
  const isDirectVid = activeMediaMode === "video" && !mB64;

  let waitMsg = null;
  if (isDirectImg) waitMsg = "🎨 جاري صناعة صورتك... يستغرق الأمر حوالي <strong>45 ثانية</strong> ⏳";
  if (isDirectVid) waitMsg = "🎬 جاري إنتاج مقطع الفيديو... قد يستغرق الأمر من <strong>دقيقة إلى دقيقتين</strong> ⏳";

  let thinkingDiv = createThinkingBox(waitMsg);
  chatMessagesEl.appendChild(thinkingDiv);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;

  try {
    if (isDirectImg || isDirectVid) {
      const trRes = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Translate to detailed English visual prompt only (no extra words): " + text }] }] }) });
      const trData = await trRes.json();
      const eng = trData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || text;
      if (isDirectImg) await generateAndShowImage(eng, text, chat);
      else await generateAndShowVideo(eng, text, chat);
    } else {
      const rules = "أنت L.ai، مساعد ذكي متطور من صنع وإنتاج Anes.Zedira. التزم بدقة بهذه القواعد:\n1. التدقيق وفهم المقصود: اقرأ رسالة المستخدم بعناية فائقة وافهم مقصده الحقيقي وسياق كلامه حتى لو كان مختصرًا أو بالعامية، وأجب بما يخدم هدفه مباشرة.\n2. التخصص في المصطلحات: التزم بلغة ومصطلحات المجال الذي يسأل عنه المستخدم فقط! يُمنع منعًا باتًا استخدام الرموز الرياضية أو العلمية (مثل π، Δ، ∑، ∞، √، H₂O) في المحادثات العادية أو الأدبية أو الوصفية؛ واستخدمها فقط عند الإجابة عن مسائل الرياضيات أو الفيزياء أو الكيمياء أو العلوم، واكتبها مباشرة بدون علامات $ حولها.\n3. أداة الرسم المدمجة: إذا طلب المستخدم رسم أو تخيل أي صورة، لا تعتذر بل اكتب في ردك هذا الكود فقط: [DRAW: وصف الصورة التفصيلي بالإنجليزية].\n4. الأسلوب: أجب بالعربية الفصحى السليمة وبدقة إملائية عالية، واستخدم الإيموجيات باعتدال ولباقة 🌟.";
      const history = [{ role: "user", parts: [{ text: rules }] }, { role: "model", parts: [{ text: "فهمت تمامًا! أنا L.ai من إنتاج Anes.Zedira، وجاهز لمساعدتك بدقة وتخصص 🚀." }] }];
      chat.messages.slice(-6, -1).forEach(m => { if (!m.imageUrl && !m.videoUrl && !m.isError) history.push({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] }); });

      const parts = [{ text: userText }];
      if (mB64) parts.push({ inline_data: { mime_type: mMime, data: mB64 } });
      history.push({ role: "user", parts: parts });

      const res = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: history, generationConfig: { maxOutputTokens: 2048, temperature: 0.7 } }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "حدث خطأ في الاتصال بالخادم، يرجى المحاولة لاحقًا.");
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "لم يصل رد من النموذج.";

      const drawMatch = reply.match(/\[DRAW:\s*(.*?)\]/i);
      if (drawMatch && drawMatch[1]) {
        thinkingDiv.replaceWith(createThinkingBox("🎨 جاري صناعة صورتك... يستغرق الأمر حوالي <strong>45 ثانية</strong> ⏳"));
        await generateAndShowImage(drawMatch[1].trim(), userText, chat);
      } else {
        chat.messages.push({ role: "model", text: reply });
      }
    }
  } catch (err) {
    chat.messages.push({ role: "model", text: err.message, isError: true });
  } finally {
    isBusy = false;
    saveChats();
    renderMessages();
  }
}

if (promptForm) {
  promptForm.onsubmit = (e) => {
    e.preventDefault();
    const v = promptInput.value;
    promptInput.value = "";
    handleSend(v);
  };
}

renderSidebar();
renderMessages();
