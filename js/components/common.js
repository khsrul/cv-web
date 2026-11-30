(function () {
  var React = window.React;
  var Recoil = window.Recoil;
  var CVData = window.CVData;
  var CVState = window.CVState;
  var CVUtils = window.CVUtils;
  var e = React.createElement;

  function Icon(props) {
    var name = props.name;
    var className = props.className || "w-5 h-5";
    var common = {
      className: className,
      fill: "none",
      viewBox: "0 0 24 24",
      stroke: "currentColor",
      strokeWidth: 1.9,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    };

    switch (name) {
      case "grid":
        return e("svg", common,
          e("rect", { x: 3, y: 3, width: 7, height: 7, rx: 1.5 }),
          e("rect", { x: 14, y: 3, width: 7, height: 7, rx: 1.5 }),
          e("rect", { x: 14, y: 14, width: 7, height: 7, rx: 1.5 }),
          e("rect", { x: 3, y: 14, width: 7, height: 7, rx: 1.5 })
        );
      case "briefcase":
        return e("svg", common,
          e("rect", { x: 2, y: 7, width: 20, height: 14, rx: 2 }),
          e("path", { d: "M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }),
          e("path", { d: "M2 13h20" })
        );
      case "code":
        return e("svg", common,
          e("polyline", { points: "16 18 22 12 16 6" }),
          e("polyline", { points: "8 6 2 12 8 18" })
        );
      case "folder":
        return e("svg", common,
          e("path", { d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" })
        );
      case "mail":
        return e("svg", common,
          e("path", { d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" }),
          e("polyline", { points: "22,6 12,13 2,6" })
        );
      case "printer":
        return e("svg", common,
          e("polyline", { points: "6 9 6 2 18 2 18 9" }),
          e("path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }),
          e("rect", { x: 6, y: 14, width: 12, height: 8 })
        );
      case "sun":
        return e("svg", common,
          e("circle", { cx: 12, cy: 12, r: 4 }),
          e("path", { d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" })
        );
      case "moon":
        return e("svg", common,
          e("path", { d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" })
        );
      case "map-pin":
        return e("svg", common,
          e("path", { d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" }),
          e("circle", { cx: 12, cy: 10, r: 3 })
        );
      case "external":
        return e("svg", common,
          e("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
          e("polyline", { points: "15 3 21 3 21 9" }),
          e("line", { x1: 10, y1: 14, x2: 21, y2: 3 })
        );
      case "copy":
        return e("svg", common,
          e("rect", { x: 9, y: 9, width: 13, height: 13, rx: 2, ry: 2 }),
          e("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
        );
      case "check":
        return e("svg", common,
          e("polyline", { points: "20 6 9 17 4 12" })
        );
      case "x":
        return e("svg", common,
          e("line", { x1: 18, y1: 6, x2: 6, y2: 18 }),
          e("line", { x1: 6, y1: 6, x2: 18, y2: 18 })
        );
      case "database":
        return e("svg", common,
          e("ellipse", { cx: 12, cy: 5, rx: 9, ry: 3 }),
          e("path", { d: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" }),
          e("path", { d: "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" })
        );
      case "layout":
        return e("svg", common,
          e("rect", { x: 3, y: 3, width: 18, height: 18, rx: 2, ry: 2 }),
          e("line", { x1: 3, y1: 9, x2: 21, y2: 9 }),
          e("line", { x1: 9, y1: 21, x2: 9, y2: 9 })
        );
      case "cpu":
        return e("svg", common,
          e("rect", { x: 4, y: 4, width: 16, height: 16, rx: 2, ry: 2 }),
          e("rect", { x: 9, y: 9, width: 6, height: 6 }),
          e("line", { x1: 9, y1: 1, x2: 9, y2: 4 }),
          e("line", { x1: 15, y1: 1, x2: 15, y2: 4 }),
          e("line", { x1: 9, y1: 20, x2: 9, y2: 23 }),
          e("line", { x1: 15, y1: 20, x2: 15, y2: 23 }),
          e("line", { x1: 20, y1: 9, x2: 23, y2: 9 }),
          e("line", { x1: 20, y1: 14, x2: 23, y2: 14 }),
          e("line", { x1: 1, y1: 9, x2: 4, y2: 9 }),
          e("line", { x1: 1, y1: 14, x2: 4, y2: 14 })
        );
      default:
        return e("svg", common, e("circle", { cx: 12, cy: 12, r: 8 }));
    }
  }

  function FloatingLeftSidebar() {
    var activeState = Recoil.useRecoilState(CVState.activeSectionState);
    var activeSection = activeState[0];
    var setActiveSection = activeState[1];

    var themePair = Recoil.useRecoilState(CVState.themeState);
    var theme = themePair[0];
    var setTheme = themePair[1];

    function handleNavClick(id) {
      setActiveSection(id);
      CVUtils.scrollToSection(id);
    }

    function toggleTheme() {
      var next = theme === "dark" ? "light" : "dark";
      setTheme(next);
      try {
        localStorage.setItem("cv_theme", next);
      } catch (err) {}
    }

    return e(
      React.Fragment,
      null,
      // Desktop Floating Sidebar positioned just to the left of the main content container
      e(
        "aside",
        {
          "aria-label": "Navigasi Utama",
          style: {
            left: "max(0.75rem, calc((100vw - min(100vw, 64rem)) / 2 - 4.25rem))"
          },
          className:
            "no-print hidden lg:flex fixed top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-2 p-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 shadow-lg shadow-slate-900/5"
        },
        CVData.navigation.map(function (item) {
          var isActive = activeSection === item.id;
          return e(
            "button",
            {
              key: item.id,
              type: "button",
              onClick: function () { handleNavClick(item.id); },
              "aria-label": item.label,
              className:
                "group relative flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-200 " +
                (isActive
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white")
            },
            e(Icon, { name: item.icon, className: "w-5 h-5" }),
            e(
              "span",
              {
                className:
                  "pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-md opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150"
              },
              item.label
            )
          );
        }),
        e("div", { className: "w-6 h-px bg-slate-200 dark:bg-slate-800 my-1" }),
        // Primary Action: Cetak CV (Emerald Green Background)
        e(
          "button",
          {
            type: "button",
            onClick: CVUtils.triggerPrintCV,
            "aria-label": "Cetak CV",
            className:
              "group relative flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm shadow-emerald-600/25 transition-all duration-200"
          },
          e(Icon, { name: "printer", className: "w-5 h-5" }),
          e(
            "span",
            {
              className:
                "pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-md opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150"
            },
            "Cetak CV"
          )
        ),
        // Final Action: Theme Toggle
        e(
          "button",
          {
            type: "button",
            onClick: toggleTheme,
            "aria-label": theme === "dark" ? "Mode Terang" : "Mode Gelap",
            className:
              "group relative flex items-center justify-center w-11 h-11 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-all duration-200"
          },
          e(Icon, { name: theme === "dark" ? "sun" : "moon", className: "w-5 h-5" }),
          e(
            "span",
            {
              className:
                "pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-md opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150"
            },
            theme === "dark" ? "Mode Terang" : "Mode Gelap"
          )
        )
      ),

      // Mobile Bottom Dock
      e(
        "nav",
        {
          "aria-label": "Navigasi Mobile",
          className:
            "no-print lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-xl"
        },
        CVData.navigation.map(function (item) {
          var isActive = activeSection === item.id;
          return e(
            "button",
            {
              key: item.id,
              type: "button",
              onClick: function () { handleNavClick(item.id); },
              "aria-label": item.label,
              className:
                "flex items-center justify-center w-10 h-10 rounded-xl transition-colors " +
                (isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800")
            },
            e(Icon, { name: item.icon, className: "w-5 h-5" })
          );
        }),
        e("div", { className: "w-px h-5 bg-slate-200 dark:bg-slate-800 mx-0.5" }),
        e(
          "button",
          {
            type: "button",
            onClick: CVUtils.triggerPrintCV,
            "aria-label": "Cetak CV",
            className:
              "flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
          },
          e(Icon, { name: "printer", className: "w-5 h-5" })
        ),
        e(
          "button",
          {
            type: "button",
            onClick: toggleTheme,
            "aria-label": "Ganti Tema",
            className:
              "flex items-center justify-center w-10 h-10 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          },
          e(Icon, { name: theme === "dark" ? "sun" : "moon", className: "w-5 h-5" })
        )
      )
    );
  }

  function SectionHeading(props) {
    return e(
      "div",
      { className: "mb-6" },
      e(
        "span",
        {
          className:
            "inline-block text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1"
        },
        props.eyebrow
      ),
      e(
        "h2",
        {
          className:
            "text-2xl font-bold text-slate-900 dark:text-white tracking-tight"
        },
        props.title
      )
    );
  }

  function ProjectDetailModal() {
    var selectedPair = Recoil.useRecoilState(CVState.selectedProjectState);
    var project = selectedPair[0];
    var setProject = selectedPair[1];

    if (!project) return null;

    return e(
      "div",
      {
        className:
          "no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm",
        onClick: function () { setProject(null); }
      },
      e(
        "div",
        {
          className:
            "max-w-lg w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl",
          onClick: function (ev) { ev.stopPropagation(); }
        },
        e(
          "div",
          { className: "flex items-start justify-between gap-4 mb-4" },
          e(
            "div",
            null,
            e(
              "span",
              {
                className:
                  "inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 mb-2"
              },
              project.category + " • " + project.year
            ),
            e(
              "h3",
              { className: "text-xl font-bold text-slate-900 dark:text-white" },
              project.title
            )
          ),
          e(
            "button",
            {
              type: "button",
              onClick: function () { setProject(null); },
              "aria-label": "Tutup",
              className:
                "p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            },
            e(Icon, { name: "x", className: "w-5 h-5" })
          )
        ),
        e(
          "p",
          { className: "text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5" },
          project.details
        ),
        e(
          "div",
          { className: "flex flex-wrap gap-2 mb-6" },
          project.stack.map(function (tech) {
            return e(
              "span",
              {
                key: tech,
                className:
                  "px-2.5 py-1 text-xs font-mono font-medium rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              },
              tech
            );
          })
        ),
        e(
          "div",
          { className: "flex items-center justify-end gap-3" },
          project.repoUrl &&
            e(
              "a",
              {
                href: project.repoUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className:
                  "inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              },
              "GitHub Repo",
              e(Icon, { name: "external", className: "w-4 h-4" })
            ),
          project.demoUrl &&
            e(
              "a",
              {
                href: project.demoUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className:
                  "inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
              },
              "Kunjungi Situs",
              e(Icon, { name: "external", className: "w-4 h-4" })
            )
        )
      )
    );
  }

  function ToastNotification() {
    var toastPair = Recoil.useRecoilState(CVState.toastMessageState);
    var message = toastPair[0];
    var setMessage = toastPair[1];

    React.useEffect(function () {
      if (!message) return;
      var timer = setTimeout(function () {
        setMessage("");
      }, 2600);
      return function () { clearTimeout(timer); };
    }, [message, setMessage]);

    if (!message) return null;

    return e(
      "div",
      {
        className:
          "no-print fixed bottom-20 lg:bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-medium shadow-lg"
      },
      e(Icon, { name: "check", className: "w-4 h-4 text-emerald-400 dark:text-emerald-600" }),
      e("span", null, message)
    );
  }

  window.CVCommon = {
    Icon: Icon,
    FloatingLeftSidebar: FloatingLeftSidebar,
    SectionHeading: SectionHeading,
    ProjectDetailModal: ProjectDetailModal,
    ToastNotification: ToastNotification
  };
})();
