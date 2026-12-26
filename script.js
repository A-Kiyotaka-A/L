const ENCODED_API_KEY = "QVEuQWI4Uk42S0ZzZnJyVDA2TjdhY3hXSTdhbEdrazR0RTRIQ0Ffc09ELU9zYll0d21YS3c=";
const d = ".";
const API_BASE_URL = "https://generativelanguage" + d + "googleapis" + d + "com/v1beta/models";
const MODEL_NAME = "gemini-3.5-flash-lite";
const API_URL = API_BASE_URL + "/" + MODEL_NAME + ":generateContent?key=" + atob(ENCODED_API_KEY);

let chats = JSON.parse(localStorage.getItem("lai_dynamic_chats")) || [
  { id: Date.now(), title: "محادثة جديدة", messages: [] }
];
if (chats.length === 0) {
  chats = [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
}
let activeChatId = chats[0].id;
let currentMode = "chat";
let isBusy = false;

const sidebarEl = document.getElementById("sidebar");
const chatSlotsEl = document.getElementById("chatSlots");
const chatCounterEl = document.getElementById("chatCounter");
const welcomeScreen = document.getElementById("welcomeScreen");
const chatMessagesEl = document.getElementById("chatMessages");
const promptForm = document.getElementById("promptForm");
const promptInput = document.getElementById("promptInput");
const modeChatBtn = document.getElementById("modeChatBtn");
const modeImageBtn = document.getElementById("modeImageBtn");

function saveChats() {
  localStorage.setItem("lai_dynamic_chats", JSON.stringify(chats));
}

function getActiveChat() {
  return chats.find(c => c.id === activeChatId) || chats[0];
}

function renderSidebar() {
  chatCounterEl.innerText = `المحادثات (${chats.length}/3)`;
  chatSlotsEl.innerHTML = "";

  chats.forEach((chat) => {
    const div = document.createElement("div");
    div.className = "chat-slot" + (chat.id === activeChatId ? " active" : "");
    div.title = chat.title;

    div.innerHTML = `
      <div class="chat-slot__left">
        <i class="bx bx-message-square-detail"></i>
        <span class="chat-slot__title hide-on-collapse">${chat.title}</span>
      </div>
      <div class="chat-slot__actions hide-on-collapse">
        <button class="slot-action-btn rename" title="تغيير الاسم"><i class="bx bx-pencil"></i></button>
        <button class="slot-action-btn del" title="حذف المحادثة"><i class="bx bx-trash"></i></button>
      </div>
    `;

    div.onclick = () => {
      activeChatId = chat.id;
      renderSidebar();
      renderMessages();
      if (window.innerWidth <= 820) sidebarEl.classList.remove("open");
    };

    div.querySelector(".rename").onclick = (e) => {
      e.stopPropagation();
      const newName = prompt("أدخل الاسم الجديد للمحادثة:", chat.title);
      if (newName && newName.trim()) {
        chat.title = newName.trim();
        saveChats();
        renderSidebar();
      }
    };

    div.querySelector(".del").onclick = (e) => {
      e.stopPropagation();
      if (confirm("هل تريد حذف هذه المحادثة؟")) {
        chats = chats.filter(c => c.id !== chat.id);
        if (chats.length === 0) {
          chats = [{ id: Date.now(), title: "محادثة جديدة", messages: [] }];
        }
        if (activeChatId === chat.id) {
          activeChatId = chats[0].id;
        }
        saveChats();
        renderSidebar();
        renderMessages();
      }
    };

    chatSlotsEl.appendChild(div);
  });
}

function parseText(txt) {
  return typeof marked !== "undefined" ? marked.parse(txt) : txt;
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
    const avatar = m.role === "user"
      ? `<div class="msg__avatar">A</div>`
      : `<img src="assets/logo.png" class="msg__avatar" alt="L.ai" />`;

    let bodyHtml = m.imageUrl
      ? `<p style="margin-bottom:8px; color:#93c5fd; font-size:0.9rem;">✨ تم رسم صورتك بنجاح:</p><img src="${m.imageUrl}" style="max-width:100%; border-radius:12px; display:block; margin-bottom:8px;" /><a href="${m.imageUrl}" target="_blank" download="L-ai.jpg" style="color:#60a5fa; font-size:0.85rem;">⬇️ تحميل الصورة</a>`
      : parseText(m.text);

    msgDiv.innerHTML = `${avatar}<div class="msg__bubble">${bodyHtml}</div>`;
    chatMessagesEl.appendChild(msgDiv);
  });

  if (typeof hljs !== "undefined") hljs.highlightAll();
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}
function setMode(mode) {
  currentMode = mode;
  modeChatBtn.classList.toggle("active", mode === "chat");
  modeImageBtn.classList.toggle("active", mode === "image");
  promptInput.placeholder = mode === "image"
    ? "اكتب وصف الصورة التي تريد رسمها..."
    : "اكتب رسالتك هنا، أو ابدأ بـ 'ارسم' لصناعة صورة...";
}

modeChatBtn.onclick = () => setMode("chat");
modeImageBtn.onclick = () => setMode("image");
document.getElementById("quickImgBtn").onclick = () => setMode(currentMode === "chat" ? "image" : "chat");
document.getElementById("imageModeShortcut").onclick = () => {
  setMode("image");
  promptInput.focus();
  if (window.innerWidth <= 820) sidebarEl.classList.remove("open");
};

document.getElementById("newChatBtn").onclick = () => {
  if (chats.length >= 3) {
    alert("⚠️ 3 محادثات هو أقصى حد مسموح به! احذف محادثة أولًا لإنشاء محادثة جديدة.");
    return;
  }
  const newChat = { id: Date.now(), title: `محادثة ${chats.length + 1}`, messages: [] };
  chats.push(newChat);
  activeChatId = newChat.id;
  saveChats();
  renderSidebar();
  renderMessages();
};

document.getElementById("toggleSidebar").onclick = () => {
  if (window.innerWidth <= 820) {
    sidebarEl.classList.remove("open");
  } else {
    sidebarEl.classList.toggle("collapsed");
  }
};

document.getElementById("openSidebarMobile").onclick = () => {
  sidebarEl.classList.toggle("open");
};

document.getElementById("themeToggler").onclick = () => {
  document.body.classList.toggle("light_mode");
};

async function handleSend(text) {
  if (!text || isBusy) return;
  isBusy = true;
  const chat = getActiveChat();

  if (chat.messages.length === 0) {
    chat.title = text.slice(0, 22);
  }

  chat.messages.push({ role: "user", text: text });
  saveChats();
  renderSidebar();
  renderMessages();

  const isImg = currentMode === "image" || /^(ارسم|اصنع|صمم|توليد|\/img)/i.test(text.trim());

  // مؤشر التفكير النيون الدائري حول الشعار + إشعار الـ 45 ثانية عند طلب صورة
  const thinkingDiv = document.createElement("div");
  thinkingDiv.className = "thinking-wrapper";
  thinkingDiv.innerHTML = isImg
    ? `
      <div class="neon-spinner-avatar">
        <img src="assets/logo.png" alt="Drawing..." />
      </div>
      <div class="msg__bubble" style="border-color: rgba(56, 189, 248, 0.35);">
        🎨 جاري صناعة صورتك... يستغرق الأمر حوالي <strong>45 ثانية</strong> ⏳
      </div>
    `
    : `
      <div class="neon-spinner-avatar">
        <img src="assets/logo.png" alt="Thinking..." />
      </div>
      <div class="neon-dots">
        <span></span><span></span><span></span>
      </div>
    `;
  chatMessagesEl.appendChild(thinkingDiv);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;

  try {
    if (isImg) {
      const cleanDesc = text.replace(/^(\/img|ارسم|اصنع صورة|اصنع|صمم صورة|صمم|توليد صورة)\s*/i, "").trim();
      const trRes = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: "Translate to detailed English image prompt only: " + cleanDesc }] }]
        })
      });
      const trData = await trRes.json();
      const eng = trData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || cleanDesc;
      const seed = Math.floor(Math.random() * 999999);
      const imgUrl = "https://image" + d + "pollinations" + d + "ai/prompt/" + encodeURIComponent(eng) + "?width=768&height=768&model=flux&nologo=true&seed=" + seed;

      await new Promise((res, rej) => {
        const im = new Image();
        im.onload = res;
        im.onerror = () => rej(new Error("تعذر توليد الصورة الآن، حاول مجددًا."));
        im.src = imgUrl;
      });

      chat.messages.push({ role: "model", text: cleanDesc, imageUrl: imgUrl });
    } else {
      const history = [
        { role: "user", parts: [{ text: "أنت L.ai من إنتاج Anes.Zedira. أجب بالعربية بسرعة وذكاء واستخدم الإيموجيات 🌟 والرموز العلمية (π, Δ, ∑, ∞, H₂O)." }] },
        { role: "model", parts: [{ text: "أهلاً بك! أنا L.ai وجاهز لمساعدتك فورًا 🚀." }] }
      ];
      chat.messages.slice(-6).forEach(m => {
        if (!m.imageUrl) history.push({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] });
      });

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: history,
          generationConfig: { maxOutputTokens: 2048, temperature: 0.7 }
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "خطأ في الاتصال");
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "لم يصل رد.";
      chat.messages.push({ role: "model", text: reply });
    }
  } catch (err) {
    chat.messages.push({ role: "model", text: "❌ خطأ: " + err.message });
  } finally {
    isBusy = false;
    saveChats();
    renderMessages();
  }
}

promptForm.onsubmit = (e) => {
  e.preventDefault();
  const val = promptInput.value.trim();
  promptInput.value = "";
  handleSend(val);
};

renderSidebar();
renderMessages();
