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
      this.stage.style.cssText = `width:1920px;height:1080px;transform:scale(${s});left:${(w - 1920 * s) / 2}px;top:${(h - 1080 * s) / 2}px`;
    }
    show(i, L, animate = true) {
      i = Math.max(0, Math.min(S.length - 1, i)); this.i = i; if (L) this.L = L;
      this.stage.innerHTML = render(i, this.L);
      const sl = this.stage.firstElementChild;
      if (!animate) sl.classList.add('still'); else wire(sl);
      wireQr(sl);
      this.wrap.scrollTop = 0; this.fit();
      return this;
    }
  }

  window.Deck = { render, Stage, count: S.length, fmt };
})();
