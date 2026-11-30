(function () {
  var CDN_SOURCES = {
    react: [
      "https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js",
      "https://cdn.jsdelivr.net/npm/react@18.2.0/umd/react.production.min.js",
      "https://unpkg.com/react@18.2.0/umd/react.production.min.js"
    ],
    reactDom: [
      "https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js",
      "https://cdn.jsdelivr.net/npm/react-dom@18.2.0/umd/react-dom.production.min.js",
      "https://unpkg.com/react-dom@18.2.0/umd/react-dom.production.min.js"
    ],
    recoil: [
      "https://cdn.jsdelivr.net/npm/recoil@0.7.7/umd/index.min.js",
      "https://unpkg.com/recoil@0.7.7/umd/index.min.js"
    ]
  };

  var APP_SCRIPTS = [
    "js/data.js",
    "js/utils.js",
    "js/state.js",
    "js/components/common.js",
    "js/sections/overview.js",
    "js/sections/experience.js",
    "js/sections/skills.js",
    "js/sections/projects.js",
    "js/sections/contact.js",
    "js/app.js"
  ];

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = function () { resolve(src); };
      script.onerror = function () { reject(new Error("Failed to load: " + src)); };
      document.body.appendChild(script);
    });
  }

  function loadWithFallback(urls, checkFn) {
    if (checkFn()) return Promise.resolve();
    var idx = 0;
    function next() {
      if (idx >= urls.length) {
        return Promise.reject(new Error("All CDN mirrors failed"));
      }
      var url = urls[idx++];
      return loadScript(url).then(function () {
        if (!checkFn()) return next();
      }).catch(function () {
        return next();
      });
    }
    return next();
  }

  function isRecoilReady() {
    return Boolean(
      window.Recoil &&
      typeof window.Recoil.RecoilRoot === "function" &&
      typeof window.Recoil.atom === "function" &&
      typeof window.Recoil.selector === "function" &&
      typeof window.Recoil.useRecoilState === "function" &&
      typeof window.Recoil.useRecoilValue === "function"
    );
  }

  function installRecoilShimIfNeeded() {
    if (isRecoilReady()) return;
    var React = window.React;
    var StoreContext = React.createContext(null);

    function RecoilRoot(props) {
      var listenersRef = React.useRef([]);
      var valuesRef = React.useRef({});
      var store = React.useMemo(function () {
        return {
          get: function (node) {
            if (node && node._isSelector) {
              return node._get({
                get: function (dep) {
                  return store.get(dep);
                }
              });
            }
            if (!Object.prototype.hasOwnProperty.call(valuesRef.current, node.key)) {
              valuesRef.current[node.key] = node.default;
            }
            return valuesRef.current[node.key];
          },
          set: function (node, updater) {
            var prev = store.get(node);
            var next = typeof updater === "function" ? updater(prev) : updater;
            if (prev !== next) {
              valuesRef.current[node.key] = next;
              listenersRef.current.slice().forEach(function (fn) {
                try { fn(); } catch (e) {}
              });
            }
          },
          subscribe: function (fn) {
            listenersRef.current.push(fn);
            return function () {
              listenersRef.current = listenersRef.current.filter(function (item) {
                return item !== fn;
              });
            };
          }
        };
      }, []);

      return React.createElement(StoreContext.Provider, { value: store }, props.children);
    }

    function atom(config) {
      return { key: config.key, default: config.default, _isSelector: false };
    }

    function selector(config) {
      return { key: config.key, _get: config.get, _isSelector: true };
    }

    function useRecoilValue(node) {
      var store = React.useContext(StoreContext);
      var state = React.useState(0);
      var forceUpdate = state[1];

      React.useEffect(function () {
        if (!store) return;
        return store.subscribe(function () {
          forceUpdate(function (n) { return n + 1; });
        });
      }, [store]);

      return store ? store.get(node) : node.default;
    }

    function useRecoilState(node) {
      var store = React.useContext(StoreContext);
      var val = useRecoilValue(node);
      var setter = React.useCallback(function (updater) {
        if (store) store.set(node, updater);
      }, [store, node]);
      return [val, setter];
    }

    window.Recoil = {
      RecoilRoot: RecoilRoot,
      atom: atom,
      selector: selector,
      useRecoilValue: useRecoilValue,
      useRecoilState: useRecoilState
    };
  }

  function showErrorFallback(message) {
    var root = document.getElementById("root");
    if (!root) return;
    root.innerHTML =
      '<div class="min-h-screen flex items-center justify-center p-6 bg-slate-50">' +
      '  <div class="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">' +
      '    <h2 class="text-lg font-bold text-slate-900 mb-2">Gagal Memuat Aplikasi</h2>' +
      '    <p class="text-sm text-slate-600 mb-5">' + message + '</p>' +
      '    <button onclick="window.location.reload()" class="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition">Muat Ulang</button>' +
      '  </div>' +
      '</div>';
  }

  function loadAppScriptsSequentially() {
    return APP_SCRIPTS.reduce(function (chain, src) {
      return chain.then(function () {
        return loadScript(src);
      });
    }, Promise.resolve());
  }

  loadWithFallback(CDN_SOURCES.react, function () { return Boolean(window.React); })
    .then(function () {
      return loadWithFallback(CDN_SOURCES.reactDom, function () { return Boolean(window.ReactDOM); });
    })
    .then(function () {
      return loadWithFallback(CDN_SOURCES.recoil, isRecoilReady).catch(function () {
        installRecoilShimIfNeeded();
      });
    })
    .then(function () {
      installRecoilShimIfNeeded();
      return loadAppScriptsSequentially();
    })
    .then(function () {
      if (window.CVApp && typeof window.CVApp.mount === "function") {
        window.CVApp.mount();
      } else {
        throw new Error("Entry point CVApp.mount tidak ditemukan.");
      }
    })
    .catch(function (err) {
      console.error(err);
      showErrorFallback("Pastikan koneksi internet aktif untuk memuat library pendukung, lalu muat ulang halaman.");
    });
})();
