(() => {
  const EN = document.documentElement.lang === 'en', L = (id, en) => EN ? en : id, LOKAL = EN ? 'en-US' : 'id-ID';
  const root = document.documentElement, body = document.body;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* Mode terang dan gelap */
  $('#tema').addEventListener('click', () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    try { localStorage.setItem('tema', t); } catch (e) {}
  });

  /* Grafik */
  const tip = document.body.appendChild(el('div', 'tip')); tip.setAttribute('role', 'presentation');
  const showTip = (e, head, lines) => {
    tip.replaceChildren(el('b', '', head), ...lines.map(x => el('span', '', x)).flatMap((x, i) => i ? [el('br'), x] : [x]));
    tip.classList.add('on');
    const w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, e.clientX + 14)) + 'px';
    tip.style.top = (e.clientY - h - 12 < 8 ? e.clientY + 18 : e.clientY - h - 12) + 'px';
  };
  const hideTip = () => tip.classList.remove('on');
  addEventListener('scroll', hideTip, { passive: true });
  const fmt = (v, c) => {
    const s = Math.abs(v).toLocaleString(LOKAL, { minimumFractionDigits: c.f, maximumFractionDigits: c.f });
    return (v < 0 ? '−' : c.p ? '+' : '') + (c.a || '') + s + (c.z || '');
  };

  function bars(c) {
    const f = document.createDocumentFragment(), two = !!c.s;
    const vals = c.d.flatMap(r => two ? [r[1], r[2]] : [r[1]]);
    const lo = Math.min(0, ...vals), hi = Math.max(c.m || 0, 0, ...vals), span = hi - lo, zero = -lo / span * 100;
    c.d.forEach(r => {
      const row = el('div', 'br'); row.append(el('span', '', r[0]));
      const tr = el('div', 'tr' + (two ? ' two' : '')); tr.style.setProperty('--z', zero + '%');
      if (lo < 0) tr.style.setProperty('--ml', '3.6rem');
      (two ? [[r[1], 0], [r[2], 1]] : [[r[1], r[2]]]).forEach(([v, h]) => {
        const line = el('div'), b = el('i', (h ? 'h' : '') + (v < 0 ? ' neg' : '')), u = el('u', '', fmt(v, c)), w = Math.abs(v) / span * 100;
        b.style.width = w + '%'; b.style.left = (v < 0 ? zero - w : zero) + '%';
        if (v < 0) u.style.right = `calc(${100 - zero + w}% + 7px)`; else u.style.left = `calc(${zero + w}% + 7px)`;
        line.append(b, u); tr.append(line);
      });
      row.append(tr);
      const lines = two ? c.s.map((s, i) => `${s}: ${fmt(r[i + 1], c)}`) : [fmt(r[1], c), ...(r[3] ? [r[3]] : [])];
      row.addEventListener('pointermove', e => showTip(e, r[0], lines));
      row.addEventListener('pointerleave', hideTip);
      f.append(row);
    });
    return f;
  }

  function line(c, W) {
    const NS = 'http://www.w3.org/2000/svg', H = 270, L = 46, R = 14, T = 14, B = 30;
    const s = (t, a, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; return e; };
    const vals = c.d.flatMap(r => [r[1], r[2]]), step = 1000, lo = Math.floor(Math.min(...vals) / step) * step - step, hi = Math.ceil(Math.max(...vals) / step) * step;
    const x = i => L + i * (W - L - R) / (c.d.length - 1), y = v => T + (hi - v) * (H - T - B) / (hi - lo);
    const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${c.t}. ${c.r}` });
    for (let v = lo; v <= hi; v += step) svg.append(s('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: 'var(--line)' }), s('text', { x: L - 8, y: y(v) + 5, 'text-anchor': 'end' }, v.toLocaleString(LOKAL)));
    c.d.forEach((r, i) => { if (W > 430 || i % 2 === 0) svg.append(s('text', { x: x(i), y: H - 8, 'text-anchor': 'middle' }, r[0])); });
    const cross = s('line', { y1: T, y2: H - B, stroke: 'var(--muted)', opacity: 0 }); svg.append(cross);
    [[1, 'var(--ink)'], [2, 'var(--c-hi)']].forEach(([k, col]) => {
      svg.append(s('path', { d: 'M' + c.d.map((r, i) => `${x(i)} ${y(r[k])}`).join('L'), fill: 'none', stroke: col, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...(k === 2 ? { 'stroke-dasharray': '6 5' } : {}) }));
    });
    const dots = [1, 2].map(k => { const o = s('circle', { r: 5, fill: k === 1 ? 'var(--ink)' : 'var(--c-hi)', stroke: 'var(--card)', 'stroke-width': 2, opacity: 0 }); svg.append(o); return o; });
    svg.addEventListener('pointermove', e => {
      const b = svg.getBoundingClientRect(), i = Math.max(0, Math.min(c.d.length - 1, Math.round(((e.clientX - b.left) / b.width * W - L) / ((W - L - R) / (c.d.length - 1))))), r = c.d[i];
      cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.setAttribute('opacity', .6);
      dots.forEach((o, k) => { o.setAttribute('cx', x(i)); o.setAttribute('cy', y(r[k + 1])); o.setAttribute('opacity', 1); });
      showTip(e, r[0], c.s.map((n, k) => `${n}: ${fmt(r[k + 1], c)}`));
    });
    svg.addEventListener('pointerleave', () => { hideTip(); cross.setAttribute('opacity', 0); dots.forEach(o => o.setAttribute('opacity', 0)); });
    return svg;
  }

  function table(c) {
    const d = el('details'), sc = el('div', 'scroll'), t = el('table'), hd = t.createTHead().insertRow(), tb = t.createTBody();
    const note = !c.s && c.d.some(r => r[3]);
    [L('Kelompok', 'Group'), ...(c.s || [L('Nilai', 'Value')]), ...(note ? [L('Keterangan', 'Note')] : [])].forEach(h => { const th = el('th', '', h); th.scope = 'col'; hd.append(th); });
    c.d.forEach(r => { const tr = tb.insertRow(); [r[0], fmt(r[1], c), ...(c.s ? [fmt(r[2], c)] : note ? [r[3] || ''] : [])].forEach(v => { tr.insertCell().textContent = v; }); });
    sc.append(t); d.append(el('summary', '', L('Lihat tabel data', 'View data table')), sc); return d;
  }

  $$('.viz').forEach(box => {
    const set = GRAFIK[box.dataset.viz]; if (!set) return;
    const tabs = el('div', 'tabs'), out = el('div'); tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', L('Pilih sisi data', 'Choose a view of the data')); out.setAttribute('aria-live', 'polite');
    let now = 0, width = 0;
    const draw = () => {
      const c = set[now], plot = el('div', 'plot');
      out.replaceChildren(el('h4', '', c.t), el('p', 'unit', c.u));
      if (c.s) { const lg = el('div', 'lg' + (c.g ? ' ln' : '')); c.s.forEach((n, i) => { const s = el('span'); s.append(el('i', i ? 'h' : 'a'), n); lg.append(s); }); out.append(lg); }
      plot.append(c.g ? line(c, Math.max(300, width || 620)) : bars(c));
      out.append(plot, el('p', 'read', c.r), table(c));
    };
    set.forEach((c, i) => {
      const b = el('button', '', c.n); b.type = 'button'; b.setAttribute('aria-pressed', i === 0);
      b.addEventListener('click', () => { now = i; hideTip(); $$('button', tabs).forEach((x, k) => x.setAttribute('aria-pressed', k === i)); draw(); });
      tabs.append(b);
    });
    box.replaceChildren(tabs, out); draw();
    new ResizeObserver(() => { const w = Math.round(out.clientWidth); if (w && Math.abs(w - width) > 4) { width = w; if (set[now].g) draw(); } }).observe(out);
  });

  /* Halaman studi kasus memakai alamat #karya-... */
  const cases = $$('.case'), links = $$('.nav a, .dock a'), title = document.title, lain = $('.lang a:not([aria-current])');
  const mark = id => links.forEach(a => { const on = a.hash === '#' + id; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
  function route(first) {
    const h = decodeURIComponent(location.hash.slice(1)), c = cases.find(x => x.id === h);
    body.classList.toggle('in-case', !!c); hideTip();
    lain.hash = location.hash; // ganti bahasa tanpa pindah bagian
    cases.forEach(x => x.classList.toggle('on', x === c));
    document.title = c ? `${c.dataset.judul} | Diaz Naufal Argani` : title;
    if (c) { scrollTo({ top: 0, behavior: 'instant' }); mark('karya'); if (!first) $('h2', c).focus({ preventScroll: true }); return; }
    const t = h && document.getElementById(h);
    if (t) requestAnimationFrame(() => t.scrollIntoView({ behavior: 'instant' }));
  }
  addEventListener('hashchange', () => route(false)); route(true);
  const spy = new IntersectionObserver(es => { if (!body.classList.contains('in-case')) es.forEach(e => e.isIntersecting && mark(e.target.id)); }, { rootMargin: '-40% 0px -55% 0px' });
  $$('.home [data-spy]').forEach(x => spy.observe(x));

  /* Saring karya menurut alat */
  const grid = $('.works'), count = $('#jumlah');
  $$('.filter .chip').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.f; let n = 0;
    $$('.filter .chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.work', grid).forEach(w => { const ok = !k || w.dataset.alat.split(' ').includes(k); w.hidden = !ok; n += ok; });
    grid.classList.toggle('filtered', !!k);
    count.textContent = L(`${n} studi kasus ditampilkan`, `${n} case studies shown`);
  }));

  /* Perbesar gambar */
  const dlg = $('#lihat'), big = $('img', dlg), cap = $('figcaption', dlg);
  $$('.zoom').forEach(z => z.addEventListener('click', () => {
    const i = $('img', z); big.src = i.currentSrc || i.src; big.alt = i.alt; cap.textContent = z.dataset.ket || i.alt;
    big.classList.toggle('fit', i.naturalHeight <= i.naturalWidth * 1.1);
    dlg.showModal();
  }));
  $$('[data-lihat]').forEach(b => b.addEventListener('click', () => { big.src = b.dataset.lihat; big.alt = cap.textContent = b.dataset.ket; big.classList.add('fit'); dlg.showModal(); }));
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('button')) dlg.close(); });

  /* Salin email */
  $$('[data-salin]').forEach(b => b.addEventListener('click', async () => {
    const asal = b.textContent;
    try { await navigator.clipboard.writeText(b.dataset.salin); b.textContent = L('Tersalin', 'Copied'); } catch (e) { b.textContent = L('Salin manual', 'Copy manually'); }
    setTimeout(() => { b.textContent = asal; }, 1800);
  }));
})();
