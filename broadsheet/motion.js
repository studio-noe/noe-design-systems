/* Broadsheet : JS 로 도는 움직임과 그림
   원본 : studio-noe/jtr-40j-course index.html (a69317d) 의 initMaps, sel, setView
          studio-noe/g-lab-v2 index.html (3e903fd) 의 setTab, setView, drawWeeks, openSheet, closeSheet,
          month, drawCharts, calcDraw, buildShot
   값과 순서는 원본 그대로다. 원본은 페이지 전역에 붙어 있었고 여기서는 window.BS 하나로 묶었다.
   원본이 데이터(plan)를 직접 읽던 곳은 인자로 받는다.

   BS.tabs(tablist)              JTR 밑줄 탭. aria-controls 패널을 열고, 좌우 화살표로 옮긴다
   BS.board(section)             G-LAB 밑줄 탭. data-t 와 data-tab 을 잇고, 탭마다 다른 보조 토글(.tabctl)을 띄운다
   BS.views(group, scope)        뷰 토글(.vt). 누른 단추의 data-v 와 같은 [data-view] 만 보인다
   BS.accordion(details)         <details> 를 200ms 로 열고 닫는다 (Web Animations)
   BS.sheet(sheet, scrim, x)     시트와 덮개. open(제목, 날짜, 본문 HTML) / close()
   BS.month(y, m, opt)           달력 한 달 HTML. 목요일 트랙, 일요일 장거리, 대회, 지난 날, 테이퍼
   BS.months(first, last)        시즌이 걸친 달 목록 [[y, m], ...]
   BS.laneTable(my) / BS.distTable(my)   페이스 환산표 두 개 HTML
   BS.calc(lap, lane)            페이스 계산기 결과 HTML
   BS.routeMap(el, route)        Leaflet 흑백 지도에 검정 위 노랑 두 겹 선과 핀
   BS.shot(inner, opt)           화면 밖 지면에 펼쳐 PNG 로 굽는다 (html2canvas) */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ── JTR 탭. 고르면 포커스도 옮기고, 지도는 보일 때 그린다 ── */
  const tabs = (list, onSel) => {
    const ts = [...list.querySelectorAll('[role=tab]')];
    const sel = t => {
      ts.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on);
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
      t.focus();
      setTimeout(() => onSel?.(t), 60);
    };
    ts.forEach((t, i) => {
      t.addEventListener('click', () => sel(t));
      t.addEventListener('keydown', e => {
        let n = null;
        if (e.key === 'ArrowRight') n = ts[(i + 1) % ts.length];
        if (e.key === 'ArrowLeft') n = ts[(i - 1 + ts.length) % ts.length];
        if (n) { e.preventDefault(); sel(n); }
      });
    });
    return sel;
  };

  /* ── G-LAB 탭. 화살표 키는 없다(원본 그대로) ── */
  const board = root => {
    const setTab = t => {
      root.querySelectorAll('.tabs [role=tab]').forEach(b => {
        const on = b.dataset.t === t;
        b.setAttribute('aria-selected', on);
        root.querySelector(`[data-tab="${b.dataset.t}"]`).hidden = !on;
      });
      root.querySelectorAll('.tabctl [data-for]').forEach(c => { c.hidden = c.dataset.for !== t; });
    };
    root.querySelectorAll('.tabs [role=tab]').forEach(b => b.addEventListener('click', () => setTab(b.dataset.t)));
    return setTab;
  };

  /* ── 뷰 토글. JTR 은 id(vm, vg)로, G-LAB 은 data-v 로 이었다. 여기서는 data-v 하나로 받는다 ── */
  const views = (group, scope = document, onSet) => {
    const set = v => {
      group.querySelectorAll('button[data-v]').forEach(b => {
        const on = b.dataset.v === v;
        b.setAttribute('aria-pressed', on);
        scope.querySelectorAll(`[data-view="${b.dataset.v}"]`).forEach(x => { x.hidden = !on; });
      });
      setTimeout(() => onSet?.(v), 60);
    };
    group.addEventListener('click', e => { const b = e.target.closest('button[data-v]'); if (b) set(b.dataset.v); });
    return set;
  };

  /* ── 아코디언. details 는 높이 전환을 지원하지 않아 직접 애니메이션한다.
     진행 중에만 overflow:hidden. 닫을 때는 끝난 뒤에 open 을 끈다 ── */
  const accordion = d => {
    const sum = d.querySelector('summary');
    let anim = null;
    sum.addEventListener('click', e => {
      if (reduce.matches) return;
      e.preventDefault();
      if (anim) anim.cancel();
      const from = d.offsetHeight;
      const opening = !d.open;
      if (opening) d.open = true;
      const to = opening ? d.scrollHeight : sum.offsetHeight;
      d.style.overflow = 'hidden';
      anim = d.animate({ height: [from + 'px', to + 'px'] },
        { duration: 200, easing: 'cubic-bezier(.2,.8,.2,1)' });
      anim.onfinish = () => { anim = null; d.style.overflow = ''; if (!opening) d.open = false; };
    });
  };

  /* ── 시트. 움직임은 CSS(.open)가 맡는다 : 시트 200ms cubic-bezier(.2,.8,.2,1), 덮개 160ms linear.
     열 때 포커스를 닫기 단추로, 닫으면 연 자리로 돌려준다. Esc 와 덮개 누르기로 닫힌다 ── */
  const sheet = (sh, scrim, opt = {}) => {
    const t = opt.title || sh.querySelector('h3'), d = opt.date || sh.querySelector('.wd'),
      bd = opt.body || sh.querySelector('.sheet-bd'), x = opt.close || sh.querySelector('.sheet-hd button');
    let lastFocus = null;
    const open = (title, date, html) => {
      lastFocus = document.activeElement;
      t.textContent = title; d.textContent = date; bd.innerHTML = html;
      sh.classList.add('open'); scrim.classList.add('open');
      document.body.style.overflow = 'hidden';
      sh.scrollTop = 0;
      x.focus();
    };
    const close = () => {
      sh.classList.remove('open'); scrim.classList.remove('open');
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    };
    x.addEventListener('click', close);
    scrim.addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && sh.classList.contains('open')) close(); });
    return { open, close };
  };

  /* ── 달력 한 달. m 은 1~12.
     opt.marks : { 'YYYY-MM-DD': { n, kind:'t'|'l', label, race, thu } }  (목요일 t, 일요일 l)
     opt.today, opt.upcoming(이번 주 번호), opt.taperFrom, opt.taperTo, opt.span('17~19주차') ── */
  const DOW = ['일', '월', '화', '수', '목', '금', '토'];
  const dw = d => DOW[new Date(d + 'T00:00:00Z').getUTCDay()];
  const month = (y, m, opt) => {
    const { marks = {}, today = '', upcoming = 0, taperFrom = '9', taperTo = '0', span = '' } = opt;
    const start = new Date(y, m - 1, 1).getDay();
    const days = new Date(y, m, 0).getDate();
    const cells = [];
    for (let i = 0; i < start; i++) cells.push('<td></td>');
    for (let d = 1; d <= days; d++) {
      const iso = `${y}-${pad(m)}-${pad(d)}`;
      const k = marks[iso];
      const cls = [k && k.n === upcoming ? 'on' : '', iso < today ? 'past' : '',
        iso >= taperFrom && iso <= taperTo ? 'taper' : ''].filter(Boolean).join(' ');
      let inner = `<b>${d}</b>`;
      if (k) {
        inner += `<i class="${k.kind}"><u>${k.n}w</u>${esc(k.label)}</i>`;
        if (k.kind === 'l' && k.race) inner += `<i class="r" title="${esc(k.race)}">${esc(k.race)}</i>`;
        inner = `<button type="button" class="daybtn" data-w="${k.n}" data-k="${k.kind}"
        aria-label="${k.n}주차 ${k.kind === 'l' ? '일요일 장거리' : dw(k.thu) + '요일 트랙'} 훈련표 열기">${inner}</button>`;
      }
      cells.push(`<td class="${cls}">${inner}</td>`);
    }
    while (cells.length % 7) cells.push('<td></td>');
    const rows = [];
    for (let i = 0; i < cells.length; i += 7) rows.push(`<tr>${cells.slice(i, i + 7).join('')}</tr>`);
    return `<div class="mo">
      <button type="button" class="mnav" data-d="-1" aria-label="이전 달">&larr;</button>
      <h3>${y}.${m}${span ? `<span>/ ${span}</span>` : ''}</h3>
      <button type="button" class="mnav" data-d="1" aria-label="다음 달">&rarr;</button>
    </div>
    <table class="cal"><thead><tr>${DOW.map(d => `<th>${d}</th>`).join('')}</tr></thead>
    <tbody>${rows.join('')}</tbody></table>`;
  };
  const months = ([y0, m0], [y1, m1]) => {
    const out = [];
    for (let y = y0, m = m0; y < y1 || (y === y1 && m <= m1); m === 12 ? (m = 1, y++) : m++) out.push([y, m]);
    return out;
  };

  /* ── 페이스 환산. 트랙 레인마다 한 바퀴 길이가 다르다 ── */
  const LANES = [400, 407, 415, 423, 430.7, 438.6, 446.5, 454.4];
  const clk = t => { t = Math.round(t); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const hms = t => { t = Math.round(t);
    return `${Math.floor(t / 3600)}:${String(Math.floor(t % 3600 / 60)).padStart(2, '0')}'${String(t % 60).padStart(2, '0')}"`; };
  const sec = m => Number.isInteger(m) ? `${m}초` : `${m.toFixed(1)}초`;
  const paces = (from, to) => { const out = []; for (let p = from; p <= to; p += 5) out.push(p); return out; };
  const tbl = (head, rows) =>
    `<div class="scroller"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
  /* my : 내 조 km 페이스(초)를 5초 단위로 반올림한 값. 그 줄에 연한 노랑. 30초마다 half */
  const rowCls = my => p => [p % 30 === 0 ? 'half' : '', p === my ? 'on' : ''].filter(Boolean).join(' ');
  const laneTable = (my = -1) => tbl(
    '<th>페이스</th>' + LANES.map((l, i) => `<th>${i + 1}레인<s>${l}m</s></th>`).join('') + '<th>풀코스</th>',
    paces(180, 360).map(p => `<tr class="${rowCls(my)(p)}"><td>${clk(p)}</td>`
      + LANES.map(l => `<td class="n">${clk(p * l / 1000)}</td>`).join('')
      + `<td class="n">${hms(p * 42.195)}</td></tr>`).join(''));
  const distTable = (my = -1) => tbl(
    '<th>페이스</th><th>100m</th><th>200m</th><th>300m</th><th>400m</th><th>5km</th><th>10km</th>',
    paces(180, 420).map(p => `<tr class="${rowCls(my)(p)}"><td>${clk(p)}</td>`
      + [.1, .2, .3, .4].map(d => `<td class="n">${sec(p * d)}</td>`).join('')
      + `<td class="n">${clk(p * 5)}</td><td class="n">${clk(p * 10)}</td></tr>`).join(''));
  const calc = (lap, lane = 0) => {
    if (!(lap > 0)) return '<p class="calcnote">랩타임을 넣으면 환산된다.</p>';
    const p = lap * 1000 / LANES[lane];   // km 당 초
    return `
    <p class="calcpace"><b>${clk(p)}</b><span>/ km &nbsp;/&nbsp; 한 바퀴 ${LANES[lane]}m</span></p>
    ${tbl(LANES.map((l, i) => `<th>${i + 1}레인<s>${l}m</s></th>`).join(''),
      `<tr>${LANES.map((l, i) =>
        `<td class="n${i === lane ? ' me' : ''}">${(p * l / 1000).toFixed(1)}초</td>`).join('')}</tr>`)}
    ${tbl('<th>1km</th><th>3km</th><th>5km</th><th>10km</th><th>하프</th><th>풀코스</th>',
      `<tr><td class="n">${clk(p)}</td><td class="n">${clk(p * 3)}</td><td class="n">${clk(p * 5)}</td>`
      + `<td class="n">${clk(p * 10)}</td><td class="n">${hms(p * 21.0975)}</td>`
      + `<td class="n">${hms(p * 42.195)}</td></tr>`)}`;
  };

  /* ── 지도. 타일은 CSS 가 흑백으로 끌고 온다(grayscale 1, contrast .92, brightness 1.06).
     선은 검정 3.5 위에 노랑 1.6 을 겹친다. 핀은 흰 바탕 검은 테두리, s 는 검정, p 는 노랑.
     route : { line: [[lat, lng], ...], mk: [[lat, lng, '이름', 's'|'p'|'e'], ...] } ── */
  const routeMap = (el, r) => {
    if (!window.L || el._done || !el.offsetParent) return null;
    el._done = true;
    const m = L.map(el, { scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(m);
    const pl = L.polyline(r.line, { color: '#000', weight: 3.5, opacity: .9 }).addTo(m);
    L.polyline(r.line, { color: '#ffc800', weight: 1.6, opacity: 1 }).addTo(m);
    r.mk.forEach(p => {
      L.marker([p[0], p[1]], { icon: L.divIcon({ className: '',
        html: '<span class="pinlab ' + p[3] + '">' + p[2] + '</span>', iconSize: null }) }).addTo(m);
    });
    m.fitBounds(pl.getBounds(), { padding: [26, 26] });
    return m;
  };

  /* ── 공유 이미지. 화면 밖(.shot, left -20000px)에 표를 자연 폭으로 펼친 뒤 굽는다. 잘리는 열이 없다.
     opt.head : 맨 위 줄 HTML, opt.foot : [왼쪽, 오른쪽] 아랫줄 ── */
  const shot = async (inner, opt = {}) => {
    const s = document.createElement('div');
    s.className = 'shot';
    s.innerHTML = `<div class="shot-top">${opt.head || ''}</div>` + inner
      + `<div class="shot-bot"><span>${opt.foot?.[0] || ''}</span><span>${opt.foot?.[1] || ''}</span></div>`;
    (opt.root || document.body).appendChild(s);
    try {
      // 지면 폭을 표에 딱 맞춘다. 남는 여백이 생기지 않는다.
      const tw = [...s.querySelectorAll('table')].map(t => t.scrollWidth);
      s.style.width = (tw.length ? Math.max(...tw) : 460) + 64 + 'px';
      return await html2canvas(s, { backgroundColor: '#ffffff', scale: 2, logging: false });
    } finally { s.remove(); }
  };

  window.BS = { tabs, board, views, accordion, sheet, month, months, dw, LANES, clk, hms, sec, paces,
    laneTable, distTable, calc, routeMap, shot, esc };
})();
