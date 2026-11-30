(function () {
  var React = window.React;
  var Recoil = window.Recoil;
  var CVData = window.CVData;
  var CVState = window.CVState;
  var SectionHeading = window.CVCommon.SectionHeading;
  var Icon = window.CVCommon.Icon;
  var e = React.createElement;

  function ProjectsSection() {
    var filterPair = Recoil.useRecoilState(CVState.projectFilterState);
    var activeFilter = filterPair[0];
    var setFilter = filterPair[1];

    var projects = Recoil.useRecoilValue(CVState.filteredProjectsSelector);
    var selectedPair = Recoil.useRecoilState(CVState.selectedProjectState);
    var setSelectedProject = selectedPair[1];

    var categories = ["Semua"].concat(
      Array.from(
        new Set(
          CVData.projects.map(function (p) {
            return p.category;
          })
        )
      )
    );

    return e(
      "section",
      {
        id: "projects",
        className:
          "scroll-mt-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-sm"
      },
      e(
        "div",
        { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6" },
        e(SectionHeading, {
          eyebrow: "Portofolio Pilihan",
          title: "Proyek & Implementasi"
        }),
        e(
          "div",
          { className: "no-print flex flex-wrap gap-2 mb-6 sm:mb-6" },
          categories.map(function (cat) {
            var isSelected = activeFilter === cat;
            return e(
              "button",
              {
                key: cat,
                type: "button",
                onClick: function () { setFilter(cat); },
                className:
                  "px-3 py-1.5 rounded-xl text-xs font-semibold transition " +
                  (isSelected
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700")
              },
              cat
            );
          })
        )
      ),
      e(
        "div",
        { className: "grid grid-cols-1 md:grid-cols-2 gap-5" },
        projects.map(function (proj) {
          return e(
            "article",
            {
              key: proj.id,
              onClick: function () { setSelectedProject(proj); },
              className:
                "group cursor-pointer p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition flex flex-col justify-between"
            },
            e(
              "div",
              null,
              e(
                "div",
                { className: "flex items-center justify-between gap-2 mb-2" },
                e(
                  "span",
                  {
                    className:
                      "text-xs font-semibold text-blue-600 dark:text-blue-400"
                  },
                  proj.category
                ),
                e(
                  "span",
                  { className: "text-xs font-mono text-slate-400" },
                  proj.year
                )
              ),
              e(
                "h3",
                {
                  className:
                    "text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition mb-2"
                },
                proj.title
              ),
              e(
                "p",
                { className: "text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4" },
                proj.summary
              )
            ),
            e(
              "div",
              { className: "flex items-center justify-between gap-3 pt-3 border-t border-slate-200/60 dark:border-slate-800" },
              e(
                "div",
                { className: "flex flex-wrap gap-1.5" },
                proj.stack.map(function (tech) {
                  return e(
                    "span",
                    {
                      key: tech,
                      className:
                        "px-2 py-0.5 text-[11px] font-mono rounded-md bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700"
                    },
                    tech
                  );
                })
              ),
              e(
                "span",
                {
                  className:
                    "no-print inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 shrink-0"
                },
                "Detail",
                e(Icon, { name: "external", className: "w-3.5 h-3.5" })
              )
            )
          );
        })
      )
    );
  }

  window.CVProjectsSection = ProjectsSection;
})();
