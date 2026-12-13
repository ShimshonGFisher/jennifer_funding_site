/* Jennifer Funding ad tracking (Meta Pixel).
   OFF until JF_PIXEL_ID is filled in. To switch it on:
   1. Meta Events Manager > Connect data sources > Web > Meta Pixel, name it "Jennifer Funding".
   2. Copy the Pixel ID (a long number) between the quotes below and push.
   3. In Events Manager > Settings, leave "Automatic advanced matching" OFF.
      Our privacy policy says form answers are not sent to Meta.
   Events sent: PageView (every page), ViewContent (industry pages),
   Contact (WhatsApp taps), Lead (form sent; eventID = our lead id, ready for
   a server-side Conversions API copy later). No names, phones or emails are sent. */
window.JF_PIXEL_ID = "";

(function () {
  // Keep ad attribution for this visit so it travels with the form submission.
  try {
    var q = new URLSearchParams(location.search), keep = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid"].forEach(function (k) {
      var v = q.get(k); if (v) keep[k] = v.slice(0, 60);
    });
    if (Object.keys(keep).length) sessionStorage.setItem("jf_ads", JSON.stringify(keep));
  } catch (e) {}
  window.jfAttribution = function () {
    try {
      var a = JSON.parse(sessionStorage.getItem("jf_ads") || "{}");
      var parts = [];
      if (a.utm_source) parts.push(a.utm_source);
      if (a.utm_campaign) parts.push(a.utm_campaign);
      if (a.utm_content) parts.push(a.utm_content);
      if (!parts.length && a.fbclid) parts.push("facebook");
      return parts.length ? "ad: " + parts.join(" / ") : "";
    } catch (e) { return ""; }
  };

  window.jfTrack = function (event, data, opts) {
    try { if (window.fbq && window.JF_PIXEL_ID) window.fbq("track", event, data || {}, opts || {}); } catch (e) {}
  };

  if (!window.JF_PIXEL_ID) return;
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  window.fbq("init", window.JF_PIXEL_ID);
  window.fbq("track", "PageView");
})();
