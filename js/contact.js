/* ============================================================
   contact.js — Contact Form Validation & Submission
============================================================ */

(function () {
  const nameEl     = document.getElementById('formName');
  const emailEl    = document.getElementById('formEmail');
  const messageEl  = document.getElementById('formMessage');
  const submitBtn  = document.getElementById('formSubmit');
  const feedbackEl = document.getElementById('formFeedback');

  if (!submitBtn) return;

  /* ── Simple email validator ─────────────────────────────── */
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  /* ── Show feedback ──────────────────────────────────────── */
  function showFeedback(msg, type) {
    feedbackEl.textContent  = msg;
    feedbackEl.className    = `form-feedback ${type}`;
  }

  /* ── Clear feedback on input ────────────────────────────── */
  [nameEl, emailEl, messageEl].forEach(el => {
    el.addEventListener('input', () => {
      feedbackEl.textContent = '';
      feedbackEl.className   = 'form-feedback';
    });
  });

  /* ── Submit ─────────────────────────────────────────────── */
  submitBtn.addEventListener('click', () => {
    const name    = nameEl.value.trim();
    const email   = emailEl.value.trim();
    const message = messageEl.value.trim();

    // Validate
    if (!name) {
      showFeedback('⚠ Please enter your name.', 'error');
      nameEl.focus();
      return;
    }
    if (!email || !isValidEmail(email)) {
      showFeedback('⚠ Please enter a valid email address.', 'error');
      emailEl.focus();
      return;
    }
    if (!message) {
      showFeedback('⚠ Please write a message before transmitting.', 'error');
      messageEl.focus();
      return;
    }

    // Simulate send
    submitBtn.textContent = 'TRANSMITTING...';
    submitBtn.disabled    = true;

    setTimeout(() => {
      showFeedback('✓ MESSAGE TRANSMITTED. Fahad will respond within 24 hours. 🚀', 'success');

      // Clear fields
      nameEl.value    = '';
      emailEl.value   = '';
      messageEl.value = '';

      submitBtn.textContent = 'TRANSMIT MESSAGE →';
      submitBtn.disabled    = false;

      // Auto-clear feedback
      setTimeout(() => {
        feedbackEl.textContent = '';
        feedbackEl.className   = 'form-feedback';
      }, 6000);
    }, 1000);
  });
})();
