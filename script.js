const ENCODED_API_KEY = "QVEuQWI4Uk42S0ZzZnJyVDA2TjdhY3hXSTdhbEdrazR0RTRIQ0Ffc09ELU9zYll0d21YS3c=";
const d = ".";
const API_BASE_URL = "https://generativelanguage" + d + "googleapis" + d + "com/v1beta/models";
const MODEL_NAME = "gemini-3.5-flash-lite";
const API_URL = API_BASE_URL + "/" + MODEL_NAME + ":generateContent?key=" + atob(ENCODED_API_KEY);

let chats = JSON.parse(localStorage.getItem("lai_dynamic_chats")) || [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
if (chats.length === 0) chats = [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
let activeChatId = chats[0].id;
let currentMode = "chat";
let isBusy = false;
let attachedImageBase64 = null;
let attachedImageMime = null;

const sidebarEl = document.getElementById("sidebar");
const chatSlotsEl = document.getElementById("chatSlots");
const chatCounterEl = document.getElementById("chatCounter");
const welcomeScreen = document.getElementById("welcomeScreen");
const chatMessagesEl = document.getElementById("chatMessages");
const promptForm = document.getElementById("promptForm");
const promptInput = document.getElementById("promptInput");
const modeChatBtn = document.getElementById("modeChatBtn");
const modeImageBtn = document.getElementById("modeImageBtn");
const imageUploadInput = document.getElementById("imageUploadInput");
const attachImgBtn = document.getElementById("attachImgBtn");
const imagePreviewBar = document.getElementById("imagePreviewBar");
const previewThumb = document.getElementById("previewThumb");
const removeAttachedImg = document.getElementById("removeAttachedImg");

attachImgBtn.onclick = () => imageUploadInput.click();
imageUploadInput.onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    attachedImageMime = file.type || "image/jpeg";
    attachedImageBase64 = reader.result.split(",")[1];
    previewThumb.src = reader.result;
    imagePreviewBar.classList.remove("hide");
    promptInput.focus();
  };
  reader.readAsDataURL(file);
};

function clearAttachment() {
  attachedImageBase64 = null;
  attachedImageMime = null;
  imageUploadInput.value = "";
  imagePreviewBar.classList.add("hide");
}
removeAttachedImg.onclick = clearAttachment;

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

function renderSidebar() {
  chatCounterEl.innerText = "المحادثات (" + chats.length + "/3)";
  chatSlotsEl.innerHTML = "";
  chats.forEach((chat) => {
    const div = document.createElement("div");
    div.className = "chat-slot" + (chat.id === activeChatId ? " active" : "");
    div.innerHTML = '<div class="chat-slot__left"><i class="bx bx-message-square-detail"></i><span class="chat-slot__title hide-on-collapse">' + chat.title + '</span></div><div class="chat-slot__actions hide-on-collapse"><button type="button" class="slot-action-btn rename"><i class="bx bx-pencil"></i></button><button type="button" class="slot-action-btn del"><i class="bx bx-trash"></i></button></div>';
    div.onclick = () => { activeChatId = chat.id; renderSidebar(); renderMessages(); if (window.innerWidth <= 820) sidebarEl.classList.remove("open"); };
    div.querySelector(".rename").onclick = (e) => {
      e.stopPropagation();
      const n = prompt("أدخل الاسم الجديد للمحادثة:", chat.title);
      if (n && n.trim()) { chat.title = n.trim(); saveChats(); renderSidebar(); }
    };
    div.querySelector(".del").onclick = (e) => {
      e.stopPropagation();
      if (confirm("حذف هذه المحادثة؟")) {
        chats = chats.filter(c => c.id !== chat.id);
        if (chats.length === 0) chats = [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
        if (activeChatId === chat.id) activeChatId = chats[0].id;
        saveChats(); renderSidebar(); renderMessages();
      }
    };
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
    if (m.userImagePreview) bodyHtml += '<img src="' + m.userImagePreview + '" style="max-width:240px; border-radius:10px; display:block; margin-bottom:8px;" />';
    if (m.imageUrl) bodyHtml += '<p style="margin-bottom:8px; color:#93c5fd; font-size:0.9rem;">✨ تم رسم صورتك بنجاح:</p><img src="' + m.imageUrl + '" style="max-width:100%; border-radius:12px; display:block; margin-bottom:8px;" /><a href="' + m.imageUrl + '" target="_blank" download="L-ai.jpg" style="color:#60a5fa; font-size:0.85rem;">⬇️ تحميل الصورة</a>';
    else if (m.text) bodyHtml += parseText(m.text);
    msgDiv.innerHTML = avatar + '<div class="msg__bubble">' + bodyHtml + '</div>';
    chatMessagesEl.appendChild(msgDiv);
  });
  if (typeof hljs !== "undefined") hljs.highlightAll();
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

function setMode(mode) {
  currentMode = mode;
  modeChatBtn.classList.toggle("active", mode === "chat");
  modeImageBtn.classList.toggle("active", mode === "image");
  promptInput.placeholder = mode === "image" ? "اكتب وصف الصورة التي تريد رسمها..." : "اسأل أي شيء، ارفع صورة (+), أو اطلب رسم صورة...";
}
modeChatBtn.onclick = () => setMode("chat");
modeImageBtn.onclick = () => setMode("image");
document.getElementById("imageModeShortcut").onclick = () => { setMode("image"); promptInput.focus(); if (window.innerWidth <= 820) sidebarEl.classList.remove("open"); };
document.getElementById("newChatBtn").onclick = () => {
  if (chats.length >= 3) { alert("⚠️ 3 محادثات هو أقصى حد مسموح به! احذف محادثة أولًا."); return; }
  const nc = { id: Date.now(), title: "محادثة " + (chats.length + 1), messages: [] };
  chats.push(nc); activeChatId = nc.id; saveChats(); renderSidebar(); renderMessages();
};
document.getElementById("toggleSidebar").onclick = () => { window.innerWidth <= 820 ? sidebarEl.classList.remove("open") : sidebarEl.classList.toggle("collapsed"); };
document.getElementById("openSidebarMobile").onclick = () => sidebarEl.classList.toggle("open");
document.getElementById("themeToggler").onclick = () => document.body.classList.toggle("light_mode");

function createThinkingBox(isDrawing) {
  const wrap = document.createElement("div");
  wrap.className = "thinking-wrapper";
  const spin = document.createElement("div");
  spin.className = "neon-spinner-avatar";
  const img = document.createElement("img");
  img.src = "assets/logo.png";
  spin.appendChild(img);
  wrap.appendChild(spin);

  if (isDrawing) {
    const b = document.createElement("div");
    b.className = "msg__bubble";
    b.style.borderColor = "rgba(56, 189, 248, 0.35)";
    b.innerHTML = "🎨 جاري صناعة صورتك... يستغرق الأمر حوالي <strong>45 ثانية</strong> ⏳";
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
  await new Promise((res, rej) => { const im = new Image(); im.onload = res; im.onerror = () => rej(new Error("تعذر توليد الصورة الآن.")); im.src = imgUrl; });
  chat.messages.push({ role: "model", text: label, imageUrl: imgUrl });
}

async function handleSend(rawText) {
  const text = (rawText || "").trim();
  if ((!text && !attachedImageBase64) || isBusy) return;
  isBusy = true;
  const chat = getActiveChat();
  const imgB64 = attachedImageBase64, imgMime = attachedImageMime, imgPrev = imgB64 ? previewThumb.src : null;
  clearAttachment();

  const userText = text || "حلل هذه الصورة واشرح ما فيها";
  if (chat.messages.length === 0) chat.title = userText.slice(0, 22);
  chat.messages.push({ role: "user", text: userText, userImagePreview: imgPrev });
  saveChats(); renderSidebar(); renderMessages();

  const imgRegex = /(ارسم|اصنع صورة|صمم صورة|توليد صورة|اعطني صورة|أعطني صورة|وريني صورة|صورة ل|\/img)/i;
  const isDirectImg = !imgB64 && (currentMode === "image" || imgRegex.test(text));

  let thinkingDiv = createThinkingBox(isDirectImg);
  chatMessagesEl.appendChild(thinkingDiv);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;

  try {
    if (isDirectImg) {
      const cleanDesc = text.replace(/(من فضلك|لو سمحت|ارسم لي|ارسم|اصنع لي صورة|اصنع صورة|صمم صورة|توليد صورة|اعطني صورة|أعطني صورة|صورة لـ|صورة ل|\/img)/gi, "").trim() || text;
      const trRes = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Translate to detailed English image prompt only: " + cleanDesc }] }] }) });
      const trData = await trRes.json();
      const eng = trData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || cleanDesc;
      await generateAndShowImage(eng, cleanDesc, chat);
    } else {
      const rules = "أنت L.ai من إنتاج Anes.Zedira. أجب بالعربية الفصحى السليمة. لديك أداة رسم مدمجة؛ إذا طلب المستخدم رسم أو تخيل أي صورة بأي صيغة غير مباشرة، لا تعتذر بل اكتب في ردك هذا الكود فقط: [DRAW: وصف الصورة التفصيلي بالإنجليزية]. استخدم الإيموجيات المناسبة 🌟 واستخدم الرموز العلمية (π, Δ, ∑, ∞, H₂O) فقط عند الحديث عن العلوم أو الرياضيات بدون علامات $.";
      const history = [{ role: "user", parts: [{ text: rules }] }, { role: "model", parts: [{ text: "فهمت! أنا L.ai وجاهز 🚀." }] }];
      chat.messages.slice(-6, -1).forEach(m => { if (!m.imageUrl) history.push({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] }); });
      const parts = [{ text: userText }];
      if (imgB64) parts.push({ inline_data: { mime_type: imgMime, data: imgB64 } });
      history.push({ role: "user", parts: parts });

      const res = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: history, generationConfig: { maxOutputTokens: 2048, temperature: 0.7 } }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "خطأ في الاتصال");
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "لم يصل رد.";
      const drawMatch = reply.match(/\[DRAW:\s*(.*?)\]/i);
      if (drawMatch && drawMatch[1]) {
        thinkingDiv.replaceWith(createThinkingBox(true));
        await generateAndShowImage(drawMatch[1].trim(), userText, chat);
      } else {
        chat.messages.push({ role: "model", text: reply });
      }
    }
  } catch (err) {
    chat.messages.push({ role: "model", text: "❌ خطأ: " + err.message });
  } finally {
    isBusy = false; saveChats(); renderMessages();
  }
}

promptForm.onsubmit = (e) => { e.preventDefault(); const v = promptInput.value; promptInput.value = ""; handleSend(v); };
renderSidebar();
renderMessages();
