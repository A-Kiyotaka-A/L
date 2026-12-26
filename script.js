  <body>
    <nav class="navbar">
      <h3 class="navbar__logo" dir="ltr">L.ai</h3>
      <button class="navbar__button" id="themeToggler" title="تغيير المظهر">
        <i class="bx bx-sun"></i>
      </button>
    </nav>

    <header class="header">
      <div class="header__title">
        <h1>أهلًا بك في <span dir="ltr">L.ai</span>!</h1>
        <h2>كيف يمكنني مساعدتك اليوم؟</h2>
      </div>
      <div class="suggests">
        <div class="suggests__item">
          <p class="suggests__item-text">
            اكتب لي كود بايثون احترافي لتحليل البيانات
          </p>
          <div class="suggests__item-icon">
            <i class="bx bx-code-alt"></i>
          </div>
        </div>
        <div class="suggests__item">
          <p class="suggests__item-text">
            ارسم رائد فضاء يجلس على سطح القمر ويشرب القهوة
          </p>
          <div class="suggests__item-icon">
            <i class="bx bx-image-alt"></i>
          </div>
        </div>
        <div class="suggests__item">
          <p class="suggests__item-text">
            لخّص لي خطة عمل لزيادة الإنتاجية اليومية
          </p>
          <div class="suggests__item-icon">
            <i class="bx bx-compass"></i>
          </div>
        </div>
        <div class="suggests__item">
          <p class="suggests__item-text">
            ساعدني في صياغة رسالة بريد إلكتروني رسمية
          </p>
          <div class="suggests__item-icon">
            <i class="bx bx-edit-alt"></i>
          </div>
        </div>
      </div>
    </header>

    <section class="chats"></section>

    <section class="prompt">
      <form action="#" class="prompt__form" novalidate>
        <div class="prompt__input-wrapper">
          <input
            type="text"
            placeholder="اكتب رسالتك هنا... (أو ابدأ بـ 'ارسم' لصناعة صورة)"
            class="prompt__form-input"
            required
          />
          <button
            type="submit"
            class="prompt__form-button"
            id="sendButton"
            title="إرسال"
          >
            <i class="bx bx-send"></i>
          </button>
          <button
            type="button"
            class="prompt__form-button"
            id="deleteButton"
            title="مسح المحادثة"
          >
            <i class="bx bx-trash"></i>
          </button>
        </div>
      </form>
      <p class="prompt__disclaim" style="line-height: 1.5; font-size: 0.78rem;">
        قد يعطي الذكاء الاصطناعي نتائج غير دقيقة أحيانًا، لذا يُرجى التحقق من المعلومات المهمة.<br />
        من صنع وإنتاج <strong dir="ltr" style="color: #60a5fa;">Anes.Zedira</strong>
      </p>
    </section>

    <script type="module" src="script.js"></script>
  </body>
</html>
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
          parts: [{ text: `Translate to a vivid English image prompt only (no extra text): ${cleanPrompt}` }]
        }],
        generationConfig: {
          thinkingConfig: { thinkingLevel: "minimal" }
        }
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
        systemInstruction: {
          parts: [{
            text: "أنت L.ai، مساعد ذكي متطور من إنتاج Anes.Zedira. أجب بوضوح وذكاء وباللغة العربية، واستخدم الإيموجيات التعبيرية المناسبة 🌟، والرموز العلمية والرياضية والكيميائية الدقيقة (مثل π، Δ، ∑، ∞، √، ≈، →، H₂O، E=mc²) مع تنسيق Markdown جذاب ومنظم."
          }]
        },
        contents: fullContents,
        generationConfig: {
          maxOutputTokens: config.MAX_TOKENS || 8192,
          temperature: config.TEMPERATURE || 0.7,
          thinkingConfig: { thinkingLevel: "medium" }
        }
      }),
    });

    const responseData = await response.json();
    if (!response.ok) throw new Error(responseData.error?.message || "خطأ في الاتصال");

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

const addCopyButtonToCodeBlocks = () => {
  const codeBlocks = document.querySelectorAll("pre");
  codeBlocks.forEach((block) => {
    if (block.querySelector(".code__copy-btn")) return;
    const codeElement = block.querySelector("code");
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
  setTimeout(displayLoadingAnimation, 300);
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
