// ============================================================================
// HALAMAN TAB: PROJECTS (FILTER, KUNJUNGI SITUS, & MODAL DETAIL)
// ============================================================================

window.initCVProjectsSection = function () {
  var React = window.React;
  var Recoil = window.Recoil;
  var e = React.createElement;
  var STATE = window.CV_STATE;
  var ScrollReveal = window.CV_COMMON.ScrollReveal;
  var IconSvg = window.CV_UTILS.IconSvg;

  function ProjectsSection() {
    var isDark = Recoil.useRecoilValue(STATE.themeState) === "dark";
    var filterHook = Recoil.useRecoilState(STATE.projectFilterState);
    var activeFilter = filterHook[0];
    var setActiveFilter = filterHook[1];
    var projects = Recoil.useRecoilValue(STATE.filteredProjectsSelector);
    var setSelectedProject = Recoil.useRecoilState(STATE.selectedProjectModalState)[1];

    var filters = ["All", "Hospital IT", "Web & Automation", "Web & Design"];
    var cardCls = isDark
      ? "bg-slate-900/90 border-slate-800 text-slate-100"
      : "bg-white border-slate-200/90 text-slate-900";
    var subTextCls = isDark ? "text-slate-400" : "text-slate-600";

    return e(
      "div",
      { className: "space-y-6" },
      e(
        ScrollReveal,
        { delay: 0 },
        e(
          "div",
          { className: "rounded-3xl border p-6 sm:p-8 shadow-sm " + cardCls },
          e(
            "div",
            { className: "flex flex-col md:flex-row md:items-center justify-between gap-4" },
            e(
              "div",
              null,
              e("h2", { className: "text-2xl font-extrabold tracking-tight" }, "Studi Kasus & Proyek"),
              e(
                "p",
                { className: "mt-1 text-sm " + subTextCls },
                "Implementasi solusi sistem informasi rumah sakit, otomatisasi pelatihan, dan web portofolio."
              )
            ),
            e(
              "div",
              { className: "flex flex-wrap gap-2" },
              filters.map(function (cat) {
                var selected = activeFilter === cat;
                return e(
                  "button",
                  {
                    key: cat,
                    type: "button",
                    onClick: function () { setActiveFilter(cat); },
                    className:
                      "px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all " +
                      (selected
                        ? "bg-blue-600 text-white shadow-sm"
                        : isDark
                        ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200")
                  },
                  cat
                );
              })
            )
          )
        )
      ),
      e(
        "div",
        { className: "grid grid-cols-1 md:grid-cols-2 gap-5" },
        projects.map(function (proj, idx) {
          var siteUrl = (proj.url || "").trim();
          return e(
            ScrollReveal,
            { key: proj.id + activeFilter, delay: idx * 50 },
            e(
              "article",
              {
                className:
                  "h-full flex flex-col justify-between rounded-3xl border p-6 shadow-sm transition-all hover:border-blue-500/50 " +
                  cardCls
              },
              e(
                "div",
                null,
                e(
                  "div",
                  { className: "flex items-center justify-between gap-2 text-xs font-semibold" },
                  e("span", { className: "text-blue-600 dark:text-blue-400" }, proj.category),
                  e("span", { className: subTextCls }, proj.year)
                ),
                e("h3", { className: "mt-2 text-lg font-bold" }, proj.title),
                e("p", { className: "mt-2 text-sm leading-relaxed " + subTextCls }, proj.summary),
                e(
                  "div",
                  { className: "mt-4 flex flex-wrap gap-1.5" },
                  proj.tech.map(function (t) {
                    return e(
                      "span",
                      {
                        key: t,
                        className:
                          "px-2.5 py-1 rounded-lg text-xs font-medium " +
                          (isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700")
                      },
                      t
                    );
                  })
                )
              ),
              e(
                "div",
                {
                  className:
                    "mt-5 pt-4 border-t flex items-center gap-3 " +
                    (siteUrl ? "justify-between " : "justify-end ") +
                    (isDark ? "border-slate-800" : "border-slate-100")
                },
                siteUrl
                  ? e(
                      "a",
                      {
                        href: siteUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className:
                          "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors " +
                          (isDark
                            ? "bg-slate-800 text-slate-200 hover:bg-blue-600 hover:text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-blue-600 hover:text-white")
                      },
                      "Kunjungi Situs",
                      e(IconSvg, { name: "externalLink", className: "w-3.5 h-3.5" })
                    )
                  : null,
                e(
                  "button",
                  {
                    type: "button",
                    onClick: function () { setSelectedProject(proj); },
                    className:
                      "inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  },
                  "Detail Implementasi",
                  e(IconSvg, { name: "arrowRight", className: "w-3.5 h-3.5" })
                )
              )
            )
          );
        })
      )
    );
  }

  window.CV_SECTIONS = window.CV_SECTIONS || {};
  window.CV_SECTIONS.ProjectsSection = ProjectsSection;
};
