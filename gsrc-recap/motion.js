/* GSRC Recap : JS 로 도는 움직임
   원본 : studio-noe/gsrc-recap 2026/index.html (main@e9cff13) 의 M3, MORPH, bgz, reelize, spin, burst, popAt, pointermove
   값은 원본 그대로다. 원본은 전역 함수였고 여기서는 window.GSRC 하나로 묶었다.

   GSRC.background(el)      배경 도형 8개를 el 안에 깐다 (el 은 class="bgz")
   GSRC.morphPath(seq,per,off)  모프하는 <path> 문자열. seq 는 'sunny cookie9 ...'
   GSRC.reel(root)          root 안의 큰 숫자를 릴로 바꾸고 바로 굴린다
   GSRC.burst(canvas?)      금박 폭죽. canvas 를 안 주면 화면 전체에 깐다
   GSRC.pop(x, y)           누른 자리에서 이모지 다섯 개가 솟는다 (폭죽은 따로)
   GSRC.parallax(slide)     포인터를 따라 마지막 장 도형이 깊이별로 움직인다 */
(() => {
  const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ── 머티리얼 3 익스프레시브 도형 22개. 100x100 ── */
  const M3 = (() => {
    const ring = (n, inner, rot = -90, sx = 1, sy = 1) => [...Array(inner ? n*2 : n)].map((_,i) => {
      const a = (rot + 360*i/(inner ? n*2 : n)) * Math.PI/180, r = inner && i % 2 ? 50*inner : 50;
      return [50 + r*Math.cos(a)*sx, 50 + r*Math.sin(a)*sy];
    });
    const f = v => v.toFixed(2);
    const rp = (pts, rnd) => {
      const n = pts.length; let d = '';
      pts.forEach((p,i) => {
        const a = pts[(i+n-1)%n], b = pts[(i+1)%n], R = 50*(Array.isArray(rnd) ? rnd[i % rnd.length] : rnd);
        const la = Math.hypot(a[0]-p[0],a[1]-p[1]), lb = Math.hypot(b[0]-p[0],b[1]-p[1]);
        const ka = Math.min(R, la/2)/la, kb = Math.min(R, lb/2)/lb;
        d += (i ? 'L' : 'M') + f(p[0]+(a[0]-p[0])*ka) + ' ' + f(p[1]+(a[1]-p[1])*ka)
           + 'Q' + f(p[0]) + ' ' + f(p[1]) + ' ' + f(p[0]+(b[0]-p[0])*kb) + ' ' + f(p[1]+(b[1]-p[1])*kb);
      });
      return d + 'Z';
    };
    const star = (n, inner, r, ri = r, rot = -90) => rp(ring(n, inner, rot), [r, ri]);
    const lobes = (n, inner, k, rot = -90) => 'M' + [...Array(240)].map((_,i) => {
      const a = 2*Math.PI*i/240, r = 50*(inner + (1-inner)*Math.pow(Math.abs(Math.cos(n*a/2)), k)), b = a + rot*Math.PI/180;
      return f(50 + r*Math.cos(b)) + ' ' + f(50 + r*Math.sin(b));
    }).join('L') + 'Z';
    const poly = (n, r, rot = -90, sx, sy) => rp(ring(n, 0, rot, sx, sy), r);
    return {
      circle: poly(48, 0), square: poly(4, .3, -45), pill: rp([[14,30],[86,30],[86,70],[14,70]], .5),
      oval: poly(48, 0, -90, 1, .68), triangle: poly(3, .28), diamond: poly(4, .2, -90, .78, 1),
      pentagon: poly(5, .17), gem: poly(6, .2, -90, .9, 1),
      sunny: star(8, .8, .15), verySunny: star(8, .65, .15),
      cookie4: star(4, .78, .5, .5, -45), cookie6: star(6, .78, .5), cookie7: star(7, .78, .5),
      cookie9: star(9, .82, .5), cookie12: star(12, .84, .5),
      clover4: lobes(4, .36, .55, -45), clover8: lobes(8, .6, .6),
      burst: star(12, .72, .05), softBurst: star(10, .7, .2), boom: star(15, .45, .03),
      softBoom: star(16, .62, .22, .1), flower: lobes(8, .72, .4),
    };
  })();
  const SOFT  = ['sunny','cookie9','clover4','softBurst','flower','cookie6','pill','clover8','cookie12','verySunny','circle','cookie7'];
  const SPIKY = ['burst','triangle','boom','pentagon','square','diamond','gem','cookie4','softBoom','oval'];
  /* 도형 넷을 세 칸씩 건너 고른다. 이웃한 모양이 비슷하지 않게 */
  const seqOf = (list, k, len = 4) => [...Array(len)].map((_,j) => list[(k + j*3) % list.length]).join(' ');

  /* ── 모프. 모든 도형을 점 160개로 다시 뽑아 두고 점끼리 보간한다.
     한 주기의 앞 절반은 머물고, 뒤 절반에 살짝 튀어나갔다 돌아오며 다음 모양이 된다 ── */
  const N = 160, NS = 'http://www.w3.org/2000/svg', pts = {};
  {
    const tmp = document.createElementNS(NS, 'svg'); tmp.style.cssText = 'position:absolute;width:0;height:0';
    const pe = document.createElementNS(NS, 'path'); tmp.append(pe); document.documentElement.append(tmp);
    for (const [k, d] of Object.entries(M3)) {
      pe.setAttribute('d', d); const L = pe.getTotalLength();
      const a = [...Array(N)].map((_,i) => { const q = pe.getPointAtLength(L*i/N); return [q.x, q.y]; });
      /* 맨 위(12시)에 가장 가까운 점을 0번으로 맞춰야 돌면서 꼬이지 않는다 */
      let best = 0, bd = 1e9;
      a.forEach(([x,y],i) => { const dd = Math.abs(Math.atan2(y-50,x-50) + Math.PI/2); if (dd < bd) { bd = dd; best = i; } });
      pts[k] = a.slice(best).concat(a.slice(0,best));
    }
    tmp.remove();
  }
  const toD = a => 'M' + a.map(([x,y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L') + 'Z';
  const spring = x => { const c = 1.35, t = x - 1; return 1 + (c+1)*t*t*t + c*t*t; };   // easeOutBack
  const HOLD = .5;
  const morphAt = (seq, t) => {
    const i = Math.floor(t) % seq.length, x = t % 1, e = x < HOLD ? 0 : spring((x - HOLD)/(1 - HOLD));
    const A = pts[seq[i]], B = pts[seq[(i+1) % seq.length]];
    return toD(A.map(([ax,ay],j) => [ax + (B[j][0]-ax)*e, ay + (B[j][1]-ay)*e]));
  };
  const frame = now => {
    if (!document.hidden) for (const p of document.querySelectorAll('path[data-seq]')) {
      const per = +p.dataset.per || 3600;
      p.setAttribute('d', morphAt(p.dataset.seq.split(' '), now/per + (+p.dataset.off || 0)));
    }
    requestAnimationFrame(frame);
  };
  if (!still()) requestAnimationFrame(frame);
  /* 첫 모양을 바로 그린다. 움직임을 끈 사람에게는 이게 끝이다 */
  const morphPath = (seq, per, off) => `<path d="${toD(pts[seq.split(' ')[0]])}" data-seq="${seq}" data-per="${per}" data-off="${off}"/>`;

  /* ── 배경 도형. 화면 가장자리에 흩어 티켓 글자를 가리지 않는다.
     [시작 도형 번호, 무른/뾰족, 색, 크기, left%, top%, 회전 주기, 숨 주기, 떠다님 주기, 모프 주기] ── */
  const BG = [
    [0, SOFT,  'var(--purple-ghost)', 'clamp(150px,22vmin,300px)', -4,  4, 38, 6.0, 7.0, 3.8],
    [0, SPIKY, 'var(--yellow-card)',  'clamp(90px,13vmin,170px)',  86, -3, 24, 4.6, 5.5, 3.2],
    [1, SOFT,  'var(--mint-ghost)',   'clamp(130px,19vmin,250px)', 90, 62, 44, 7.2, 6.3, 4.4],
    [1, SPIKY, 'var(--pink-card)',    'clamp(70px,10vmin,130px)',   3, 74, 20, 3.8, 4.8, 2.8],
    [2, SOFT,  'var(--red-ghost)',    'clamp(100px,14vmin,190px)', 46, 86, 52, 5.4, 8.0, 4.0],
    [2, SPIKY, 'var(--blue-ghost)',   'clamp(60px,8vmin,110px)',   60, -2, 28, 4.2, 5.2, 3.0],
    [4, SOFT,  'var(--yellow-ghost)', 'clamp(80px,11vmin,140px)',  -2, 40, 34, 6.6, 6.8, 3.5],
    [5, SPIKY, 'var(--purple-card)',  'clamp(50px,6vmin,90px)',    96, 30, 18, 3.4, 4.4, 2.6],
  ];
  const background = el => { el.innerHTML = BG.map(([k,list,c,sz,x,y,t,z,f,m],i) =>
    `<svg viewBox="0 0 100 100" style="--s:${sz};left:${x}%;top:${y}%;fill:${c};--t:${t}s;--z:${z}s;--f:${f}s;--dl:${-i*1.7}s${i%2?';--dir:reverse':''}">${morphPath(seqOf(list,k), m*1000, i*.37)}</svg>`).join(''); };

  /* ── 숫자 릴. 큰 숫자의 자릿수마다 0~9 띠를 깔고, 보이는 순간 슬롯처럼 굴려 제자리에 세운다.
     단위(<i>, <small>)는 건드리지 않는다. 자리 폭은 원래 숫자가 잡고 있어 글자가 흔들리지 않는다 ── */
  const SLOT = '.big .ch, .fact > b, .rk, .tm, .tmx, .cv';
  const reelize = root => root.querySelectorAll(SLOT).forEach(el => {
    if (el.dataset.reel) return;
    el.dataset.reel = '1';
    el.setAttribute('aria-label', el.textContent.trim());
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n =>
      /\d/.test(n.nodeValue) && !n.parentElement.closest('small,i,.sub3') ? 1 : 2 });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    let k = 0;
    nodes.forEach(n => {
      const f = document.createDocumentFragment();
      [...n.nodeValue].forEach(c => {
        if (!/\d/.test(c)) { f.append(c); return; }
        const d = +c, NN = 11 + d, sl = document.createElement('span');
        sl.className = 'sl'; sl.setAttribute('aria-hidden', 'true');
        sl.style.setProperty('--y', `translateY(${-(10 + d) / NN * 100}%)`);
        sl.style.setProperty('--dl', (k * 55) + 'ms');
        sl.style.setProperty('--t', (760 + k * 70) + 'ms');
        sl.innerHTML = `<span class="ph">${c}</span><span class="sr">${[...Array(NN)].map((_,j) => `<span>${j % 10}</span>`).join('')}</span>`;
        f.append(sl); k++;
      });
      n.replaceWith(f);
    });
  });
  /* 펼쳐진 것만 굴린다. 아직 안 올라온 줄(.rv 인데 .in 이 없는 것)은 올라올 때 돈다 */
  const spin = root => root.querySelectorAll('.sl:not(.go)').forEach(x => {
    const rv = x.closest('.rv'); if (!rv || rv.classList.contains('in')) x.classList.add('go'); });
  const reel = root => { reelize(root); requestAnimationFrame(() => requestAnimationFrame(() => spin(root))); };
  const rewind = root => root.querySelectorAll('.sl.go').forEach(x => x.classList.remove('go'));

  /* ── 금박 폭죽. 160 조각이 화면 아래에서 솟았다가 중력으로 떨어진다. 색은 M3 색 롤 여섯 ── */
  const runs = new Map();
  const burst = (cv = null) => {
    if (still()) return;
    if (!cv) { cv = document.getElementById('boom') || Object.assign(document.body.appendChild(document.createElement('canvas')), { id: 'boom', className: 'boom' }); }
    const W = cv.clientWidth, H = cv.clientHeight;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const css = getComputedStyle(cv);
    const tone = ['md-primary','md-secondary','md-tertiary','md-primary-container','md-secondary-container','md-tertiary-container']
      .map(r => css.getPropertyValue('--' + r).trim());
    const run = runs.get(cv) || { bits: [], raf: 0 }; runs.set(cv, run);
    for (let i = 0; i < 160; i++) run.bits.push({
      x: W*(.15 + Math.random()*.7), y: H*1.02,
      vx: (Math.random()-.5)*9, vy: -(13 + Math.random()*13),
      w: 4 + Math.random()*7, h: 8 + Math.random()*12, a: Math.random()*6.3,
      va: (Math.random()-.5)*.3, c: tone[i % tone.length] });
    const cx = cv.getContext('2d');
    const step = () => {
      cx.clearRect(0, 0, cv.width, cv.height);
      run.bits = run.bits.filter(b => b.y < cv.height + 60);
      run.bits.forEach(b => {
        b.vy += .42; b.x += b.vx; b.y += b.vy; b.a += b.va;
        cx.save(); cx.translate(b.x, b.y); cx.rotate(b.a);
        cx.fillStyle = b.c; cx.fillRect(-b.w/2, -b.h/2, b.w, b.h); cx.restore();
      });
      run.raf = run.bits.length ? requestAnimationFrame(step) : 0;
    };
    if (!run.raf) run.raf = requestAnimationFrame(step);
  };

  /* ── 누른 자리에서 이모지 다섯 개가 70ms 간격으로 솟는다 ── */
  const EMOJI = ['\u{1F3C3}‍♀️','\u{1F45F}','\u{1F3C5}','\u{1F389}','✨','\u{1F525}',
                 '\u{1F49C}','\u{1F3C1}','\u{1F38A}','\u{1F3C3}','\u{1F31F}','\u{1F942}'];
  const pop = (x, y) => { if (still()) return; for (let i = 0; i < 5; i++) {
    const m = document.createElement('span');
    m.className = 'popm';
    m.textContent = EMOJI[Math.floor(Math.random()*EMOJI.length)];
    m.style.left = x + 'px'; m.style.top = y + 'px';
    m.style.setProperty('--dx', ((Math.random()-.5)*220) + 'px');
    m.style.setProperty('--r', ((Math.random()-.5)*60) + 'deg');
    m.style.animationDelay = (i*70) + 'ms';
    document.body.append(m);
    setTimeout(() => m.remove(), 1400 + i*70);
  } };

  /* ── 포인터를 따라 마지막 장 도형이 깊이(--k)별로 다르게 움직인다 ── */
  const parallax = slide => addEventListener('pointermove', e => {
    slide.style.setProperty('--px', (e.clientX/innerWidth - .5).toFixed(3));
    slide.style.setProperty('--py', (e.clientY/innerHeight - .5).toFixed(3));
  });

  window.GSRC = { M3, SOFT, SPIKY, EMOJI, seqOf, morphPath, morphAt, spring, background, reel, rewind, burst, pop, parallax };
})();
