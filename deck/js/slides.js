// ============================================================
//  Folien-Renderer + Bühne (skaliert 1920×1080 oder fließend auf dem Handy)
// ============================================================
(function () {
  const S = window.SLIDES, UI = window.UI;
  const fmt = n => n.toLocaleString('de-DE');
  const eur = n => `<span class="num">${fmt(n)}&nbsp;€</span>`;
  const cu = n => `<span class="num"><span class="cu" data-v="${n}">${fmt(n)}</span>&nbsp;€</span>`;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const rv = (d) => `rv" style="--d:${d}`;           // Einblend-Verzögerung

  const head = (c, L, extra = '') => `
    <header class="head">
      <div class="kicker rv" style="--d:0">${esc(c.kicker[L])}</div>
      <h2 class="rv" style="--d:1">${esc(c.title[L])}</h2>${extra}
    </header>`;

  const R = {};

  R.cover = (c) => `<img class="cover-img" src="assets/img/${c.img}" alt="">`;

  R.title = (c, L) => `
    <div class="center title-slide">
      <img class="logo rv" style="--d:0" src="assets/img/logo.png" alt="Alahibba Moschee">
      <h1 class="rv" style="--d:1">${esc(c.title[L])}</h1>
      <p class="sub rv" style="--d:2">${esc(c.sub[L])}</p>
      <div class="orn rv" style="--d:3"><i></i><b></b><i></i></div>
      <p class="tag rv" dir="rtl" lang="ar" style="--d:3">${esc(c.tag[L])}</p>
      <p class="conf rv" style="--d:4">${esc(c.conf[L])}</p>
    </div>`;

  R.area = (c, L) => `
    ${head(c, L)}
    <div class="area">
      <div class="arow rv" style="--d:2"><span class="alabel">${c.before[L]}</span>
        <div class="abar old" style="--r:${(c.from / c.to).toFixed(4)}"><span class="num"><span class="cu" data-v="${c.from}">${c.from}</span> ${c.unit[L]}</span></div></div>
      <div class="arow rv" style="--d:3"><span class="alabel">${c.after[L]}</span>
        <div class="abar new" style="--r:1"><span class="num">${c.approx[L]} <span class="cu" data-v="${c.to}">${c.to}</span> ${c.unit[L]}</span></div></div>
      <div class="adiff rv" style="--d:4"><b class="num">+<span class="cu" data-v="${c.diff}">${c.diff}</span> ${c.unit[L]}</b><p>${esc(c.text[L])}</p></div>
    </div>`;

  R.photo = (c, L) => `
    <div class="photo" data-toggle>
      <img src="assets/img/${c.img}" alt="">
      ${c.badge ? `<div class="badge rv" style="--d:2">${c.badge[L]}</div>` : ''}
      <div class="cap">
        <div class="kicker rv" style="--d:0">${esc(c.kicker[L])}</div>
        <h2 class="rv" style="--d:1">${esc(c.title[L])}</h2>
        <p class="${rv(2)}">${esc(c.text[L])}</p>
      </div>
    </div>`;

  R.rooms = (c, L) => `
    ${head(c, L)}
    <div class="grid3">
      ${c.items.map((it, i) => `<article class="card tap ${rv(2 + i)}"><h3>${esc(it.h[L])}</h3><p>${esc(it.p[L])}</p></article>`).join('')}
    </div>`;

  R.feature = (c, L) => `
    <div class="feature">
      <figure class="rv" style="--d:0"><img src="assets/img/${c.img}" alt=""><figcaption>${c.tag[L]}</figcaption></figure>
      <div class="ftext">
        <div class="kicker rv" style="--d:1">${esc(c.kicker[L])}</div>
        <h2 class="rv" style="--d:2">${esc(c.title[L])}</h2>
        <p class="lead rv" style="--d:3">${esc(c.sub[L])}</p>
        <ul class="bul">${c.bullets.map((b, i) => `<li class="${rv(4 + i)}">${esc(b[L])}</li>`).join('')}</ul>
      </div>
    </div>`;

  R.cards4 = (c, L) => `
    ${head(c, L)}
    <div class="grid2">
      ${c.items.map((it, i) => `<article class="card icard tap ${rv(2 + i)}"><img src="assets/icons/${it.ic}.png" alt=""><div><h3>${esc(it.h[L])}</h3><p>${esc(it.p[L])}</p></div></article>`).join('')}
    </div>`;

  R.team = (c, L) => `
    ${head(c, L)}
    <div class="grid4">
      ${c.items.map((it, i) => `<div class="chip tap ${rv(2 + i)}"><img src="assets/icons/${it.ic}.png" alt=""><span>${esc(it.h[L])}</span></div>`).join('')}
    </div>
    <p class="bignote ${rv(11)}">${esc(c.note[L])}</p>`;

  R.timeline = (c, L) => `
    ${head(c, L)}
    <div class="tl" data-tl>
      <div class="tl-line"><i></i></div>
      ${c.steps.map((s, i) => `<div class="step tap ${i === 0 ? 'on' : ''} ${rv(2 + i)}" data-i="${i}"><span class="dot"></span><div class="date">${esc(s.d[L])}</div><h3>${esc(s.h[L])}</h3><p>${esc(s.p[L])}</p></div>`).join('')}
    </div>
    <p class="bignote soft ${rv(8)}">${esc(c.note[L])}</p>`;

  R.numbers = (c, L) => `
    ${head(c, L)}
    <div class="grid4 stats">
      ${c.stats.map((x, i) => `<div class="card stat ${rv(2 + i)}">${x.pre ? `<small>${esc(x.pre[L])}</small>` : '<small>&nbsp;</small>'}<b class="num">${x.plain ? x.v : `<span class="cu" data-v="${x.v}">${x.v}</span>`}</b><h3>${esc(x.h[L])}</h3><p>${esc(x.p[L])}</p></div>`).join('')}
    </div>
    <ul class="bul two-col">${c.items.map((t, i) => `<li class="${rv(6 + i)}">${esc(t[L])}</li>`).join('')}</ul>`;

  R.map = (c, L) => {
    let n = 0;
    const groups = c.groups.map(g => `<div class="mgrp ${rv(3)}"><h4>${esc(g.h[L])}</h4>${g.pts.map(p => `<button class="mpt" data-lat="${p.ll[0]}" data-lng="${p.ll[1]}" data-k="${p.k}" data-i="${n++}">${esc(p.t[L])}</button>`).join('')}</div>`).join('');
    return `${head(c, L)}
      <div class="mapwrap">
        <div class="mapbox rv" style="--d:2"><div class="map" data-map data-home="${c.home.ll.join(',')}" data-name="${esc(c.home.t[L])}"><span class="ph">${esc(c.home.t[L])}</span></div>
          <button class="mreset" data-reset>${esc(c.reset[L])}</button></div>
        <aside class="minfo">
          <div class="addr ${rv(2)}"><button class="mpt home" data-home-btn data-lat="${c.home.ll[0]}" data-lng="${c.home.ll[1]}">${esc(c.home.t[L])}</button><p>${esc(c.title[L])}<br>${esc(c.addr[L])}</p>
            <div class="mfacts">${c.facts.map(f => `<span><b class="num">${f[0]}</b> ${esc(f[1][L])}</span>`).join('')}</div></div>
          ${groups}
          <div class="mgrp ${rv(5)}"><h4>${esc(c.reach[L])}</h4><div class="modes">${c.modes.map(m => `<span><b class="num">${m[1]}</b>${esc(m[0][L])}</span>`).join('')}</div></div>
        </aside>
      </div>`;
  };

  R.floors = (c, L) => `
    ${head(c, L)}
    <div class="fl" data-floors>
      <div class="fl-main">
        <div class="fl-tabs ${rv(2)}">${c.floors.map((f, i) => `<button class="${i === 0 ? 'on' : ''}" data-f="${i}">${esc(f.tab[L])}</button>`).join('')}</div>
        ${c.floors.map((f, i) => `
        <div class="fl-pane ${i === 0 ? 'on' : ''}" data-pane="${i}">
          <div class="fl-img rv" style="--d:3"><span class="pl"><img src="assets/img/${f.img}" alt="">
            ${f.legend.map(l => l[2].map(([x, y]) => `<i class="hs${f.badges ? ' bd' : ''}" data-n="${l[0]}" style="left:${(x / f.w * 100).toFixed(2)}%;top:${(y / f.h * 100).toFixed(2)}%"></i>`).join('')).join('')}</span></div>
          <ol class="fl-leg">${f.legend.map(l => `<li class="tap ${rv(3)}" data-n="${l[0]}"><b>${l[0]}</b><span>${esc(l[1][L])}</span></li>`).join('')}</ol>
        </div>`).join('')}
      </div>
    </div>
    <p class="soft fl-warn ${rv(6)}">${esc(c.warn[L])}</p>`;

  R.video = (c, L) => `
    ${head(c, L)}
    <div class="vidwrap rv" style="--d:2"><video class="vid" poster="${c.poster}" controls playsinline preload="none" data-parts='${JSON.stringify(c.parts)}' data-size="${c.size}"></video><button class="vplay" type="button"><i>▶</i><span>${esc(c.play[L])}</span></button></div>
    <p class="soft vcap ${rv(4)}">${esc(c.cap[L])}</p>
    <p class="soft vhint">${esc(c.hint[L])}</p>`;

  // Video in voller Qualität: liegt als Teile (je < 10 MB) im Repo, wird beim Tippen geladen und im Browser zusammengesetzt
  function loadVideo(v, btn) {
    const wrap = v.parentElement;
    if (window.__vurl) { v.src = window.__vurl; wrap.classList.add('ready'); return v.play().catch(() => {}); }
    if (btn.dataset.busy) return; btn.dataset.busy = 1;
    const parts = JSON.parse(v.dataset.parts), total = +v.dataset.size, lab = btn.querySelector('span'), old = lab.textContent;
    let got = 0; const bufs = new Array(parts.length), show = () => { lab.textContent = Math.min(99, Math.round(got / total * 100)) + ' %'; };
    show();
    return Promise.all(parts.map(async (u, i) => {
      const r = await fetch(u); if (!r.ok) throw new Error(u);
      const rd = r.body.getReader(), ch = [];
      for (;;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); got += value.length; show(); }
      bufs[i] = new Blob(ch);
    })).then(() => {
      window.__vurl = URL.createObjectURL(new Blob(bufs, { type: 'video/mp4' }));
      v.src = window.__vurl; wrap.classList.add('ready'); v.play().catch(() => {});
    }).catch(() => { lab.textContent = old; delete btn.dataset.busy; });
  }

  R.story = (c, L) => `
    <div class="two story">
      <div>
        ${head(c, L)}
        <div class="lines">${c.lines.map((t, i) => `<p class="${rv(2 + i)}">${esc(t[L])}</p>`).join('')}</div>
        <div class="theory rv" style="--d:5"><span>${esc(c.theory[L])}</span><s>${esc(c.theory2[L])}</s></div>
        <p class="real rv" style="--d:6">${esc(c.reality[L])}</p>
      </div>
      <figure class="bee rv" style="--d:3"><img src="assets/img/${c.img}" alt=""><figcaption class="lw">${esc(c.lw[L])}</figcaption><figcaption class="lb">${esc(c.lb[L])}</figcaption></figure>
    </div>`;

  R.compare = (c, L) => `
    ${head(c, L)}
    <div class="cmp">
      <div class="cmph"><span>${esc(c.h1[L])}</span><i></i><span>${esc(c.h2[L])}</span></div>
      ${c.rows.map((r, i) => `<div class="cr ${rv(2 + i)}"><span class="l">${esc(r[0][L])}</span><i>${L === 'ar' ? '←' : '→'}</i><span class="r">${esc(r[1][L])}</span></div>`).join('')}
    </div>
    <div class="ayah rv" style="--d:7"><p dir="rtl" lang="ar">${esc(c.ayah)}</p><small>${esc(c.ayahTr[L])}</small></div>`;

  R.section = (c, L) => `
    <div class="center section">
      <div class="kicker rv" style="--d:0">${esc(c.kicker[L])}</div>
      <h1 class="rv" style="--d:1">${esc(c.title[L])}</h1>
      <div class="orn rv" style="--d:2"><i></i><b></b><i></i></div>
      <p class="rv" style="--d:3">${esc(c.text[L])}</p>
    </div>`;

  const COL = ['#E3B957', '#B9964C', '#C9D7CB'];
  const table = (c, L, total, extra = '') => `
    <table class="ftable rv" style="--d:3"><thead><tr><th>${c.colSource[L]}</th><th>${c.colAmount[L]}</th></tr></thead><tbody>
      ${c.rows.map((r, i) => `<tr data-i="${i}"><td><i style="background:${COL[i]}"></i>${esc(r[0][L])}</td><td>${eur(r[1])}</td></tr>`).join('')}
      ${extra}
      </tbody><tfoot><tr><td>${c.totalLabel[L]}</td><td>${eur(total)}</td></tr></tfoot></table>`;
  const stack = (c, total) => `<div class="stack rv" style="--d:4">${c.rows.map((r, i) => `<span data-i="${i}" style="--w:${(r[1] / total * 100).toFixed(2)}%;background:${COL[i]}"></span>`).join('')}</div>`;

  R.funds = (c, L) => `
    ${head(c, L)}
    <div class="two">
      <div class="bigcol">
        <div class="big ${rv(2)}">${cu(c.big)}</div>
        <div class="biglabel rv" style="--d:3">${esc(c.bigLabel[L])}</div>
        <p class="soft rv" style="--d:4">${esc(c.note[L])}</p>
      </div>
      <div class="tcol" data-hover>
        ${table(c, L, c.big)}${stack(c, c.big)}
        <div class="side">${c.side.map((s, i) => `<div class="card dashed ${rv(5 + i)}"><p>${esc(s.h[L])}</p><b>${eur(s.v)}</b></div>`).join('')}</div>
      </div>
    </div>`;

  R.paid = (c, L) => `
    ${head(c, L)}
    <div class="two">
      <div class="bigcol">
        <div class="big ${rv(2)}">${cu(c.big)}</div>
        <div class="biglabel rv" style="--d:3">${esc(c.bigLabel[L])}</div>
        <p class="soft rv" style="--d:4">${esc(c.note[L])}</p>
      </div>
      <div class="tcol" data-hover>
        ${table(c, L, c.big, `<tr class="open"><td><i style="background:transparent;border:2px dashed #C9D7CB"></i>${esc(c.open[0][L])}</td><td>${esc(c.open[1][L])}</td></tr>`)}
        ${stack(c, c.big)}
      </div>
    </div>`;

  R.build = (c, L) => {
    const total = c.steps.reduce((a, s) => a + s.v, 0), max = total;
    let acc = 0;
    const bars = c.steps.map((s, i) => {
      const b = `<div class="wcol rv" style="--d:${2 + i};--h:${(s.v / max * 100).toFixed(2)}%;--b:${(acc / max * 100).toFixed(2)}%"><div class="wval">${i ? '+&nbsp;' : ''}${cu(s.v)}</div><div class="wbar"></div><div class="wlab">${esc(s.l[L])}</div></div>`;
      acc += s.v; return b;
    }).join('');
    return `${head(c, L)}
      <div class="waterfall">${bars}
        <div class="wcol total rv" style="--d:5;--h:100%;--b:0%"><div class="wval">${cu(total)}</div><div class="wbar"></div><div class="wlab">${esc(c.totalLabel[L])}</div></div>
      </div>`;
  };

  const ctab = (t, L, rows, sum) => `
    <section class="card ctab"><h3>${esc(t.h[L])}<small>${esc(t.colA[L])}</small></h3>
      ${t.rows.map(r => `<div class="r"><span>${esc(r[0][L])}</span>${eur(r[1])}</div>`).join('')}
      <div class="r sum"><span>${esc(t.sum[L])}</span>${eur(sum)}</div></section>`;
  R.costs = (c, L) => {
    const a = c.left.rows.reduce((x, r) => x + r[1], 0), b = c.right.rows.reduce((x, r) => x + r[1], 0);
    return `${head(c, L)}
      <div class="two even"><div class="${rv(2)}">${ctab(c.left, L, 0, a)}</div><div class="${rv(3)}">${ctab(c.right, L, 0, b)}</div></div>
      <div class="totalbar ${rv(4)}"><span>${esc(c.totalLabel[L])}</span><b>${cu(a + b)}</b></div>
      <p class="soft note-low ${rv(5)}">${esc(c.note[L])}</p>`;
  };

  R.challenge = (c, L) => `
    <div class="two ch">
      <div>${head(c, L, `<p class="lead rv" style="--d:2">${esc(c.text[L])}</p>`)}</div>
      <ol class="nums">${c.items.map((t, i) => `<li class="tap ${rv(3 + i)}" data-check><b>${i + 1}</b><span>${esc(t[L])}</span></li>`).join('')}</ol>
    </div>`;

  R.vision = (c, L) => `
    <div class="two vis">
      <div>
        ${head(c, L)}
        <div class="words">${c.words.map((w, i) => `<span class="${rv(2 + i)}">${esc(w[L])}</span>`).join('')}</div>
        <ul class="bul">${c.items.map((t, i) => `<li class="${rv(6 + i)}">${esc(t[L])}</li>`).join('')}</ul>
        <p class="final rv" style="--d:10">${esc(c.final[L])}</p>
      </div>
      <img class="y16 rv" style="--d:3" src="assets/img/16jahre.png" alt="16 Jahre · 16 سنة">
    </div>`;

  R.closing = (c, L) => {
    const d = (window.CONFIG && CONFIG.DONATION) || {};
    const has = d.iban || d.qrText;
    return `<div class="center closing">
      <h1 class="rv" style="--d:0">${esc(c.title[L])}</h1>
      <p class="dua rv" dir="rtl" lang="ar" style="--d:1">${esc(c.dua[L])}</p>
      <div class="orn rv" style="--d:2"><i></i><b></b><i></i></div>
      <p class="thanks rv" style="--d:2">${esc(c.thanks[L])}</p>
      <div class="donate rv" style="--d:3">${has ? `
        ${d.qrText ? `<div class="qrwrap"><div class="qrbox" data-qr="${esc(d.qrText)}"></div><small>${c.online[L]}</small></div>` : ''}
        <div class="dtxt">${d.holder ? `<small>${c.holder[L]}</small><b>${esc(d.holder)}</b>` : ''}
          ${d.iban ? `<small>IBAN</small><b class="num">${esc(d.iban)}</b>` : ''}
          ${d.bank ? `<small>BIC</small><b>${esc(d.bank)}</b>` : ''}
          ${d.reference ? `<small>${c.ref[L]}</small><b>${esc(d.reference)}</b>` : ''}</div>`
      : `<span>[ ${esc(c.donate[L])} ]</span>`}</div>
    </div>`;
  };

  // ───────── Rendern ─────────
  const NOFRAME = new Set(['cover']);
  function render(i, L) {
    const c = S[i];
    const dir = L === 'ar' ? 'rtl' : 'ltr';
    const frame = NOFRAME.has(c.type) ? '' : '<div class="frame"></div>';
    const pg = NOFRAME.has(c.type) ? '' : `<div class="pg num">${i + 1} / ${S.length}</div>`;
    return `<section class="slide t-${c.type}" dir="${dir}" lang="${L}" data-i="${i}">${frame}<div class="in">${R[c.type](c, L)}</div>${pg}</section>`;
  }

  // ───────── Interaktion & Animation innerhalb einer Folie ─────────
  function countUp(el) {
    const to = +el.dataset.v, t0 = performance.now(), dur = 1100;
    const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(to * e)); if (p < 1) requestAnimationFrame(step); };
    el.textContent = '0'; requestAnimationFrame(step);
  }
  function wireVid(root) {
    root.querySelectorAll('.vplay').forEach(b => { const v = b.parentElement.querySelector('video'); b.addEventListener('click', () => loadVideo(v, b)); if (window.__vurl) { v.src = window.__vurl; b.parentElement.classList.add('ready'); } });
  }
  function wire(root) {
    root.querySelectorAll('.cu').forEach(countUp);
    root.querySelectorAll('[data-toggle]').forEach(el => el.addEventListener('click', () => el.classList.toggle('clean')));
    root.querySelectorAll('.card.tap, .chip.tap').forEach(el => el.addEventListener('click', () => {
      const on = el.classList.contains('sel'); el.parentElement.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); if (!on) el.classList.add('sel'); }));
    root.querySelectorAll('[data-check]').forEach(el => el.addEventListener('click', () => el.classList.toggle('done')));
    root.querySelectorAll('[data-hover]').forEach(box => {
      box.querySelectorAll('tbody tr[data-i]').forEach(tr => {
        const set = on => { const i = tr.dataset.i; box.querySelectorAll('.stack span').forEach(s => s.classList.toggle('dim', on && s.dataset.i !== i)); tr.classList.toggle('hl', on); };
        tr.addEventListener('mouseenter', () => set(true)); tr.addEventListener('mouseleave', () => set(false));
        tr.addEventListener('click', () => set(!tr.classList.contains('hl')));
      });
    });
    root.querySelectorAll('[data-floors]').forEach(box => {
      const panes = [...box.querySelectorAll('.fl-pane')], tabs = [...box.querySelectorAll('.fl-tabs button')];
      tabs.forEach(t => t.addEventListener('click', () => { const i = +t.dataset.f; tabs.forEach((x, k) => x.classList.toggle('on', k === i)); panes.forEach((p, k) => p.classList.toggle('on', k === i)); }));
      panes.forEach(p => p.querySelectorAll('.fl-leg li').forEach(li => {
        const set = on => p.querySelectorAll('.hs').forEach(h => h.classList.toggle('pulse', on && h.dataset.n === li.dataset.n));
        li.addEventListener('mouseenter', () => set(true)); li.addEventListener('mouseleave', () => set(false));
        li.addEventListener('click', () => { const was = li.classList.contains('sel'); p.querySelectorAll('li.sel').forEach(x => x.classList.remove('sel')); if (!was) li.classList.add('sel'); p.querySelectorAll('.hs').forEach(h => h.classList.toggle('pulse', !was && h.dataset.n === li.dataset.n)); });
      }));
    });
    root.querySelectorAll('[data-map]').forEach(el => initMap(el, root));
    const tl = root.querySelector('[data-tl]');
    if (tl) {
      const steps = [...tl.querySelectorAll('.step')], bar = tl.querySelector('.tl-line i');
      const go = i => { steps.forEach((s, k) => s.classList.toggle('on', k === i)); bar.style.setProperty('--p', (i / (steps.length - 1) * 100) + '%'); };
      steps.forEach((s, i) => s.addEventListener('click', () => go(i)));
      setTimeout(() => go(0), 50);
    }
  }
  function wireQr(root) {
    const qr = root.querySelector('[data-qr]');
    if (qr && window.qrcode) { const q = qrcode(0, 'M'); q.addData(qr.dataset.qr); q.make(); qr.innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); }
  }

  // ───────── Karte (Leaflet + OpenStreetMap/CARTO) ─────────
  function initMap(el, root) {
    if (!window.L) return;
    const home = el.dataset.home.split(',').map(Number);
    const map = L.map(el, { zoomControl: true, attributionControl: true, scrollWheelZoom: false, tap: true }).setView(home, 14);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, className: 'dark-tiles', attribution: '© OpenStreetMap-Mitwirkende' }).addTo(map);
    const pin = L.marker(home, { icon: L.divIcon({ className: 'pinwrap', html: '<div class="pin"><i></i><b></b></div>', iconSize: [44, 44], iconAnchor: [22, 22] }), zIndexOffset: 1000 }).addTo(map);
    pin.bindTooltip(el.dataset.name, { permanent: true, direction: 'top', offset: [0, -18], className: 'mtip main' });
    const pts = [home], marks = [];
    root.querySelectorAll('.mpt[data-i]').forEach(b => {
      const ll = [+b.dataset.lat, +b.dataset.lng]; pts.push(ll);
      const m = L.marker(ll, { icon: L.divIcon({ className: 'dotwrap', html: `<div class="dot ${b.dataset.k}"></div>`, iconSize: [18, 18], iconAnchor: [9, 9] }) }).addTo(map);
      m.bindTooltip(b.textContent, { direction: 'top', offset: [0, -8], className: 'mtip' });
      marks.push([b, m]); m.on('click', () => focus(b, m));
    });
    const all = () => map.flyToBounds(L.latLngBounds(pts), { padding: [60, 60], duration: .9 });
    map.fitBounds(L.latLngBounds(pts), { padding: [60, 60] });
    function focus(b, m) {
      root.querySelectorAll('.mpt.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
      map.flyTo([+b.dataset.lat, +b.dataset.lng], 16, { duration: .9 }); if (m) m.openTooltip();
    }
    marks.forEach(([b, m]) => b.addEventListener('click', () => focus(b, m)));
    root.querySelector('[data-home-btn]').addEventListener('click', e => { root.querySelectorAll('.mpt.sel').forEach(x => x.classList.remove('sel')); e.currentTarget.classList.add('sel'); map.flyTo(home, 17, { duration: .9 }); });
    root.querySelector('[data-reset]').addEventListener('click', () => { root.querySelectorAll('.mpt.sel').forEach(x => x.classList.remove('sel')); all(); });
    setTimeout(() => map.invalidateSize(), 400);
  }

  // ───────── Bühne ─────────
  class Stage {
    constructor(wrap, opts = {}) {
      this.wrap = wrap; this.fixed = !!opts.fixed; this.i = 0; this.L = opts.lang || 'de';
      wrap.classList.add('stage-wrap');
      wrap.innerHTML = '<div class="stage"></div>';
      this.stage = wrap.firstElementChild;
      this.ro = new ResizeObserver(() => this.fit()); this.ro.observe(wrap);
    }
    fit() {
      const w = this.wrap.clientWidth, h = this.wrap.clientHeight;
      const flow = !this.fixed && w < 820;
      this.wrap.classList.toggle('flow', flow);
      if (flow) { this.stage.style.cssText = ''; return; }
      const s = Math.min(w / 1920, h / 1080);
      // Bühne füllt immer den ganzen Bildschirm: Maßstab nach der knapperen Seite, die andere Seite wird entsprechend länger
      this.stage.style.cssText = `width:${w / s}px;height:${h / s}px;transform:scale(${s});left:0;top:0`;
    }
    show(i, L, animate = true) {
      i = Math.max(0, Math.min(S.length - 1, i)); this.i = i; if (L) this.L = L;
      this.stage.innerHTML = render(i, this.L);
      const sl = this.stage.firstElementChild;
      if (!animate) sl.classList.add('still'); else wire(sl);
      wireVid(sl);
      wireQr(sl);
      this.wrap.scrollTop = 0; this.fit();
      return this;
    }
  }

  window.Deck = { render, Stage, count: S.length, fmt };
})();
