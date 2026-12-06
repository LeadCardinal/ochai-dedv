/*!
 * och-security-badge: live footer trust indicator.
 * Usage: <div data-och-security data-api="https://security-api.ochai.dev" data-href="/security/"></div>
 *        <script src="/och-security-badge.js" defer></script>
 * It only claims what the live check returns. If the check fails it shows a neutral link.
 */
(function () {
  var nodes = document.querySelectorAll("[data-och-security]");
  if (!nodes.length) return;

  var SHIELD =
    '<svg viewBox="0 0 64 72" width="22" height="25" aria-hidden="true" focusable="false">' +
    '<path d="M32 3 58 12v22c0 17-11 29-26 35C17 63 6 51 6 34V12z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>' +
    '<rect x="21" y="31" width="22" height="17" rx="3" fill="currentColor"/>' +
    '<path d="M25 31v-5a7 7 0 0 1 14 0v5" fill="none" stroke="currentColor" stroke-width="4"/></svg>';

  function ago(iso) {
    var m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
    return m < 1 ? "just now" : m + " min ago";
  }

  nodes.forEach(function (node) {
    var api = node.getAttribute("data-api");
    var href = node.getAttribute("data-href") || "/security/";
    var a = document.createElement("a");
    a.href = href;
    a.style.cssText = "display:inline-flex;align-items:center;gap:8px;color:inherit;text-decoration:none;font:inherit;opacity:.9";
    a.innerHTML = SHIELD + "<span>Security details</span>";
    var label = a.querySelector("span");
    node.appendChild(a);
    if (!api) return;

    fetch(api + "/status?host=" + encodeURIComponent(location.hostname))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.checks) return;
        var tls = d.checks.filter(function (c) { return c.id === "tls13"; })[0];
        var bad = (d.summary.warn || 0) > 0;
        var parts = [];
        if (!bad) parts.push("Checked live");
        if (tls && tls.status === "pass") parts.push("TLS 1.3");
        if (!bad) parts.push(ago(d.checkedAt));
        label.textContent = bad ? "Security details" : parts.join(" · ");
        a.setAttribute("aria-label", "Security status. " + label.textContent + ". Opens the security page.");
      })
      .catch(function () {});
  });
})();
