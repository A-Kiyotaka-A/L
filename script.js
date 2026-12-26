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
let isDrawMode = false;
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
const toggleDrawModeBtn = document.getElementById("toggleDrawModeBtn");
const imageUploadInput = document.getElementById("imageUploadInput");
const attachImgBtn = document.getElementById("attachImgBtn");
const imagePreviewBar = document.getElementById("imagePreviewBar");
const previewThumb = document.getElementById("previewThumb");
const removeAttachedImg = document.getElementById("removeAttachedImg");

// استعادة المظهر المحفوظ
if (localStorage.getItem("lai_theme") === "light") {
  document.body.classList.add("light_mode");
  const icon = document.getElementById("themeIcon");
  if (icon) icon.className = "bx bx-moon";
}

// تفعيل / إلغاء وضع رسم الصور (دائرة زرقاء بالليلي وصفراء بالنهاري)
if (toggleDrawModeBtn) {
  toggleDrawModeBtn.onclick = () => {
    isDrawMode = !isDrawMode;
    toggleDrawModeBtn.classList.toggle("active", isDrawMode);
    promptForm.classList.toggle("draw-active", isDrawMode);
    promptInput.placeholder = isDrawMode
      ? "🎨 وضع رسم الصور مُفعّل: اكتب وصف الصورة هنا..."
      : "اسأل أي شيء، أو فعّل أيقونة الرسم للصور...";
    promptInput.focus();
  };
}

// زر + لرفع صورة من الجهاز
if (attachImgBtn && imageUploadInput) {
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
}

function clearAttachment() {
  attachedImageBase64 = null;
  attachedImageMime = null;
  if (imageUploadInput) imageUploadInput.value = "";
  if (imagePreviewBar) imagePreviewBar.classList.add("hide");
}
if (removeAttachedImg) removeAttachedImg.onclick = clearAttachment;

function saveChats() {
  localStorage.setItem("lai_dynamic_chats", JSON.stringify(chats));
}

function getActiveChat() {
  return chats.find(c => c.id === activeChatId) || chats[0];
}

function cleanScientificText(txt) {
  return txt
    .replace(/\$\$([\s\S]*?)\$\$/g, "$1")
    .replace(/\$([^$]+)\$/g, "$1")
    .replace(/\\pi/g, "π")
    .replace(/\\Delta/g, "Δ")
    .replace(/\\sum/g, "∑")
    .replace(/\\infty/g, "∞")
    .replace(/\\sqrt/g, "√")
    .replace(/\\approx/g, "≈")
    .replace(/\\rightarrow/g, "→")
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷")
    .replace(/H_2O/g, "H₂O")
    .replace(/CO_2/g, "CO₂")
    .replace(/O_2/g, "O₂");
}

function parseText(txt) {
  const cleaned = cleanScientificText(txt);
  return typeof marked !== "undefined" ? marked.parse(cleaned) : cleaned;
}

function renderSidebar() {
  if (!chatSlotsEl) return;
  if (chatCounterEl) chatCounterEl.innerText = "المحادثات (" + chats.length + "/3)";
  chatSlotsEl.innerHTML = "";

  chats.forEach((chat) => {
    const div = document.createElement("div");
    div.className = "chat-slot" + (chat.id === activeChatId ? " active" : "");
    div.innerHTML = '<div class="chat-slot__left"><i class="bx bx-message-square-detail"></i><span class="chat-slot__title hide-on-collapse">' + chat.title + '</span></div><div class="chat-slot__actions hide-on-collapse"><button type="button" class="slot-action-btn rename" title="تغيير الاسم"><i class="bx bx-pencil"></i></button><button type="button" class="slot-action-btn del" title="حذف"><i class="bx bx-trash"></i></button></div>';

    div.onclick = () => {
      activeChatId = chat.id;
      renderSidebar();
      renderMessages();
      if (window.innerWidth <= 820 && sidebarEl) sidebarEl.classList.remove("open");
    };

    div.querySelector(".rename").onclick = (e) => {
      e.stopPropagation();
      const n = prompt("أدخل الاسم الجديد للمحادثة:", chat.title);
      if (n && n.trim()) {
        chat.title = n.trim();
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


function renderMessages() {
  const chat = getActiveChat();
  if (!chat || chat.messages.length === 0) {
    if (welcomeScreen) welcomeScreen.classList.remove("hide");
    if (chatMessagesEl) {
      chatMessagesEl.classList.add("hide");
      chatMessagesEl.innerHTML = "";
    }
    return;
  }
  if (welcomeScreen) welcomeScreen.classList.add("hide");
  if (chatMessagesEl) {
    chatMessagesEl.classList.remove("hide");
    chatMessagesEl.innerHTML = "";
  }

  chat.messages.forEach(m => {
    const msgDiv = document.createElement("div");
    msgDiv.className = "msg " + (m.role === "user" ? "msg--user" : "msg--bot");

    const avatar = m.role === "user"
      ? '<div class="msg__avatar">A</div>'
      : '<img src="assets/logo.png" class="msg__avatar" alt="L.ai" />';

    let bodyHtml = "";
    if (m.userImagePreview) {
      bodyHtml += '<img src="' + m.userImagePreview + '" style="max-width:220px; border-radius:10px; display:block; margin-bottom:8px;" />';
    }
    if (m.imageUrl) {
      bodyHtml += '<p style="margin-bottom:8px; color:#93c5fd; font-size:0.9rem;">✨ تم رسم صورتك بنجاح:</p><img src="' + m.imageUrl + '" style="max-width:100%; border-radius:12px; display:block; margin-bottom:8px;" /><a href="' + m.imageUrl + '" target="_blank" download="L-ai.jpg" style="color:#60a5fa; font-size:0.85rem;">⬇️ تحميل الصورة</a>';
    } else if (m.isError) {
      bodyHtml += '<i class="bx bx-error-circle" style="font-size:1.25rem; flex-shrink:0;"></i><span>' + m.text + '</span>';
    } else if (m.text) {
      bodyHtml += parseText(m.text);
    }

    const bubbleClass = m.isError ? "msg__bubble error-box" : "msg__bubble";
    const copyBtnHtml = (!m.imageUrl && m.text)
      ? '<button type="button" class="copy-msg-btn" title="نسخ النص"><i class="bx bx-copy"></i> <span>نسخ</span></button>'
      : '';

    msgDiv.innerHTML = avatar + '<div class="msg__body-col"><div class="' + bubbleClass + '">' + bodyHtml + '</div>' + copyBtnHtml + '</div>';

    const copyBtn = msgDiv.querySelector(".copy-msg-btn");
    if (copyBtn) {
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(m.text);
        copyBtn.innerHTML = '<i class="bx bx-check" style="color:#34d399;"></i> <span style="color:#34d399;">تم النسخ</span>';
        setTimeout(() => {
          copyBtn.innerHTML = '<i class="bx bx-copy"></i> <span>نسخ</span>';
        }, 1800);
      };
    }

    chatMessagesEl.appendChild(msgDiv);
  });

  if (typeof hljs !== "undefined") hljs.highlightAll();
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

const newChatBtn = document.getElementById("newChatBtn");
if (newChatBtn) {
  newChatBtn.onclick = () => {
    if (chats.length >= 3) {
      alert("⚠️ 3 محادثات هو أقصى حد مسموح به! احذف محادثة أولًا لإنشاء محادثة جديدة.");
      return;
    }
    const nc = { id: Date.now(), title: "محادثة " + (chats.length + 1), messages: [] };
    chats.push(nc);
    activeChatId = nc.id;
    saveChats();
    renderSidebar();
    renderMessages();
  };
}

const toggleSidebarBtn = document.getElementById("toggleSidebar");
if (toggleSidebarBtn) {
  toggleSidebarBtn.onclick = () => {
    if (window.innerWidth <= 820) {
      sidebarEl.classList.remove("open");
    } else {
      sidebarEl.classList.toggle("collapsed");
    }
  };
}

const openSidebarMobile = document.getElementById("openSidebarMobile");
if (openSidebarMobile) {
  openSidebarMobile.onclick = () => sidebarEl.classList.toggle("open");
}

const themeToggler = document.getElementById("themeToggler");
if (themeToggler) {
  themeToggler.onclick = () => {
    const isLight = document.body.classList.toggle("light_mode");
    localStorage.setItem("lai_theme", isLight ? "light" : "dark");
    const icon = document.getElementById("themeIcon");
    if (icon) icon.className = isLight ? "bx bx-moon" : "bx bx-sun";
  };
}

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
  await new Promise((res, rej) => {
    const im = new Image();
    im.onload = res;
    im.onerror = () => rej(new Error("تعذر توليد الصورة حاليًا، يرجى المحاولة بعد قليل."));
    im.src = imgUrl;
  });
  chat.messages.push({ role: "model", text: label, imageUrl: imgUrl });
}

async function handleSend(rawText) {
  const text = (rawText || "").trim();
  if ((!text && !attachedImageBase64) || isBusy) return;
  isBusy = true;
  const chat = getActiveChat();
  const imgB64 = attachedImageBase64;
  const imgMime = attachedImageMime;
  const imgPrev = imgB64 ? previewThumb.src : null;
  clearAttachment();

  const userText = text || "حلل هذه الصورة واشرح ما فيها";
  if (chat.messages.length === 0) chat.title = userText.slice(0, 22);
  chat.messages.push({ role: "user", text: userText, userImagePreview: imgPrev });
  saveChats();
  renderSidebar();
  renderMessages();

  const isDirectImg = isDrawMode && !imgB64;

  let thinkingDiv = createThinkingBox(isDirectImg);
  chatMessagesEl.appendChild(thinkingDiv);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;

  try {
    if (isDirectImg) {
      const trRes = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: "Translate to detailed English image prompt only (no extra words): " + text }] }]
        })
      });
      const trData = await trRes.json();
      const eng = trData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || text;
      await generateAndShowImage(eng, text, chat);
    } else {
      const rules = "أنت L.ai، مساعد ذكي متطور من صنع وإنتاج Anes.Zedira. التزم بدقة بهذه القواعد:\n1. التدقيق وفهم المقصود: اقرأ رسالة المستخدم بعناية فائقة وافهم مقصده الحقيقي وسياق كلامه حتى لو كان مختصرًا أو بالعامية، وأجب بما يخدم هدفه مباشرة.\n2. التخصص في المصطلحات: التزم بلغة ومصطلحات المجال الذي يسأل عنه المستخدم فقط! يُمنع منعًا باتًا استخدام الرموز الرياضية أو العلمية (مثل π، Δ، ∑، ∞، √، H₂O) في المحادثات العادية أو الأدبية أو الوصفية؛ واستخدمها فقط عند الإجابة عن مسائل الرياضيات أو الفيزياء أو الكيمياء أو العلوم، واكتبها مباشرة بدون علامات $ حولها.\n3. أداة الرسم المدمجة: إذا طلب المستخدم رسم أو تخيل أي صورة، لا تعتذر بل اكتب في ردك هذا الكود فقط: [DRAW: وصف الصورة التفصيلي بالإنجليزية].\n4. الأسلوب: أجب بالعربية الفصحى السليمة وبدقة إملائية عالية، واستخدم الإيموجيات باعتدال ولباقة 🌟.";

      const history = [
        { role: "user", parts: [{ text: rules }] },
        { role: "model", parts: [{ text: "فهمت تمامًا! أنا L.ai من إنتاج Anes.Zedira، وجاهز لمساعدتك بدقة وتخصص 🚀." }] }
      ];

      chat.messages.slice(-6, -1).forEach(m => {
        if (!m.imageUrl && !m.isError) {
          history.push({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.text }] });
        }
      });

      const parts = [{ text: userText }];
      if (imgB64) {
        parts.push({ inline_data: { mime_type: imgMime, data: imgB64 } });
      }
      history.push({ role: "user", parts: parts });

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: history,
          generationConfig: { maxOutputTokens: 2048, temperature: 0.7 }
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || "حدث خطأ في الاتصال بالخادم، يرجى المحاولة لاحقًا.");
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "لم يصل رد من النموذج.";

      const drawMatch = reply.match(/\[DRAW:\s*(.*?)\]/i);
      if (drawMatch && drawMatch[1]) {
        thinkingDiv.replaceWith(createThinkingBox(true));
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

