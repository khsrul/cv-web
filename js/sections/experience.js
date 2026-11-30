(function () {
  var React = window.React;
  var CVData = window.CVData;
  var SectionHeading = window.CVCommon.SectionHeading;
  var e = React.createElement;

  function ExperienceSection() {
    return e(
      "section",
      {
        id: "experience",
        className:
          "scroll-mt-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-sm"
      },
      e(SectionHeading, {
        eyebrow: "Karir & Pendidikan",
        title: "Pengalaman Kerja"
      }),
      e(
        "div",
        { className: "space-y-8" },
        CVData.experiences.map(function (exp) {
          return e(
            "article",
            {
              key: exp.id,
              className:
                "relative pl-6 border-l-2 border-blue-600/30 dark:border-blue-500/30 space-y-3"
            },
            e("span", {
              className:
                "absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-white dark:ring-slate-900"
            }),
            e(
              "div",
              { className: "flex flex-wrap items-center justify-between gap-2" },
              e(
                "div",
                null,
                e(
                  "h3",
                  { className: "text-lg font-bold text-slate-900 dark:text-white" },
                  exp.role
                ),
                e(
                  "p",
                  { className: "text-sm font-semibold text-blue-600 dark:text-blue-400" },
                  exp.organization + " • " + exp.location
                )
              ),
              e(
                "span",
                {
                  className:
                    "px-3 py-1 text-xs font-semibold rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                },
                exp.period
              )
            ),
            e(
              "p",
              { className: "text-sm text-slate-600 dark:text-slate-300 leading-relaxed" },
              exp.description
            ),
            e(
              "ul",
              { className: "space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5" },
              exp.achievements.map(function (ach, idx) {
                return e("li", { key: idx, className: "leading-relaxed" }, ach);
              })
            ),
            e(
              "div",
              { className: "flex flex-wrap gap-2 pt-1" },
              exp.tags.map(function (tag) {
                return e(
                  "span",
                  {
                    key: tag,
                    className:
                      "px-2.5 py-1 text-xs font-mono rounded-lg bg-blue-50/70 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300"
                  },
                  tag
                );
              })
            )
          );
        })
      ),
      e(
        "div",
        { className: "mt-10 pt-8 border-t border-slate-100 dark:border-slate-800" },
        e(
          "h3",
          { className: "text-sm font-bold uppercase tracking-wider text-slate-400 mb-4" },
          "Latar Belakang Pendidikan"
        ),
        CVData.education.map(function (edu, idx) {
          return e(
            "div",
            {
              key: idx,
              className:
                "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
            },
            e("p", { className: "text-base font-bold text-slate-900 dark:text-white" }, edu.degree),
            e("p", { className: "text-sm font-medium text-blue-600 dark:text-blue-400 mt-0.5" }, edu.institution),
            e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-1" }, edu.note)
          );
        })
      )
    );
  }

  window.CVExperienceSection = ExperienceSection;
})();
