(function () {
  var React = window.React;
  var Recoil = window.Recoil;
  var CVData = window.CVData;
  var CVState = window.CVState;
  var CVUtils = window.CVUtils;
  var SectionHeading = window.CVCommon.SectionHeading;
  var Icon = window.CVCommon.Icon;
  var e = React.createElement;

  function ContactSection() {
    var p = CVData.profile;
    var toastPair = Recoil.useRecoilState(CVState.toastMessageState);
    var setToast = toastPair[1];

    function handleCopyEmail() {
      CVUtils.copyText(p.email).then(function () {
        setToast("Alamat email disalin: " + p.email);
      });
    }

    return e(
      "section",
      {
        id: "contact",
        className:
          "scroll-mt-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-sm"
      },
      e(SectionHeading, {
        eyebrow: "Kontak & Tautan",
        title: "Mari Terhubung"
      }),
      e(
        "p",
        { className: "text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-6" },
        "Tertarik berdiskusi seputar pengembangan SIMRS Khanza, integrasi SATUSEHAT, pembuatan aplikasi web/desktop, atau layanan IT & desain Setingkat? Silakan hubungi melalui saluran berikut."
      ),
      e(
        "div",
        { className: "grid grid-cols-1 sm:grid-cols-3 gap-4" },
        e(
          "div",
          {
            className:
              "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-3"
          },
          e(
            "div",
            { className: "min-w-0" },
            e("p", { className: "text-xs text-slate-500 dark:text-slate-400" }, "Email"),
            e(
              "a",
              {
                href: "mailto:" + p.email,
                className: "text-sm font-bold text-slate-900 dark:text-white truncate block hover:text-blue-600"
              },
              p.email
            )
          ),
          e(
            "button",
            {
              type: "button",
              onClick: handleCopyEmail,
              "aria-label": "Salin Email",
              className:
                "no-print p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 transition shrink-0"
            },
            e(Icon, { name: "copy", className: "w-4 h-4" })
          )
        ),
        e(
          "a",
          {
            href: p.github,
            target: "_blank",
            rel: "noopener noreferrer",
            className:
              "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 hover:border-blue-500/50 transition flex items-center justify-between gap-3"
          },
          e(
            "div",
            null,
            e("p", { className: "text-xs text-slate-500 dark:text-slate-400" }, "GitHub"),
            e("p", { className: "text-sm font-bold text-slate-900 dark:text-white" }, p.githubHandle)
          ),
          e(Icon, { name: "external", className: "w-4 h-4 text-slate-400" })
        ),
        e(
          "a",
          {
            href: p.website,
            target: "_blank",
            rel: "noopener noreferrer",
            className:
              "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 hover:border-blue-500/50 transition flex items-center justify-between gap-3"
          },
          e(
            "div",
            null,
            e("p", { className: "text-xs text-slate-500 dark:text-slate-400" }, "Website"),
            e("p", { className: "text-sm font-bold text-slate-900 dark:text-white" }, "acul.my.id")
          ),
          e(Icon, { name: "external", className: "w-4 h-4 text-slate-400" })
        )
      )
    );
  }

  window.CVContactSection = ContactSection;
})();
