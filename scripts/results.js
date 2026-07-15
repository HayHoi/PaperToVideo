// =============================================================================
// PaperToVideo - 结果页交互逻辑
// 处理图片加载、滚动渐显、解析动效、结果渲染、平台切换、复制脚本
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
  // 4. 解析动效：4 节点依次点亮
  // ---------------------------------------------------------------------------
  var processingTimer = null;

  function startProcessing() {
    var processing = document.getElementById("processing");
    var results = document.getElementById("results");
    if (!processing) return;

    results.hidden = true;
    processing.hidden = false;

    var nodes = processing.querySelectorAll(".node");
    nodes.forEach(function (n) {
      n.classList.remove("active", "done");
      n.classList.add("pending");
    });

    var stepDelay = 1100;
    var idx = 0;

    function activateNext() {
      if (idx >= nodes.length) {
        finishProcessing();
        return;
      }
      if (idx > 0) {
        nodes[idx - 1].classList.remove("active");
        nodes[idx - 1].classList.add("done");
      }
      nodes[idx].classList.remove("pending");
      nodes[idx].classList.add("active");
      idx++;
      processingTimer = setTimeout(activateNext, stepDelay);
    }

    setTimeout(activateNext, 400);
  }

  function finishProcessing() {
    var processing = document.getElementById("processing");
    var results = document.getElementById("results");
    var nodes = processing.querySelectorAll(".node");

    nodes.forEach(function (n) {
      n.classList.remove("active");
      n.classList.add("done");
    });

    renderResults();

    setTimeout(function () {
      processing.hidden = true;
      results.hidden = false;
      results.scrollIntoView({ behavior: "smooth", block: "start" });
      results.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("visible");
      });
    }, 700);
  }

  function initSkip() {
    var skipBtn = document.getElementById("skip-btn");
    if (!skipBtn) return;
    skipBtn.addEventListener("click", function () {
      if (processingTimer) {
        clearTimeout(processingTimer);
        processingTimer = null;
      }
      finishProcessing();
    });
  }

  // ---------------------------------------------------------------------------
  // 5. 结果渲染
  // ---------------------------------------------------------------------------
  function renderResults() {
    if (typeof MOCK_DATA === "undefined") return;
    var data = MOCK_DATA;

    setText("paper-title", data.paper.title);
    setText("paper-authors", "作者：" + data.paper.authors + " · " + data.paper.year);
    setText("paper-journal", "期刊：" + data.paper.journal);
    setText("paper-abstract", data.paper.abstract);

    var pointsList = document.getElementById("points-list");
    if (pointsList) {
      pointsList.innerHTML = "";
      data.points.forEach(function (p) {
        var card = document.createElement("div");
        card.className = "point-card glass reveal visible";

        var icon = document.createElement("img");
        icon.className = "point-icon";
        icon.alt = p.type;
        if (typeof IMAGES !== "undefined" && IMAGES[p.typeKey]) {
          icon.src = IMAGES[p.typeKey];
        }

        var body = document.createElement("div");
        body.className = "point-card-body";

        var typeLabel = document.createElement("span");
        typeLabel.className = "point-type";
        typeLabel.textContent = p.type;

        var content = document.createElement("p");
        content.className = "point-content";
        content.textContent = p.content;

        body.appendChild(typeLabel);
        body.appendChild(content);
        card.appendChild(icon);
        card.appendChild(body);
        pointsList.appendChild(card);
      });
    }

    renderPlatform("douyin");
    initTabs();
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  // ---------------------------------------------------------------------------
  // 6. 平台 Tab 切换
  // ---------------------------------------------------------------------------
  var currentPlatform = "douyin";

  function initTabs() {
    var tabs = document.querySelectorAll(".tab");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var platform = tab.getAttribute("data-platform");
        if (!platform || platform === currentPlatform) return;
        tabs.forEach(function (t) {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderPlatform(platform);
      });
    });
  }

  function renderPlatform(platform) {
    currentPlatform = platform;
    if (typeof MOCK_DATA === "undefined") return;
    var script = MOCK_DATA.scripts[platform];
    if (!script) return;

    setText("platform-style", script.style);

    var list = document.getElementById("storyboard-list");
    if (!list) return;
    list.innerHTML = "";

    script.storyboards.forEach(function (sb, i) {
      var card = document.createElement("div");
      card.className = "storyboard-card glass reveal visible";
      card.style.transitionDelay = (i * 60) + "ms";

      var thumb = document.createElement("img");
      thumb.className = "storyboard-thumb";
      thumb.alt = "分镜 " + sb.order + " 画面";
      if (typeof IMAGES !== "undefined" && IMAGES[sb.thumb]) {
        thumb.src = IMAGES[sb.thumb];
      }

      var body = document.createElement("div");
      body.className = "storyboard-body";

      var meta = document.createElement("div");
      meta.className = "storyboard-meta";

      var no = document.createElement("span");
      no.className = "storyboard-no";
      no.textContent = "分镜 " + sb.order;

      var dur = document.createElement("span");
      dur.className = "storyboard-duration";
      dur.textContent = sb.duration;

      meta.appendChild(no);
      meta.appendChild(dur);

      var voice = document.createElement("p");
      voice.className = "storyboard-voice";
      voice.innerHTML = '<span class="label">旁白</span>' + escapeHtml(sb.narration);

      var subtitle = document.createElement("p");
      subtitle.className = "storyboard-subtitle";
      subtitle.innerHTML = '<span class="label">字幕</span>' + escapeHtml(sb.subtitle);

      var visual = document.createElement("p");
      visual.className = "storyboard-visual";
      visual.innerHTML = '<span class="label">画面</span>' + escapeHtml(sb.visual);

      body.appendChild(meta);
      body.appendChild(voice);
      body.appendChild(subtitle);
      body.appendChild(visual);

      card.appendChild(thumb);
      card.appendChild(body);
      list.appendChild(card);
    });
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ---------------------------------------------------------------------------
  // 7. 复制完整脚本
  // ---------------------------------------------------------------------------
  function initCopy() {
    var copyBtn = document.getElementById("copy-btn");
    var toast = document.getElementById("copy-toast");
    if (!copyBtn) return;

    copyBtn.addEventListener("click", function () {
      if (typeof MOCK_DATA === "undefined") return;
      var script = MOCK_DATA.scripts[currentPlatform];
      if (!script) return;

      var text = "【" + script.name + "脚本】" + script.style + "\n\n";
      script.storyboards.forEach(function (sb) {
        text += "—— 分镜 " + sb.order + "（" + sb.duration + "）——\n";
        text += "旁白：" + sb.narration + "\n";
        text += "字幕：" + sb.subtitle + "\n";
        text += "画面：" + sb.visual + "\n\n";
      });

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showToast, fallbackCopy(text));
      } else {
        fallbackCopy(text)();
      }

      function showToast() {
        if (!toast) return;
        toast.hidden = false;
        toast.classList.add("show");
        setTimeout(function () {
          toast.classList.remove("show");
          setTimeout(function () { toast.hidden = true; }, 300);
        }, 1800);
      }

      function fallbackCopy(txt) {
        return function () {
          var ta = document.createElement("textarea");
          ta.value = txt;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta);
          showToast();
        };
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 初始化
  // ---------------------------------------------------------------------------
  function init() {
    populateImages();
    initScrollReveal();
    initNavScroll();
    initSkip();
    initCopy();
    // 页面加载后自动开始解析动效
    startProcessing();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
