/* Visitor totals of the coloring pages, same rules as count() in index.html: no cookies, only on bailabu.com, respects Do Not Track / Global Privacy Control. */
(() => {
  if (location.hostname !== "bailabu.com" || navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
  const count = (path, event) => {
    const q = new URLSearchParams({ p: path, e: event, rnd: Math.random().toString(36).slice(2) });
    if (!event) { try { const r = new URL(document.referrer); if (r.hostname !== location.hostname) q.set("r", r.origin); } catch {} }
    fetch(`https://bailabu.goatcounter.com/count?${q}`, { mode: "no-cors", credentials: "omit", keepalive: true, referrerPolicy: "no-referrer" }).catch(() => {});
  };
  count(location.pathname, false);
  document.addEventListener("click", e => { const a = e.target.closest("[data-count]"); if (a) count(a.dataset.count, true); });
})();
