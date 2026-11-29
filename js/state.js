// ============================================================================
// RECOIL JS STATE MANAGEMENT (ATOMS & SELECTORS)
// ============================================================================

window.initCVState = function () {
  var Recoil = window.Recoil;
  var DATA = window.CV_DATA;

  function getInitialTabFromHash() {
    try {
      var raw = (window.location.hash || "").replace("#", "").trim().toLowerCase();
      var valid = DATA.NAV_TABS.some(function (t) { return t.id === raw; });
      return valid ? raw : "overview";
    } catch (err) {
      return "overview";
    }
  }

  function getInitialTheme() {
    try {
      var saved = window.localStorage.getItem("khasrul_cv_theme");
      return saved === "dark" ? "dark" : "light";
    } catch (err) {
      return "light";
    }
  }

  var activeTabState = Recoil.atom({
    key: "activeTabState",
    default: getInitialTabFromHash()
  });

  var themeState = Recoil.atom({
    key: "themeState",
    default: getInitialTheme()
  });

  var skillCategoryFilterState = Recoil.atom({
    key: "skillCategoryFilterState",
    default: "All"
  });

  var projectFilterState = Recoil.atom({
    key: "projectFilterState",
    default: "All"
  });

  var selectedProjectModalState = Recoil.atom({
    key: "selectedProjectModalState",
    default: null
  });

  var filteredSkillsSelector = Recoil.selector({
    key: "filteredSkillsSelector",
    get: function (opts) {
      var category = opts.get(skillCategoryFilterState);
      if (category === "All") return DATA.SKILLS_DATA;
      return DATA.SKILLS_DATA.filter(function (s) { return s.category === category; });
    }
  });

  var filteredProjectsSelector = Recoil.selector({
    key: "filteredProjectsSelector",
    get: function (opts) {
      var filter = opts.get(projectFilterState);
      if (filter === "All") return DATA.PROJECTS_DATA;
      return DATA.PROJECTS_DATA.filter(function (p) { return p.category === filter; });
    }
  });

  window.CV_STATE = {
    activeTabState: activeTabState,
    themeState: themeState,
    skillCategoryFilterState: skillCategoryFilterState,
    projectFilterState: projectFilterState,
    selectedProjectModalState: selectedProjectModalState,
    filteredSkillsSelector: filteredSkillsSelector,
    filteredProjectsSelector: filteredProjectsSelector
  };
};
