// ============================================================================
// HALAMAN TAB: EXPERIENCE
// ============================================================================

window.initCVExperienceSection = function () {
  var React = window.React;
  var Recoil = window.Recoil;
  var e = React.createElement;
  var EXPERIENCE_DATA = window.CV_DATA.EXPERIENCE_DATA;
  var STATE = window.CV_STATE;
  var ScrollReveal = window.CV_COMMON.ScrollReveal;
  var IconSvg = window.CV_UTILS.IconSvg;

  function ExperienceSection() {
    var isDark = Recoil.useRecoilValue(STATE.themeState) === "dark";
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
          e("h2", { className: "text-2xl font-extrabold tracking-tight" }, "Pengalaman Profesional"),
          e(
            "p",
            { className: "mt-1 text-sm " + subTextCls },
            "Pengalaman dalam pengembangan sistem informasi, pengelolaan infrastruktur IT, serta pengembangan usaha dan karya kreatif digital."
          )
        )
      ),
      EXPERIENCE_DATA.map(function (exp, idx) {
        var siteUrl = (exp.url || "").trim();

        return e(
          ScrollReveal,
          { key: exp.organization + idx, delay: (idx + 1) * 60 },
          e(
            "article",
            { className: "rounded-3xl border p-6 sm:p-8 shadow-sm " + cardCls },
            e(
              "div",
              { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b " + (isDark ? "border-slate-800" : "border-slate-100") },
              e(
                "div",
                null,
                e("h3", { className: "text-xl font-bold" }, exp.title),
                e(
                  "p",
                  { className: "text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5" },
                  exp.organization + " • " + exp.location
                )
              ),
              e(
                "div",
                { className: "flex items-center gap-2" },
                e(
                  "span",
                  {
                    className:
                      "px-3 py-1 rounded-full text-xs font-semibold " +
                      (isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700")
                  },
                  exp.period
                ),
                e(
                  "span",
                  {
                    className:
                      "px-3 py-1 rounded-full text-xs font-semibold " +
                      (isDark ? "bg-blue-500/10 text-blue-400" : "bg-blue-50 text-blue-700")
                  },
                  exp.type
                )
              )
            ),
            e(
              "ul",
              { className: "mt-4 space-y-2.5 text-sm leading-relaxed " + subTextCls },
              exp.highlights.map(function (point, pIdx) {
                return e(
                  "li",
                  { key: pIdx, className: "flex items-start gap-2.5" },
                  e("span", { className: "w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" }),
                  e("span", null, point)
                );
              })
            ),
            siteUrl
              ? e(
                  "div",
                  {
                    className:
                      "mt-5 pt-4 border-t flex items-center justify-end " +
                      (isDark ? "border-slate-800" : "border-slate-100")
                  },
                  e(
                    "a",
                    {
                      href: siteUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className:
                        "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors " +
                        (isDark
                          ? "bg-slate-800 text-slate-200 hover:bg-blue-600 hover:text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-blue-600 hover:text-white")
                    },
                    "Kunjungi Situs",
                    e(IconSvg, { name: "externalLink", className: "w-3.5 h-3.5" })
                  )
                )
              : null
          )
        );
      })
    );
  }

  window.CV_SECTIONS = window.CV_SECTIONS || {};
  window.CV_SECTIONS.ExperienceSection = ExperienceSection;
};