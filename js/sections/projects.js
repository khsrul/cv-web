// ============================================================================
// HALAMAN TAB: PROJECTS (FILTER, SCREENSHOT PROYEK, KUNJUNGI SITUS, & MODAL)
// ============================================================================

window.initCVProjectsSection = function () {
  var React = window.React;
  var Recoil = window.Recoil;
  var e = React.createElement;
  var DATA = window.CV_DATA;
  var STATE = window.CV_STATE;
  var ScrollReveal = window.CV_COMMON.ScrollReveal;
  var IconSvg = window.CV_UTILS.IconSvg;

  function normalizeScreenshots(proj) {
    var list = [];
    if (Array.isArray(proj.screenshots)) {
      proj.screenshots.forEach(function (item, i) {
        if (!item) return;
        if (typeof item === "string" && item.trim()) {
          list.push({ src: item.trim(), caption: proj.title + " — Screenshot " + (i + 1) });
        } else if (typeof item === "object" && item.src && String(item.src).trim()) {
          list.push({
            src: String(item.src).trim(),
            caption: (item.caption && String(item.caption).trim()) || (proj.title + " — Screenshot " + (i + 1))
          });
        }
      });
    } else if (proj.image && String(proj.image).trim()) {
      list.push({ src: String(proj.image).trim(), caption: proj.title });
    }
    return list;
  }

  function ProjectsSection() {
    var isDark = Recoil.useRecoilValue(STATE.themeState) === "dark";
    var filterHook = Recoil.useRecoilState(STATE.projectFilterState);
    var activeFilter = filterHook[0];
    var setActiveFilter = filterHook[1];
    var projects = Recoil.useRecoilValue(STATE.filteredProjectsSelector);
    var setSelectedProject = Recoil.useRecoilState(STATE.selectedProjectModalState)[1];

    var dynamicCats = ["All"];
    (DATA.PROJECTS_DATA || []).forEach(function (p) {
      if (p.category && dynamicCats.indexOf(p.category) === -1) {
        dynamicCats.push(p.category);
      }
    });

    var filters = dynamicCats.length > 1
      ? dynamicCats
      : ["All", "Desktop Application", "Web Development", "Personal Project"];

    var cardCls = isDark
      ? "bg-slate-900/90 border-slate-800 text-slate-100"
      : "bg-white border-slate-200/90 text-slate-900";
    var subTextCls = isDark ? "text-slate-400" : "text-slate-600";

    function openProjectAtShot(proj, shotIdx) {
      var shots = normalizeScreenshots(proj);
      setSelectedProject(
        Object.assign({}, proj, {
          _normalizedScreenshots: shots,
          _initialShotIndex: typeof shotIdx === "number" ? shotIdx : 0
        })
      );
    }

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
              e("h2", { className: "text-2xl font-extrabold tracking-tight" }, "Proyek dan Pengalaman Implementasi"),
              e(
                "p",
                { className: "mt-1 text-sm " + subTextCls },
                "Pengalaman dalam membangun, mengembangkan, dan mengoptimalkan aplikasi sistem informasi untuk kebutuhan operasional rumah sakit dan layanan digital."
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
          var repoUrl = (proj.repoUrl || proj.repo || "").trim();
          var shots = normalizeScreenshots(proj);
          var hasShots = shots.length > 0;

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
                hasShots
                  ? e(
                      "div",
                      { className: "mb-4 space-y-2" },
                      e(
                        "button",
                        {
                          type: "button",
                          onClick: function () { openProjectAtShot(proj, 0); },
                          className:
                            "group relative w-full h-44 rounded-2xl overflow-hidden border text-left block " +
                            (isDark ? "bg-slate-800/80 border-slate-700/80" : "bg-slate-100 border-slate-200/80")
                        },
                        e("img", {
                          src: shots[0].src,
                          alt: shots[0].caption,
                          loading: "lazy",
                          className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        }),
                        shots.length > 1
                          ? e(
                              "span",
                              {
                                className:
                                  "absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-lg text-[11px] font-bold backdrop-blur-md " +
                                  (isDark
                                    ? "bg-slate-950/80 text-slate-100 border border-slate-700/80"
                                    : "bg-white/90 text-slate-800 border border-slate-200")
                              },
                              shots.length + " Foto"
                            )
                          : null
                      ),
                      shots.length > 1
                        ? e(
                            "div",
                            { className: "flex items-center gap-2 overflow-x-auto pb-0.5" },
                            shots.map(function (shot, sIdx) {
                              return e(
                                "button",
                                {
                                  key: shot.src + "-" + sIdx,
                                  type: "button",
                                  onClick: function () { openProjectAtShot(proj, sIdx); },
                                  title: shot.caption,
                                  className:
                                    "w-14 h-10 rounded-lg overflow-hidden border shrink-0 transition-all hover:ring-2 hover:ring-blue-500 " +
                                    (isDark ? "bg-slate-800 border-slate-700" : "bg-slate-100 border-slate-200")
                                },
                                e("img", {
                                  src: shot.src,
                                  alt: shot.caption,
                                  loading: "lazy",
                                  className: "w-full h-full object-cover"
                                })
                              );
                            })
                          )
                        : null
                    )
                  : null,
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
                    "mt-5 pt-4 border-t flex items-center justify-between gap-3 flex-wrap " +
                    (isDark ? "border-slate-800" : "border-slate-100")
                },
                e(
                  "div",
                  { className: "flex items-center gap-2 flex-wrap" },
                  repoUrl
                    ? e(
                        "a",
                        {
                          href: repoUrl,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className:
                            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors " +
                            (isDark
                              ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200")
                        },
                        e(IconSvg, { name: "github", className: "w-3.5 h-3.5" }),
                        "Repo GitHub"
                      )
                    : null,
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
                        "Demo",
                        e(IconSvg, { name: "externalLink", className: "w-3.5 h-3.5" })
                      )
                    : null
                ),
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