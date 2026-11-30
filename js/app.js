(function () {
  var React = window.React;
  var ReactDOM = window.ReactDOM;
  var Recoil = window.Recoil;
  var CVData = window.CVData;
  var CVState = window.CVState;
  var CVCommon = window.CVCommon;
  var e = React.createElement;

  function AppShell() {
    var theme = Recoil.useRecoilValue(CVState.themeState);
    var activePair = Recoil.useRecoilState(CVState.activeSectionState);
    var setActiveSection = activePair[1];

    React.useEffect(function () {
      var rootEl = document.documentElement;
      if (theme === "dark") {
        rootEl.classList.add("dark");
        document.body.classList.add("bg-slate-950", "text-slate-100");
        document.body.classList.remove("bg-slate-50", "text-slate-800");
      } else {
        rootEl.classList.remove("dark");
        document.body.classList.remove("bg-slate-950", "text-slate-100");
        document.body.classList.add("bg-slate-50", "text-slate-800");
      }
    }, [theme]);

    React.useEffect(function () {
      var sectionIds = CVData.navigation.map(function (n) { return n.id; });
      function onScroll() {
        var scrollPos = window.scrollY + 180;
        for (var i = sectionIds.length - 1; i >= 0; i--) {
          var el = document.getElementById(sectionIds[i]);
          if (el && el.offsetTop <= scrollPos) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      return function () { window.removeEventListener("scroll", onScroll); };
    }, [setActiveSection]);

    return e(
      "div",
      { className: "min-h-screen pb-24 lg:pb-16" },
      e(CVCommon.FloatingLeftSidebar, null),
      e(
        "main",
        { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 space-y-8" },
        e(window.CVOverviewSection, null),
        e(window.CVExperienceSection, null),
        e(window.CVSkillsSection, null),
        e(window.CVProjectsSection, null),
        e(window.CVContactSection, null),
        e(
          "footer",
          { className: "no-print text-center text-xs text-slate-400 dark:text-slate-500 pt-4 pb-6" },
          "© " + new Date().getFullYear() + " " + CVData.profile.name + " • Dibangun dengan React, Recoil & Tailwind CSS"
        )
      ),
      e(CVCommon.ProjectDetailModal, null),
      e(CVCommon.ToastNotification, null)
    );
  }

  function RootApp() {
    return e(Recoil.RecoilRoot, null, e(AppShell, null));
  }

  window.CVApp = {
    mount: function () {
      var container = document.getElementById("root");
      if (!container) return;
      if (typeof ReactDOM.createRoot === "function") {
        ReactDOM.createRoot(container).render(e(RootApp, null));
      } else {
        ReactDOM.render(e(RootApp, null), container);
      }
    }
  };
})();
