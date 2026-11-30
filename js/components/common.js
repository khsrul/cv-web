// ============================================================================
// KOMPONEN UMUM: SCROLL REVEAL, FLOATING SIDEBAR, MODAL, GO TO TOP
// ============================================================================

window.initCVCommonComponents = function () {
  var React = window.React;
  var Recoil = window.Recoil;
  var e = React.createElement;
  var DATA = window.CV_DATA;
  var STATE = window.CV_STATE;
  var IconSvg = window.CV_UTILS.IconSvg;
  var navigateToTab = window.CV_UTILS.navigateToTab;

  function ScrollReveal(props) {
    var delay = props.delay || 0;
    var className = props.className || "";
    var ref = React.useRef(null);
    var state = React.useState(false);
    var visible = state[0];
    var setVisible = state[1];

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
        rafId = window.requestAnimationFrame(function () {
          rafId = window.requestAnimationFrame(function () {
            setVisible(true);
          });
        });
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

        safetyTimer = setTimeout(triggerReveal, 500 + delay);
      }

      return function () {
        if (observer) observer.disconnect();
        if (rafId) window.cancelAnimationFrame(rafId);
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

  function FloatingIconSidebar() {
    var tabState = Recoil.useRecoilState(STATE.activeTabState);
    var activeTab = tabState[0];
    var setActiveTab = tabState[1];

    var themeHook = Recoil.useRecoilState(STATE.themeState);
    var theme = themeHook[0];
    var setTheme = themeHook[1];
    var isDark = theme === "dark";

    var hasCustomCV = Boolean(DATA.PROFILE_DATA.cvFileUrl && DATA.PROFILE_DATA.cvFileUrl.trim());

    function handleSelectTab(tabId) {
      navigateToTab(tabId, setActiveTab);
    }

    function toggleTheme() {
      var next = isDark ? "light" : "dark";
      setTheme(next);
      try {
        window.localStorage.setItem("khasrul_cv_theme", next);
      } catch (err) {}
    }

    function handleOpenOrPrintCV() {
      var cvUrl = (DATA.PROFILE_DATA.cvFileUrl || "").trim();
      if (cvUrl) {
        try {
          window.open(cvUrl, "_blank", "noopener,noreferrer");
        } catch (err) {}
        return;
      }
      try {
        window.print();
      } catch (err) {}
    }

    var dockBase = isDark
      ? "bg-slate-900/85 border-slate-800/90 shadow-black/40"
      : "bg-white/85 border-slate-200/90 shadow-slate-900/10";

    var cvButtonLabel = hasCustomCV ? "Lihat / Unduh CV" : "Cetak CV";
    var cvButtonIcon = hasCustomCV ? "fileText" : "printer";

    return e(
      React.Fragment,
      null,
      // Desktop Left Floating Icon Dock positioned right next to the left edge of the content container
      e(
        "aside",
        {
          "aria-label": "Navigasi Utama",
          style: {
            left: "max(0.75rem, calc((100vw - min(100vw, 64rem)) / 2 - 4.25rem))"
          },
          className:
            "no-print hidden md:flex fixed top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-1.5 p-2 rounded-2xl border backdrop-blur-xl shadow-xl transition-colors duration-300 " +
            dockBase
        },
        DATA.NAV_TABS.map(function (tab) {
          var isActive = activeTab === tab.id;
          var btnStyle = isActive
            ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
            : isDark
            ? "text-slate-400 hover:text-white hover:bg-slate-800"
            : "text-slate-500 hover:text-slate-900 hover:bg-slate-100";

          return e(
            "button",
            {
              key: tab.id,
              type: "button",
              onClick: function () { handleSelectTab(tab.id); },
              "aria-label": tab.label,
              className:
                "group relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 " +
                btnStyle
            },
            e(IconSvg, { name: tab.id, className: "w-5 h-5" }),
            e(
              "span",
              {
                className:
                  "pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-150 absolute left-full ml-3 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shadow-lg " +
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
        // Primary Action: Cetak CV (Emerald Green Background)
        e(
          "button",
          {
            type: "button",
            onClick: handleOpenOrPrintCV,
            "aria-label": cvButtonLabel,
            className:
              "group relative w-10 h-10 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm shadow-emerald-600/25 flex items-center justify-center transition-all duration-200"
          },
          e(IconSvg, { name: cvButtonIcon, className: "w-5 h-5" }),
          e(
            "span",
            {
              className:
                "pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-150 absolute left-full ml-3 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shadow-lg " +
                  (isDark
                    ? "bg-slate-800 text-slate-100 border border-slate-700"
                    : "bg-slate-900 text-white")
            },
            cvButtonLabel
          )
        ),
        // Final Action: Theme Toggle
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
                "pointer-events-none opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-150 absolute left-full ml-3 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shadow-lg " +
                  (isDark
                    ? "bg-slate-800 text-slate-100 border border-slate-700"
                    : "bg-slate-900 text-white")
            },
            isDark ? "Mode Terang" : "Mode Gelap"
          )
        )
      ),

      // Mobile Bottom Floating Dock
      e(
        "nav",
        {
          "aria-label": "Navigasi Mobile",
          className:
            "no-print md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 px-2.5 py-2 rounded-2xl border backdrop-blur-xl shadow-xl " +
            dockBase
        },
        DATA.NAV_TABS.map(function (tab) {
          var isActive = activeTab === tab.id;
          return e(
            "button",
            {
              key: tab.id,
              type: "button",
              onClick: function () { handleSelectTab(tab.id); },
              "aria-label": tab.label,
              className:
                "w-9 h-9 rounded-xl flex items-center justify-center transition-all " +
                (isActive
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
            onClick: handleOpenOrPrintCV,
            "aria-label": cvButtonLabel,
            className:
              "w-9 h-9 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 flex items-center justify-center transition-all"
          },
          e(IconSvg, { name: cvButtonIcon, className: "w-4 h-4" })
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

  function ProjectDetailModal() {
    var isDark = Recoil.useRecoilValue(STATE.themeState) === "dark";
    var modalHook = Recoil.useRecoilState(STATE.selectedProjectModalState);
    var project = modalHook[0];
    var setProject = modalHook[1];

    var shots = [];
    if (project) {
      if (Array.isArray(project._normalizedScreenshots)) {
        shots = project._normalizedScreenshots;
      } else if (Array.isArray(project.screenshots)) {
        project.screenshots.forEach(function (item, i) {
          if (!item) return;
          if (typeof item === "string" && item.trim()) {
            shots.push({ src: item.trim(), caption: project.title + " — Screenshot " + (i + 1) });
          } else if (typeof item === "object" && item.src && String(item.src).trim()) {
            shots.push({
              src: String(item.src).trim(),
              caption: (item.caption && String(item.caption).trim()) || (project.title + " — Screenshot " + (i + 1))
            });
          }
        });
      }
    }

    var shotHook = React.useState(0);
    var activeShot = shotHook[0];
    var setActiveShot = shotHook[1];

    React.useEffect(function () {
      if (!project) {
        setActiveShot(0);
        return;
      }
      var initIdx = typeof project._initialShotIndex === "number" ? project._initialShotIndex : 0;
      if (initIdx < 0 || initIdx >= shots.length) initIdx = 0;
      setActiveShot(initIdx);
    }, [project]);

    if (!project) return null;

    var currentShot = shots.length > 0 ? shots[Math.min(activeShot, shots.length - 1)] : null;
    var modalRepoUrl = ((project.repoUrl || project.repo) || "").trim();
    var modalSiteUrl = (project.url || "").trim();

    return e(
      "div",
      {
        className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto",
        onClick: function () { setProject(null); }
      },
      e(
        "div",
        {
          onClick: function (ev) { ev.stopPropagation(); },
          className:
            "w-full max-w-2xl my-auto max-h-[90vh] overflow-y-auto rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-4 " +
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
              className:
                "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 " +
                (isDark ? "bg-slate-800 text-slate-400 hover:text-white" : "bg-slate-100 text-slate-600 hover:text-slate-900")
            },
            e(IconSvg, { name: "close", className: "w-4 h-4" })
          )
        ),
        currentShot
          ? e(
              "div",
              { className: "space-y-2.5" },
              e(
                "div",
                {
                  className:
                    "w-full h-56 sm:h-72 rounded-2xl overflow-hidden border " +
                    (isDark ? "bg-slate-800/80 border-slate-700" : "bg-slate-100 border-slate-200")
                },
                e("img", {
                  src: currentShot.src,
                  alt: currentShot.caption,
                  className: "w-full h-full object-contain"
                })
              ),
              e(
                "p",
                { className: "text-xs text-center font-medium " + (isDark ? "text-slate-400" : "text-slate-500") },
                currentShot.caption
              ),
              shots.length > 1
                ? e(
                    "div",
                    { className: "flex items-center justify-center gap-2 flex-wrap pt-1" },
                    shots.map(function (s, idx) {
                      var isSelected = idx === Math.min(activeShot, shots.length - 1);
                      return e(
                        "button",
                        {
                          key: s.src + "-" + idx,
                          type: "button",
                          onClick: function () { setActiveShot(idx); },
                          className:
                            "w-16 h-11 rounded-xl overflow-hidden border-2 transition-all " +
                            (isSelected
                              ? "border-blue-600 ring-2 ring-blue-500/30"
                              : isDark
                              ? "border-slate-700 opacity-70 hover:opacity-100"
                              : "border-slate-200 opacity-75 hover:opacity-100")
                        },
                        e("img", {
                          src: s.src,
                          alt: s.caption,
                          className: "w-full h-full object-cover"
                        })
                      );
                    })
                  )
                : null
            )
          : null,
        e(
          "p",
          { className: "text-sm leading-relaxed " + (isDark ? "text-slate-300" : "text-slate-600") },
          project.summary
        ),
        e(
          "div",
          {
            className:
              "p-4 rounded-2xl border " +
              (isDark ? "bg-slate-800/60 border-slate-700" : "bg-blue-50/70 border-blue-100")
          },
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
                className:
                  "px-3 py-1 rounded-lg text-xs font-semibold " +
                  (isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700")
              },
              t
            );
          })
        ),
        modalRepoUrl || modalSiteUrl
          ? e(
              "div",
              { className: "pt-2 flex items-center justify-end gap-2.5 flex-wrap" },
              modalRepoUrl
                ? e(
                    "a",
                    {
                      href: modalRepoUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-colors " +
                        (isDark
                          ? "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700"
                          : "bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200")
                    },
                    e(IconSvg, { name: "github", className: "w-3.5 h-3.5" }),
                    "Repo GitHub"
                  )
                : null,
              modalSiteUrl
                ? e(
                    "a",
                    {
                      href: modalSiteUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors"
                    },
                    "Demo",
                    e(IconSvg, { name: "externalLink", className: "w-3.5 h-3.5" })
                  )
                : null
            )
          : null
      )
    );
  }

  function GoToTopButton() {
    var isDark = Recoil.useRecoilValue(STATE.themeState) === "dark";
    var showHook = React.useState(false);
    var show = showHook[0];
    var setShow = showHook[1];

    React.useEffect(function () {
      function onScroll() {
        setShow(window.scrollY > 280);
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      return function () { window.removeEventListener("scroll", onScroll); };
    }, []);

    if (!show) return null;

    return e(
      "button",
      {
        type: "button",
        onClick: function () { window.scrollTo({ top: 0, behavior: "smooth" }); },
        "aria-label": "Kembali ke atas",
        className:
          "no-print fixed bottom-20 md:bottom-6 right-5 z-40 w-11 h-11 rounded-2xl border shadow-lg flex items-center justify-center transition-all hover:-translate-y-0.5 " +
          (isDark
            ? "bg-slate-900/90 border-slate-700 text-slate-200 hover:bg-blue-600 hover:text-white"
            : "bg-white/90 border-slate-200 text-slate-700 hover:bg-blue-600 hover:text-white")
      },
      e(IconSvg, { name: "arrowUp", className: "w-5 h-5" })
    );
  }

  window.CV_COMMON = {
    ScrollReveal: ScrollReveal,
    FloatingIconSidebar: FloatingIconSidebar,
    ProjectDetailModal: ProjectDetailModal,
    GoToTopButton: GoToTopButton
  };
};
