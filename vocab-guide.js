/* ==========================================================================
   Word Pilot – Shared Vocabulary Guide Script (Search, Speech, Navigation)
   Used by bcs-vocabulary.html and bank-job-vocabulary.html
   ========================================================================== */

(() => {
  "use strict";

  const header = document.getElementById("site-header");
  const menuToggleBtn = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const searchInput = document.getElementById("guide-vocab-search");
  const countEl = document.getElementById("guide-vocab-count");
  const tbody = document.getElementById("guide-vocab-tbody");
  const emptyRow = document.getElementById("guide-vocab-empty");

  /* Sticky header elevation */
  if (header) {
    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );
  }

  /* Accessible mobile drawer */
  function closeDrawer() {
    if (!mobileDrawer || !menuToggleBtn) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.hidden = true;
    menuToggleBtn.setAttribute("aria-expanded", "false");
  }

  if (menuToggleBtn && mobileDrawer) {
    menuToggleBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("is-open");
      mobileDrawer.hidden = !isOpen;
      menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        closeDrawer();
        menuToggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860 && mobileDrawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* Web Speech API pronunciation */
  let speakingTimer = null;

  function speakText(text, btn) {
    if (speakingTimer) {
      clearTimeout(speakingTimer);
      speakingTimer = null;
    }

    document.querySelectorAll(".table-speak-btn.is-speaking").forEach((el) => {
      el.classList.remove("is-speaking");
    });

    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.92;

      if (btn) btn.classList.add("is-speaking");
      const clear = () => {
        if (btn) btn.classList.remove("is-speaking");
      };
      utterance.onend = clear;
      utterance.onerror = clear;
      window.speechSynthesis.speak(utterance);
      speakingTimer = setTimeout(clear, 3000);
    } catch {
      if (btn) btn.classList.remove("is-speaking");
    }
  }

  document.querySelectorAll(".table-speak-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const word = btn.getAttribute("data-speak-word");
      if (word) speakText(word, btn);
    });
  });

  /* Live client-side search filter for static vocabulary rows */
  if (searchInput && tbody) {
    const dataRows = Array.from(tbody.querySelectorAll("tr[data-search]"));
    const totalCount = dataRows.length;

    const applyFilter = () => {
      const query = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      dataRows.forEach((row) => {
        const haystack = (row.getAttribute("data-search") || "").toLowerCase();
        const match = !query || haystack.includes(query);
        row.hidden = !match;
        if (match) visibleCount += 1;
      });

      if (countEl) {
        countEl.textContent =
          query
            ? `Showing ${visibleCount} of ${totalCount} words`
            : `${totalCount} high-frequency words`;
      }

      if (emptyRow) {
        emptyRow.hidden = visibleCount > 0;
      }
    };

    searchInput.addEventListener("input", applyFilter);
    applyFilter();
  }
})();
