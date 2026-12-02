"use strict";

(function () {
  var STYLE_ID = "abyss-spotlight-frame-style";
  var FRAME_CLASS = "featurediframe";

  var spotlightUrl = "ui/spotlight.html";
  var remoteBase = window.__ABYSS_BASE || null;
  try {
    var cs = document.currentScript;
    if (cs && cs.src) {
      var csUrl = new URL(cs.src, location.href);
      if (csUrl.origin !== location.origin) {
        // Loaded from a CDN (e.g. via a JS injector plugin): spotlight.html cannot be
        // framed cross-origin, so it is fetched and served as a same-origin blob below.
        remoteBase = remoteBase || new URL(".", csUrl).href;
      } else {
        spotlightUrl = new URL("spotlight.html", csUrl).href;
      }
    }
  } catch (e) {
    // Fall back to the relative default above.
  }
  if (window.__ABYSS_HTML) {
    // Bundled build: the spotlight page is embedded in this script, served as a same-origin blob.
    spotlightUrl = URL.createObjectURL(new Blob([window.__ABYSS_HTML], { type: "text/html" }));
  } else if (remoteBase) {
    spotlightUrl = null;
    Promise.all([
      fetch(remoteBase + "spotlight.html").then(function (r) { return r.text(); }),
      fetch(remoteBase + "spotlight.css").then(function (r) { return r.text(); })
    ]).then(function (res) {
      var html = res[0].replace(/<link[^>]*href="spotlight\.css"[^>]*>/, function () { return "<style>" + res[1] + "</style>"; });
      spotlightUrl = URL.createObjectURL(new Blob([html], { type: "text/html" }));
      safe(installSpotlight);
    }).catch(function (e) { console.warn("[abyss] could not load spotlight from " + remoteBase, e); });
  }

  var lifecycleObserver = null;
  var lifecycleCleanup = function () { };
  var currentIndexPage = null;
  var currentHomeTab = null;
  var currentFavoritesTab = null;
  var currentIframe = null;
  var backdropOverlay = null;
  var backdropLayerA = null;
  var backdropLayerB = null;
  var activeBackdropLayer = null;

  function safe(fn) {
    // Runs fn and swallows/reports any error so one failure never kills the loader.
    try {
      fn();
    } catch (err) {
      try {
        console.warn("[abyss-spotlight]", err);
      } catch (e2) {
        // console unavailable, nothing more we can do
      }
    }
  }

  var BACKDROP_SELECTOR = ".backdropContainer .backdropImage";
  var BACKDROP_MARK_ATTR = "data-abyss-spotlight-backdrop";

  function applySpotlightBackdrop(url) {
    if (!url) { clearSpotlightBackdrop(); return; }
    safe(function () {
      var els = document.querySelectorAll(BACKDROP_SELECTOR);
      for (var i = 0; i < els.length; i++) {
        els[i].setAttribute(BACKDROP_MARK_ATTR, "true");
        els[i].style.backgroundImage = 'url("' + url + '")';
      }
    });
  }

  function clearSpotlightBackdrop() {
    safe(function () {
      var els = document.querySelectorAll(BACKDROP_SELECTOR + "[" + BACKDROP_MARK_ATTR + "]");
      for (var i = 0; i < els.length; i++) {
        els[i].style.backgroundImage = "";
        els[i].removeAttribute(BACKDROP_MARK_ATTR);
      }
    });
  }

  function clearSpotlightLifecycle() {
    safe(lifecycleCleanup);
    lifecycleCleanup = function () { };
    lifecycleObserver = null;
    currentIndexPage = null;
    currentHomeTab = null;
    currentFavoritesTab = null;
    currentIframe = null;
    currentSync = null;
    spotlightFocused = false;
    document.documentElement.classList.remove("abyss-spotlight-visible");
    clearSpotlightBackdrop();
  }

  function installFrameStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent =
      "#indexPage.abyss-spotlight-active { padding: 0 !important; }" +
      "#homeTab.abyss-spotlight-active { padding: 0 !important; margin: 0 !important; }" +
      "." + FRAME_CLASS + " { width:100%;display:block;border:0;margin:0;padding:0;height:70vh;min-height:420px;max-height:680px; }" +
      "." + FRAME_CLASS + ":focus { outline: none; }" +
      "@media (min-width:1400px) { ." + FRAME_CLASS + " { height:72vh;max-height:760px; } }" +
      "@media (min-width:1920px) { ." + FRAME_CLASS + " { height:68vh;max-height:860px; } }" +
      "@media (max-width:1024px) and (orientation:portrait) and (hover:none) and (pointer:coarse) { ." + FRAME_CLASS + " { height:90vh;min-height:320px;max-height:720px; } }" +
      "@media (max-width:1024px) and (orientation:landscape) and (hover:none) and (pointer:coarse) { ." + FRAME_CLASS + " { height:100vh;min-height:280px;max-height:420px; } }" +
      "@media (max-width:600px) and (orientation:portrait) and (hover:none) and (pointer:coarse) { ." + FRAME_CLASS + " { height:90vh;min-height:260px;max-height:720px; } }" +
      "@media (max-width:900px) and (orientation:landscape) and (max-height:500px) and (hover:none) and (pointer:coarse) { ." + FRAME_CLASS + " { height:100vh;min-height:200px; } }";
    document.head.appendChild(style);
  }

  function installBackdropOverlay() {
    if (backdropOverlay) return;
    var container = document.querySelector(".backdropContainer");
    if (!container || !container.parentNode) return;

    backdropOverlay = document.createElement("div");
    backdropOverlay.id = "abyss-spotlight-backdrop";
    backdropLayerA = document.createElement("div");
    backdropLayerB = document.createElement("div");
    backdropLayerA.className = "abyss-spotlight-backdrop-layer";
    backdropLayerB.className = "abyss-spotlight-backdrop-layer";
    backdropOverlay.appendChild(backdropLayerA);
    backdropOverlay.appendChild(backdropLayerB);

    container.parentNode.insertBefore(backdropOverlay, container.nextSibling);

    var style = document.createElement("style");
    style.id = "abyss-spotlight-backdrop-style";
    style.textContent =
      "#abyss-spotlight-backdrop{position:fixed;inset:0;pointer-events:none;opacity:0;transition:opacity .6s ease;}" +
      "html.abyss-spotlight-visible #abyss-spotlight-backdrop{opacity:1;}" +
      ".abyss-spotlight-backdrop-layer{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;" +
      "transition:opacity .9s ease;filter:blur(var(--abyss-backdrop-blur,23px)) saturate(120%) contrast(120%) brightness(25%);}" +
      ".abyss-spotlight-backdrop-layer.is-active{opacity:1;}";
    document.head.appendChild(style);
  }

  function setSpotlightBackdrop(url) {
    if (!url || !backdropOverlay) return;
    safe(function () {
      var incoming = activeBackdropLayer === backdropLayerA ? backdropLayerB : backdropLayerA;
      var outgoing = activeBackdropLayer;

      var img = new Image();
      img.onload = function () {
        safe(function () {
          incoming.style.backgroundImage = 'url("' + url + '")';
          requestAnimationFrame(function () {
            incoming.classList.add("is-active");
            if (outgoing && outgoing !== incoming) {
              setTimeout(function () {
                outgoing.classList.remove("is-active");
              }, 50);
            }
          });
          activeBackdropLayer = incoming;
        });
      };
      img.src = url;
    });
  }

  function postToFrame(iframe, action) {
    if (!iframe || !iframe.contentWindow) return;
    var targetOrigin = "*";
    try {
      if (window.location && window.location.origin && window.location.origin !== "null") {
        targetOrigin = window.location.origin;
      }
    } catch (e) {
      // keep "*" fallback
    }
    safe(function () {
      iframe.contentWindow.postMessage({ type: "abyss-spotlight", action: action }, targetOrigin);
    });
  }


  var spotlightFocused = false;

  function isEditableElement(el) {
    var tag = el && el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || (el && el.isContentEditable);
  }

  function nearestFocusable(originRect, direction, pool) {
    var originX = originRect.left + originRect.width / 2;
    var originY = direction === "up" ? originRect.top : originRect.bottom;

    var candidates = pool.filter(function (el) {
      if (!el.isConnected) return false;
      var r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false;
      return direction === "down" ? r.top >= originRect.bottom - 4 : r.bottom <= originRect.top + 4;
    });

    if (!candidates.length) return null;

    candidates.sort(function (a, b) {
      var ra = a.getBoundingClientRect();
      var rb = b.getBoundingClientRect();
      var da = Math.hypot(ra.left + ra.width / 2 - originX, ra.top - originY);
      var db = Math.hypot(rb.left + rb.width / 2 - originX, rb.top - originY);
      return da - db;
    });

    return candidates[0];
  }

  function enterSpotlight(iframe) {
    spotlightFocused = true;
    safe(function () { iframe.focus(); });
    postToFrame(iframe, "tv-focus");
  }

  document.addEventListener("keydown", function (event) {
    if (spotlightFocused) return; // events go straight to the iframe's own document while it holds focus
    if (!currentIframe || !currentIframe.isConnected) return;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    var active = document.activeElement;
    if (!active || active === document.body || isEditableElement(active)) return;

    var direction = event.key === "ArrowDown" ? "down" : "up";
    var pool = Array.prototype.slice.call(document.querySelectorAll(".focusable")).concat([currentIframe]);
    var nearest = nearestFocusable(active.getBoundingClientRect(), direction, pool);

    if (nearest === currentIframe) {
      event.preventDefault();
      event.stopPropagation();
      enterSpotlight(currentIframe);
    }
  }, true); // capture phase... runs before Jellyfin's own keydown handling

  function focusNearestOutside(iframe, direction) {
    try {
      var rect = iframe.getBoundingClientRect();
      var pool = Array.prototype.slice
        .call(document.querySelectorAll(".focusable"))
        .filter(function (el) { return el !== iframe; });
      var nearest = nearestFocusable(rect, direction, pool);
      if (!nearest) return false;
      nearest.focus();
      return true;
    } catch (e) {
      return false;
    }
  }

  window.addEventListener("message", function (event) {
    if (!currentIframe || event.source !== currentIframe.contentWindow) return;
    if (!event.data || event.data.type !== "abyss-spotlight") return;
    if (event.data.action === "leave") {
      spotlightFocused = false;
      safe(function () {
        focusNearestOutside(currentIframe, event.data.direction || "down");
      });
      return;
    }
    if (event.data.action === "backdrop-sync") {
      if (document.documentElement.classList.contains("abyss-spotlight-visible")) {
        setSpotlightBackdrop(event.data.url);
      }
      return;
    }
  });

  function isRouteVisible(indexPage, homeTab) {
    if (!indexPage || !indexPage.isConnected || !homeTab || !homeTab.isConnected) return false;
    if (document.hidden) return false;
    if (indexPage.classList.contains("hide") || indexPage.hidden) return false;
    var style = window.getComputedStyle(homeTab);
    if (style.display === "none" || style.visibility === "hidden") return false;
    return homeTab.offsetParent !== null || homeTab.getClientRects().length > 0;
  }

  function connectLifecycle(indexPage, homeTab, favoritesTab, iframe) {
    safe(lifecycleCleanup);
    var lastAction = "";

    var sync = function () {
      safe(function () {
        if (!iframe || !iframe.isConnected) {
          clearSpotlightLifecycle();
          return;
        }
        var favoritesActive = !!(favoritesTab && favoritesTab.classList && favoritesTab.classList.contains("is-active"));
        var active = isRouteVisible(indexPage, homeTab) && !favoritesActive;
        var action = active ? "resume" : "pause";
        document.documentElement.classList.toggle("abyss-spotlight-visible", active);
        iframe.style.display = active ? "block" : "none";
        if (action !== lastAction) {
          postToFrame(iframe, action);
          lastAction = action;
          if (action === "pause") clearSpotlightBackdrop();
        }
      });
    };

    if (typeof MutationObserver === "function") {
      safe(function () {
        lifecycleObserver = new MutationObserver(sync);
        lifecycleObserver.observe(indexPage, { attributes: true, attributeFilter: ["class", "hidden"] });
        lifecycleObserver.observe(homeTab, { attributes: true, attributeFilter: ["class", "style"] });
        if (favoritesTab) lifecycleObserver.observe(favoritesTab, { attributes: true, attributeFilter: ["class"] });
        var ancestor = indexPage.parentElement;
        while (ancestor) {
          lifecycleObserver.observe(ancestor, { attributes: true, attributeFilter: ["class", "hidden", "style"] });
          if (ancestor === document.body) break;
          ancestor = ancestor.parentElement;
        }
      });
    }

    var handleLoad = function () {
      lastAction = "";
      sync();
    };
    iframe.addEventListener("load", handleLoad);
    document.addEventListener("visibilitychange", sync);

    lifecycleCleanup = function () {
      if (lifecycleObserver) safe(function () { lifecycleObserver.disconnect(); });
      iframe.removeEventListener("load", handleLoad);
      document.removeEventListener("visibilitychange", sync);
    };

    sync();

    return sync;
  }

  var currentSync = null;

  function findVisibleById(id) {
    var candidates = document.querySelectorAll('[id="' + id + '"]');
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (
        el.isConnected &&
        !el.classList.contains("hide") &&
        !el.hidden
      ) {
        return el;
      }
    }
    return candidates.length ? candidates[candidates.length - 1] : null;
  }

  function installSpotlight() {
    var installed = false;
    safe(function () {
      var indexPage = findVisibleById("indexPage");
      if (!indexPage) {
        clearSpotlightLifecycle();
        return;
      }
      var homeTab = indexPage.querySelector("#homeTab");
      if (!homeTab) {
        clearSpotlightLifecycle();
        return;
      }
      var favoritesTab = indexPage.querySelector("#favoritesTab");

      installFrameStyle();
      installBackdropOverlay();

      var iframe = homeTab.querySelector ? homeTab.querySelector("." + FRAME_CLASS) : null;
      if (!iframe && !spotlightUrl) return; // remote spotlight still loading
      if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.className = FRAME_CLASS + " focusable";
        iframe.setAttribute("tabindex", "0");
        iframe.src = spotlightUrl;
        iframe.title = "Abyss Spotlight";
        iframe.addEventListener("blur", function () { spotlightFocused = false; });
        var sections = homeTab.querySelector ? homeTab.querySelector(".sections") : null;
        homeTab.insertBefore(iframe, sections || homeTab.firstChild);
      }

      safe(function () {
        if (indexPage.classList) indexPage.classList.add("abyss-spotlight-active");
        if (homeTab.classList) homeTab.classList.add("abyss-spotlight-active");
      });

      if (
        indexPage !== currentIndexPage ||
        homeTab !== currentHomeTab ||
        favoritesTab !== currentFavoritesTab ||
        iframe !== currentIframe
      ) {
        currentIndexPage = indexPage;
        currentHomeTab = homeTab;
        currentFavoritesTab = favoritesTab;
        currentIframe = iframe;
        currentSync = connectLifecycle(indexPage, homeTab, favoritesTab, iframe);
      }
      installed = true;
    });
    return installed;
  }

  function boot() {
    var installScheduled = false;

    var scheduleInstall = function () {
      var alreadyGood =
        currentIndexPage && currentIndexPage.isConnected &&
        currentIndexPage === findVisibleById("indexPage") &&
        currentHomeTab && currentHomeTab.isConnected &&
        currentIframe && currentIframe.isConnected &&
        (!currentFavoritesTab || currentFavoritesTab.isConnected);
      if (alreadyGood) return;
      if (installScheduled) return;
      installScheduled = true;

      var run = function () {
        installScheduled = false;
        installSpotlight();
      };

      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(run);
      } else {
        setTimeout(run, 16);
      }
    };

    if (typeof MutationObserver === "function" && document.body) {
      safe(function () {
        var observer = new MutationObserver(function () {
          scheduleInstall();
        });
        observer.observe(document.body, { childList: true, subtree: true });
      });
    }

    // Safety-net poll: re-verifies element connectivity and forces a fresh
    // visibility sync every 2s, so stale SPA navigation state self-corrects
    // without needing a hard refresh.
    setInterval(function () {
      scheduleInstall();
      if (currentSync) safe(currentSync);
    }, 2000);

    installSpotlight();
  }

  function start() {
    safe(function () {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", boot, { once: true });
      } else {
        boot();
      }
    });
  }

  start();
})();
/* Apple TV style home dock: Home / libraries / Favorites in one glass pill. */
(function () {
  "use strict";

  var DOCK_ID = "abyss-home-dock";
  var STYLE_ID = "abyss-home-dock-style";
  var ON_CLASS = "abyss-dock-on";
  var viewsCache = null;
  var viewsUser = null;
  var loading = false;

  var CSS = [
    "html." + ON_CLASS + " .headerTabs.sectionTabs{visibility:hidden;pointer-events:none}",
    "#" + DOCK_ID + "{position:fixed;top:28px;left:50%;transform:translateX(-50%);z-index:1100;display:none;",
    "max-width:min(70vw,900px);padding:5px;gap:2px;border-radius:50px;overflow-x:auto;scrollbar-width:none;",
    "background:rgba(38,38,42,.42);-webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);",
    "border:1px solid rgba(245,245,247,.16);box-shadow:0 4px 30px rgba(0,0,0,.1)}",
    "#" + DOCK_ID + "::-webkit-scrollbar{display:none}",
    "html." + ON_CLASS + " #" + DOCK_ID + "{display:flex}",
    "#" + DOCK_ID + " button{flex:none;border:0;border-radius:50px;padding:.62em 1.35em;font:inherit;font-weight:500;",
    "color:rgba(255,255,255,.62);background:transparent;cursor:pointer;white-space:nowrap;",
    "transition:background-color .3s cubic-bezier(.22,1,.36,1),color .3s cubic-bezier(.22,1,.36,1)}",
    "#" + DOCK_ID + " button:hover{color:#fff;background:rgba(255,255,255,.12)}",
    "#" + DOCK_ID + " button.active{color:#111;font-weight:600;background:#f5f5f7}",
    "html.layout-mobile #" + DOCK_ID + "{top:calc(env(safe-area-inset-top,0px) + 62px);max-width:calc(100vw - 24px)}",
    "html.layout-mobile #" + DOCK_ID + " button{padding:.5em 1.05em;font-size:.92em}"
  ].join("");

  function href(v) {
    var id = encodeURIComponent(v.Id);
    switch (v.CollectionType) {
      case "movies": return "#/movies.html?topParentId=" + id + "&collectionType=movies";
      case "tvshows": return "#/tv.html?topParentId=" + id + "&collectionType=tvshows";
      case "music": return "#/music.html?topParentId=" + id + "&collectionType=music";
      case "livetv": return "#/livetv.html";
      default: return "#/list.html?parentId=" + id;
    }
  }

  function isHome() {
    return /^#\/?home(\.html)?(\?|$)/.test(location.hash);
  }

  function tabButtons() {
    return document.querySelectorAll(".headerTabs.sectionTabs .emby-tab-button");
  }

  function sync() {
    var dock = document.getElementById(DOCK_ID);
    if (!dock) return;
    var btns = tabButtons();
    var activeIndex = -1;
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].classList.contains("emby-tab-button-active")) activeIndex = i;
    }
    var items = dock.querySelectorAll("button[data-tab]");
    for (var j = 0; j < items.length; j++) {
      items[j].classList.toggle("active", Number(items[j].getAttribute("data-tab")) === activeIndex);
    }
  }

  function build(views) {
    var old = document.getElementById(DOCK_ID);
    if (old) old.remove();
    var btns = tabButtons();
    if (!btns.length) return;
    var dock = document.createElement("div");
    dock.id = DOCK_ID;

    function add(label, onClick, tabIndex) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      if (tabIndex !== undefined) b.setAttribute("data-tab", String(tabIndex));
      b.addEventListener("click", onClick);
      dock.appendChild(b);
    }

    function tab(i) {
      return function () { if (tabButtons()[i]) tabButtons()[i].click(); };
    }

    add(btns[0].textContent.trim(), tab(0), 0);
    for (var i = 0; i < views.length; i++) {
      (function (v) {
        add(v.Name, function () { location.hash = href(v); });
      })(views[i]);
    }
    if (btns[1]) add(btns[1].textContent.trim(), tab(1), 1);

    document.body.appendChild(dock);
    sync();
  }

  function refresh() {
    var root = document.documentElement;
    if (root.classList.contains("layout-tv")) return;
    var show = isHome() && tabButtons().length > 0;
    root.classList.toggle(ON_CLASS, show);
    if (!show) return;

    var client = window.ApiClient;
    var user = client && client.getCurrentUserId && client.getCurrentUserId();
    if (!user) return;

    if (viewsCache && viewsUser === user) {
      if (!document.getElementById(DOCK_ID)) build(viewsCache);
      sync();
      return;
    }
    if (loading) return;
    loading = true;
    client.getUserViews({}, user).then(function (res) {
      viewsCache = (res && res.Items) || [];
      viewsUser = user;
      loading = false;
      build(viewsCache);
    }, function () { loading = false; });
  }

  function init() {
    if (!document.getElementById(STYLE_ID)) {
      var st = document.createElement("style");
      st.id = STYLE_ID;
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    window.addEventListener("hashchange", function () { setTimeout(refresh, 50); });
    document.addEventListener("viewshow", function () { setTimeout(refresh, 50); }, true);
    new MutationObserver(function () { sync(); }).observe(document.body, {
      subtree: true, attributes: true, attributeFilter: ["class"]
    });
    setInterval(refresh, 1500);
    refresh();
  }

  try {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  } catch (e) {
    try { console.warn("[abyss-dock]", e); } catch (e2) { /* ignore */ }
  }
})();
