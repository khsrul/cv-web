// ============================================================================
// HALAMAN TAB: CONTACT (EMAIL, WHATSAPP, & FORM PESAN CEPAT)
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

    var copiedWaHook = React.useState(false);
    var copiedWa = copiedWaHook[0];
    var setCopiedWa = copiedWaHook[1];

    var senderNameHook = React.useState("");
    var senderName = senderNameHook[0];
    var setSenderName = senderNameHook[1];

    var messageHook = React.useState("");
    var messageText = messageHook[0];
    var setMessageText = messageHook[1];

    var cardCls = isDark
      ? "bg-slate-900/90 border-slate-800 text-slate-100"
      : "bg-white border-slate-200/90 text-slate-900";
    var subTextCls = isDark ? "text-slate-400" : "text-slate-600";
    var inputCls = isDark
      ? "bg-slate-800/80 border-slate-700 text-slate-100 placeholder-slate-500 focus:border-blue-500"
      : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-600";

    function handleCopyEmail() {
      copyToClipboardSafe(PROFILE.email, function () {
        setCopiedEmail(true);
        setTimeout(function () { setCopiedEmail(false); }, 2000);
      });
    }

    function handleCopyWa() {
      copyToClipboardSafe(PROFILE.whatsappDisplay, function () {
        setCopiedWa(true);
        setTimeout(function () { setCopiedWa(false); }, 2000);
      });
    }

    function handleSendWhatsApp(ev) {
      ev.preventDefault();
      var text =
        "Halo Khasrul, saya " +
        (senderName.trim() || "Pengunjung CV Web") +
        ". " +
        (messageText.trim() || "Saya ingin berdiskusi terkait kolaborasi IT / desain.");
      var url = "https://wa.me/" + PROFILE.whatsappNumber + "?text=" + encodeURIComponent(text);
      try {
        window.open(url, "_blank", "noopener,noreferrer");
      } catch (err) {}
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
          e("h2", { className: "text-2xl font-extrabold tracking-tight" }, "Kontak & Kolaborasi"),
          e(
            "p",
            { className: "mt-1 text-sm " + subTextCls },
            "Hubungi langsung melalui email resmi atau WhatsApp untuk diskusi pengembangan sistem maupun proyek kreatif."
          )
        )
      ),
      e(
        "div",
        { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
        e(
          ScrollReveal,
          { delay: 80 },
          e(
            "div",
            { className: "h-full rounded-3xl border p-6 sm:p-8 shadow-sm space-y-5 " + cardCls },
            e("h3", { className: "text-lg font-bold" }, "Saluran Resmi"),
            e(
              "div",
              {
                className:
                  "p-4 rounded-2xl border flex items-center justify-between gap-3 " +
                  (isDark ? "bg-slate-800/60 border-slate-700" : "bg-slate-50 border-slate-200/80")
              },
              e(
                "div",
                { className: "flex items-center gap-3 min-w-0" },
                e(
                  "div",
                  { className: "w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0" },
                  e(IconSvg, { name: "mail", className: "w-5 h-5" })
                ),
                e(
                  "div",
                  { className: "min-w-0" },
                  e("p", { className: "text-xs font-medium " + subTextCls }, "Email Resmi"),
                  e(
                    "a",
                    {
                      href: "mailto:" + PROFILE.email,
                      className: "text-sm font-bold hover:text-blue-600 truncate block"
                    },
                    PROFILE.email
                  )
                )
              ),
              e(
                "button",
                {
                  type: "button",
                  onClick: handleCopyEmail,
                  className:
                    "px-3 py-1.5 rounded-xl text-xs font-semibold border shrink-0 inline-flex items-center gap-1.5 transition-colors " +
                    (isDark
                      ? "border-slate-600 hover:bg-slate-700 text-slate-200"
                      : "border-slate-200 bg-white hover:bg-slate-100 text-slate-700")
                },
                e(IconSvg, { name: copiedEmail ? "check" : "copy", className: "w-3.5 h-3.5 text-blue-600" }),
                copiedEmail ? "Tersalin" : "Salin"
              )
            ),
            e(
              "div",
              {
                className:
                  "p-4 rounded-2xl border flex items-center justify-between gap-3 " +
                  (isDark ? "bg-slate-800/60 border-slate-700" : "bg-slate-50 border-slate-200/80")
              },
              e(
                "div",
                { className: "flex items-center gap-3 min-w-0" },
                e(
                  "div",
                  { className: "w-10 h-10 rounded-xl bg-emerald-600/10 text-emerald-600 flex items-center justify-center shrink-0" },
                  e(IconSvg, { name: "phone", className: "w-5 h-5" })
                ),
                e(
                  "div",
                  { className: "min-w-0" },
                  e("p", { className: "text-xs font-medium " + subTextCls }, "WhatsApp"),
                  e(
                    "a",
                    {
                      href: "https://wa.me/" + PROFILE.whatsappNumber,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "text-sm font-bold hover:text-emerald-600 truncate block"
                    },
                    PROFILE.whatsappDisplay
                  )
                )
              ),
              e(
                "button",
                {
                  type: "button",
                  onClick: handleCopyWa,
                  className:
                    "px-3 py-1.5 rounded-xl text-xs font-semibold border shrink-0 inline-flex items-center gap-1.5 transition-colors " +
                    (isDark
                      ? "border-slate-600 hover:bg-slate-700 text-slate-200"
                      : "border-slate-200 bg-white hover:bg-slate-100 text-slate-700")
                },
                e(IconSvg, { name: copiedWa ? "check" : "copy", className: "w-3.5 h-3.5 text-emerald-600" }),
                copiedWa ? "Tersalin" : "Salin"
              )
            ),
            e(
              "div",
              {
                className:
                  "p-4 rounded-2xl border flex items-center gap-3 " +
                  (isDark ? "bg-slate-800/60 border-slate-700" : "bg-slate-50 border-slate-200/80")
              },
              e(
                "div",
                { className: "w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0" },
                e(IconSvg, { name: "pin", className: "w-5 h-5" })
              ),
              e(
                "div",
                null,
                e("p", { className: "text-xs font-medium " + subTextCls }, "Domisili"),
                e("p", { className: "text-sm font-bold" }, PROFILE.location)
              )
            )
          )
        ),
        e(
          ScrollReveal,
          { delay: 140 },
          e(
            "form",
            {
              onSubmit: handleSendWhatsApp,
              className: "h-full rounded-3xl border p-6 sm:p-8 shadow-sm space-y-4 " + cardCls
            },
            e("h3", { className: "text-lg font-bold" }, "Kirim Pesan Cepat via WhatsApp"),
            e(
              "div",
              null,
              e("label", { className: "block text-xs font-semibold mb-1.5 " + subTextCls }, "Nama Anda"),
              e("input", {
                type: "text",
                value: senderName,
                onChange: function (ev) { setSenderName(ev.target.value); },
                placeholder: "Masukkan nama atau instansi",
                className: "w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors " + inputCls
              })
            ),
            e(
              "div",
              null,
              e("label", { className: "block text-xs font-semibold mb-1.5 " + subTextCls }, "Kebutuhan / Pesan"),
              e("textarea", {
                rows: 4,
                value: messageText,
                onChange: function (ev) { setMessageText(ev.target.value); },
                placeholder: "Tuliskan kebutuhan integrasi SIMRS, pengembangan web, atau desain...",
                className: "w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-colors " + inputCls
              })
            ),
            e(
              "button",
              {
                type: "submit",
                className:
                  "w-full py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors shadow-sm"
              },
              "Kirim ke WhatsApp (" + PROFILE.whatsappDisplay + ")"
            )
          )
        )
      )
    );
  }

  window.CV_SECTIONS = window.CV_SECTIONS || {};
  window.CV_SECTIONS.ContactSection = ContactSection;
};
