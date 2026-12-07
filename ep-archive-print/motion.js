/* Eunpyeong Mountain Archive Print : JS 로 도는 움직임과 그림
   원본 : studio-noe/ep_mt_archive main@8e03a30 의 index.html <script> (인쇄면 웹판)
   값과 계산 순서는 원본 그대로다. 원본은 페이지 전역에 붙어 있었고 여기서는 window.EPPRINT 하나로 묶었다.
   바뀐 것은 둘뿐이다.
   - 미디어와 경계 지도 주소 : 원본은 'web/'+이름, 'print/boundary.svg' 로 박혀 있다. 여기서는 opts.media(p), opts.boundary 로 받는다
   - DOM 이 없으면 건너뛴다 : 컴포넌트 미리보기가 페이지 일부만 쓰기 때문이다. 다 있으면 원본과 똑같이 돈다

   EPPRINT.mount(opts)   페이지 전체. 원본 id 그대로 찾는다(bar, plot, prof, strip, mhold, spec, lb 등)
     opts.D              window.D (assets/data.js)
     opts.media(p)       컷 한 장의 주소
     opts.boundary       경계 지도 SVG 주소
   돌려주는 것 : { PH, SEL, openLb, fitCascade, frame, count, scrub } */
(() => {
  function mount(o) {
    const $ = id => document.getElementById(id);
    const D = o.D;
    const PH = D.photos.slice().sort((a, b) => a.km - b.km);
    const T = D.total, PR = D.prof;
    const EMIN = Math.min(...PR.map(p => p[1])), EMAX = Math.max(...PR.map(p => p[1]));
    const VW = 1000, VH = 220;                      /* 화면은 인쇄(100)보다 높게 쓴다 */
    const X = km => km / T * VW;
    const Y = e => VH - (e - EMIN) / (EMAX - EMIN) * (VH - 34) - 17;
    const eleAt = km => {
      if (km <= PR[0][0]) return PR[0][1];
      const last = PR[PR.length - 1];
      if (km >= last[0]) return last[1];
      for (let i = 1; i < PR.length; i++) if (PR[i][0] >= km) {
        const [k0, e0] = PR[i - 1], [k1, e1] = PR[i];
        return e0 + (e1 - e0) * (km - k0) / (k1 - k0);
      }
      return last[1];
    };
    const line = PR.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(2) + ',' + Y(p[1]).toFixed(2)).join(' ');
    const src = o.media || (p => 'web/' + p.n + (p.t === 'v' ? '.mp4' : '.jpg'));

    const nP = D.photos.filter(p => p.t === 'p').length;
    const nV = D.photos.filter(p => p.t === 'v').length;
    const n10 = D.photos.filter(p => p.d === 10).length;
    const n7 = D.photos.filter(p => p.d === 7).length;

    /* ── 바닥 진행 막대 : 스크롤한 만큼 능선 모양으로 채운다. 숫자는 붙이지 않는다 ── */
    const barEl = $('bar');
    if (barEl) barEl.innerHTML =
      '<svg viewBox="0 0 ' + VW + ' ' + VH + '" preserveAspectRatio="none">' +
      '<clipPath id="bclip"><rect id="bfill" x="0" y="0" width="0" height="' + VH + '"/></clipPath>' +
      '<path class="fl" d="' + line + ' L' + VW + ',' + VH + ' L0,' + VH + ' Z"/>' +
      '<path class="bg" d="' + line + '"/>' +
      '<g clip-path="url(#bclip)">' +
      '<path class="fl" d="' + line + ' L' + VW + ',' + VH + ' L0,' + VH + ' Z"/>' +
      '<path class="bg" d="' + line + '" style="opacity:1"/>' +
      '</g></svg>';
    const bfill = $('bfill');

    /* ── 고도 그래프 ── 150m 안에 몰린 컷은 점 하나로. 대표는 묶음 중 심박이 가장 높은 컷, 7월이 절반 넘으면 찬 원 */
    const plot = $('plot'), prof = $('prof'), cur = $('cur'), read = $('read'), peep = $('peep');
    const MERGE_KM = .15, DOTS = [], DOT_OF = [];
    PH.forEach((p, i) => {
      let g = DOTS[DOTS.length - 1];
      if (!g || p.km - PH[g.i0].km > MERGE_KM) DOTS.push(g = { i0: i, idx: [] });
      g.idx.push(i);
    });
    DOTS.forEach(g => {
      g.rep = g.idx.reduce((a, b) => PH[b].hr > PH[a].hr ? b : a);
      g.jul = g.idx.filter(i => PH[i].d === 7).length * 2 > g.idx.length;
      g.idx.forEach(i => DOT_OF[i] = g.rep);
    });
    if (plot) plot.insertAdjacentHTML('afterbegin',
      '<svg viewBox="0 0 ' + VW + ' ' + VH + '" preserveAspectRatio="none">' +
      '<path class="area" d="' + line + ' L' + VW + ',' + VH + ' L0,' + VH + ' Z"/>' +
      '<path class="ln" d="' + line + '"/></svg>' +
      /* 점은 늘어나는 viewBox 밖에 따로 그린다. 자리만 % 로, 모양은 px 그대로 */
      '<svg class="dots">' +
      DOTS.map(g => {
        const p = PH[g.rep], x = (X(p.km) / VW * 100).toFixed(2) + '%', y = (Y(eleAt(p.km)) / VH * 100).toFixed(2) + '%';
        const r = (p.hr - 120) / 60 > .6 ? 3.6 : 2.6;
        return '<svg x="' + x + '" y="' + y + '" overflow="visible"><circle class="cut' + (g.jul ? ' j' : '') + '" data-i="' + g.rep + '" r="' + r + '"/></svg>';
      }).join('') + '</svg>');
    if ($('axis')) $('axis').innerHTML =
      [0, 5, 10, 15, T].map((k, i, a) => {
        const first = i === 0, last = i === a.length - 1;
        const pos = first ? 'left:0' : last ? 'right:0' : 'left:' + (k / T * 100).toFixed(2) + '%';
        return '<span style="' + pos + (first || last ? ';transform:none' : '') + '">' + (last ? T.toFixed(2) + ' km' : k) + '</span>';
      }).join('');
    if ($('legend')) $('legend').innerHTML =
      '<span><b>' + D.photos.length + '</b> CUTS</span>' +
      '<span>PHOTO <b>' + nP + '</b> / VIDEO <b>' + nV + '</b></span>' +
      '<span>OCTOBER <b>' + n10 + '</b> (&#9675;) / JULY <b>' + n7 + '</b> (&#9679;)</span>' +
      '<span>큰 점 = 고심박</span>';

    let nearEl = null;
    function scrub(clientX) {
      const r = plot.getBoundingClientRect();
      const fx = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
      const km = fx * T, ele = eleAt(km);
      let best = PH[0], bd = Infinity, bi = 0;
      PH.forEach((p, i) => { const d = Math.abs(p.km - km); if (d < bd) { bd = d; best = p; bi = i; } });
      prof.classList.add('live');
      cur.style.left = (fx * 100) + '%';
      cur.style.setProperty('--y', (Y(ele) / VH * 100) + '%');
      read.style.left = (fx * 100) + '%';
      read.style.top = (Y(ele) / VH * 100) + '%';
      read.innerHTML = '<b>' + km.toFixed(2) + ' km</b> &nbsp;' + Math.round(ele) + ' m &nbsp;&#9829;' + best.hr;
      /* 썸네일은 400m 안에 컷이 있을 때만. 커서 반대쪽 모서리로 */
      if (bd < .4) {
        peep.style.display = '';
        if (fx > .5) { peep.style.left = '4px'; peep.style.right = 'auto'; }
        else { peep.style.right = '4px'; peep.style.left = 'auto'; }
        if (peep.dataset.n !== best.n) {
          peep.dataset.n = best.n;
          peep.innerHTML = '<span class="f">' + (best.t === 'v'
            ? '<video src="' + src(best) + '" muted playsinline autoplay loop></video>'
            : '<img src="' + src(best) + '" alt="">') + '</span>' +
            '<span>' + best.km.toFixed(2) + ' km / ' + best.hr + ' bpm / ' + best.tm + '</span>';
        }
        const el = plot.querySelector('.cut[data-i="' + DOT_OF[bi] + '"]');
        if (nearEl !== el) { if (nearEl) nearEl.classList.remove('near'); nearEl = el; if (el) el.classList.add('near'); }
      } else {
        peep.style.display = 'none';
        if (nearEl) { nearEl.classList.remove('near'); nearEl = null; }
      }
    }
    if (plot) {
      plot.addEventListener('pointermove', e => scrub(e.clientX));
      plot.addEventListener('pointerdown', e => { plot.setPointerCapture(e.pointerId); scrub(e.clientX); });
      plot.addEventListener('pointerleave', () => {
        prof.classList.remove('live');
        if (nearEl) { nearEl.classList.remove('near'); nearEl = null; }
      });
      plot.addEventListener('click', e => {
        const c = e.target.closest('.cut');
        if (c) openLb(PH[+c.dataset.i], PH);
      });
    }

    /* ── 사진 띠 : 인쇄물과 같은 열 장. 코스를 10등분, 각 구간에서 심박이 가장 높은 10/25 본촬영 세로 사진 ── */
    const SEL = (function () {
      const LAND = new Set(['IMG_8831', 'IMG_8837', 'IMG_8866', 'IMG_8890', 'IMG_8902', 'IMG_8998', 'IMG_9054']);
      const pool = PH.filter(p => p.d === 10 && p.t === 'p' && !LAND.has(p.n));
      const seg = T / 10, out = [];
      for (let i = 0; i < 10; i++) {
        const c = pool.filter(p => p.km >= i * seg && p.km < (i + 1) * seg).sort((a, b) => b.hr - a.hr);
        if (c[0]) out.push(c[0]);
      }
      return out;
    })();
    const strip = $('strip');
    if (strip) {
      strip.innerHTML = SEL.map((p, i) =>
        '<button class="pcell" data-s="' + i + '">' +
        '<img src="' + src(p) + '" alt="' + p.km.toFixed(2) + 'km 지점" loading="lazy">' +
        '<div class="pc"><b>' + String(i + 1).padStart(2, '0') + '</b>' + p.km.toFixed(2) + ' km &nbsp;' + p.hr + ' bpm</div>' +
        '</button>').join('');
      strip.addEventListener('click', e => {
        const c = e.target.closest('.pcell');
        if (c && !strip.dataset.moved) openLb(SEL[+c.dataset.s], SEL);
      });
      /* 가운데 온 컷만 색을 되찾는다(hover 없는 기기) */
      (function () {
        let q = false;
        const lit = () => {
          q = false;
          const mid = strip.scrollLeft + strip.clientWidth / 2;
          let best = null, bd = Infinity;
          for (const c of strip.children) {
            const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
            if (d < bd) { bd = d; best = c; }
          }
          for (const c of strip.children) c.classList.toggle('lit', c === best);
        };
        strip.addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(lit); } });
        addEventListener('resize', lit);
        lit();
      })();
      /* 끌어서 넘기기 */
      (function () {
        let down = false, sx = 0, sl = 0;
        strip.addEventListener('pointerdown', e => {
          down = true; sx = e.clientX; sl = strip.scrollLeft;
          delete strip.dataset.moved; strip.classList.add('drag');
        });
        addEventListener('pointermove', e => {
          if (!down) return;
          const d = e.clientX - sx;
          if (Math.abs(d) > 6) strip.dataset.moved = '1';
          strip.scrollLeft = sl - d;
        });
        addEventListener('pointerup', () => {
          if (!down) return;
          down = false; strip.classList.remove('drag');
          setTimeout(() => { delete strip.dataset.moved; }, 40);
        });
      })();
    }

    /* ── 트랙 전도 : boundary.svg 를 가져와 색만 떼고 끼운다. 투영이 CRT 화면의 mapXY 와 같다 ── */
    const MK = D.map.k;
    const mapXY = (la, lo) => [(lo - MK[2]) * MK[3], (MK[1] - la) * MK[4]];
    const NS = 'http://www.w3.org/2000/svg';
    const mhold = $('mhold'), mread = $('mread');
    const mapReady = !mhold ? Promise.resolve() : fetch(o.boundary || 'print/boundary.svg').then(r => r.text()).then(svg => {
      svg = svg.replace(/#CD4E37/g, 'currentColor')
        .replace(/\swidth="[\d.]+mm"\s+height="[\d.]+mm"/, '');
      mhold.insertAdjacentHTML('afterbegin', svg);
      const el = mhold.querySelector('svg');
      if (!el) return;
      const g = document.createElementNS(NS, 'g');
      PH.forEach((p, i) => {
        const [x, y] = mapXY(p.lat, p.lon);
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('class', 'mcut');
        c.setAttribute('cx', x.toFixed(1));
        c.setAttribute('cy', y.toFixed(1));
        c.setAttribute('r', p.t === 'v' ? 3.4 : 2.6);
        c.dataset.i = i;
        g.appendChild(c);
      });
      el.appendChild(g);
      /* 트랙이 그려지는 애니메이션 */
      const tr = [...el.querySelectorAll('#track path')];
      tr.forEach(p => {
        const L = p.getTotalLength();
        p.style.strokeDasharray = L;
        p.style.strokeDashoffset = L;
        p.style.transition = 'stroke-dashoffset 2.6s cubic-bezier(.3,.7,.2,1)';
      });
      new IntersectionObserver((es, ob) => es.forEach(e => {
        if (!e.isIntersecting) return;
        tr.forEach(p => { p.style.strokeDashoffset = 0; });
        setTimeout(() => $('map').classList.add('shown'), 900);
        ob.disconnect();
      }), { threshold: .25 }).observe(el);
      /* 축척 막대. x 와 y 의 지상 1단위가 같게 만든 투영이라 s 하나로 환산된다 */
      const vb = (el.getAttribute('viewBox') || '0 0 1080 1661').split(/[\s,]+/).map(Number);
      if ($('scbar')) $('scbar').style.width = (1000 / (111320 / MK[4]) / vb[2] * 100).toFixed(2) + '%';
      el.addEventListener('pointermove', e => {
        const c = e.target.closest('.mcut');
        if (!c) { mread.style.opacity = 0; return; }
        const p = PH[+c.dataset.i], r = mhold.getBoundingClientRect();
        mread.style.left = (e.clientX - r.left) + 'px';
        mread.style.top = (e.clientY - r.top) + 'px';
        mread.style.opacity = 1;
        mread.textContent = p.km.toFixed(2) + ' km / ' + p.hr + ' bpm / ' + (p.d === 10 ? '10월' : '7월') + ' ' + p.tm;
      });
      el.addEventListener('pointerleave', () => { mread.style.opacity = 0; });
      el.addEventListener('click', e => {
        const c = e.target.closest('.mcut');
        if (c) openLb(PH[+c.dataset.i], PH);
      });
    });
    /* 바탕 지형 켜고 끄기 */
    const bmtog = $('bmtog');
    if (bmtog) bmtog.addEventListener('click', () => {
      const off = $('map').classList.toggle('nobm');
      bmtog.setAttribute('aria-pressed', String(!off));
    });

    /* ── 숫자와 명세 ── */
    if ($('cutline')) $('cutline').innerHTML = 'PHOTO ' + nP + ' / VIDEO ' + nV + '<br>OCTOBER ' + n10 + ' / JULY ' + n7;
    const SPEC = [
      ['본촬영', ['2026.10.25 (일) 08:23:28-14:56:36',
        '21.25 km / 달린 시간 4시간 52분 / 누적 상승 1,171 m',
        '평균 심박 141 bpm / 최고 심박 180 bpm',
        '고도 18-233 m']],
      ['답사', ['2026.07.12 (일) 06:12-11:34',
        '22.99 km / 달린 시간 4시간 52분 / 누적 상승 949 m',
        '평균 심박 153 bpm / 최고 심박 180 bpm',
        '고도 0-232 m']],
      ['기록', [D.photos.length + '컷 (사진 ' + nP + ' / 영상 ' + nV + ')',
        '10월 ' + n10 + '컷 + 7월 ' + n7 + '컷',
        'GPS 전 구간 기록',
        '사진과 영상 기록 사이의 최대 공백 1.28 km']],
      ['장비', ['COROS PACE 3 (GPS 기록 14,607점, 1초 간격)',
        'iPhone 16 Pro 기본 카메라 / TimeStamp Camera']],
      ['경계', ['구 경계 통과 16회',
        '은평 / 고양시 덕양구 10회, 은평 / 서대문구 6회',
        '은평구 내 행정동 14개 통과']],
    ];
    if ($('spec')) $('spec').innerHTML = SPEC.map(([k, v]) =>
      '<div class="row"><b>' + k + '</b><span>' + v.join('<br>') + '</span></div>').join('');

    /* ── 확대 보기 ── 닫혀 있을 때는 display:none(사파리 툴바 색) */
    const lb = $('lb'), fig = lb ? lb.querySelector('.fig') : null;
    let list = [], at = 0;
    function openLb(p, from) {
      if (!lb) return;
      list = from || PH;
      at = list.indexOf(p);
      draw();
      lb.classList.add('open');
      void lb.offsetWidth;
      lb.classList.add('on');
      document.body.style.overflow = 'hidden';
    }
    function draw() {
      const p = list[at];
      fig.innerHTML = (p.t === 'v'
        ? '<video src="' + src(p) + '" controls autoplay loop muted playsinline></video>'
        : '<img src="' + src(p) + '" alt="' + p.n + '">') +
        '<div class="cap">' +
        '<span><b>' + p.km.toFixed(2) + ' km</b></span>' +
        '<span>&#9829; <b>' + p.hr + '</b> bpm</span>' +
        '<span>고도 <b>' + p.ele + '</b> m</span>' +
        '<span>' + (p.d === 10 ? '2026.10.25' : '2026.07.12') + ' ' + p.tm + '</span>' +
        '<span>' + p.lat.toFixed(5) + ', ' + p.lon.toFixed(5) + '</span>' +
        '<span>' + p.n + '</span>' +
        '</div>';
    }
    function shut() {
      lb.classList.remove('on');
      document.body.style.overflow = '';
      setTimeout(() => { if (!lb.classList.contains('on')) { lb.classList.remove('open'); fig.innerHTML = ''; } }, 320);
    }
    function step(d) { at = (at + d + list.length) % list.length; draw(); }
    if (lb) {
      lb.querySelector('.x').onclick = shut;
      lb.querySelector('.pv').onclick = e => { e.stopPropagation(); step(-1); };
      lb.querySelector('.nx').onclick = e => { e.stopPropagation(); step(1); };
      lb.addEventListener('click', e => { if (e.target === lb) shut(); });
      addEventListener('keydown', e => {
        if (!lb.classList.contains('on')) return;
        if (e.key === 'Escape') shut();
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      });
    }

    /* ── 드러나기 / 숫자 올라가기 ── 섹션 타이틀을 줄 단위로 가림막에 넣는다 */
    document.querySelectorAll('.ttl').forEach(el => {
      el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map((h, i) =>
        '<span class="lnbox"><span class="ln" style="--d:' + i + '">' + h + '</span></span>').join('');
    });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('seen');
      e.target.querySelectorAll('[data-cu]').forEach(count);
      io.unobserve(e.target);
    }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.rv').forEach(el => io.observe(el));
    function count(el) {
      const to = +el.dataset.cu, dp = +(el.dataset.dp || 0), sep = el.dataset.sep;
      const fmt = v => { const s = v.toFixed(dp); return sep ? (+s).toLocaleString('en-US') : s; };
      const t0 = performance.now(), dur = 1100;
      (function run(t) {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = fmt(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(run); else el.textContent = fmt(to);
      })(t0);
    }

    /* ── 스크롤 : 진행 막대 / 섹션 표시 / 머리글자 채움 ── */
    const navs = [...document.querySelectorAll('#nav a')];
    const secs = navs.map(a => $(a.dataset.t));
    const cls = [...document.querySelectorAll('.cascade .cl')];
    const casc = document.querySelector('.cascade');
    cls.forEach(el => {
      const ln = document.createElement('span');
      ln.className = 'ln';
      while (el.firstChild) ln.appendChild(el.firstChild);
      el.appendChild(ln);
    });
    /* 머리글자를 판면 폭에 맞춘다. 영문 묶음과 한글 묶음 안에서 가장 긴 줄 기준. scrollWidth 가 아니라 Range 로 잰다 */
    function fitCascade() {
      if (!casc) return;
      const cs = getComputedStyle(casc);
      const box = casc.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (box <= 0) return;
      [cls.filter(e => !e.classList.contains('kr')),
        cls.filter(e => e.classList.contains('kr'))].forEach(grp => {
        if (!grp.length) return;
        let scale = Infinity;
        grp.forEach(el => {
          el.style.fontSize = '100px';
          const r = document.createRange(); r.selectNodeContents(el);
          const w = r.getBoundingClientRect().width;
          if (w) scale = Math.min(scale, box / w);
        });
        if (scale === Infinity) return;
        const px = Math.min(100 * scale, 188);      /* 초광폭에서 터지지 않게 상한 */
        grp.forEach(el => { el.style.fontSize = px.toFixed(2) + 'px'; });
      });
    }
    let queued = false;
    function frame() {
      queued = false;
      const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
      if (bfill) bfill.setAttribute('width', (Math.min(1, h ? y / h : 0) * VW).toFixed(1));
      /* 내려갈수록 위에서부터 한 줄씩 채워진다. 폰은 화면 0.12, 데스크톱은 0.32 면 다 찬다 */
      const k = innerHeight ? y / innerHeight : 0;
      const narrow = innerWidth < 900;
      const step = narrow ? 0.022 : 0.045, base = narrow ? 0.01 : 0.02;
      const span = step * 1.6;
      cls.forEach(el => {
        const p = Math.min(1, Math.max(0, (k - (+el.dataset.k * step + base)) / span));
        el.style.setProperty('--p', p.toFixed(3));
      });
      const mid = y + innerHeight / 2;
      let cu = 0;
      secs.forEach((s, i) => { if (s && s.offsetTop <= mid) cu = i; });
      navs.forEach((a, i) => a.classList.toggle('on', i === cu));
      document.body.classList.toggle('past1', cu > 0);
    }
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
    addEventListener('resize', fitCascade);
    frame();
    /* 서체가 온 뒤에 시작한다. 1.5초는 서체가 안 올 때를 위한 상한 */
    (function () {
      const start = () => { fitCascade(); requestAnimationFrame(() => document.body.classList.add('lit')); };
      if (document.fonts && document.fonts.ready)
        Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]).then(start);
      else start();
    })();

    return { PH, SEL, DOTS, openLb, fitCascade, frame, count, scrub, mapReady };
  }
  window.EPPRINT = { mount };
})();
