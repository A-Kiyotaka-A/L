import config from "./config.js";

const messageForm = document.querySelector(".prompt__form");
const chatHistoryContainer = document.querySelector(".chats");
const suggestionItems = document.querySelectorAll(".suggests__item");
const themeToggleButton = document.getElementById("themeToggler");
const clearChatButton = document.getElementById("deleteButton");

let currentUserMessage = null;
let isGeneratingResponse = false;

const API_REQUEST_URL = `${config.API_BASE_URL}/${config.MODEL_NAME}:generateContent?key=${config.GEMINI_API_KEY}`;

const USER_AVATAR_HTML = `<div class="message__avatar" style="background:#2563eb; color:#fff; display:flex; align-items:center; justify-content:center; font-size:20px;"><i class='bx bx-user'></i></div>`;
const BOT_AVATAR_HTML = `<img class="message__avatar" src="assets/logo.png" alt="L.ai avatar">`;

const escapeHtml = (str) => {
  const div = document.createElement("div");
  div.innerText = str;
  return div.innerHTML;
};

const parseMarkdown = (text) => {
  return typeof marked !== "undefined" ? marked.parse(text) : escapeHtml(text);
};

const createChatMessageElement = (htmlContent, ...cssClasses) => {
  const messageElement = document.createElement("div");
  messageElement.classList.add("message", ...cssClasses);
  messageElement.innerHTML = htmlContent;
  return messageElement;
};

const addCopyButtonToCodeBlocks = () => {
  const codeBlocks = document.querySelectorAll("pre");
  codeBlocks.forEach((block) => {
    if (block.querySelector(".code__copy-btn")) return;
    const codeElement = block.querySelector("code");
    if (!codeElement) return;
    let language = [...codeElement.classList].find((cls) => cls.startsWith("language-"))?.replace("language-", "") || "Text";

    const languageLabel = document.createElement("div");
    languageLabel.innerText = language.charAt(0).toUpperCase() + language.slice(1);
    languageLabel.classList.add("code__language-label");
    block.appendChild(languageLabel);

    const copyButton = document.createElement("button");
    copyButton.innerHTML = `<i class='bx bx-copy'></i>`;
    copyButton.classList.add("code__copy-btn");
    block.appendChild(copyButton);

    copyButton.addEventListener("click", () => {
      navigator.clipboard.writeText(codeElement.innerText).then(() => {
        copyButton.innerHTML = `<i class='bx bx-check'></i>`;
        setTimeout(() => (copyButton.innerHTML = `<i class='bx bx-copy'></i>`), 2000);
      });
    });
  });
};

const showTypingEffect = (rawText, htmlText, messageElement, incomingMessageElement, skipEffect = false) => {
  const copyIconElement = incomingMessageElement.querySelector(".message__icon");
  if (copyIconElement) copyIconElement.classList.add("hide");

  if (skipEffect) {
    messageElement.innerHTML = htmlText;
    if (typeof hljs !== "undefined") hljs.highlightAll();
    addCopyButtonToCodeBlocks();
    if (copyIconElement) copyIconElement.classList.remove("hide");
    isGeneratingResponse = false;
    return;
  }

  const wordsArray = rawText.split(" ");
  let wordIndex = 0;

  const typingInterval = setInterval(() => {
    messageElement.innerText += (wordIndex === 0 ? "" : " ") + wordsArray[wordIndex++];
    if (wordIndex >= wordsArray.length) {
      clearInterval(typingInterval);
      isGeneratingResponse = false;
      messageElement.innerHTML = htmlText;
      if (typeof hljs !== "undefined") hljs.highlightAll();
      addCopyButtonToCodeBlocks();
      if (copyIconElement) copyIconElement.classList.remove("hide");
    }
  }, 15);
};

const loadSavedChatHistory = () => {
  const savedConversations = JSON.parse(localStorage.getItem("saved-api-chats")) || [];
  const isLightTheme = localStorage.getItem("themeColor") === "light_mode";

  document.body.classList.toggle("light_mode", isLightTheme);
  if (themeToggleButton) {
    themeToggleButton.innerHTML = isLightTheme ? '<i class="bx bx-moon"></i>' : '<i class="bx bx-sun"></i>';
  }

  chatHistoryContainer.innerHTML = "";

  savedConversations.forEach((conversation) => {
    const userMessageHtml = `
      <div class="message__content">
        ${USER_AVATAR_HTML}
        <p class="message__text">${escapeHtml(conversation.userMessage)}</p>
      </div>
    `;
    chatHistoryContainer.appendChild(createChatMessageElement(userMessageHtml, "message--outgoing"));

    if (conversation.imageUrl) {
      const imgHtml = `
        <div class="message__content">
          ${BOT_AVATAR_HTML}
          <div class="message__text">
            <img src="${conversation.imageUrl}" alt="Generated Image" style="max-width:100%; border-radius:10px; margin-bottom:8px; display:block;" />
            <a href="${conversation.imageUrl}" target="_blank" download="L-ai-image.jpg" style="color:#60a5fa; text-decoration:underline; font-size:14px;">⬇️ فتح / تحميل الصورة</a>
          </div>
        </div>
      `;
      chatHistoryContainer.appendChild(createChatMessageElement(imgHtml, "message--incoming"));
      return;
    }

    const parts = conversation.apiResponse?.candidates?.[0]?.content?.parts || [];
    const replyPart = parts.find(p => !p.thought && p.text) || parts[parts.length - 1];
    const responseText = replyPart?.text || "";
    const parsedApiResponse = parseMarkdown(responseText);

    const responseHtml = `
      <div class="message__content">
        ${BOT_AVATAR_HTML}
        <p class="message__text"></p>
      </div>
      <span onClick="copyMessageToClipboard(this)" class="message__icon hide"><i class='bx bx-copy-alt'></i></span>
    `;

    const incomingMessageElement = createChatMessageElement(responseHtml, "message--incoming");
    chatHistoryContainer.appendChild(incomingMessageElement);
    const messageTextElement = incomingMessageElement.querySelector(".message__text");
    showTypingEffect(responseText, parsedApiResponse, messageTextElement, incomingMessageElement, true);
  });

  document.body.classList.toggle("hide-header", savedConversations.length > 0);
};
const isImageRequest = (text) => {
  const clean = text.trim().toLowerCase();
  return clean.startsWith("/img") || clean.startsWith("ارسم") || clean.startsWith("صمم صورة") || clean.startsWith("توليد صورة");
};

const handleImageGeneration = async (incomingMessageElement) => {
  const messageTextElement = incomingMessageElement.querySelector(".message__text");
  try {
    const cleanPrompt = currentUserMessage.replace(/^(\/img|ارسم|صمم صورة|توليد صورة)\s*/i, "").trim();
    
    const transRes = await fetch(API_REQUEST_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          role: "user",
          parts: [{ text: `Translate to a short English image prompt only (no extra text): ${cleanPrompt}` }]
        }]
      })
    });
    const transData = await transRes.json();
    const engPrompt = transData?.candidates?.[0]?.content?.parts?.find(p => !p.thought && p.text)?.text?.trim() || cleanPrompt;

    const seed = Math.floor(Math.random() * 1000000);
    const d = ".";
    const imageUrl = "https://image" + d + "pollinations" + d + "ai/prompt/" + encodeURIComponent(engPrompt) + "?width=640&height=640&model=flux&nologo=true&seed=" + seed;

    const img = new Image();
    img.src = imageUrl;
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = () => reject(new Error("فشل توليد الصورة، حاول مرة أخرى بعد قليل."));
    });

    messageTextElement.innerHTML = `
      <img src="${imageUrl}" alt="Generated Image" style="max-width:100%; border-radius:10px; margin-bottom:8px; display:block;" />
      <a href="${imageUrl}" target="_blank" download="L-ai-image.jpg" style="color:#60a5fa; text-decoration:underline; font-size:14px;">⬇️ فتح / تحميل الصورة</a>
    `;

    let savedConversations = JSON.parse(localStorage.getItem("saved-api-chats")) || [];
    savedConversations.push({ userMessage: currentUserMessage, imageUrl: imageUrl });
    localStorage.setItem("saved-api-chats", JSON.stringify(savedConversations));
  } catch (error) {
    messageTextElement.innerText = error.message;
    messageTextElement.closest(".message").classList.add("message--error");
  } finally {
    isGeneratingResponse = false;
    incomingMessageElement.classList.remove("message--loading");
  }
};

const requestApiResponse = async (incomingMessageElement) => {
  if (isImageRequest(currentUserMessage)) {
    return handleImageGeneration(incomingMessageElement);
  }

  const messageTextElement = incomingMessageElement.querySelector(".message__text");

  try {
    let savedConversations = JSON.parse(localStorage.getItem("saved-api-chats")) || [];

    const fullContents = [];
    // تمرير تعليمات الشخصية والأسلوب في بداية السياق لضمان توافقها مع جميع المفاتيح
    fullContents.push({
      role: "user",
      parts: [{
        text: "تعليمات مهمة لك طوال المحادثة: أنت L.ai، مساعد ذكي متطور من صنع وإنتاج Anes.Zedira. أجب بالعربية بذكاء وسرعة، واستخدم الإيموجيات التعبيرية المناسبة 🌟، والرموز العلمية والرياضية والكيميائية الدقيقة (مثل π، Δ، ∑، ∞، √، ≈، →، H₂O، E=mc²) مع تنسيق Markdown جذاب."
      }]
    });
    fullContents.push({
      role: "model",
      parts: [{ text: "فهمت تمامًا! أنا L.ai من إنتاج Anes.Zedira، وجاهز لمساعدتك بكل ذكاء مع استخدام الرموز العلمية والإيموجيات المناسبة 🚀." }]
    });

    savedConversations.forEach((conv) => {
      if (!conv.imageUrl && conv.apiResponse) {
        fullContents.push({ role: "user", parts: [{ text: conv.userMessage }] });
        const parts = conv.apiResponse?.candidates?.[0]?.content?.parts || [];
        const replyPart = parts.find(p => !p.thought && p.text) || parts[parts.length - 1];
        if (replyPart?.text) {
          fullContents.push({ role: "model", parts: [{ text: replyPart.text }] });
        }
      }
    });
    fullContents.push({ role: "user", parts: [{ text: currentUserMessage }] });

    const response = await fetch(API_REQUEST_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: fullContents,
        generationConfig: {
          maxOutputTokens: config.MAX_TOKENS || 8192,
          temperature: config.TEMPERATURE || 0.7
        }
      }),
    });

    const responseData = await response.json();
    if (!response.ok) throw new Error(responseData.error?.message || "خطأ في الاتصال بالخادم");

    const parts = responseData?.candidates?.[0]?.content?.parts || [];
    const replyPart = parts.find(p => !p.thought && p.text) || parts[parts.length - 1];
    const responseText = replyPart?.text;
    if (!responseText) throw new Error("لم يصل رد من النموذج.");

    const parsedApiResponse = parseMarkdown(responseText);
    showTypingEffect(responseText, parsedApiResponse, messageTextElement, incomingMessageElement);

    savedConversations.push({
      userMessage: currentUserMessage,
      apiResponse: responseData,
    });
    localStorage.setItem("saved-api-chats", JSON.stringify(savedConversations));
  } catch (error) {
    isGeneratingResponse = false;
    messageTextElement.innerText = error.message;
    messageTextElement.closest(".message").classList.add("message--error");
  } finally {
    incomingMessageElement.classList.remove("message--loading");
  }
};

const displayLoadingAnimation = () => {
  const loadingHtml = `
    <div class="message__content">
      ${BOT_AVATAR_HTML}
      <p class="message__text"></p>
      <div class="message__loading-indicator">
        <div class="message__loading-bar"></div>
        <div class="message__loading-bar"></div>
        <div class="message__loading-bar"></div>
      </div>
    </div>
    <span onClick="copyMessageToClipboard(this)" class="message__icon hide"><i class='bx bx-copy-alt'></i></span>
  `;

  const loadingMessageElement = createChatMessageElement(loadingHtml, "message--incoming", "message--loading");
  chatHistoryContainer.appendChild(loadingMessageElement);
  requestApiResponse(loadingMessageElement);
};

window.copyMessageToClipboard = (copyButton) => {
  const messageContent = copyButton.parentElement.querySelector(".message__text").innerText;
  navigator.clipboard.writeText(messageContent);
  copyButton.innerHTML = `<i class='bx bx-check'></i>`;
  setTimeout(() => (copyButton.innerHTML = `<i class='bx bx-copy-alt'></i>`), 1000);
};

const handleOutgoingMessage = () => {
  const inputField = messageForm.querySelector(".prompt__form-input");
  currentUserMessage = inputField.value.trim() || currentUserMessage;
  if (!currentUserMessage || isGeneratingResponse) return;

  isGeneratingResponse = true;

  const outgoingMessageHtml = `
    <div class="message__content">
      ${USER_AVATAR_HTML}
      <p class="message__text"></p>
    </div>
  `;

  const outgoingMessageElement = createChatMessageElement(outgoingMessageHtml, "message--outgoing");
  outgoingMessageElement.querySelector(".message__text").innerText = currentUserMessage;
  chatHistoryContainer.appendChild(outgoingMessageElement);

  messageForm.reset();
  document.body.classList.add("hide-header");
  setTimeout(displayLoadingAnimation, 200);
};

if (themeToggleButton) {
  themeToggleButton.addEventListener("click", () => {
    const isLightTheme = document.body.classList.toggle("light_mode");
    localStorage.setItem("themeColor", isLightTheme ? "light_mode" : "dark_mode");
    themeToggleButton.querySelector("i").className = isLightTheme ? "bx bx-moon" : "bx bx-sun";
  });
}

if (clearChatButton) {
  clearChatButton.addEventListener("click", () => {
    if (confirm("هل أنت متأكد من حذف سجل المحادثة بالكامل؟")) {
      localStorage.removeItem("saved-api-chats");
      loadSavedChatHistory();
      currentUserMessage = null;
      isGeneratingResponse = false;
    }
  });
}

suggestionItems.forEach((suggestion) => {
  suggestion.addEventListener("click", () => {
    currentUserMessage = suggestion.querySelector(".suggests__item-text").innerText;
    handleOutgoingMessage();
  });
});

messageForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleOutgoingMessage();
});

loadSavedChatHistory();
