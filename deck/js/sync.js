// ============================================================
//  Synchronisation Vortragende:r -> Publikum
//  Kanal 1: BroadcastChannel (gleicher Browser, z. B. Beamer-Fenster)
//  Kanal 2: ntfy.sh (Server-Sent Events) für alle Handys – kein eigener Server nötig
// ============================================================
window.Sync = (function () {
  const C = window.CONFIG, URLb = `${C.NTFY}/${C.TOPIC}`;
  let bc = null, es = null, onMsg = () => {}, onStatus = () => {}, lastTs = 0, timer = null, pending = null, lastSent = 0;
  try { bc = new BroadcastChannel('alahibba-' + C.TOPIC); } catch (e) {}

  function handle(m) {
    if (!m || m.v !== 1 || typeof m.i !== 'number') return;
    if (m.ts && m.ts < lastTs) return;           // ältere Nachricht ignorieren
    lastTs = m.ts || lastTs; onMsg(m);
  }
  function parseNtfy(data) {
    try { const d = JSON.parse(data); if (d.event === 'message') handle(JSON.parse(d.message)); } catch (e) {}
  }
  function open() {
    if (es) es.close();
    es = new EventSource(`${URLb}/sse?since=latest`);
    es.onopen = () => onStatus(true);
    es.onerror = () => onStatus(false);
    es.onmessage = e => parseNtfy(e.data);
  }
  return {
    listen(cb, st) {
      onMsg = cb; onStatus = st || onStatus;
      if (bc) bc.onmessage = e => handle(e.data);
      open();
      document.addEventListener('visibilitychange', () => { if (!document.hidden && es && es.readyState === 2) open(); });
    },
    // Vortragende:r sendet den aktuellen Zustand (max. ~4 Nachrichten/s, letzte gewinnt)
    publish(state) {
      const msg = Object.assign({ v: 1, ts: Date.now() }, state);
      if (bc) bc.postMessage(msg);
      pending = msg; const wait = Math.max(0, 250 - (Date.now() - lastSent));
      clearTimeout(timer);
      timer = setTimeout(() => {
        lastSent = Date.now(); const m = pending; pending = null;
        fetch(URLb, { method: 'POST', body: JSON.stringify(m) }).then(r => onStatus(r.ok)).catch(() => onStatus(false));
      }, wait);
    },
    // nur gleicher Browser (Beamer-Fenster), z. B. Video-Zustand
    local(state) { if (bc) bc.postMessage(Object.assign({ v: 1, ts: Date.now() }, state)); },
    status(cb) { onStatus = cb; },
    topicUrl: URLb
  };
})();
