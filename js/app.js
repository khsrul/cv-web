// ============================================================================
// KOMPONEN UTAMA APLIKASI (SHELL, ROUTING PATH /experience, DAN FOOTER)
// ============================================================================

window.initCVAppShell = function () {
  var React = window.React;
  var ReactDOM = window.ReactDOM;
  var Recoil = window.Recoil;
  var e = React.createElement;

  var PROFILE = window.CV_DATA.PROFILE_DATA;
  var STATE = window.CV_STATE;
  var COMMON = window.CV_COMMON;
  var SECTIONS = window.CV_SECTIONS;

  function CVAppContent() {
    var tabHook = Recoil.useRecoilState(STATE.activeTabState);
    var activeTab = tabHook[0];
    var setActiveTab = tabHook[1];

    var theme = Recoil.useRecoilValue(STATE.themeState);
    var isDark = theme === "dark";

    React.useEffect(function () {
      var rootEl = document.documentElement;
      if (isDark) {
        rootEl.classList.add("dark");
      } else {
        rootEl.classList.remove("dark");
      }
    }, [isDark]);

    React.useEffect(function () {
      function handlePopState() {
        setActiveTab(window.CV_UTILS.resolveTabFromUrl());
      }
      window.addEventListener("popstate", handlePopState);
      return function () {
        window.removeEventListener("popstate", handlePopState);
      };
    }, [setActiveTab]);

    function renderActivePage() {
      if (activeTab === "experience") return e(SECTIONS.ExperienceSection, { key: "experience" });
      if (activeTab === "skills") return e(SECTIONS.SkillsSection, { key: "skills" });
      if (activeTab === "projects") return e(SECTIONS.ProjectsSection, { key: "projects" });
      if (activeTab === "contact") return e(SECTIONS.ContactSection, { key: "contact" });
      return e(SECTIONS.OverviewSection, { key: "overview" });
    }

    return e(
      "div",
      {
        className:
          "min-h-screen flex flex-col justify-between transition-colors duration-300 " +
          (isDark ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900")
      },
      e(COMMON.FloatingIconSidebar),
      e(
        "main",
        { className: "w-full max-w-5xl mx-auto px-4 sm:px-8 md:pl-24 pt-8 sm:pt-12 pb-28 md:pb-16 flex-1" },
        renderActivePage()
      ),
      e(
        "footer",
        {
          className:
            "w-full max-w-5xl mx-auto px-4 sm:px-8 md:pl-24 pb-24 md:pb-10 pt-6 border-t text-xs flex flex-col sm:flex-row items-center justify-between gap-2 " +
            (isDark ? "border-slate-800/80 text-slate-400" : "border-slate-200/80 text-slate-500")
        },
        e("span", { className: "font-semibold" }, "© 2026 " + PROFILE.shortName),
        e("span", { className: "font-medium" }, "made with love ❤️")
      ),
      e(COMMON.ProjectDetailModal),
      e(COMMON.GoToTopButton)
    );
  }

  ReactDOM.render(
    e(Recoil.RecoilRoot, null, e(CVAppContent)),
    document.getElementById("root")
  );
};
