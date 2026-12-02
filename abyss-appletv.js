/* Bootstrap for JS-injector plugins: paste this file's contents (or point "Script URL" at it).
   Loads the Apple TV Spotlight hero + home dock straight from the CDN; nothing is installed on the server. */
(function () {
  if (document.querySelector("script[data-abyss-spotlight]")) return;
  var base = "https://cdn.jsdelivr.net/gh/leesonaa/abyss-jellyfin@main/scripts/spotlight/";
  window.__ABYSS_BASE = base;
  var s = document.createElement("script");
  s.src = base + "spotlight-loader.js";
  s.setAttribute("data-abyss-spotlight", "");
  document.head.appendChild(s);
})();
