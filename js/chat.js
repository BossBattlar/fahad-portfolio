/* ============================================================
   chat.js — Simulated AI Chat (Keyword-Matched RAG Responses)
   Mimics a RAG assistant that knows about Fahad's portfolio
============================================================ */

(function () {
  const messagesEl = document.getElementById('chatMessages');
  const inputEl    = document.getElementById('chatInput');
  const sendBtn    = document.getElementById('chatSend');

  if (!messagesEl || !inputEl || !sendBtn) return;

  /* ── Knowledge base ─────────────────────────────────────── */
  const KB = [
    {
      keys: ['cosmex', 'space', 'nasa'],
      answer: 'COSMEX is Fahad\'s flagship project — a space-tech platform combining NASA API data with a RAG model for AI-powered Q&A, plus a real-time Three.js solar system. Built with Spring Boot + PostgreSQL JSONB.',
    },
    {
      keys: ['chef', 'recipe', 'food', 'cooking'],
      answer: 'Chef Guru is an emotion-aware AI cooking assistant. It uses DistilBERT for mood detection and a RAG pipeline to suggest recipes that match both your ingredients and your emotional state. Fine-tuned with LoRA/QLoRA.',
    },
    {
      keys: ['vigilens', 'security', 'surveillance', 'hackathon', 'cnn'],
      answer: 'Vigilens is Fahad\'s national hackathon-winning AI security system. It uses CNN object detection + OpenCV for real-time suspicious activity detection with a multi-tier alert system.',
    },
    {
      keys: ['medical', 'ocr', 'donut', 'tesseract', 'clinical'],
      answer: 'The Medical OCR system uses the Donut document-understanding model (with Tesseract fallback) to extract structured JSON data from diagnostic reports — dynamically handling different clinical templates.',
    },
    {
      keys: ['attendance', 'face', 'recognition', 'autoattend'],
      answer: 'AutoAttend is a face-recognition attendance system using OpenCV with advanced lighting compensation, so it works reliably in varied real-world environments.',
    },
    {
      keys: ['skill', 'stack', 'tech', 'language', 'framework', 'python', 'java'],
      answer: 'Core stack: Python · Java · Spring Boot · Flask · FastAPI · React · Three.js · TensorFlow · OpenCV · LangChain · PyTorch · HuggingFace · PostgreSQL · MongoDB · Docker.',
    },
    {
      keys: ['rag', 'langchain', 'retrieval', 'augmented'],
      answer: 'Fahad uses LangChain-based RAG pipelines extensively — from NASA mission data in COSMEX to recipe retrieval in Chef Guru. He pairs embedding stores with PostgreSQL JSONB or vector DBs for semantic search.',
    },
    {
      keys: ['ai', 'machine learning', 'deep learning', 'ml', 'model'],
      answer: 'Fahad builds end-to-end AI systems — not just models. His work spans fine-tuning (LoRA/QLoRA), computer vision (TensorFlow/OpenCV), NLP (Transformers), RAG architectures, and 3D AI-driven web experiences.',
    },
    {
      keys: ['contact', 'hire', 'email', 'available', 'job', 'opportunity'],
      answer: 'Fahad is open to AI engineering roles, backend systems work, and ambitious projects. Use the contact form on this page or connect via GitHub / LinkedIn. Based in Hyderabad, India.',
    },
    {
      keys: ['location', 'hyderabad', 'india', 'where'],
      answer: 'Fahad is based in Hyderabad, Telangana, India — one of the fastest-growing AI & tech hubs in the country. Open to remote and relocation opportunities.',
    },
    {
      keys: ['achievement', 'award', 'win', 'champion', 'football'],
      answer: 'Two major highlights: 🏆 National Hackathon Winner (Vigilens) and ⚽ State Football Champion — both reflecting the same drive for excellence and strategic thinking.',
    },
    {
      keys: ['three', 'threejs', '3d', 'webgl', 'visualization'],
      answer: 'Fahad builds immersive 3D web experiences with Three.js — including the solar system you can see right on this portfolio. He combines WebGL rendering with real data pipelines for data-driven 3D visualizations.',
    },
    {
      keys: ['spring', 'boot', 'backend', 'microservice', 'api'],
      answer: 'On the backend, Fahad builds production microservices with Spring Boot — REST APIs, PostgreSQL JSONB storage, event-driven architecture, and Docker containerization.',
    },
  ];

  /* ── Match query to knowledge base ─────────────────────── */
  function getAnswer(input) {
    const lower = input.toLowerCase();
    for (const entry of KB) {
      if (entry.keys.some(k => lower.includes(k))) return entry.answer;
    }
    return "Great question! Fahad is an AI Engineer & Intelligent Systems Builder from Hyderabad. He's built COSMEX (space AI), Vigilens (security AI), Chef Guru (recipe AI), Medical OCR, and AutoAttend. What would you like to know more about?";
  }

  /* ── Append message bubble ──────────────────────────────── */
  function appendMessage(text, role) {
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  /* ── Send handler ───────────────────────────────────────── */
  function send() {
    const text = inputEl.value.trim();
    if (!text) return;

    appendMessage(text, 'user');
    inputEl.value = '';

    // Typing indicator
    const typing = appendMessage('...', 'bot');

    // Simulated latency (400–900ms)
    const delay = 400 + Math.random() * 500;
    setTimeout(() => {
      typing.textContent = getAnswer(text);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }, delay);
  }

  /* ── Wire up ────────────────────────────────────────────── */
  sendBtn.addEventListener('click', send);
  inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
})();
