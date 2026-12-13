// ============================================================
//  Folien-Renderer + Bühne (skaliert 1920×1080 oder fließend auf dem Handy)
// ============================================================
(function () {
  const S = window.SLIDES;
  const fmt = n => n.toLocaleString('de-DE');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const rv = d => `rv" style="--d:${d}`;           // Einblend-Verzögerung

  const head = (c, L, extra = '') => `
    <header class="head">
      <div class="kicker rv" style="--d:0">${esc(c.kicker[L])}</div>
      <h2 class="rv" style="--d:1">${esc(c.title[L])}</h2>${extra}
    </header>`;

  const R = {};

  R.hero = (c, L) => `
    <img class="hero-img" src="assets/img/${c.img}" alt="">
    <div class="hero-shade"></div>
    <div class="center hero">
      <img class="logo rv" style="--d:0" src="assets/img/logo.svg" alt="Alahibba">
      <div class="kicker rv" style="--d:1">${esc(c.kicker[L])}</div>
      <h1 class="rv" style="--d:2">${esc(c.title[L])}</h1>
      <div class="orn rv" style="--d:3"><i></i><b></b><i></i></div>
      <p class="sub rv" style="--d:3">${esc(c.sub[L])}</p>
      <p class="conf rv" style="--d:4">${esc(c.tag[L])}</p>
    </div>`;

  R.numbers = (c, L) => `
    ${head(c, L)}
    <div class="stats n${c.cols || c.stats.length}">
      ${c.stats.map((x, i) => `<div class="card stat ${rv(2 + i)}"><small>${x.pre ? esc(x.pre[L]) : '&nbsp;'}</small><b class="num">${x.plain ? x.v : `<span class="cu" data-v="${x.v}">${fmt(x.v)}</span>`}${x.plus ? '+' : ''}${x.eur ? '&nbsp;€' : ''}</b><h3>${esc(x.h[L])}</h3><p>${esc(x.p[L])}</p></div>`).join('')}
    </div>
    ${c.items.length ? `<ul class="bul two-col">${c.items.map((t, i) => `<li class="${rv(6 + i)}">${esc(t[L])}</li>`).join('')}</ul>` : ''}`;

  R.cards = (c, L) => `
    ${head(c, L)}
    <div class="grid3 pgrid">
      ${c.items.map((it, i) => `<article class="card pcard tap ${rv(2 + i)}"><span class="pn">${it.n}</span><h3>${esc(it.h[L])}</h3><p>${esc(it.p[L])}</p></article>`).join('')}
    </div>`;

  R.levels = (c, L) => `
    ${head(c, L)}
    <div class="lv">
      <div class="lvh"><span>${esc(c.h1[L])}</span><span>${esc(c.h2[L])}</span></div>
      ${c.rows.map((r, i) => `<div class="lvr ${r.hot ? 'hot' : ''} ${rv(2 + i)}"><span class="a">${esc(r.a[L])}</span><span class="b">${esc(r.b[L])}</span>${r.hot ? '<i>★</i>' : ''}</div>`).join('')}
    </div>
    <p class="soft lvnote ${rv(9)}">${esc(c.note[L])}</p>`;

  R.prize = (c, L) => `
    <div class="two prize">
      <div>
        ${head(c, L)}
        <p class="lead rv" style="--d:3">${esc(c.text[L])}</p>
      </div>
      <div class="kaaba rv" style="--d:2"><img src="assets/img/kaaba.svg" alt="الكعبة المشرّفة"></div>
    </div>`;

  R.section = (c, L) => `
    <div class="center section">
      <div class="kicker rv" style="--d:0">${esc(c.kicker[L])}</div>
      <h1 class="rv" style="--d:1">${esc(c.title[L])}</h1>
      <div class="orn rv" style="--d:2"><i></i><b></b><i></i></div>
      <p class="rv" style="--d:3">${esc(c.text[L])}</p>
    </div>`;

  const ring = (f, label, ic) => `<div class="ring" style="--f:${f}"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="bg"/><circle cx="60" cy="60" r="52" class="fg" pathLength="100"/></svg><b>${ic || (f === 1 ? '1' : f === .5 ? '½' : '¼')}</b>${label ? `<small>${esc(label)}</small>` : ''}</div>`;

  R.board = (c, L) => `
    ${head(c, L)}
    <div class="grid5">
      ${c.people.map((p, i) => `<article class="card person tap ${rv(2 + i)}">${ring(p.f, '', p.ic)}<h3>${esc(p.name[L])}</h3><p>${esc(p.what[L])}</p></article>`).join('')}
    </div>`;

  R.honor = (c, L) => {
    const left = c.video ? `<div class="hvid rv" style="--d:2"><video class="vid portrait" src="${c.video.src}" poster="${c.video.poster}" controls playsinline preload="none"></video><p class="soft vhint">${esc(c.video.hint[L])}</p></div>`
      : c.journey ? `<div class="journey rv" style="--d:2">${c.journey.map((s, i) => `<div class="jstep"><i>${i + 1}</i><span>${esc(s[L])}</span></div>`).join('')}</div>`
      : `<div class="rv" style="--d:2">${ring(c.f, c.ring[L], c.ic)}</div>`;
    return `<div class="two honor ${c.video ? 'withvid' : ''}">
      <div class="hleft">${left}</div>
      <div class="hright">
        <div class="kicker rv" style="--d:0">${esc(c.kicker[L])}</div>
        <h2 class="rv" style="--d:1">${esc(c.name[L])}</h2>
        <p class="what rv" style="--d:2">${esc(c.what[L])}</p>
        <p class="htext rv" style="--d:3">${esc(c.text[L])}</p>
        ${c.extra ? `<p class="hextra rv" style="--d:4">${esc(c.extra[L])}</p>` : ''}
      </div>
    </div>`;
  };

  R.steps = (c, L) => `
    ${head(c, L)}
    <div class="grid3 sgrid">
      ${c.steps.map((s, i) => `<article class="card step3 ${rv(2 + i)}"><span class="pn">${i + 1}</span><h3>${esc(s.h[L])}</h3><p>${esc(s.p[L])}</p></article>`).join('')}
    </div>
    <p class="bignote soft ${rv(6)}">${esc(c.note[L])}</p>`;

  R.closing = (c, L) => {
    const k = (window.CONFIG && CONFIG.CONTACT) || {};
    return `<div class="center closing">
      <h1 class="rv" style="--d:0">${esc(c.title[L])}</h1>
      <p class="dua rv" dir="rtl" lang="ar" style="--d:1">${esc(c.dua[L])}</p>
      <div class="orn rv" style="--d:2"><i></i><b></b><i></i></div>
      <p class="thanks rv" style="--d:2">${esc(c.thanks[L])}</p>
      <div class="donate rv" style="--d:3">
        <div class="dtxt"><small>${esc(c.phoneL[L])}</small><b class="num">${esc(k.phone || '')}</b></div>
        <div class="dtxt"><small>${esc(c.addrL[L])}</small><b>${(k.address || []).map(esc).join('<br>')}</b></div>
      </div>
    </div>`;
  };

  // ───────── Rendern ─────────
  const NOFRAME = new Set(['hero']);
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
    root.querySelectorAll('.card.tap').forEach(el => el.addEventListener('click', () => {
      const on = el.classList.contains('sel'); el.parentElement.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); if (!on) el.classList.add('sel'); }));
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
      this.wrap.scrollTop = 0; this.fit();
      return this;
    }
  }

  window.Deck = { render, Stage, count: S.length, fmt };
})();
