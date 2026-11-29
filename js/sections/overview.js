// ============================================================================
// HALAMAN TAB: OVERVIEW (HERO & HIGHLIGHT BENTO)
// ============================================================================

window.initCVOverviewSection = function () {
  var React = window.React;
  var Recoil = window.Recoil;
  var e = React.createElement;
  var PROFILE = window.CV_DATA.PROFILE_DATA;
  var STATE = window.CV_STATE;
  var ScrollReveal = window.CV_COMMON.ScrollReveal;
  var IconSvg = window.CV_UTILS.IconSvg;

  function OverviewSection() {
    var isDark = Recoil.useRecoilValue(STATE.themeState) === "dark";
    var setActiveTab = Recoil.useRecoilState(STATE.activeTabState)[1];

    var cardCls = isDark
      ? "bg-slate-900/90 border-slate-800 text-slate-100"
      : "bg-white border-slate-200/90 text-slate-900";
    var subTextCls = isDark ? "text-slate-400" : "text-slate-600";

    function goTo(tabId) {
      setActiveTab(tabId);
      try {
        window.history.replaceState(null, "", "#" + tabId);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (err) {}
    }

    return e(
      "div",
      { className: "space-y-6" },
      e(
        ScrollReveal,
        { delay: 0 },
        e(
          "section",
          {
            className:
              "rounded-3xl border p-6 sm:p-9 shadow-sm transition-colors duration-300 " +
              cardCls
          },
          e(
            "div",
            { className: "flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8" },
            e(
              "div",
              {
                className:
                  "w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden shrink-0 border-2 flex items-center justify-center shadow-inner " +
                  (isDark
                    ? "bg-slate-800 border-slate-700 text-blue-400"
                    : "bg-gradient-to-br from-blue-50 to-slate-100 border-slate-200 text-blue-600")
              },
              PROFILE.photoUrl
                ? e("img", {
                    src: PROFILE.photoUrl,
                    alt: PROFILE.heroName,
                    className: "w-full h-full object-cover"
                  })
                : e(
                    "span",
                    { className: "text-3xl sm:text-4xl font-extrabold tracking-tight" },
                    "K"
                  )
            ),
            e(
              "div",
              { className: "flex-1 space-y-3" },
              e(
                "div",
                { className: "flex flex-wrap items-center gap-2.5" },
                e(
                  "span",
                  {
                    className:
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold " +
                      (isDark
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200")
                  },
                  e("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" }),
                  PROFILE.availability
                ),
                e(
                  "span",
                  {
                    className:
                      "inline-flex items-center gap-1.5 text-xs font-medium " + subTextCls
                  },
                  e(IconSvg, { name: "pin", className: "w-3.5 h-3.5 text-blue-500" }),
                  PROFILE.location
                )
              ),
              e(
                "h1",
                { className: "text-2xl sm:text-4xl font-extrabold tracking-tight" },
                PROFILE.heroName
              ),
              e(
                "p",
                { className: "text-base sm:text-lg font-semibold text-blue-600 dark:text-blue-400" },
                PROFILE.role
              ),
              e(
                "p",
                { className: "text-sm sm:text-base leading-relaxed " + subTextCls },
                PROFILE.summary
              ),
              e(
                "div",
                { className: "pt-2 flex flex-wrap items-center gap-3" },
                e(
                  "button",
                  {
                    type: "button",
                    onClick: function () { goTo("projects"); },
                    className:
                      "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
                  },
                  "Lihat Proyek",
                  e(IconSvg, { name: "arrowRight", className: "w-4 h-4" })
                ),
                e(
                  "button",
                  {
                    type: "button",
                    onClick: function () { goTo("contact"); },
                    className:
                      "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-colors " +
                      (isDark
                        ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                        : "border-slate-200 text-slate-700 hover:bg-slate-100")
                  },
                  "Hubungi Saya"
                )
              )
            )
          )
        )
      ),
      e(
        "div",
        { className: "grid grid-cols-1 md:grid-cols-3 gap-5" },
        [
          {
            label: "Spesialisasi Utama",
            value: "SIMRS Khanza & SATUSEHAT",
            desc: "Kustomisasi Java Swing, MariaDB, FHIR R4 API, dan PACS Orthanc DICOM."
          },
          {
            label: "Pengembangan Web",
            value: "React JS & Recoil State",
            desc: "Membangun antarmuka modern yang ringan, interaktif, dan responsif."
          },
          {
            label: "Studio & Infrastruktur",
            value: "Setingkat IT & Design",
            desc: "Layanan teknis perangkat keras PC serta ilustrasi vektor WPAP & poster."
          }
        ].map(function (item, idx) {
          return e(
            ScrollReveal,
            { key: item.label, delay: (idx + 1) * 45 },
            e(
              "div",
              {
                className:
                  "h-full rounded-2xl border p-6 shadow-sm transition-colors duration-300 " +
                  cardCls
              },
              e(
                "p",
                { className: "text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400" },
                item.label
              ),
              e("h2", { className: "mt-2 text-lg font-bold" }, item.value),
              e("p", { className: "mt-2 text-sm leading-relaxed " + subTextCls }, item.desc)
            )
          );
        })
      )
    );
  }

  window.CV_SECTIONS = window.CV_SECTIONS || {};
  window.CV_SECTIONS.OverviewSection = OverviewSection;
};
