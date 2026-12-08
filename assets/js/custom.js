/* Site-specific interactions: scroll reveal, count-up stats,
   rotating hero keywords, news toggle, and the publications filter. */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  /* ---- reveal on scroll ---- */
  function initReveal() {
    var els = document.querySelectorAll(".zw-reveal");
    if (!("IntersectionObserver" in window) || reduce) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- count-up numbers: <span data-count="540" data-suffix="+"> ---- */
  function initCounters() {
    var els = document.querySelectorAll("[data-count]");
    function run(el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduce) { el.textContent = target + suffix; return; }
      var t0 = null, dur = 1400;
      function step(ts) {
        if (!t0) t0 = ts;
        var p = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---- rotating keyword: <span class="zw-rotate" data-words="a|b|c"> ---- */
  function initRotate() {
    document.querySelectorAll(".zw-rotate[data-words]").forEach(function (el) {
      var words = el.getAttribute("data-words").split("|");
      if (words.length < 2 || reduce) return;
      var i = 0;
      setInterval(function () {
        el.classList.add("is-fading");
        setTimeout(function () {
          i = (i + 1) % words.length;
          el.textContent = words[i];
          el.classList.remove("is-fading");
        }, 350);
      }, 2600);
    });
  }

  /* ---- "show all news" toggle ---- */
  function initNewsToggle() {
    document.querySelectorAll("[data-toggle-news]").forEach(function (btn) {
      var box = document.getElementById(btn.getAttribute("data-toggle-news"));
      if (!box) return;
      btn.addEventListener("click", function () {
        var open = box.classList.toggle("is-open");
        btn.innerHTML = open ? "Show less" : "Show all news";
      });
    });
  }

  /* ---- publications: tag entries and filter ---- */
  function initPubs() {
    var root = document.querySelector(".zw-pubs");
    if (!root) return;
    var items = root.querySelectorAll("li");
    items.forEach(function (li) {
      var html = li.innerHTML;
      var text = li.textContent;
      var first = li.querySelector("strong");
      // first-author: entry begins with the bold "Z. Wang"
      if (first && text.trim().indexOf(first.textContent.trim()) === 0) li.classList.add("is-first");
      if (/\((JOCN|JLT|OFT)\)|IEEE Access|Optics Express|Optics Letters|Applied Sciences/.test(text) &&
          !/in Proc\./.test(text)) li.classList.add("is-journal");
      if (/<r>|class="zw-award"/i.test(html) || li.querySelector("r")) li.classList.add("is-award");
      if (/Patent/i.test(text)) li.classList.add("is-patent");
    });

    var bar = document.querySelector(".zw-pubbar");
    var count = document.querySelector(".zw-pubcount");
    function apply(filter) {
      var shown = 0;
      items.forEach(function (li) {
        var ok = filter === "all" || li.classList.contains("is-" + filter);
        li.classList.toggle("is-hidden", !ok);
        if (ok) shown++;
      });
      // hide year headings with no visible entries
      root.querySelectorAll("h2").forEach(function (h) {
        var n = h.nextElementSibling, any = false;
        while (n && n.tagName !== "H2") {
          if (n.querySelectorAll && n.querySelectorAll("li:not(.is-hidden)").length) any = true;
          n = n.nextElementSibling;
        }
        h.classList.toggle("is-hidden", !any);
      });
      if (count) count.textContent = shown + " of " + items.length + " shown";
    }
    if (bar) {
      bar.addEventListener("click", function (e) {
        var b = e.target.closest("[data-filter]");
        if (!b) return;
        bar.querySelectorAll("[data-filter]").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        apply(b.getAttribute("data-filter"));
      });
    }
    apply("all");
  }

  ready(function () {
    initReveal();
    initCounters();
    initRotate();
    initNewsToggle();
    initPubs();
  });
})();
