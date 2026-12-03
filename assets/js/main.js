/* AKU-SISWA 3.0 – small scripts:
   1. Mobile menu open/close
   2. Visual effects: scroll-in animation, number counters,
      magnetic buttons, card tilt and mouse light
   3. Contribution pop-up form, sent to e-mail through Web3Forms */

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

  // ---------- 2. Visual effects ----------
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Header gets a stronger shadow after scrolling
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 10); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Count numbers up from 0 (e.g. "30" on the home page)
  function countUp(el) {
    var end = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(end) || reduceMotion) return;
    var start = null, duration = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = "0";
    requestAnimationFrame(step);
  }

  // Elements with class "reveal" fade in when they scroll into view
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        entry.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Mouse effects only on computers with a mouse
  if (finePointer && !reduceMotion) {
    // Magnetic buttons: the button is pulled slightly toward the mouse
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      var strength = 0.35;
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2);
        var y = e.clientY - (r.top + r.height / 2);
        btn.style.setProperty("--tx", (x * strength).toFixed(1) + "px");
        btn.style.setProperty("--ty", (y * strength).toFixed(1) + "px");
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.setProperty("--tx", "0px");
        btn.style.setProperty("--ty", "0px");
      });
    });

    // Cards tilt in 3D a little, following the mouse
    document.querySelectorAll(".tilt").forEach(function (card) {
      var max = 6; // degrees
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add("is-tilting");
        card.style.setProperty("--ry", (px * max * 2).toFixed(2) + "deg");
        card.style.setProperty("--rx", (-py * max * 2).toFixed(2) + "deg");
      });
      card.addEventListener("mouseleave", function () {
        card.classList.remove("is-tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });

    // Glass cards: a soft cyan light follows the mouse
    document.querySelectorAll(".glass").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px");
        el.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  // ---------- 3. Contribution form ----------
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
