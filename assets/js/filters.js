// Filter chips on section pages. Progressive enhancement: without JS every post shows.
// Filters can be preset from the URL, e.g. /tinkering/?tags=fj-cruiser or /eating-out/?place=Taipei
// Pages with [data-view-panel]s (the archive) also get a view toggle: ?view=list, remembered in localStorage.
(function () {
  var list = document.querySelector("[data-filterable]");
  var bar = document.querySelector("[data-filters]");
  if (!list || !bar) return;

  var items = Array.prototype.slice.call(list.querySelectorAll("[data-item]"));
  var groups = Array.prototype.slice.call(bar.querySelectorAll("[data-filter-group]"));
  var blocks = Array.prototype.slice.call(list.querySelectorAll("[data-filter-block]"));
  var empty = document.querySelector("[data-empty]");
  var params = new URLSearchParams(window.location.search);
  var state = {};
  var panels = Array.prototype.slice.call(list.querySelectorAll("[data-view-panel]"));
  var toggle = document.querySelector("[data-view-toggle]");
  var VIEW_KEY = "archive-view";
  var view = panels.length ? panels[0].getAttribute("data-view-panel") : "";
  // Each panel repeats the same posts; count them once. The first panel is the default view.
  var countItems = items.filter(function (el) {
    var panel = el.closest("[data-view-panel]");
    return !panel || panel === panels[0];
  });

  groups.forEach(function (group) {
    var key = group.getAttribute("data-filter-group");
    state[key] = params.get(key) || "";
    group.querySelectorAll("button[data-value]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state[key] = btn.getAttribute("data-value");
        apply();
        syncUrl();
      });
    });
    var select = group.querySelector("select");
    if (select) {
      Array.prototype.forEach.call(select.options, function (opt) {
        if (opt.value) opt.textContent += " (" + countItems.filter(function (el) { return has(el, key, opt.value); }).length + ")";
      });
      select.addEventListener("change", function () {
        state[key] = select.value;
        apply();
        syncUrl();
      });
    }
  });

  function has(el, key, want) {
    return (el.getAttribute("data-" + key) || "").split("|").indexOf(want) !== -1;
  }

  function matches(el) {
    return Object.keys(state).every(function (key) {
      var want = state[key];
      if (!want) return true;
      return has(el, key, want);
    });
  }

  function apply() {
    var shown = 0;
    items.forEach(function (el) {
      var ok = matches(el);
      el.hidden = !ok;
      if (ok) shown++;
    });
    groups.forEach(function (group) {
      var key = group.getAttribute("data-filter-group");
      group.querySelectorAll("button[data-value]").forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("data-value") === state[key]));
      });
      var select = group.querySelector("select");
      if (select) {
        select.value = state[key];
        if (select.selectedIndex === -1) { select.value = ""; state[key] = ""; }
      }
    });
    // Hide wrappers (e.g. archive years) left with no visible items.
    blocks.forEach(function (block) {
      block.hidden = !block.querySelector("[data-item]:not([hidden])");
    });
    if (empty) empty.hidden = shown > 0;
  }

  function hasView(v) {
    return panels.some(function (p) { return p.getAttribute("data-view-panel") === v; });
  }

  function setView(v) {
    view = hasView(v) ? v : panels[0].getAttribute("data-view-panel");
    panels.forEach(function (p) { p.hidden = p.getAttribute("data-view-panel") !== view; });
    toggle.querySelectorAll("button[data-view]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-view") === view));
    });
  }

  function syncUrl() {
    var next = new URLSearchParams();
    if (panels.length && view !== panels[0].getAttribute("data-view-panel")) next.set("view", view);
    Object.keys(state).forEach(function (key) {
      if (state[key]) next.set(key, state[key]);
    });
    var qs = next.toString();
    history.replaceState(null, "", qs ? "?" + qs : window.location.pathname);
  }

  if (panels.length && toggle) {
    var saved = null;
    try { saved = localStorage.getItem(VIEW_KEY); } catch (e) {}
    setView(params.get("view") || saved || "");
    toggle.querySelectorAll("button[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setView(btn.getAttribute("data-view"));
        try { localStorage.setItem(VIEW_KEY, view); } catch (e) {}
        syncUrl();
      });
    });
    toggle.hidden = false;
  }

  bar.hidden = false;
  apply();
})();
