// =============================================================================
// PaperToVideo - 首页交互逻辑
// 处理图片加载、滚动渐显、上传交互，点击解析跳转到结果页
// =============================================================================

(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // 1. 图片加载
  // ---------------------------------------------------------------------------
  function populateImages() {
    if (typeof IMAGES === "undefined") return;
    document.querySelectorAll("[data-img]").forEach(function (el) {
      var key = el.getAttribute("data-img");
      if (IMAGES[key]) el.src = IMAGES[key];
    });
  }

  // ---------------------------------------------------------------------------
  // 2. 滚动渐显
  // ---------------------------------------------------------------------------
  function initScrollReveal() {
    var reveals = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    reveals.forEach(function (el) { observer.observe(el); });
  }

  // ---------------------------------------------------------------------------
  // 3. 导航栏滚动加深
  // ---------------------------------------------------------------------------
  function initNavScroll() {
    var nav = document.getElementById("nav");
    if (!nav) return;
    var onScroll = function () {
      if (window.scrollY > 40) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---------------------------------------------------------------------------
  // 4. 上传区交互
  // ---------------------------------------------------------------------------
  function initUpload() {
    var dropzone = document.getElementById("dropzone");
    var fileInput = document.getElementById("file-input");
    var fileInfo = document.getElementById("file-info");
    var fileName = document.getElementById("file-name");
    var fileSize = document.getElementById("file-size");
    var startBtn = document.getElementById("start-parse-btn");
    var sampleBtn = document.getElementById("use-sample-btn");

    if (!dropzone) return;

    // 点击触发文件选择
    dropzone.addEventListener("click", function () {
      fileInput.click();
    });
    dropzone.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });

    // 拖拽
    ["dragenter", "dragover"].forEach(function (evt) {
      dropzone.addEventListener(evt, function (e) {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.add("dragover");
      });
    });
    ["dragleave", "drop"].forEach(function (evt) {
      dropzone.addEventListener(evt, function (e) {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove("dragover");
      });
    });
    dropzone.addEventListener("drop", function (e) {
      var files = e.dataTransfer.files;
      if (files && files.length) {
        handleFile(files[0]);
      }
    });

    // 文件选择
    fileInput.addEventListener("change", function () {
      if (fileInput.files && fileInput.files.length) {
        handleFile(fileInput.files[0]);
      }
    });

    function handleFile(file) {
      fileName.textContent = file.name;
      fileSize.textContent = formatSize(file.size);
      fileInfo.hidden = false;
      startBtn.disabled = false;
    }

    // 使用示例论文
    sampleBtn.addEventListener("click", function () {
      fileName.textContent = "城市热岛效应对居民健康的影响.pdf";
      fileSize.textContent = formatSize(2480000);
      fileInfo.hidden = false;
      startBtn.disabled = false;
      startBtn.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    // 开始解析 - 跳转到结果页
    startBtn.addEventListener("click", function () {
      if (startBtn.disabled) return;
      window.location.href = "results.html";
    });

    function formatSize(bytes) {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
      return (bytes / 1048576).toFixed(2) + " MB";
    }
  }

  // ---------------------------------------------------------------------------
  // 初始化
  // ---------------------------------------------------------------------------
  function init() {
    populateImages();
    initScrollReveal();
    initNavScroll();
    initUpload();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
