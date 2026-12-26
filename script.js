const ENCODED_API_KEY = "QVEuQWI4Uk42S0ZzZnJyVDA2TjdhY3hXSTdhbEdrazR0RTRIQ0Ffc09ELU9zYll0d21YS3c=";
const d = ".";
const API_BASE_URL = "https://generativelanguage" + d + "googleapis" + d + "com/v1beta/models";
const MODEL_NAME = "gemini-2.5-flash";
const API_URL = API_BASE_URL + "/" + MODEL_NAME + ":generateContent?key=" + atob(ENCODED_API_KEY);

let chats = JSON.parse(localStorage.getItem("lai_3_chats")) || [
  { id: 1, title: "محادثة 1 (فارغة)", messages: [] },
  { id: 2, title: "محادثة 2 (فارغة)", messages: [] },
  { id: 3, title: "محادثة 3 (فارغة)", messages: [] }
];
let activeChatId = chats[0].id;
let currentMode = "chat";
let isBusy = false;

const chatSlotsEl = document.getElementById("chatSlots");
const welcomeScreen = document.getElementById("welcomeScreen");
const chatMessagesEl = document.getElementById("chatMessages");
const promptForm = document.getElementById("promptForm");
const promptInput = document.getElementById("promptInput");
const modeChatBtn = document.getElementById("modeChatBtn");
const modeImageBtn = document.getElementById("modeImageBtn");

function saveChats() {
  localStorage.setItem("lai_3_chats", JSON.stringify(chats));
}

function getActiveChat() {
  return chats.find(c => c.id === activeChatId) || chats[0];
}

function renderSidebar() {
  chatSlotsEl.innerHTML = "";
  chats.forEach(chat => {
    const div = document.createElement("div");
    div.className = "chat-slot" + (chat.id === activeChatId ? " active" : "");
    div.innerHTML = `<span class="chat-slot__title">💬 ${chat.title}</span><button class="chat-slot__del" title="مسح المحادثة">✕</button>`;
    div.querySelector(".chat-slot__title").onclick = () => {
      activeChatId = chat.id;
      renderSidebar();
      renderMessages();
    };
    div.querySelector(".chat-slot__del").onclick = (e) => {
      e.stopPropagation();
      if (confirm("مسح هذه المحادثة؟")) {
        chat.messages = [];
        chat.title = `محادثة ${chat.id} (فارغة)`;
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
  if (chat.messages.length === 0) {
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
      ? `<img src="${m.imageUrl}" style="max-width:100%; border-radius:12px; display:block; margin-bottom:8px;" /><a href="${m.imageUrl}" target="_blank" download="L-ai.jpg" style="color:#60a5fa; font-size:0.85rem;">⬇️ تحميل الصورة</a>`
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
document.getElementById("imageModeShortcut").onclick = () => { setMode("image"); promptInput.focus(); };

document.getElementById("newChatBtn").onclick = () => {
  const emptySlot = chats.find(c => c.messages.length === 0);
  if (emptySlot) {
    activeChatId = emptySlot.id;
  } else {
    alert("لديك 3 محادثات ممتلئة! احذف إحداها بالضغط على (✕) لبدء محادثة جديدة.");
  }
  renderSidebar();
  renderMessages();
};

document.getElementById("themeToggler").onclick = () => {
  document.body.classList.toggle("light_mode");
};

document.getElementById("openSidebarMobile").onclick = () => {
  document.getElementById("sidebar").classList.toggle("open");
};

document.getElementById("toggleSidebar").onclick = () => {
  document.getElementById("sidebar").classList.remove("open");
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

  // مؤشر تحميل سريع
  const loadingDiv = document.createElement("div");
  loadingDiv.className = "msg msg--bot";
  loadingDiv.innerHTML = `<img src="assets/logo.png" class="msg__avatar" /><div class="msg__bubble">⚡ جاري المعالجة...</div>`;
  chatMessagesEl.appendChild(loadingDiv);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;

  const isImg = currentMode === "image" || text.trim().startsWith("ارسم") || text.trim().startsWith("/img");

  try {
    if (isImg) {
      const cleanDesc = text.replace(/^(\/img|ارسم)\s*/i, "").trim();
      const trRes = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: "Translate to short English image prompt only: " + cleanDesc }] }],
          generationConfig: { thinkingConfig: { thinkingBudget: 0 } }
        })
      });
      const trData = await trRes.json();
      const eng = trData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || cleanDesc;
      const seed = Math.floor(Math.random() * 999999);
      const imgUrl = "https://image" + d + "pollinations" + d + "ai/prompt/" + encodeURIComponent(eng) + "?width=512&height=512&model=turbo&nologo=true&seed=" + seed;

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
          generationConfig: {
            maxOutputTokens: 2048,
            temperature: 0.7,
            thinkingConfig: { thinkingBudget: 0 }
          }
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
