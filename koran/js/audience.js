// Publikums-App: Sprachwahl -> folgt automatisch dem Vortrag in der gewählten Sprache
(function () {
  const $ = id => document.getElementById(id), qs = new URLSearchParams(location.search);
  const screen = qs.get('screen') === '1';                 // Beamer-Ansicht: folgt Sprache der Präsentation
  const lang = 'ar';                                       // nur Arabisch
  let stage, cur = 0, presI = null, following = true, connected = false, presLang = 'ar';
  const N = Deck.count;

  function applyChrome() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const u = UI[lang];
    $('prev').setAttribute('aria-label', u.prev); $('next').setAttribute('aria-label', u.next);
    $('follow').textContent = u.follow;
    status();
  }
  function status() {
    const u = UI.ar, p = $('live');
    p.classList.toggle('on', connected); $('liveTxt').textContent = connected ? u.live : u.offline;
  }
  function show(i, animate = true) {
    cur = Math.max(0, Math.min(N - 1, i));
    stage.show(cur, lang, animate);
    $('progBar').style.width = ((cur + 1) / N * 100) + '%';
    $('prev').disabled = cur === 0; $('next').disabled = cur === N - 1;
    updateFollow();
  }
  function updateFollow() {
    const f = $('follow'); f.hidden = following || presI === null || presI === cur && false;
    if (!following && presI === cur) f.hidden = true;
  }
  function applyVid(s) {
    const v = $('view').querySelector('video'); if (!v) return;
    if (s.src && v.getAttribute('src') !== s.src) v.src = s.src;       // lokale Datei des Vortragenden (gleicher Browser)
    v.controls = false; v.muted = true; v.preload = 'auto';          // Ton kommt aus dem Vortragsfenster
    if (Math.abs(v.currentTime - s.t) > 0.8) { try { v.currentTime = s.t; } catch (e) {} }
    if (s.playing && v.paused) v.play().catch(() => {}); else if (!s.playing && !v.paused) v.pause();
  }
  function manual(i) { following = false; show(i); }

  function start(l) {
    $('app').hidden = false; if (screen) $('app').classList.add('screen');
    applyChrome();
    if (!stage) {
      stage = new Deck.Stage($('view'), { lang });
      $('prev').onclick = () => manual(cur - 1); $('next').onclick = () => manual(cur + 1);
      $('follow').onclick = () => { following = true; if (presI !== null) show(presI); };
      document.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') manual(cur + (document.dir === 'rtl' ? -1 : 1));
        if (e.key === 'ArrowLeft' || e.key === 'PageUp') manual(cur + (document.dir === 'rtl' ? 1 : -1));
      });
      let sx = 0, sy = 0;
      const v = $('view');
      v.addEventListener('touchstart', e => { if (e.target.closest('.leaflet-container, video')) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      v.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) { const d = (dx < 0 ? 1 : -1) * (document.dir === 'rtl' ? -1 : 1); manual(cur + d); } }, { passive: true });
      Sync.listen(m => {
        if (m.vid) { if (screen) applyVid(m.vid); return; }   // Video-Zustand nur fürs Beamer-Fenster
        presI = m.i;
        if (screen) { show(m.i); return; }
        if (following) show(m.i); else updateFollow();
      }, ok => { connected = ok; status(); });
    }
    show(cur, false);
  }

  if (screen) document.body.classList.add('screen');
  start('ar');
})();
