/* ============================================
   FOOD SCOUT — FORM JS
   Contact form handler using Formspree
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('contact-form');
  if (!form) return;

  const successMsg = document.getElementById('form-success');
  const submitBtn  = form.querySelector('[type="submit"]');
  const btnText    = submitBtn?.querySelector('.btn-text');
  const btnLoader  = submitBtn?.querySelector('.btn-loader');

  // ── Replace YOUR_FORMSPREE_ID with your actual Formspree endpoint
  // Get your endpoint free at: https://formspree.io
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORMSPREE_ID';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate
    if (!validateForm()) return;

    // Loading state
    submitBtn.disabled = true;
    if (btnText)   btnText.style.opacity = '0';
    if (btnLoader) btnLoader.style.display = 'inline-block';

    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        form.reset();
        if (successMsg) {
          successMsg.style.display = 'block';
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      } else {
        const json = await res.json();
        const msg = json?.errors?.map(e => e.message).join(', ') || 'Something went wrong. Please try again.';
        showError(msg);
      }
    } catch {
      showError('Network error. Please check your connection and try again.');
    } finally {
      submitBtn.disabled = false;
      if (btnText)   btnText.style.opacity = '1';
      if (btnLoader) btnLoader.style.display = 'none';
    }
  });

  // ── Simple Validation ──
  function validateForm() {
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      clearError(field);
      if (!field.value.trim()) {
        setError(field, 'This field is required.');
        valid = false;
      } else if (field.type === 'email' && !isValidEmail(field.value)) {
        setError(field, 'Please enter a valid email address.');
        valid = false;
      }
    });
    return valid;
  }

  function setError(field, message) {
    field.style.borderColor = 'var(--red)';
    let errEl = field.parentElement.querySelector('.field-error');
    if (!errEl) {
      errEl = document.createElement('span');
      errEl.className = 'field-error';
      errEl.style.cssText = 'font-size:0.75rem;color:var(--red);margin-top:4px;display:block;';
      field.parentElement.appendChild(errEl);
    }
    errEl.textContent = message;
  }

  function clearError(field) {
    field.style.borderColor = '';
    const errEl = field.parentElement.querySelector('.field-error');
    if (errEl) errEl.remove();
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(message) {
    let errEl = form.querySelector('.form-global-error');
    if (!errEl) {
      errEl = document.createElement('p');
      errEl.className = 'form-global-error';
      errEl.style.cssText = 'color:var(--red);font-size:0.88rem;margin-top:1rem;text-align:center;';
      form.appendChild(errEl);
    }
    errEl.textContent = message;
  }

  // ── Clear errors on input ──
  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('input', () => clearError(field));
  });

});
