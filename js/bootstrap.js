// ============================================================================
// BOOTSTRAPPER & MULTI-CDN LOADER (REACT 17 + RECOIL JS + MODUL LOKAL)
// ============================================================================

(function () {
  function getAssetPrefix() {
    if (window.CV_UTILS && typeof window.CV_UTILS.getBasePath === "function") {
      return window.CV_UTILS.getBasePath();
    }
    return "./";
  }

  function loadScriptSequential(urls, index) {
    return new Promise(function (resolve, reject) {
      if (index >= urls.length) {
        reject(new Error("Gagal memuat skrip: " + urls[0]));
        return;
      }
      var s = document.createElement("script");
      s.src = urls[index];
      if (urls[index].indexOf("http") === 0) {
        s.crossOrigin = "anonymous";
      }
      s.onload = function () { resolve(); };
      s.onerror = function () {
        s.remove();
        loadScriptSequential(urls, index + 1).then(resolve).catch(reject);
      };
      document.head.appendChild(s);
    });
  }

  var base = getAssetPrefix();

  var reactUrls = [
    "https://cdnjs.cloudflare.com/ajax/libs/react/17.0.2/umd/react.production.min.js",
    "https://cdn.jsdelivr.net/npm/react@17.0.2/umd/react.production.min.js",
    "https://unpkg.com/react@17.0.2/umd/react.production.min.js"
  ];

  var reactDomUrls = [
    "https://cdnjs.cloudflare.com/ajax/libs/react-dom/17.0.2/umd/react-dom.production.min.js",
    "https://cdn.jsdelivr.net/npm/react-dom@17.0.2/umd/react-dom.production.min.js",
    "https://unpkg.com/react-dom@17.0.2/umd/react-dom.production.min.js"
  ];

  var recoilUrls = [
    "https://cdn.jsdelivr.net/npm/recoil@0.7.7/umd/index.min.js",
    "https://unpkg.com/recoil@0.7.7/umd/index.min.js"
  ];

  var localModules = [
    base + "js/state.js",
    base + "js/components/common.js",
    base + "js/sections/overview.js",
    base + "js/sections/experience.js",
    base + "js/sections/skills.js",
    base + "js/sections/projects.js",
    base + "js/sections/contact.js",
    base + "js/app.js"
  ];

  loadScriptSequential(reactUrls, 0)
    .then(function () { return loadScriptSequential(reactDomUrls, 0); })
    .then(function () { return loadScriptSequential(recoilUrls, 0); })
    .then(function () {
      return localModules.reduce(function (chain, path) {
        return chain.then(function () {
          return loadScriptSequential([path], 0);
        });
      }, Promise.resolve());
    })
    .then(function () {
      window.initCVState();
      window.initCVCommonComponents();
      window.initCVOverviewSection();
      window.initCVExperienceSection();
      window.initCVSkillsSection();
      window.initCVProjectsSection();
      window.initCVContactSection();
      window.initCVAppShell();
    })
    .catch(function () {
      var root = document.getElementById("root");
      if (root) {
        root.innerHTML =
          '<div style="max-width:480px;margin:80px auto;padding:24px;border:1px solid #e2e8f0;border-radius:16px;background:#fff;font-family:sans-serif;text-align:center;">' +
          '<h2 style="font-size:18px;font-weight:700;color:#0f172a;margin-bottom:8px;">Koneksi CDN Terhambat</h2>' +
          '<p style="font-size:14px;color:#475569;margin-bottom:16px;">Pastikan koneksi internet aktif untuk memuat React &amp; Recoil JS, lalu muat ulang halaman.</p>' +
          '<button onclick="location.reload()" style="padding:10px 18px;background:#2563eb;color:#fff;border:none;border-radius:10px;font-weight:600;cursor:pointer;">Muat Ulang</button>' +
          '</div>';
      }
    });
})();
