// Publikums-App: Sprachwahl -> folgt automatisch dem Vortrag in der gewählten Sprache
(function () {
  const $ = id => document.getElementById(id), qs = new URLSearchParams(location.search);
  const screen = qs.get('screen') === '1';                 // Beamer-Ansicht: folgt Sprache der Präsentation
  let lang = qs.get('lang') || localStorage.getItem('lang');
  if (lang !== 'de' && lang !== 'ar') lang = null;
  let stage, cur = 0, presI = null, following = true, connected = false, presLang = 'de';
  const N = Deck.count;

  function applyChrome() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    const u = UI[lang];
    $('langBtn').textContent = lang === 'de' ? 'عربي' : 'Deutsch';
    $('prev').setAttribute('aria-label', u.prev); $('next').setAttribute('aria-label', u.next);
    $('follow').textContent = u.follow;
    status();
  }
  function status() {
    const u = UI[lang || 'de'], p = $('live');
    p.classList.toggle('on', connected); $('liveTxt').textContent = connected ? u.live : u.offline;
  }
  function show(i, animate = true) {
    cur = Math.max(0, Math.min(N - 1, i));
    stage.show(cur, screen ? presLang : lang, animate);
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
    if (s.src && v.getAttribute('src') !== s.src) { v.src = s.src; v.parentElement.classList.add('ready'); }       // lokale Datei des Vortragenden (gleicher Browser)
    v.controls = false; v.muted = true; v.preload = 'auto';          // Ton kommt aus dem Vortragsfenster
    if (Math.abs(v.currentTime - s.t) > 0.8) { try { v.currentTime = s.t; } catch (e) {} }
    if (s.playing && v.paused) v.play().catch(() => {}); else if (!s.playing && !v.paused) v.pause();
  }
  function manual(i) { following = false; show(i); }

  function start(l) {
    lang = l; localStorage.setItem('lang', l);
    $('picker').hidden = true; $('app').hidden = false; if (screen) $('app').classList.add('screen');
    applyChrome();
    if (!stage) {
      stage = new Deck.Stage($('view'), { lang });
      $('prev').onclick = () => manual(cur - 1); $('next').onclick = () => manual(cur + 1);
      $('langBtn').onclick = () => { lang = lang === 'de' ? 'ar' : 'de'; localStorage.setItem('lang', lang); applyChrome(); show(cur, false); };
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
        presI = m.i; if (m.lang) presLang = m.lang;
        if (screen) { show(m.i); return; }
        if (following) show(m.i); else updateFollow();
      }, ok => { connected = ok; status(); });
    }
    show(cur, false);
  }

  document.querySelectorAll('#picker [data-lang]').forEach(b => b.addEventListener('click', () => start(b.dataset.lang)));
  if (screen) { document.body.classList.add('screen'); start(lang || 'de'); }
  else if (lang) start(lang);
  else $('picker').hidden = false;
})();
