(function () {
  var App = (window.CVApp = window.CVApp || {});
  var React = window.React;
  var ReactDOM = window.ReactDOM;
  var Recoil = window.Recoil;
  var e = React.createElement;

  function AppContent() {
    var state = App.state;
    var data = App.data;
    var components = App.components;
    var sections = App.sections;

    var activeTab = Recoil.useRecoilValue(state.activeTabState);
    var isDark = Recoil.useRecoilValue(state.themeState) === "dark";

    React.useEffect(function () {
      var rootEl = document.documentElement;
      if (isDark) rootEl.classList.add("dark");
      else rootEl.classList.remove("dark");
    }, [isDark]);

    function renderPage() {
      if (activeTab === "experience") return e(sections.ExperienceSection, { key: "experience" });
      if (activeTab === "skills") return e(sections.SkillsSection, { key: "skills" });
      if (activeTab === "projects") return e(sections.ProjectsSection, { key: "projects" });
      if (activeTab === "contact") return e(sections.ContactSection, { key: "contact" });
      return e(sections.OverviewSection, { key: "overview" });
    }

    return e(
      "div",
      {
        className:
          "min-h-screen flex flex-col justify-between transition-colors duration-300 " +
          (isDark ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900")
      },
      e(components.FloatingSidebar),
      e(
        "main",
        {
          className:
            "w-full max-w-5xl mx-auto px-4 sm:px-8 md:pl-20 lg:pl-8 pt-8 sm:pt-12 pb-28 md:pb-16 flex-1"
        },
        renderPage()
      ),
      e(
        "footer",
        {
          className:
            "w-full max-w-5xl mx-auto px-4 sm:px-8 md:pl-20 lg:pl-8 pb-24 md:pb-10 pt-6 border-t text-xs flex flex-col sm:flex-row items-center justify-between gap-2 " +
            (isDark ? "border-slate-800/80 text-slate-400" : "border-slate-200/80 text-slate-500")
        },
        e("span", { className: "font-semibold" }, "© 2026 " + data.PROFILE_DATA.shortName),
        e("span", { className: "font-medium" }, "made with love ❤️")
      ),
      e(components.ProjectDetailModal),
      e(components.BackToTopButton)
    );
  }

  App.mount = function () {
    var rootEl = document.getElementById("root");
    if (!rootEl) return;
    ReactDOM.render(
      e(Recoil.RecoilRoot, null, e(AppContent)),
      rootEl
    );
  };
})();