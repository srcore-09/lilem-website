// Minimal JS for the static site
document.addEventListener('DOMContentLoaded', function () {
  // Set current year in all pages
  var y = new Date().getFullYear();
  var yearEls = document.querySelectorAll('#year, #year2, #year3, #year4');
  yearEls.forEach(function (el) { if (el) el.textContent = y; });

  // Contact form validation and success handling
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      // Honeypot - if filled, treat as bot and do nothing
      var hp = form.querySelector('input[name="hp"]');
      if (hp && hp.value) {
        // silently ignore
        event.preventDefault();
        return;
      }

      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        form.classList.add('was-validated');
        return;
      }

      // If validation passed - prevent normal submit and show success alert
      event.preventDefault();
      form.classList.add('was-validated');

      // Show success alert
      var success = document.getElementById('contact-success');
      if (success) {
        success.classList.remove('d-none');
        success.focus();
      }

      // Optionally clear form fields (except honeypot)
      form.querySelectorAll('input, textarea, select').forEach(function (el) {
        if (el.name === 'hp') return;
        if (el.type === 'checkbox' || el.type === 'radio') el.checked = false;
        else el.value = '';
      });

      // ARIA: polite notification already handled by aria-live on the alert
    }, false);
  }

  // Make modal images accessible: add alt text if missing (defensive)
  var modalImgs = document.querySelectorAll('.modal-body img');
  modalImgs.forEach(function(img) {
    if (!img.getAttribute('alt')) {
      img.setAttribute('alt', 'Изображение проекта');
    }
  });
});
