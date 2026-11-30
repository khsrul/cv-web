(function () {
  var Recoil = window.Recoil;
  var CVData = window.CVData;

  var savedTheme = "light";
  try {
    var stored = localStorage.getItem("cv_theme");
    if (stored === "dark" || stored === "light") {
      savedTheme = stored;
    }
  } catch (e) {}

  window.CVState = {
    themeState: Recoil.atom({
      key: "themeState",
      default: savedTheme
    }),
    activeSectionState: Recoil.atom({
      key: "activeSectionState",
      default: "overview"
    }),
    projectFilterState: Recoil.atom({
      key: "projectFilterState",
      default: "Semua"
    }),
    selectedProjectState: Recoil.atom({
      key: "selectedProjectState",
      default: null
    }),
    toastMessageState: Recoil.atom({
      key: "toastMessageState",
      default: ""
    }),
    filteredProjectsSelector: Recoil.selector({
      key: "filteredProjectsSelector",
      get: function (opts) {
        var filter = opts.get(window.CVState.projectFilterState);
        if (!filter || filter === "Semua") {
          return CVData.projects;
        }
        return CVData.projects.filter(function (p) {
          return p.category === filter;
        });
      }
    })
  };
})();
