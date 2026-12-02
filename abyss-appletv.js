/* Bootstrap for JS-injector plugins: paste this file's contents into the plugin.
   Fetches the Apple TV CSS + Spotlight hero/dock from the first mirror that answers and injects them
   as text, so it works even when a mirror serves files as text/plain. No Custom CSS line is needed.
   The last good copy is cached in localStorage and used if every mirror is unreachable. */
(function () {
  if (window.__abyssBoot || document.querySelector("script[data-abyss-spotlight]")) return;
  window.__abyssBoot = true;
  var mirrors = window.__ABYSS_MIRRORS || [
    "https://gh-proxy.com/https://raw.githubusercontent.com/leesonaa/abyss-jellyfin/main/",
    "https://cdn.jsdelivr.net/gh/leesonaa/abyss-jellyfin@main/"
  ];
  var KEY = "abyss-appletv-cache-v1";
  function get(u) {
    return fetch(u, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    });
  }
  function load(base) {
    return Promise.all([
      get(base + "scripts/spotlight/spotlight-loader.js"),
      get(base + "abyss.css"),
      get(base + "styles/abyss-appletv.css")
    ]).then(function (a) { return { base: base, js: a[0], css: a[1] + "\n" + a[2] }; });
  }
  function first(i) {
    if (i >= mirrors.length) return Promise.reject(new Error("no mirror reachable"));
    return load(mirrors[i]).catch(function () { return first(i + 1); });
  }
  function run(r) {
    window.__ABYSS_BASE = r.base + "scripts/spotlight/";
    if (!document.getElementById("abyss-appletv-css")) {
      var st = document.createElement("style");
      st.id = "abyss-appletv-css";
      st.textContent = r.css;
      document.head.appendChild(st);
    }
    var s = document.createElement("script");
    s.setAttribute("data-abyss-spotlight", "");
    s.textContent = r.js;
    document.head.appendChild(s);
  }
  first(0).then(function (r) {
    try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* storage unavailable */ }
    run(r);
  }, function (err) {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (c && c.js) return run(c);
    } catch (e) { /* no cache */ }
    console.warn("[abyss] " + err.message);
  });
})();
