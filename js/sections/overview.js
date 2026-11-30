(function () {
  var React = window.React;
  var CVData = window.CVData;
  var CVUtils = window.CVUtils;
  var Icon = window.CVCommon.Icon;
  var e = React.createElement;

  function OverviewSection() {
    var p = CVData.profile;

    return e(
      "section",
      {
        id: "overview",
        className:
          "scroll-mt-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-sm"
      },
      e(
        "div",
        { className: "flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-100 dark:border-slate-800" },
        e(
          "div",
          { className: "space-y-3 max-w-2xl" },
          e(
            "div",
            { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold" },
            e("span", { className: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse" }),
            p.availability
          ),
          e(
            "h1",
            { className: "text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight" },
            p.name
          ),
          e(
            "p",
            { className: "text-base sm:text-lg font-semibold text-blue-600 dark:text-blue-400" },
            p.role
          ),
          e(
            "p",
            { className: "text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed" },
            p.tagline
          ),
          e(
            "div",
            { className: "flex flex-wrap items-center gap-4 pt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400" },
            e(
              "span",
              { className: "inline-flex items-center gap-1.5" },
              e(Icon, { name: "map-pin", className: "w-4 h-4 text-slate-400" }),
              p.location
            ),
            e(
              "a",
              {
                href: p.github,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition"
              },
              e(Icon, { name: "code", className: "w-4 h-4 text-slate-400" }),
              "github.com/khsrul"
            )
          )
        ),
        e(
          "div",
          { className: "no-print flex flex-row md:flex-col gap-3 shrink-0" },
          e(
            "button",
            {
              type: "button",
              onClick: CVUtils.triggerPrintCV,
              className:
                "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 shadow-sm shadow-emerald-600/20 transition"
            },
            e(Icon, { name: "printer", className: "w-4 h-4" }),
            "Cetak / Simpan PDF"
          ),
          e(
            "button",
            {
              type: "button",
              onClick: function () { CVUtils.scrollToSection("contact"); },
              className:
                "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            },
            e(Icon, { name: "mail", className: "w-4 h-4" }),
            "Hubungi Saya"
          )
        )
      ),
      e(
        "div",
        { className: "py-6 border-b border-slate-100 dark:border-slate-800" },
        e(
          "h2",
          { className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-2" },
          "Ringkasan Profesional"
        ),
        e(
          "p",
          { className: "text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed" },
          p.summary
        )
      ),
      e(
        "div",
        { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6" },
        CVData.highlights.map(function (item) {
          return e(
            "div",
            {
              key: item.label,
              className: "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800"
            },
            e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mb-1" }, item.label),
            e("p", { className: "text-sm font-bold text-slate-900 dark:text-white" }, item.value)
          );
        })
      )
    );
  }

  window.CVOverviewSection = OverviewSection;
})();
