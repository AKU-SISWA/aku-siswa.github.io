/* AKU-SISWA 3.0 – small scripts:
   1. Mobile menu open/close
   2. Contribution pop-up form, sent to e-mail through Web3Forms */

(function () {
  "use strict";

  // ---------- 1. Mobile menu ----------
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ---------- 2. Contribution form ----------
  var dialog = document.getElementById("contribute-dialog");
  var form = document.getElementById("contribute-form");
  if (!dialog || !form) return;

  var statusBox = form.querySelector(".form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitText = submitBtn.textContent;
  var PLACEHOLDER_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

  function showStatus(text, kind) {
    statusBox.textContent = text;
    statusBox.className = "form-status is-" + kind;
    statusBox.hidden = false;
  }

  // Every "Sumbang" button opens the pop-up
  document.querySelectorAll("[data-open-form]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      statusBox.hidden = true;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      var first = form.querySelector('input[name="name"]');
      if (first) first.focus();
    });
  });

  // Close buttons
  form.querySelectorAll("[data-close-form]").forEach(function (btn) {
    btn.addEventListener("click", function () { dialog.close(); });
  });
  // Click on the dark background closes the pop-up
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) dialog.close();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stay on the page, do not open an e-mail app

    // Browser checks the required fields first
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Spam trap ticked = a bot. Pretend success, send nothing.
    if (form.botcheck && form.botcheck.checked) {
      showStatus(form.dataset.msgSuccess, "success");
      return;
    }

    // Access key not added yet: do not send anything
    var key = form.dataset.key;
    if (!key || key === PLACEHOLDER_KEY) {
      showStatus(form.dataset.msgInactive, "info");
      return;
    }

    var data = Object.fromEntries(new FormData(form).entries());
    delete data.botcheck;

    submitBtn.disabled = true;
    submitBtn.textContent = form.dataset.msgSending;

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data)
    })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (json && json.success) {
          showStatus(form.dataset.msgSuccess, "success");
          form.reset();
        } else {
          showStatus(form.dataset.msgError, "error");
        }
      })
      .catch(function () {
        showStatus(form.dataset.msgError, "error");
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = submitText;
      });
  });
})();
