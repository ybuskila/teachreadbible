(function () {
  var STORAGE_KEY = "teachreadbible-theme";
  var metaEl;

  function themeColorFromCss() {
    return getComputedStyle(document.documentElement).getPropertyValue("--theme-color").trim();
  }

  function syncMetaThemeColor() {
    if (!metaEl) metaEl = document.querySelector('meta[name="theme-color"]');
    if (!metaEl) return;
    var c = themeColorFromCss();
    if (c) metaEl.setAttribute("content", c);
  }

  function updateToggle(theme) {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    var isWarm = theme === "warm";
    btn.setAttribute("aria-pressed", isWarm ? "true" : "false");
    btn.textContent = isWarm ? "מראה כחול בהיר" : "מראה חום קלאסי";
    btn.setAttribute(
      "aria-label",
      isWarm ? "החלפה למראה כחול בהיר" : "החלפה למראה חום קלאסי עם צילום ספר תורה"
    );
  }

  function applyTheme(theme) {
    if (theme !== "warm" && theme !== "azure") theme = "azure";
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      // ignore
    }
    syncMetaThemeColor();
    updateToggle(theme);
  }

  function init() {
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme") || "azure";
        applyTheme(cur === "azure" ? "warm" : "azure");
      });
    }
    var initial = document.documentElement.getAttribute("data-theme") || "azure";
    applyTheme(initial);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
