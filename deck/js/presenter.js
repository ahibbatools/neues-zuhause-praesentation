(function () {
  const $ = id => document.getElementById(id), N = Deck.count;
  let L = localStorage.getItem('plang') || 'de', cur = 0, main, t0 = 0;
  const qs = new URLSearchParams(location.search);

  function go(i, animate = true) {
    cur = Math.max(0, Math.min(N - 1, i));
    main.show(cur, L, animate); useLocal();
    $('cnt').textContent = `${cur + 1} / ${N}`;
    publish();
  }
  // Original-Video vom eigenen Computer (kein Upload/Download): Datei wählen, läuft im Folienfenster und im Beamer-Fenster
  let localUrl = null;
  function useLocal() {
    const v = $('pmain').querySelector('video');
    if (v && localUrl && v.getAttribute('src') !== localUrl) { v.src = localUrl; v.preload = 'auto'; v.parentElement.classList.add('ready'); setTimeout(sendVid, 300); }
  }
  function sendVid() { const v = $('pmain').querySelector('video'); if (v) Sync.local({ i: cur, lang: L, vid: { playing: !v.paused, t: v.currentTime, src: localUrl } }); }
  function publish() { Sync.publish({ i: cur, lang: L }); }
  function setLang(l) { L = l; localStorage.setItem('plang', l); document.querySelectorAll('.seg .tb').forEach(b => b.classList.toggle('on', b.dataset.l === l)); if (main) go(cur, false); }

  function audienceUrl() {
    return localStorage.getItem('aud_url') || (CONFIG.AUDIENCE_URL || new URL('index.html', location.href).href);
  }
  function drawQr() {
    const u = $('qrIn').value.trim() || audienceUrl();
    const q = qrcode(0, 'M'); q.addData(u); q.make();
    $('qrBig').innerHTML = q.createSvgTag({ cellSize: 8, margin: 0, scalable: true });
    $('qrUrl').textContent = u;
    const local = /^(localhost|127\.|192\.168\.|10\.|0\.0\.0\.0)/.test(new URL(u).hostname);
    $('qrWarn').hidden = !local;
    if (local) $('qrWarn').textContent = 'Achtung: Diese Adresse ist nur im lokalen Netzwerk erreichbar. Für das Publikum die öffentliche Adresse (z. B. GitHub Pages) oben eintragen.';
  }
  function openQr() { $('qrIn').value = audienceUrl(); drawQr(); $('qrOvl').hidden = false; }
  function openGrid() {
    const g = $('gridList'); g.innerHTML = '';
    for (let i = 0; i < N; i++) {
      const d = document.createElement('div'); d.className = 'gthumb' + (i === cur ? ' cur' : ''); d.innerHTML = '<b>' + (i + 1) + '</b>';
      const w = document.createElement('div'); d.appendChild(w); g.appendChild(d);
      new Deck.Stage(w, { fixed: true, lang: L }).show(i, L, false);
      d.onclick = () => { $('gridOvl').hidden = true; go(i); };
    }
    $('gridOvl').hidden = false;
  }
  function toggleFs() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); }

  function start(l) {
    setLang(l); $('gate').hidden = true; $('pres').hidden = false;
    main = new Deck.Stage($('pmain'), { fixed: true, lang: L });
    Sync.listen(() => {}, ok => { $('live').classList.toggle('on', ok); $('liveTxt').textContent = ok ? 'Publikum verbunden' : 'Verbinde …'; });
    // Leiste oben: nur sichtbar, wenn die Maus oben ist (oder kurz nach dem Laden)
    const bar = document.querySelector('.ptop'); let ht;
    const showBar = () => { clearTimeout(ht); bar.classList.add('show'); };
    const hideBar = d => { clearTimeout(ht); ht = setTimeout(() => { if (!bar.matches(':hover')) bar.classList.remove('show'); }, d); };
    document.addEventListener('mousemove', e => { if (e.clientY < 70 || bar.matches(':hover')) showBar(); else if (bar.classList.contains('show')) hideBar(500); });
    document.addEventListener('touchstart', e => { if (e.touches[0].clientY < 70) { showBar(); hideBar(4000); } }, { passive: true });
    bar.addEventListener('click', () => { if (document.activeElement) document.activeElement.blur(); });
    showBar(); hideBar(3500);
    go(+qs.get('s') || 0); t0 = Date.now();
    setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $('timer').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }, 1000);
    ['play', 'pause', 'seeked'].forEach(ev => $('pmain').addEventListener(ev, sendVid, true));
    setInterval(() => { const v = $('pmain').querySelector('video'); if (v && !v.paused) sendVid(); }, 2000);
    setInterval(publish, 20000);                   // Heartbeat, damit Nachzügler sofort synchron sind
  }

  document.querySelectorAll('#gate [data-lang]').forEach(b => b.onclick = () => start(b.dataset.lang));
  document.querySelectorAll('.seg .tb').forEach(b => b.onclick = () => setLang(b.dataset.l));
  $('prev').onclick = () => go(cur - 1); $('next').onclick = () => go(cur + 1);
  $('qrBtn').onclick = openQr; $('qrClose').onclick = () => $('qrOvl').hidden = true;
  $('qrIn').oninput = () => { try { localStorage.setItem('aud_url', $('qrIn').value.trim()); drawQr(); } catch (e) {} };
  // „Video (lokal)“: beim ersten Mal die Datei wählen – der Browser merkt sie sich, danach lädt derselbe Knopf sie automatisch (ggf. mit einem Klick auf „Zulassen“)
  const idb = fn => new Promise((ok, no) => { const r = indexedDB.open('alahibba-video', 1); r.onupgradeneeded = () => r.result.createObjectStore('h'); r.onsuccess = () => { const t = r.result.transaction('h', 'readwrite'), o = fn(t.objectStore('h')); t.oncomplete = () => ok(o.result); t.onerror = () => no(t.error); }; r.onerror = () => no(r.error); });
  const getHandle = () => idb(s => s.get('mosque')).catch(() => null), saveHandle = h => idb(s => s.put(h, 'mosque')).catch(() => {});
  function useFile(f) { if (localUrl) URL.revokeObjectURL(localUrl); localUrl = URL.createObjectURL(f); $('vidFile').textContent = 'Video: ' + f.name.slice(0, 18); useLocal(); }
  $('vidFile').onclick = async () => {
    if (!window.showOpenFilePicker) return $('vidIn').click();
    try {
      let h = await getHandle();
      if (h) {
        let p = await h.queryPermission({ mode: 'read' }); if (p !== 'granted') p = await h.requestPermission({ mode: 'read' });
        if (p === 'granted') { try { return useFile(await h.getFile()); } catch (e) { /* Datei verschoben/gelöscht -> neu wählen */ } }
      }
      [h] = await showOpenFilePicker({ types: [{ description: 'Video', accept: { 'video/*': ['.mp4', '.mov', '.m4v', '.webm'] } }] });
      await saveHandle(h); useFile(await h.getFile());
    } catch (e) { if (e.name !== 'AbortError') $('vidIn').click(); }
  };
  $('vidIn').onchange = e => { const f = e.target.files[0]; if (f) useFile(f); };
  $('gridBtn').onclick = openGrid; $('fs').onclick = toggleFs;
  $('beamer').onclick = () => window.open(new URL('index.html?screen=1', location.href).href, 'alahibba-beamer', 'popup,width=1280,height=720');
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    if (!$('qrOvl').hidden || !$('gridOvl').hidden) { if (e.key === 'Escape' || e.key.toLowerCase() === 'q' || e.key.toLowerCase() === 'g') { $('qrOvl').hidden = $('gridOvl').hidden = true; } return; }
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    else if (e.key === 'Home') go(0); else if (e.key === 'End') go(N - 1);
    else if (e.key.toLowerCase() === 'q') openQr(); else if (e.key.toLowerCase() === 'g') openGrid(); else if (e.key.toLowerCase() === 'f') toggleFs();
  });
})();
