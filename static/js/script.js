// static/js/script.js — Tomato Nutrient Planner
// ─────────────────────────────────────────────────────────────
// Vanilla JS only. No frameworks. UX enhancements only.
// Features:
//   1. Stage hint — instant update on dropdown change
//   2. Form validation — friendly inline errors
//   3. Language switch — redirect with lang param
//   4. Button loading state
//   5. Smooth scroll to form on CTA click
// ─────────────────────────────────────────────────────────────

/* ── 1. STAGE HINT ─────────────────────────────────────────── */
// Called by onchange on the stage <select>
// STAGE_HINTS is injected by index.html template
function updateStageHint(stageValue) {
  var el = document.getElementById("stageHint");
  if (!el) return;
  var hints = (typeof STAGE_HINTS !== "undefined") ? STAGE_HINTS : {};
  var msg   = hints[stageValue] || "";
  if (msg) {
    el.textContent = msg;
    el.classList.add("visible");
  } else {
    el.classList.remove("visible");
    el.textContent = "";
  }
}

/* ── 2. LANGUAGE SWITCH ────────────────────────────────────── */
// Called by onchange on the lang <select>
function switchLanguage(code) {
  // Preserve current path, just swap ?lang=
  var url = new URL(window.location.href);
  url.searchParams.set("lang", code);
  window.location.href = url.toString();
}

/* ── 3. DOM READY ──────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", function () {

  // ── Show hint for pre-selected stage on page load ──────────
  var stageEl = document.getElementById("stage");
  if (stageEl && stageEl.value) {
    updateStageHint(stageEl.value);
  }

  // ── Smooth scroll hero CTA → form section ──────────────────
  var cta = document.querySelector(".hero-cta");
  var formSection = document.getElementById("form-section");
  if (cta && formSection) {
    cta.addEventListener("click", function (e) {
      e.preventDefault();
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  // ── Form validation ────────────────────────────────────────
  var form     = document.getElementById("nutrientForm");
  var landInput = document.getElementById("land_size");
  var landError = document.getElementById("landError");
  var calcBtn   = document.getElementById("calcBtn");
  var errMsg    = (typeof ERROR_MSG   !== "undefined") ? ERROR_MSG   : "Please enter a valid land size.";
  var loadLabel = (typeof CALC_LOADING !== "undefined") ? CALC_LOADING : "Calculating...";

  if (form) {
    form.addEventListener("submit", function (e) {
      // Clear previous
      if (landError) landError.textContent = "";
      if (landInput) landInput.classList.remove("input-error");

      var val = parseFloat(landInput ? landInput.value : "");

      if (!landInput || isNaN(val) || val <= 0) {
        e.preventDefault();
        if (landError) landError.textContent = errMsg;
        if (landInput) {
          landInput.classList.add("input-error");
          landInput.focus();
        }
        // Shake the card gently
        var card = document.getElementById("mainForm");
        if (card) {
          card.classList.add("shake");
          setTimeout(function () { card.classList.remove("shake"); }, 500);
        }
        return;
      }

      // Button loading state
      if (calcBtn) {
        calcBtn.textContent = loadLabel;
        calcBtn.disabled = true;
        calcBtn.style.opacity = "0.75";
      }
    });

    // Live-clear error as user types
    if (landInput) {
      landInput.addEventListener("input", function () {
        if (parseFloat(this.value) > 0) {
          this.classList.remove("input-error");
          if (landError) landError.textContent = "";
        }
      });
    }
  }

  // ── Animate NPK bars on result page ───────────────────────
  // (also handled inline in result.html, this is a backup)
  document.querySelectorAll(".npk-bar[data-width]").forEach(function (bar) {
    var target = bar.getAttribute("data-width") + "%";
    bar.style.width = "0%";
    setTimeout(function () { bar.style.width = target; }, 150);
  });

  // ── Scroll to recommendation card on result page ───────────
  var rec = document.querySelector(".rec-card");
  if (rec) {
    setTimeout(function () {
      rec.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
  }

});