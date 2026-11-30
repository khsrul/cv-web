// ============================================================================
// HALAMAN TAB: CONTACT (EMAIL, GITHUB, & WHATSAPP)
// ============================================================================

window.initCVContactSection = function () {
  var React = window.React;
  var Recoil = window.Recoil;
  var e = React.createElement;
  var PROFILE = window.CV_DATA.PROFILE_DATA;
  var STATE = window.CV_STATE;
  var ScrollReveal = window.CV_COMMON.ScrollReveal;
  var copyToClipboardSafe = window.CV_UTILS.copyToClipboardSafe;
  var IconSvg = window.CV_UTILS.IconSvg;

  function ContactSection() {
    var isDark = Recoil.useRecoilValue(STATE.themeState) === "dark";
    var copiedEmailHook = React.useState(false);
    var copiedEmail = copiedEmailHook[0];
    var setCopiedEmail = copiedEmailHook[1];

    var cardCls = isDark
      ? "bg-slate-900/90 border-slate-800 text-slate-100"
      : "bg-white border-slate-200/90 text-slate-900";
    var subTextCls = isDark ? "text-slate-400" : "text-slate-600";
    var tileCls = isDark
      ? "bg-slate-800/60 border-slate-700/80 hover:border-blue-500/50"
      : "bg-slate-50 border-slate-200/80 hover:border-blue-500/50";

    var emailAddr = PROFILE.email || "me@acul.my.id";
    var githubUrl = PROFILE.github || "https://github.com/khsrul";
    var githubHandle = PROFILE.githubHandle || "@khsrul";
    var waDisplay = PROFILE.whatsappDisplay || "08989970449";
    var waNumber = PROFILE.whatsappNumber || "628989970449";

    function handleCopyEmail() {
      copyToClipboardSafe(emailAddr, function () {
        setCopiedEmail(true);
        setTimeout(function () { setCopiedEmail(false); }, 2000);
      });
    }

    return e(
      "div",
      { className: "space-y-6" },
      e(
        ScrollReveal,
        { delay: 0 },
        e(
          "section",
          { className: "rounded-3xl border p-6 sm:p-10 shadow-sm " + cardCls },
          e(
            "span",
            {
              className:
                "inline-block text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2"
            },
            "KONTAK & TAUTAN"
          ),
          e(
            "h2",
            { className: "text-2xl sm:text-3xl font-extrabold tracking-tight mb-3" },
            "Mari Berkolaborasi"
          ),
          e(
            "p",
            { className: "text-sm sm:text-base leading-relaxed max-w-2xl mb-8 " + subTextCls },
            "Terbuka untuk diskusi, kolaborasi, dan peluang kerja di bidang pengembangan sistem informasi, aplikasi web, sistem informasi kesehatan, serta solusi teknologi informasi. Jangan ragu untuk menghubungi saya melalui kontak berikut."
          ),
          e(
            "div",
            { className: "grid grid-cols-1 sm:grid-cols-3 gap-4" },
            // Card 1: Email
            e(
              "div",
              {
                className:
                  "p-4 sm:p-5 rounded-2xl border flex items-center justify-between gap-3 transition-colors " +
                  tileCls
              },
              e(
                "div",
                { className: "min-w-0" },
                e("p", { className: "text-xs font-medium mb-1 " + subTextCls }, "Email"),
                e(
                  "a",
                  {
                    href: "mailto:" + emailAddr,
                    className: "text-sm sm:text-base font-bold truncate block hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  },
                  emailAddr
                )
              ),
              e(
                "button",
                {
                  type: "button",
                  onClick: handleCopyEmail,
                  "aria-label": "Salin Email",
                  title: copiedEmail ? "Tersalin" : "Salin Email",
                  className:
                    "no-print w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors " +
                    (isDark
                      ? "bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white hover:border-slate-500"
                      : "bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300")
                },
                e(IconSvg, {
                  name: copiedEmail ? "check" : "copy",
                  className: "w-4 h-4 " + (copiedEmail ? "text-emerald-500" : "")
                })
              )
            ),
            // Card 2: GitHub
            e(
              "a",
              {
                href: githubUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className:
                  "group p-4 sm:p-5 rounded-2xl border flex items-center justify-between gap-3 transition-colors " +
                  tileCls
              },
              e(
                "div",
                { className: "min-w-0" },
                e("p", { className: "text-xs font-medium mb-1 " + subTextCls }, "GitHub"),
                e(
                  "p",
                  { className: "text-sm sm:text-base font-bold truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" },
                  githubHandle
                )
              ),
              e(IconSvg, {
                name: "externalLink",
                className: "w-4 h-4 shrink-0 transition-colors " + (isDark ? "text-slate-400 group-hover:text-slate-200" : "text-slate-400 group-hover:text-slate-700")
              })
            ),
            // Card 3: WhatsApp
            e(
              "a",
              {
                href: "https://wa.me/" + waNumber,
                target: "_blank",
                rel: "noopener noreferrer",
                className:
                  "group p-4 sm:p-5 rounded-2xl border flex items-center justify-between gap-3 transition-colors " +
                  tileCls
              },
              e(
                "div",
                { className: "min-w-0" },
                e("p", { className: "text-xs font-medium mb-1 " + subTextCls }, "WhatsApp"),
                e(
                  "p",
                  { className: "text-sm sm:text-base font-bold truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" },
                  waDisplay
                )
              ),
              e(IconSvg, {
                name: "externalLink",
                className: "w-4 h-4 shrink-0 transition-colors " + (isDark ? "text-slate-400 group-hover:text-slate-200" : "text-slate-400 group-hover:text-slate-700")
              })
            )
          )
        )
      )
    );
  }

  window.CV_SECTIONS = window.CV_SECTIONS || {};
  window.CV_SECTIONS.ContactSection = ContactSection;
};
