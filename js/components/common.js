(function () {
  var App = (window.CVApp = window.CVApp || {});
  var React = window.React;
  var Recoil = window.Recoil;
  var e = React.createElement;

  /**
   * Komponen ikon SVG vektor minimalis dan tajam.
   */
  function IconSvg(props) {
    var name = props.name;
    var cls = props.className || "w-4 h-4";
    var paths = {
      overview: [
        e("rect", { key: "1", x: "3", y: "3", width: "7", height: "7", rx: "1.5" }),
        e("rect", { key: "2", x: "14", y: "3", width: "7", height: "7", rx: "1.5" }),
        e("rect", { key: "3", x: "14", y: "14", width: "7", height: "7", rx: "1.5" }),
        e("rect", { key: "4", x: "3", y: "14", width: "7", height: "7", rx: "1.5" })
      ],
      experience: [
        e("rect", { key: "1", x: "2", y: "7", width: "20", height: "14", rx: "2" }),
        e("path", { key: "2", d: "M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }),
        e("path", { key: "3", d: "M2 13h20" })
      ],
      skills: [
        e("polyline", { key: "1", points: "16 18 22 12 16 6" }),
        e("polyline", { key: "2", points: "8 6 2 12 8 18" })
      ],
      projects: [
        e("path", { key: "1", d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" })
      ],
      contact: [
        e("path", { key: "1", d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" })
      ],
      sun: [
        e("circle", { key: "1", cx: "12", cy: "12", r: "4" }),
        e("path", { key: "2", d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" })
      ],
      moon: [
        e("path", { key: "1", d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" })
      ],
      printer: [
        e("polyline", { key: "1", points: "6 9 6 2 18 2 18 9" }),
        e("path", { key: "2", d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }),
        e("rect", { key: "3", x: "6", y: "14", width: "12", height: "8" })
      ],
      fileText: [
        e("path", { key: "1", d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" }),
        e("polyline", { key: "2", points: "14 2 14 8 20 8" }),
        e("line", { key: "3", x1: "16", y1: "13", x2: "8", y2: "13" }),
        e("line", { key: "4", x1: "16", y1: "17", x2: "8", y2: "17" }),
        e("line", { key: "5", x1: "10", y1: "9", x2: "8", y2: "9" })
      ],
      pin: [
        e("path", { key: "1", d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" }),
        e("circle", { key: "2", cx: "12", cy: "10", r: "3" })
      ],
      mail: [
        e("rect", { key: "1", width: "20", height: "16", x: "2", y: "4", rx: "2" }),
        e("path", { key: "2", d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" })
      ],
      phone: [
        e("path", { key: "1", d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" })
      ],
      copy: [
        e("rect", { key: "1", width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }),
        e("path", { key: "2", d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })
      ],
      check: [
        e("polyline", { key: "1", points: "20 6 9 17 4 12" })
      ],
      arrowUp: [
        e("path", { key: "1", d: "m18 15-6-6-6 6" })
      ],
      arrowRight: [
        e("path", { key: "1", d: "M5 12h14" }),
        e("path", { key: "2", d: "m12 5 7 7-7 7" })
      ],
      close: [
        e("path", { key: "1", d: "M18 6 6 18" }),
        e("path", { key: "2", d: "m6 6 12 12" })
      ]
    };

    return e(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: cls
      },
      paths[name] || null
    );
  }

  /**
   * Wrapper animasi kemunculan halus (ScrollReveal) dengan fallback aman.
   */
  function ScrollReveal(props) {
    var delay = props.delay || 0;
    var className = props.className || "";
    var ref = React.useRef(null);
    var visHook = React.useState(false);
    var visible = visHook[0];
    var setVisible = visHook[1];

    React.useEffect(function () {
      var el = ref.current;
      if (!el) return;

      var revealed = false;
      var rafId = null;
      var revealTimer = null;
      var safetyTimer = null;
      var observer = null;

      function triggerReveal() {
        if (revealed) return;
        revealed = true;
        if (typeof window.requestAnimationFrame === "function") {
          rafId = window.requestAnimationFrame(function () {
            rafId = window.requestAnimationFrame(function () {
              setVisible(true);
            });
          });
        } else {
          setVisible(true);
        }
      }

      function isInViewport() {
        var rect = el.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight || 0;
        return rect.top <= vh + 40 && rect.bottom >= -40;
      }

      if (isInViewport() || typeof IntersectionObserver === "undefined") {
        revealTimer = setTimeout(triggerReveal, 20);
      } else {
        observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 0) + 40) {
                triggerReveal();
                if (observer) observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
        );
        observer.observe(el);
        safetyTimer = setTimeout(triggerReveal, 450 + delay);
      }

      return function () {
        if (observer) observer.disconnect();
        if (rafId && typeof window.cancelAnimationFrame === "function") window.cancelAnimationFrame(rafId);
        if (revealTimer) clearTimeout(revealTimer);
        if (safetyTimer) clearTimeout(safetyTimer);
      };
    }, [delay]);

    return e(
      "div",
      {
        ref: ref,
        style: { transitionDelay: delay + "ms" },
        className: (visible ? "reveal-visible " : "reveal-hidden ") + className
      },
      props.children
    );
  }

  /**
   * Navigasi Sidebar Mengambang di sisi kiri tepat berdekatan dengan batas kiri konten,
   * lengkap dengan tooltip sebelah kanan, tombol Cetak/Unduh CV berlatar emerald, dan Ganti Tema.
   */
  function FloatingSidebar() {
    var state = App.state;
    var data = App.data;
    var tabState = Recoil.useRecoilState(state.activeTabState);
    var activeTab = tabState[0];
    var setActiveTab = tabState[1];

    var thState = Recoil.useRecoilState(state.themeState);
    var theme = thState[0];
    var setTheme = thState[1];
    var isDark = theme === "dark";

    var hasCustomCV = Boolean(data.PROFILE_DATA.cvFileUrl && data.PROFILE_DATA.cvFileUrl.trim());
    var cvLabel = hasCustomCV ? "Unduh CV" : "Cetak CV";
    var cvIcon = hasCustomCV ? "fileText" : "printer";

    function handleSelectTab(id) {
      setActiveTab(id);
      try {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (err) {}
    }

    function toggleTheme() {
      var next = isDark ? "light" : "dark";
      setTheme(next);
      try {
        window.localStorage.setItem("khasrul_cv_theme", next);
      } catch (err) {}
    }

    function handleCVAction() {
      var url = (data.PROFILE_DATA.cvFileUrl || "").trim();
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
        return;
      }
      window.print();
    }

    var dockGlass = isDark
      ? "bg-slate-900/85 border-slate-800/90 shadow-black/40"
      : "bg-white/85 border-slate-200/90 shadow-slate-900/10";

    return e(
      React.Fragment,
      null,
      // Desktop Sidebar tepat di sebelah kiri konten utama
      e(
        "aside",
        {
          "aria-label": "Navigasi Utama",
          style: {
            left: "max(0.75rem, calc((100vw - min(100vw, 64rem)) / 2 - 4.25rem))"
          },
          className:
            "no-print hidden md:flex fixed top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-1.5 p-2 rounded-2xl border backdrop-blur-xl shadow-xl transition-colors duration-300 " +
            dockGlass
        },
        data.NAV_TABS.map(function (tab) {
          var active = activeTab === tab.id;
          return e(
            "button",
            {
              key: tab.id,
              type: "button",
              "aria-label": tab.label,
              onClick: function () { handleSelectTab(tab.id); },
              className:
                "group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 " +
                (active
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : isDark
                  ? "text-slate-400 hover:text-white hover:bg-slate-800"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-100")
            },
            e(IconSvg, { name: tab.id, className: "w-5 h-5" }),
            e(
              "span",
              {
                className:
                  "pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-150 absolute left-full ml-3 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shadow-lg z-50 " +
                  (isDark
                    ? "bg-slate-800 text-slate-100 border border-slate-700"
                    : "bg-slate-900 text-white")
              },
              tab.label
            )
          );
        }),
        e("div", {
          className: "w-6 h-px my-1 " + (isDark ? "bg-slate-800" : "bg-slate-200")
        }),
        // Tombol Cetak / Unduh CV dengan latar emerald
        e(
          "button",
          {
            type: "button",
            onClick: handleCVAction,
            "aria-label": cvLabel,
            className:
              "group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm shadow-emerald-600/25"
          },
          e(IconSvg, { name: cvIcon, className: "w-5 h-5" }),
          e(
            "span",
            {
              className:
                "pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-150 absolute left-full ml-3 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shadow-lg z-50 " +
                (isDark
                  ? "bg-slate-800 text-slate-100 border border-slate-700"
                  : "bg-slate-900 text-white")
            },
            cvLabel
          )
        ),
        // Tombol Ganti Tema di paling bawah
        e(
          "button",
          {
            type: "button",
            onClick: toggleTheme,
            "aria-label": isDark ? "Mode Terang" : "Mode Gelap",
            className:
              "group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 " +
              (isDark
                ? "text-amber-400 hover:bg-slate-800"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100")
          },
          e(IconSvg, { name: isDark ? "sun" : "moon", className: "w-5 h-5" }),
          e(
            "span",
            {
              className:
                "pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-150 absolute left-full ml-3 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shadow-lg z-50 " +
                (isDark
                  ? "bg-slate-800 text-slate-100 border border-slate-700"
                  : "bg-slate-900 text-white")
            },
            isDark ? "Mode Terang" : "Mode Gelap"
          )
        )
      ),

      // Mobile Bottom Dock
      e(
        "nav",
        {
          "aria-label": "Navigasi Mobile",
          className:
            "no-print md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 px-2.5 py-2 rounded-2xl border backdrop-blur-xl shadow-xl " +
            dockGlass
        },
        data.NAV_TABS.map(function (tab) {
          var active = activeTab === tab.id;
          return e(
            "button",
            {
              key: tab.id,
              type: "button",
              "aria-label": tab.label,
              onClick: function () { handleSelectTab(tab.id); },
              className:
                "w-9 h-9 rounded-xl flex items-center justify-center transition-all " +
                (active
                  ? "bg-blue-600 text-white shadow-sm"
                  : isDark
                  ? "text-slate-400 hover:text-white"
                  : "text-slate-500 hover:text-slate-900")
            },
            e(IconSvg, { name: tab.id, className: "w-4 h-4" })
          );
        }),
        e("div", {
          className: "w-px h-5 mx-0.5 " + (isDark ? "bg-slate-800" : "bg-slate-200")
        }),
        e(
          "button",
          {
            type: "button",
            onClick: handleCVAction,
            "aria-label": cvLabel,
            className:
              "w-9 h-9 rounded-xl flex items-center justify-center transition-all bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm shadow-emerald-600/25"
          },
          e(IconSvg, { name: cvIcon, className: "w-4 h-4" })
        ),
        e(
          "button",
          {
            type: "button",
            onClick: toggleTheme,
            "aria-label": "Ganti Tema",
            className:
              "w-9 h-9 rounded-xl flex items-center justify-center transition-all " +
              (isDark ? "text-amber-400" : "text-slate-600")
          },
          e(IconSvg, { name: isDark ? "sun" : "moon", className: "w-4 h-4" })
        )
      )
    );
  }

  /**
   * Modal detail studi kasus proyek.
   */
  function ProjectDetailModal() {
    var state = App.state;
    var isDark = Recoil.useRecoilValue(state.themeState) === "dark";
    var mHook = Recoil.useRecoilState(state.selectedProjectState);
    var project = mHook[0];
    var setProject = mHook[1];

    if (!project) return null;

    return e(
      "div",
      {
        className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm",
        onClick: function () { setProject(null); }
      },
      e(
        "div",
        {
          onClick: function (ev) { ev.stopPropagation(); },
          className:
            "w-full max-w-lg rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-4 " +
            (isDark ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900")
        },
        e(
          "div",
          { className: "flex items-start justify-between gap-4" },
          e(
            "div",
            null,
            e("span", { className: "text-xs font-bold text-blue-600 dark:text-blue-400" }, project.category + " • " + project.year),
            e("h3", { className: "mt-1 text-xl font-extrabold" }, project.title)
          ),
          e(
            "button",
            {
              type: "button",
              onClick: function () { setProject(null); },
              className: "w-9 h-9 rounded-xl flex items-center justify-center " + (isDark ? "bg-slate-800 text-slate-400 hover:text-white" : "bg-slate-100 text-slate-600 hover:text-slate-900")
            },
            e(IconSvg, { name: "close", className: "w-4 h-4" })
          )
        ),
        e("p", { className: "text-sm leading-relaxed " + (isDark ? "text-slate-300" : "text-slate-600") }, project.summary),
        e(
          "div",
          { className: "p-4 rounded-2xl border " + (isDark ? "bg-slate-800/60 border-slate-700" : "bg-blue-50/70 border-blue-100") },
          e("p", { className: "text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400" }, "Dampak & Hasil"),
          e("p", { className: "mt-1 text-sm " + (isDark ? "text-slate-200" : "text-slate-700") }, project.impact)
        ),
        e(
          "div",
          { className: "flex flex-wrap gap-1.5 pt-1" },
          project.tech.map(function (t) {
            return e(
              "span",
              {
                key: t,
                className: "px-3 py-1 rounded-lg text-xs font-semibold " + (isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700")
              },
              t
            );
          })
        )
      )
    );
  }

  /**
   * Tombol Back-to-Top ringan di sudut kanan bawah.
   */
  function BackToTopButton() {
    var isDark = Recoil.useRecoilValue(App.state.themeState) === "dark";
    var showHook = React.useState(false);
    var show = showHook[0];
    var setShow = showHook[1];

    React.useEffect(function () {
      function onScroll() {
        setShow(window.scrollY > 360);
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      return function () { window.removeEventListener("scroll", onScroll); };
    }, []);

    if (!show) return null;

    return e(
      "button",
      {
        type: "button",
        "aria-label": "Kembali ke atas",
        onClick: function () {
          try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (err) {}
        },
        className:
          "no-print fixed bottom-20 md:bottom-6 right-5 z-40 w-10 h-10 rounded-xl border backdrop-blur-md flex items-center justify-center shadow-lg transition-all " +
          (isDark
            ? "bg-slate-900/90 border-slate-700 text-slate-200 hover:bg-slate-800"
            : "bg-white/90 border-slate-200 text-slate-700 hover:bg-slate-100")
      },
      e(IconSvg, { name: "arrowUp", className: "w-4 h-4" })
    );
  }

  App.components = App.components || {};
  App.components.IconSvg = IconSvg;
  App.components.ScrollReveal = ScrollReveal;
  App.components.FloatingSidebar = FloatingSidebar;
  App.components.ProjectDetailModal = ProjectDetailModal;
  App.components.BackToTopButton = BackToTopButton;
})();