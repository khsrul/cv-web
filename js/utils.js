// ============================================================================
// UTILITAS (PATH ROUTER /experience, SAFE CLIPBOARD, & IKON SVG)
// ============================================================================

window.CV_UTILS = {
  getBasePath: function () {
    try {
      var pathname = window.location.pathname || "/";
      var knownSlugs = ["overview", "experience", "skills", "projects", "contact"];
      var parts = pathname.split("/").filter(Boolean);
      if (parts.length === 0) return "/";
      var last = parts[parts.length - 1].toLowerCase();
      if (knownSlugs.indexOf(last) !== -1) {
        parts.pop();
        return parts.length === 0 ? "/" : "/" + parts.join("/") + "/";
      }
      if (last === "index.html" || last === "404.html") {
        parts.pop();
        return parts.length === 0 ? "/" : "/" + parts.join("/") + "/";
      }
      return pathname.charAt(pathname.length - 1) === "/" ? pathname : pathname + "/";
    } catch (err) {
      return "/";
    }
  },

  tabToPath: function (tabId) {
    var base = window.CV_UTILS.getBasePath();
    if (!tabId || tabId === "overview") {
      return base;
    }
    return base + tabId;
  },

  resolveTabFromUrl: function () {
    var tabs = (window.CV_DATA && window.CV_DATA.NAV_TABS) || [];
    var validIds = tabs.map(function (t) { return t.id; });

    try {
      var redirected = sessionStorage.getItem("cv_redirect_path");
      if (redirected) {
        sessionStorage.removeItem("cv_redirect_path");
        var cleanRedir = redirected.split("?")[0].split("#")[0];
        var rParts = cleanRedir.split("/").filter(Boolean);
        var rLast = (rParts[rParts.length - 1] || "").toLowerCase();
        if (validIds.indexOf(rLast) !== -1) {
          try {
            window.history.replaceState(null, "", window.CV_UTILS.tabToPath(rLast));
          } catch (e1) {}
          return rLast;
        }
      }
    } catch (err) {}

    try {
      var pathname = (window.location.pathname || "/").split("?")[0];
      var parts = pathname.split("/").filter(Boolean);
      var last = (parts[parts.length - 1] || "").toLowerCase();
      if (validIds.indexOf(last) !== -1) {
        return last;
      }
    } catch (err2) {}

    try {
      var hash = (window.location.hash || "").replace("#", "").trim().toLowerCase();
      if (validIds.indexOf(hash) !== -1) {
        try {
          window.history.replaceState(null, "", window.CV_UTILS.tabToPath(hash));
        } catch (e2) {}
        return hash;
      }
    } catch (err3) {}

    return "overview";
  },

  navigateToTab: function (tabId, setActiveTab) {
    var targetId = tabId || "overview";
    if (typeof setActiveTab === "function") {
      setActiveTab(targetId);
    }
    try {
      var nextPath = window.CV_UTILS.tabToPath(targetId);
      if (window.location.pathname !== nextPath && window.location.protocol !== "file:") {
        window.history.pushState({ tab: targetId }, "", nextPath);
      }
    } catch (err) {}
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err2) {}
  },

  copyToClipboardSafe: function (text, onSuccess) {
    function fallbackCopy() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, 99999);
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok && onSuccess) onSuccess();
      } catch (err) {
        // Abaikan jika browser membatasi akses clipboard
      }
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        function () {
          if (onSuccess) onSuccess();
        },
        function () {
          fallbackCopy();
        }
      );
    } else {
      fallbackCopy();
    }
  },

  IconSvg: function (props) {
    var e = window.React.createElement;
    var name = props.name;
    var cls = props.className || "w-5 h-5";
    var paths = {
      overview: [
        e("rect", { key: "1", x: "3", y: "3", width: "7", height: "7", rx: "1.5" }),
        e("rect", { key: "2", x: "14", y: "3", width: "7", height: "7", rx: "1.5" }),
        e("rect", { key: "3", x: "14", y: "14", width: "7", height: "7", rx: "1.5" }),
        e("rect", { key: "4", x: "3", y: "14", width: "7", height: "7", rx: "1.5" })
      ],
      experience: [
        e("rect", { key: "1", x: "2", y: "7", width: "20", height: "14", rx: "2" }),
        e("path", { key: "2", d: "M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }),
        e("path", { key: "3", d: "M2 13h20" })
      ],
      skills: [
        e("polyline", { key: "1", points: "16 18 22 12 16 6" }),
        e("polyline", { key: "2", points: "8 6 2 12 8 18" })
      ],
      projects: [
        e("path", { key: "1", d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" })
      ],
      contact: [
        e("path", { key: "1", d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" })
      ],
      sun: [
        e("circle", { key: "1", cx: "12", cy: "12", r: "4" }),
        e("path", { key: "2", d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" })
      ],
      moon: [
        e("path", { key: "1", d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" })
      ],
      printer: [
        e("polyline", { key: "1", points: "6 9 6 2 18 2 18 9" }),
        e("path", { key: "2", d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }),
        e("rect", { key: "3", x: "6", y: "14", width: "12", height: "8" })
      ],
      fileText: [
        e("path", { key: "1", d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" }),
        e("polyline", { key: "2", points: "14 2 14 8 20 8" }),
        e("line", { key: "3", x1: "16", y1: "13", x2: "8", y2: "13" }),
        e("line", { key: "4", x1: "16", y1: "17", x2: "8", y2: "17" }),
        e("line", { key: "5", x1: "10", y1: "9", x2: "8", y2: "9" })
      ],
      pin: [
        e("path", { key: "1", d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" }),
        e("circle", { key: "2", cx: "12", cy: "10", r: "3" })
      ],
      mail: [
        e("rect", { key: "1", width: "20", height: "16", x: "2", y: "4", rx: "2" }),
        e("path", { key: "2", d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" })
      ],
      phone: [
        e("path", { key: "1", d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" })
      ],
      copy: [
        e("rect", { key: "1", width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }),
        e("path", { key: "2", d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" })
      ],
      check: [
        e("polyline", { key: "1", points: "20 6 9 17 4 12" })
      ],
      arrowUp: [
        e("path", { key: "1", d: "m18 15-6-6-6 6" })
      ],
      externalLink: [
        e("path", { key: "1", d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
        e("polyline", { key: "2", points: "15 3 21 3 21 9" }),
        e("line", { key: "3", x1: "10", y1: "14", x2: "21", y2: "3" })
      ],
      arrowRight: [
        e("path", { key: "1", d: "M5 12h14" }),
        e("path", { key: "2", d: "m12 5 7 7-7 7" })
      ],
      close: [
        e("path", { key: "1", d: "M18 6 6 18" }),
        e("path", { key: "2", d: "m6 6 12 12" })
      ],
      github: [
        e("path", {
          key: "1",
          d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
        })
      ]
    };

    return e(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: cls
      },
      paths[name] || null
    );
  }
};
