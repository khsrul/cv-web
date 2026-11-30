(function () {
  var React = window.React;
  var CVData = window.CVData;
  var SectionHeading = window.CVCommon.SectionHeading;
  var Icon = window.CVCommon.Icon;
  var e = React.createElement;

  function SkillsSection() {
    return e(
      "section",
      {
        id: "skills",
        className:
          "scroll-mt-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-sm"
      },
      e(SectionHeading, {
        eyebrow: "Kompetensi Teknis",
        title: "Keahlian & Teknologi"
      }),
      e(
        "div",
        { className: "grid grid-cols-1 md:grid-cols-3 gap-6" },
        CVData.skillCategories.map(function (cat) {
          return e(
            "div",
            {
              key: cat.title,
              className:
                "p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex flex-col"
            },
            e(
              "div",
              { className: "flex items-center gap-3 mb-4" },
              e(
                "div",
                {
                  className:
                    "w-9 h-9 rounded-xl bg-blue-600/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center"
                },
                e(Icon, { name: cat.icon, className: "w-5 h-5" })
              ),
              e(
                "h3",
                { className: "text-base font-bold text-slate-900 dark:text-white" },
                cat.title
              )
            ),
            e(
              "div",
              { className: "space-y-2.5" },
              cat.skills.map(function (sk) {
                return e(
                  "div",
                  {
                    key: sk.name,
                    className:
                      "flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800"
                  },
                  e(
                    "span",
                    { className: "text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200" },
                    sk.name
                  ),
                  e(
                    "span",
                    {
                      className:
                        "text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 shrink-0"
                    },
                    sk.level
                  )
                );
              })
            )
          );
        })
      )
    );
  }

  window.CVSkillsSection = SkillsSection;
})();
