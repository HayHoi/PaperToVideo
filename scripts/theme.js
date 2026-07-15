// =============================================================================
// 主题切换逻辑（深色/浅色）- 两个页面共享
// 通过 localStorage 记忆用户选择，默认深色
// =============================================================================

(function () {
  "use strict";

  var STORAGE_KEY = "ptv-theme";
  var THEME_DARK = "dark";
  var THEME_LIGHT = "light";

  function getStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY) || THEME_DARK;
    } catch (e) {
      return THEME_DARK;
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-label", theme === THEME_DARK ? "切换到浅色主题" : "切换到深色主题");
    }
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute("data-theme") || THEME_DARK;
    var next = current === THEME_DARK ? THEME_LIGHT : THEME_DARK;
    applyTheme(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
  }

  // 立即应用存储的主题（防止闪烁）
  applyTheme(getStoredTheme());

  // DOM 就绪后绑定按钮
  function initToggle() {
    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", toggleTheme);
    }
  }

  // bfcache 回退时重新应用存储的主题（跨页面持久化）
  window.addEventListener("pageshow", function () {
    applyTheme(getStoredTheme());
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initToggle);
  } else {
    initToggle();
  }
})();
