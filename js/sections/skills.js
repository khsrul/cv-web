// ============================================================================
// HALAMAN TAB: SKILLS (FILTER KATEGORI & GRAFIK PERSENTASE OTOMATIS)
// ============================================================================

window.initCVSkillsSection = function () {
  var React = window.React;
  var Recoil = window.Recoil;
  var e = React.createElement;
  var STATE = window.CV_STATE;
  var ScrollReveal = window.CV_COMMON.ScrollReveal;

  function SkillsSection() {
    var isDark = Recoil.useRecoilValue(STATE.themeState) === "dark";
    var filterHook = Recoil.useRecoilState(STATE.skillCategoryFilterState);
    var activeFilter = filterHook[0];
    var setActiveFilter = filterHook[1];
    var skills = Recoil.useRecoilValue(STATE.filteredSkillsSelector);

    var categories = [
        "All",
        "Software Development",
        "Frontend Development",
        "Database Management",
        "IT Infrastructure",
        "Graphic Design",
        "Creative Media"
    ];
    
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
              e("h2", { className: "text-2xl font-extrabold tracking-tight" }, "Kompetensi & Keahlian"),
              e(
                "p",
                { className: "mt-1 text-sm " + subTextCls },
                "Kompetensi teknis dalam pengembangan sistem informasi, kustomisasi SIMRS, pengembangan aplikasi web, serta pengelolaan infrastruktur teknologi informasi."
              )
            ),
            e(
              "div",
              { className: "flex flex-wrap gap-2" },
              categories.map(function (cat) {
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
        skills.map(function (skill, idx) {
          var clampedLevel = Math.max(0, Math.min(100, Number(skill.level) || 0));
          return e(
            ScrollReveal,
            { key: skill.name + activeFilter, delay: idx * 45 },
            e(
              "div",
              { className: "h-full rounded-2xl border p-6 shadow-sm " + cardCls },
              e(
                "div",
                { className: "flex items-center justify-between gap-2" },
                e("h3", { className: "font-bold text-base" }, skill.name),
                e(
                  "span",
                  { className: "text-xs font-extrabold text-blue-600 dark:text-blue-400" },
                  clampedLevel + "%"
                )
              ),
              e(
                "div",
                {
                  className:
                    "mt-3 w-full h-2.5 rounded-full overflow-hidden " +
                    (isDark ? "bg-slate-800" : "bg-slate-100")
                },
                e("div", {
                  className: "h-full rounded-full bg-blue-600 transition-all duration-700",
                  style: { width: clampedLevel + "%" }
                })
              ),
              e("p", { className: "mt-3 text-xs leading-relaxed " + subTextCls }, skill.detail)
            )
          );
        })
      )
    );
  }

  window.CV_SECTIONS = window.CV_SECTIONS || {};
  window.CV_SECTIONS.SkillsSection = SkillsSection;
};
