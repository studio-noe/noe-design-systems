/* Eunpyeong Mountain Archive CRT : JS 로 도는 움직임과 그림
   원본 : studio-noe/ep_mt_archive main@8e03a30 의 app.js(23행부터 끝까지) / paik.js / hand.js
   값과 계산 순서는 원본 그대로다. 원본은 세 파일이 전역 변수로 서로를 불렀고(setPhoto, burst, cur, PH),
   여기서는 window.EPCRT 하나로 묶었다. 바뀐 것은 세 가지뿐이다.
   - 미디어 주소 : 원본은 'web/'+이름 으로 박혀 있다. 여기서는 opts.media(p) 로 받는다
   - 대체 이미지 : 원본은 app.js 안의 base64 다. 여기서는 assets/fallback.jpg 로 꺼냈다(같은 그림)
   - DOM 이 없으면 건너뛴다 : 컴포넌트 미리보기가 화면 일부만 쓰기 때문이다. 다 있으면 원본과 똑같이 돈다
   원본 문자열에 있는 줄표와 가운뎃점은 String.fromCharCode 로 만든다. 화면에 나오는 글자는 원본과 같다.

   EPCRT.hrHex(hr)                     심박 → '#FF5252' | '#FF0000' | '#8F0000'
   EPCRT.rgbWave(y,t,st) / rgbDiff     글리치 셰이더의 가로 밀림과 채널 분리량
   EPCRT.gapLine(d)                    지도 선의 끊긴 자리를 이을 점선 경로
   EPCRT.roll(el, to, unit)            자릿수가 왼쪽부터 돌다 멈춘다 (380ms)
   EPCRT.mount(opts)                   글리치 화면 전체(app.js). 원본 id 를 그대로 찾는다. api 를 돌려준다
   EPCRT.paik(api)                     CRT 껍데기(paik.js) : 숫자 롤링, HUD 깨우기, 큰 지도, CRT 셰이더
   EPCRT.crt(canvas, getBurst)         CRT 셰이더만 따로
   EPCRT.wake(hud)                     HUD 를 2.6초 또렷하게
   EPCRT.hand(api)                     손 추적(hand.js) : 펼친 손으로 저으면 다음 자리로
   EPCRT.swing()                       젓기 검출 로직만 (카메라 없이 시험용) */
(() => {
  const DASH = String.fromCharCode(8212), DOT = String.fromCharCode(183);
  /* ── 글리치 셰이더 함수 (app.js) ── */
  const nhash = n => { const x = Math.sin(n * 127.1) * 43758.5453123; return x - Math.floor(x); };
  function vnoise(x) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return nhash(i) * (1 - u) + nhash(i + 1) * u; }
  const sn = x => vnoise(x) * 2 - 1;
  /* 가로 밀림. 노이즈 둘을 곱해서 대부분의 행은 0 근처, 가끔만 크게 튄다. 드문 한 줄 +12 / -18px 이 서명이다 */
  function rgbWave(y, t, st) {
    let v = sn(y * 0.010 + t * 40.0) * (2.0 + st * 32.0) * sn(y * 0.020 + t * 20.0) * (1.0 + st * 4.0);
    if (Math.sin(y * 0.005 + t * 1.6) > 0.9995) v += 12.0;
    if (Math.sin(y * 0.005 + t * 2.0) > 0.9999) v -= 18.0;
    return v;
  }
  /* 채널 분리량. 셰이더 원본은 6 / 20, NOE 요청으로 15 / 38 */
  const DIFF_BASE = 15.0, DIFF_SWING = 38.0;
  function rgbDiff(y, t, st) { return DIFF_BASE + Math.sin(t * 50.0 + y * 1.6) * (DIFF_SWING * st + 1.0); }
  /* 심박 3단. 색상은 빨강 하나, 밝기만 다르다 */
  function hrHex(hr) { const t = (hr - 120) / 60; return t > .6 ? '#FF5252' : t > .3 ? '#FF0000' : '#8F0000'; }
  /* 플라이오버 km 와 초 */
  const FLY_A = 0.8237, FLY_B = 1.995, FLY_RATE = 0.38;
  function flyTime(km) { return Math.max(0, Math.min(19.5, FLY_B + km * FLY_A)); }
  /* 지도 선의 끊긴 자리. 프레임 안(y>=0)이고 200단위(약 760m) 이내만 잇는다 */
  const GAPMAX = 200;
  const gapLine = d => {
    const seg = d.split('M').filter(t => t.trim())
      .map(t => t.trim().split('L').filter(Boolean).map(q => q.split(',').map(Number)));
    let out = '';
    for (let i = 1; i < seg.length; i++) {
      const a = seg[i - 1][seg[i - 1].length - 1], b = seg[i][0];
      if (a[1] < 0 || b[1] < 0) continue;
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) > GAPMAX) continue;
      out += 'M' + a[0] + ',' + a[1] + 'L' + b[0] + ',' + b[1];
    }
    return out;
  };

  /* ── 숫자 롤링 (paik.js) ── 왼쪽부터 차례로 고정, 숫자가 아닌 글자는 그대로 통과 */
  function roll(el, to, unit) {
    if (!el) return;
    to = String(to);
    const chars = to.split('');
    if (el._to === to) return;
    el._to = to;
    if (el._raf) cancelAnimationFrame(el._raf);
    const t0 = performance.now(), ms = 380;
    const u = unit ? '<span class="u">' + unit + '</span>' : '';
    const step = t => {
      const p = Math.min(1, (t - t0) / ms);
      let s = '';
      for (let i = 0; i < chars.length; i++) {
        const c = chars[i];
        if (c < '0' || c > '9') { s += c; continue; }
        const lock = 0.12 + (i + 1) / chars.length * 0.88;
        s += p >= lock ? c : String(Math.random() * 10 | 0);
      }
      el.innerHTML = s + u;
      if (p < 1) el._raf = requestAnimationFrame(step); else el._raf = 0;
    };
    step(t0);                         // 첫 프레임은 동기로
    el._raf = requestAnimationFrame(step);
  }

  /* ── HUD 깨우기 (paik.js) ── */
  function wake(hudEl, events = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart']) {
    let wakeT = 0;
    function w() {
      if (!hudEl) return;
      hudEl.classList.add('wake');
      clearTimeout(wakeT);
      wakeT = setTimeout(() => hudEl.classList.remove('wake'), 2600);
    }
    events.forEach(e => addEventListener(e, w, { passive: true }));
    return w;
  }

  /* ══ 글리치 화면 (app.js) ══ */
  function mount(o) {
    const D = o.D, $ = id => document.getElementById(id);
    const MEDIA = o.media || (p => 'web/' + p.n + (p.t === 'v' ? '.mp4' : '.jpg'));
    const FLY = o.fly || 'web/flyover.mp4';
    const PH = D.photos.slice().sort((a, b) => a.km - b.km);
    const STACK = (() => { const m = {}; PH.forEach((p, i) => { (m[p.km] = m[p.km] || []).push(i); }); return m; })();
    function stackOf(i) { return STACK[PH[i].km] || [i]; }

    const cv = $('cv'), ctx = cv.getContext('2d'), vid = $('vid');
    let W, H, DPR, baseC, baseX, rC, rCx, gC, gCx, bC, bCx, compC, compX, baseReady = false, burst = 0;
    const fbImg = new Image(); fbImg.src = o.fallback || '';
    const imgCache = {};
    function mkC() { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; }
    function drawCover(x, el) { const iw = el.videoWidth || el.width || W, ih = el.videoHeight || el.height || H, s = Math.max(W / iw, H / ih), w = iw * s, h = ih * s; x.drawImage(el, (W - w) / 2, (H - h) / 2, w, h); }
    /* 필름 색보정 : multiply 갈색 / screen 청록 / overlay 검정 */
    function grade(x) {
      x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgba(58,44,26,.34)'; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'screen'; x.fillStyle = 'rgba(18,44,52,.20)'; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'overlay'; x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
    }
    /* 색을 입히지 않는다. 순수 #ff0000 / #00ff00 / #0000ff 로 채널만 떼어낸다 */
    function chan(x, hex) {
      x.clearRect(0, 0, W, H); x.drawImage(baseC, 0, 0);
      x.globalCompositeOperation = 'multiply'; x.fillStyle = hex; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
    }
    function rebuild(el) {
      if (!el || (!el.width && !el.videoWidth)) el = fbImg;
      baseX.clearRect(0, 0, W, H); drawCover(baseX, el); grade(baseX);
      chan(rCx, '#ff0000'); chan(gCx, '#00ff00'); chan(bCx, '#0000ff');
      baseReady = true;
    }
    /* 오프셋 0 이면 R+G+B 가산 합성이 원본과 픽셀 단위로 같아야 한다 */
    function GLITCH_CHECK() {
      if (!baseReady) return '소스 없음';
      const [, x] = mkC();
      x.globalCompositeOperation = 'lighter';
      x.drawImage(rC, 0, 0); x.drawImage(gC, 0, 0); x.drawImage(bC, 0, 0);
      let worst = 0;
      for (const [sx, sy] of [[W >> 2, H >> 2], [W >> 1, H >> 1], [(W * 3) >> 2, (H * 3) >> 2]]) {
        const a = baseX.getImageData(sx, sy, 1, 1).data, b = x.getImageData(sx, sy, 1, 1).data;
        for (let i = 0; i < 3; i++) worst = Math.max(worst, Math.abs(a[i] - b[i]));
      }
      return (worst <= 1 ? 'OK' : '어긋남') + ' 최대 오차 ' + worst;
    }
    window.GLITCH_CHECK = GLITCH_CHECK;
    /* 크기는 innerWidth 가 아니라 #stage 박스로 잰다(iOS 핀치줌). 캔버스 자신을 재면 되먹임이 돈다 */
    const stage = cv.parentElement;
    function boxOf() { const r = (stage || cv).getBoundingClientRect(); return [Math.round(r.width) || innerWidth, Math.round(r.height) || innerHeight]; }
    function resize() {
      DPR = Math.min(2, devicePixelRatio || 1);
      [W, H] = boxOf();
      cv.width = W * DPR; cv.height = H * DPR;
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      [baseC, baseX] = mkC(); [rC, rCx] = mkC(); [gC, gCx] = mkC(); [bC, bCx] = mkC(); [compC, compX] = mkC(); if (cur >= 0) applySource();
    }
    addEventListener('resize', resize);
    if (window.ResizeObserver && stage) new ResizeObserver(() => { const [w, h] = boxOf(); if (w !== W || h !== H) resize(); }).observe(stage);

    let cur = -1, mode = 'p', vidReady = false, intensity = 0, started = false;
    function syncFly(p) {
      if (!p) return;
      if (p.t === 'f') { vid.playbackRate = FLY_RATE; try { vid.currentTime = flyTime(p.km); } catch (e) {} }
      else if (vid.playbackRate !== 1) { vid.playbackRate = 1; }
    }
    function applySource() {
      const p = PH[cur]; if (!p) return;
      if (p.t === 'v' || p.t === 'f') {
        mode = 'video';
        const url = (p.t === 'f') ? FLY : MEDIA(p);
        if (vid.dataset.cur === url && vidReady) { syncFly(p); burst = 1; if (vid.paused) vid.play().catch(() => {}); return; }
        vid.dataset.cur = url; vidReady = false;
        vid.onloadeddata = () => { vidReady = true; burst = 1; syncFly(PH[cur]); vid.play().catch(() => {}); };
        vid.onerror = () => { mode = 'p'; rebuild(fbImg); burst = 1; }; vid.src = url; vid.load();
      } else {
        mode = 'p'; vidReady = false; vid.dataset.cur = ''; const c = imgCache[p.n];
        if (c) { rebuild(c); burst = 1; }
        else {
          const im = new Image();
          im.onload = () => { imgCache[p.n] = im; if (cur >= 0 && PH[cur].n === p.n) { rebuild(im); burst = 1; } };
          im.onerror = () => { if (cur >= 0 && PH[cur].n === p.n) { rebuild(fbImg); burst = 1; } };
          im.src = MEDIA(p);
        }
      }
    }
    const lat = $('lat'), lon = $('lon'), mkm = $('mkm'), mhr = $('mhr'), mele = $('mele'), mtype = $('mtype'), addrEl = $('addr'), pn = $('pn'), coordEl = $('coord'), stimeEl = $('stime'), sdateEl = $('sdate');
    const DATE = { 10: '2026.10.25', 7: '2026.07.12' };
    const txt = (el, s) => { if (el) el.textContent = s; };
    let setPhoto = function (i) {
      i = Math.max(0, Math.min(PH.length - 1, i)); if (i === cur) return; cur = i; const p = PH[i];
      applySource();
      txt(lat, p.lat.toFixed(5)); txt(lon, p.lon.toFixed(5)); showAddr(p.lat, p.lon);
      txt(mkm, p.km.toFixed(1) + 'km'); txt(mhr, '♥' + p.hr); txt(mele, '↑' + p.ele + 'm');
      const g = stackOf(i); txt(mtype, (p.t === 'v' ? '▶ 영상' : (p.t === 'f' ? '▲ 지도의 시선' : '◻ 사진')) + (g.length > 1 ? ' ' + (g.indexOf(i) + 1) + '/' + g.length : '')); if (mhr) mhr.style.color = hrHex(p.hr);
      txt(pn, (p.t === 'f') ? '기록 없음' : p.n); if (stimeEl) stimeEl.textContent = p.tm; if (sdateEl) sdateEl.textContent = DATE[p.d] || ''; moveMarker(p.km); moveMapDot(p); burst = 1;
    };

    /* 역지오코딩 : 카카오 coord2RegionCode(경도, 위도). 300ms 디바운스 + 캐시 */
    const addrCache = {}; let addrReq = 0, geocoder = null;
    if (window.kakao && kakao.maps) kakao.maps.load(() => { geocoder = new kakao.maps.services.Geocoder(); });
    function showAddr(la, lo) {
      if (!addrEl) return;
      const key = la.toFixed(4) + ',' + lo.toFixed(4);
      if (addrCache[key] !== undefined) { addrEl.textContent = addrCache[key] || DASH; return; }
      const my = ++addrReq;
      setTimeout(() => {
        if (my !== addrReq) return; if (!geocoder) { addrEl.textContent = DASH; return; }
        geocoder.coord2RegionCode(lo, la, (res, st) => {
          if (my !== addrReq) return;
          if (st === kakao.maps.services.Status.OK) {
            const h = res.find(r => r.region_type === 'H') || res[0];
            const s = ((h.region_2depth_name || '') + ' ' + (h.region_3depth_name || '')).trim();
            addrCache[key] = s; addrEl.textContent = s || DASH;
          } else { addrCache[key] = ''; addrEl.textContent = DASH; }
        });
      }, 300);
    }

    /* ── 지도 (지도의 시선). 타일 없이 GPS 트랙 자체를 그린다 ── */
    const mmap = $('mmap'), MK = D.map.k;
    function mapXY(la, lo) { return [(lo - MK[2]) * MK[3], (MK[1] - la) * MK[4]]; }
    if (mmap) {
      mmap.setAttribute('viewBox', '-30 -30 1060 ' + (D.map.h + 60));
      const line = (d, o, w, dash) => '<path d="' + d + '" fill="none" stroke="#ece9dd" stroke-width="' + w + '" opacity="' + o + '" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
      const gaps = gapLine(D.map.p) + (D.map.j ? gapLine(D.map.j) : '');
      mmap.innerHTML = (D.map.j ? line(D.map.j, 0.26, 0.9) : '') + line(D.map.p, 0.6, 1.3)
        + (gaps ? line(gaps, 0.55, 1.3, '9 9') : '')
        + line('', 1, 1.6).replace('<path', '<path id="mpast"')
        + '<circle id="mglow" r="62" fill="#FF5252" opacity="0.22"/><circle id="mdot" r="30" fill="#FF5252"/>';
    }
    const mdot = $('mdot'), mglow = $('mglow');
    /* 지나온 길 : 선 길이 비율 8% 안에서 현재 컷 좌표에 가장 가까운 점까지 자른다 */
    const MP = (() => {
      const seg = D.map.p.split('M').filter(t => t.trim()).map(t => t.trim().split('L').filter(Boolean).map(q => q.split(',').map(Number)));
      const pts = []; let L = 0;
      seg.forEach((sg, si) => sg.forEach((q, k) => { if (k) L += Math.hypot(q[0] - sg[k - 1][0], q[1] - sg[k - 1][1]); pts.push({ x: q[0], y: q[1], s: si, c: L }); }));
      pts.forEach(q => q.f = L ? q.c / L : 0); return pts;
    })();
    function movePast(p, q) {
      const el = $('mpast'); if (!el) return;
      const f = p.km / RT; let bi = 0, bd = Infinity;
      MP.forEach((m, i) => { if (Math.abs(m.f - f) > 0.08) return; const d = Math.hypot(m.x - q[0], m.y - q[1]); if (d < bd) { bd = d; bi = i; } });
      let d = '', ls = -1; for (let i = 0; i <= bi; i++) { const m = MP[i]; d += (m.s !== ls ? 'M' : 'L') + m.x + ',' + m.y; ls = m.s; }
      el.setAttribute('d', d);
    }
    function moveMapDot(p) {
      if (!mdot) return; const q = mapXY(p.lat, p.lon); movePast(p, q);
      [mdot, mglow].forEach(e => { if (e) { e.setAttribute('cx', q[0].toFixed(0)); e.setAttribute('cy', q[1].toFixed(0)); } });
    }
    /* 기록 없는 구간 : 가장 가까운 컷이 0.25km 보다 멀면 COROS 항공 영상을 그 km 로 돌린다. 컷은 지어내지 않는다 */
    const FLY_GAP = 0.25;
    let flyNear = 0;
    function nearestIdx(km) { let b = 0, bd = 1e9; PH.forEach((p, i) => { const d = Math.abs(p.km - km); if (d < bd) { bd = d; b = i; } }); return [b, bd]; }
    function showFly(km, near) {
      flyNear = near; cur = -1; mode = 'video';
      const go = () => { vid.playbackRate = 1; vid.pause(); try { vid.currentTime = flyTime(km); } catch (e) {} burst = Math.max(burst, .35); };
      if (vid.dataset.cur === FLY && vidReady) go();
      else { vid.dataset.cur = FLY; vidReady = false; vid.onloadeddata = () => { vidReady = true; if (cur < 0) go(); }; vid.onerror = () => {}; vid.src = FLY; vid.load(); }
      const f = km / RT; let m = MP[0]; MP.forEach(q => { if (Math.abs(q.f - f) < Math.abs(m.f - f)) m = q; });
      const la = MK[1] - m.y / MK[4], lo = m.x / MK[3] + MK[2];
      [lat, lon, mkm, mhr, mele, stimeEl].forEach(e => { if (e) e._to = null; });
      txt(lat, la.toFixed(5)); txt(lon, lo.toFixed(5)); showAddr(la, lo);
      if (mkm) mkm.innerHTML = km.toFixed(1) + '<span class="u">km</span>'; if (mhr) { mhr.textContent = DASH; mhr.style.color = ''; }
      if (mele) mele.innerHTML = Math.round(rEleAt(km)) + '<span class="u">m</span>';
      txt(mtype, '▲ 지도의 시선'); txt(pn, '기록 없음'); if (stimeEl) stimeEl.textContent = '--:--:--';
      const sl = $('seqlab'); if (sl) sl.textContent = '기록 없음   지도의 시선';
      moveMarker(km);
      if (mdot) { [mdot, mglow].forEach(e => { if (e) { e.setAttribute('cx', m.x.toFixed(0)); e.setAttribute('cy', m.y.toFixed(0)); } }); }
      const el = $('mpast');
      if (el) { let d = '', ls = -1; for (const q of MP) { if (q.f > f) break; d += (q.s !== ls ? 'M' : 'L') + q.x + ',' + q.y; ls = q.s; } el.setAttribute('d', d); }
    }
    function scrubTo(x, tap) { const km = Math.max(0, Math.min(1, x / W)) * D.total, [b, bd] = nearestIdx(km); if (bd > FLY_GAP) showFly(km, b); else setPhoto(idxFromX(x, tap)); }

    /* ── 하단 고도 능선 ── */
    const RT = D.total, rprof = D.prof;
    let reMax = Math.max.apply(0, rprof.map(p => p[1])) + 8, reMin = Math.min.apply(0, rprof.map(p => p[1])) - 8;
    function rX(km) { return km / RT * 1000; }
    function rY(e) { return 88 - (e - reMin) / (reMax - reMin) * 72; }
    function rEleAt(km) {
      if (km <= rprof[0][0]) return rprof[0][1]; if (km >= rprof[rprof.length - 1][0]) return rprof[rprof.length - 1][1];
      for (let i = 1; i < rprof.length; i++) { if (rprof[i][0] >= km) { const a = rprof[i - 1], b = rprof[i], f = (km - a[0]) / (b[0] - a[0] || 1); return a[1] + f * (b[1] - a[1]); } } return rprof[rprof.length - 1][1];
    }
    const rdg = $('rdg'), rmarker = $('rmarker');
    function buildRidge() {
      if (!rdg) return;
      let path = 'M' + rprof.map(p => rX(p[0]).toFixed(1) + ',' + rY(p[1]).toFixed(1)).join(' L');
      path += ' L' + rX(RT).toFixed(1) + ',' + rY(rprof[rprof.length - 1][1]).toFixed(1);
      let band = ''; if (D.gap) { const gx = rX(D.gap[0]), gw = rX(D.gap[1]) - gx; band = '<rect x="' + gx.toFixed(1) + '" y="0" width="' + gw.toFixed(1) + '" height="100" fill="rgba(141,131,120,.13)"/>'; }
      /* 컷은 맨 아래 한 줄 바코드. 같은 km 는 눈금 하나, 그중 가장 높은 심박 */
      const best = {};
      PH.forEach(p => { if (p.t !== 'f' && (!(p.km in best) || p.hr > best[p.km])) best[p.km] = p.hr; });
      const rail = '<line x1="0" x2="1000" y1="99.5" y2="99.5" stroke="#8d8378" stroke-width=".5" opacity=".6" vector-effect="non-scaling-stroke"/>' +
        Object.keys(best).map(km => {
          const t = Math.max(0, Math.min(1, (best[km] - 120) / 60)), x = rX(+km).toFixed(1);
          return '<line x1="' + x + '" x2="' + x + '" y1="91" y2="99" stroke="' + (t > .6 ? '#FF0000' : '#ece9dd') + '" stroke-width="1" opacity="' + (.25 + t * .75).toFixed(2) + '" vector-effect="non-scaling-stroke"/>';
        }).join('');
      const area = '<clipPath id="rpastclip"><rect id="rpast" x="0" y="0" width="0" height="100"/></clipPath>' +
        '<path d="' + path + ' L1000,100 L0,100 Z" fill="#fff" opacity="0.1"/>' +
        '<path d="' + path + ' L1000,100 L0,100 Z" fill="#000" clip-path="url(#rpastclip)"/>';
      rdg.innerHTML = band + area + '<path d="' + path + '" fill="none" stroke="#ece9dd" stroke-width="1" opacity="0.5" vector-effect="non-scaling-stroke"/>' + rail;
    }
    /* 마커는 SVG 가 아니라 DOM div 다. left = km/total*W px. SVG 로 되돌리면 클릭과 어긋난다 */
    function moveMarker(km) { const rp = $('rpast'); if (rp) rp.setAttribute('width', (km / RT * 1000).toFixed(1)); if (!rmarker) return; rmarker.style.left = (km / D.total * W) + 'px'; }
    buildRidge();

    /* ── 글리치 렌더 루프. ykob/sketch-threejs 의 glitch postEffect.fs 를 캔버스로 옮긴 것 ── */
    const rnd = (a, b) => a + Math.random() * (b - a);
    let TRAIL = true;
    function targetI() { if (cur < 0) return 0; return Math.max(0, Math.min(1, (PH[cur].hr - 120) / 60)); }
    function frame() {
      requestAnimationFrame(frame); if (!started || !W || !H) return;
      if (mode === 'video' && vidReady && vid.readyState >= 2) rebuild(vid);
      if (!baseReady) return;
      intensity += (targetI() - intensity) * 0.07; if (burst > 0) burst -= 0.033;
      const I = Math.min(1, intensity * 0.1 + Math.max(0, burst) * 0.9), B = Math.max(0, burst);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const clearA = TRAIL ? Math.max(0.14, 1 - (B * 0.86 + I * 0.34)) : 1;
      ctx.fillStyle = 'rgba(0,0,0,' + clearA + ')'; ctx.fillRect(0, 0, W, H);
      const sh = I * 9 + B * 28, vroll = (B > .3 ? rnd(-H * .3, H * .3) : 0);
      ctx.save(); ctx.translate(rnd(-sh, sh), rnd(-sh, sh * .6) + vroll);
      const T = performance.now() / 1000;
      const st = Math.min(1, B + I * 0.25);
      compX.clearRect(0, 0, W, H);
      compX.globalCompositeOperation = 'lighter';
      const BAND = 6;
      for (let y = 0; y < H; y += BAND) {
        const wv = rgbWave(y, T, st), df = rgbDiff(y, T, st), dh = Math.min(BAND, H - y);
        compX.drawImage(rC, 0, y, W, dh, wv + df, y, W, dh);
        compX.drawImage(gC, 0, y, W, dh, wv, y, W, dh);
        compX.drawImage(bC, 0, y, W, dh, wv - df, y, W, dh);
      }
      /* 블록 노이즈 : 검정이 아니라 크게 어긋나게 샘플한 사진 */
      const bnT = Math.floor(T * 20) * 200, jump = Math.sin(bnT) * W * 0.2;
      for (let y = 0; y < H; y += BAND) {
        const mx = (sn(0.3 + T * 0.7) + 1) / 2 < 0.12 + st * 0.3, my = (sn(y * 0.006 + bnT * 0.001) + 1) / 2 < 0.12 + st * 0.3;
        if (!(mx && my)) continue;
        const wv = rgbWave(y, T, st) + jump, df = rgbDiff(y, T, st), dh = Math.min(BAND, H - y);
        compX.globalCompositeOperation = 'source-over'; compX.clearRect(0, y, W, dh);
        compX.globalCompositeOperation = 'lighter';
        compX.drawImage(rC, 0, y, W, dh, wv + df, y, W, dh);
        compX.drawImage(gC, 0, y, W, dh, wv, y, W, dh);
        compX.drawImage(bC, 0, y, W, dh, wv - df, y, W, dh);
      }
      compX.globalCompositeOperation = 'source-over';
      const shk = st * 8 + 0.5;
      ctx.drawImage(compC, rnd(-shk, shk), rnd(-shk, shk), W, H);
      ctx.restore();
      if (Math.random() < 0.9) {
        ctx.globalAlpha = 0.05 + st * 0.10;
        for (let i = 0; i < (8 + st * 26) | 0; i++) { ctx.fillStyle = Math.random() < .5 ? '#fff' : '#000'; ctx.fillRect(rnd(0, W), rnd(0, H), rnd(2, W * .3), rnd(1, 3)); }
        ctx.globalAlpha = 1;
      }
      if (Math.random() < I * .5 + B) { const bw = rnd(40, W * .42), bh = rnd(10, 64), sx = rnd(0, W - bw), sy = rnd(0, H - bh); ctx.drawImage(cv, sx * DPR, sy * DPR, bw * DPR, bh * DPR, sx + (Math.random() - .5) * (I * 180 + B * 260), sy, bw, bh); }
      if (Math.random() < .3) { const y = rnd(0, H); ctx.fillStyle = 'rgba(255,255,255,' + (.03 + I * .08) + ')'; ctx.fillRect(0, y, W, rnd(1, 3)); }
      /* 좌표 글자의 색수차. 순수 채널만 */
      const k = (I * 14 + B * 46) * .35, a = .45 + I * .5;
      if (coordEl) {
        coordEl.style.textShadow = (-k) + 'px 0 rgba(255,0,0,' + a + '),' + k + 'px 0 rgba(0,255,255,' + a + ')';
        coordEl.style.transform = 'translate(' + rnd(-I * 5, I * 5) + 'px,' + (vroll * .04) + 'px)';
      }
    }
    requestAnimationFrame(frame);

    /* ── 입력 : 드래그, 방향키, 자동 넘김 3.2초 ── */
    function idxFromX(x, tap) {
      const r = Math.max(0, Math.min(1, x / W)), km = r * D.total; let b = 0, bd = 1e9; PH.forEach((p, i) => { const d = Math.abs(p.km - km); if (d < bd) { bd = d; b = i; } });
      const g = stackOf(b); if (g.length < 2) return g[0];
      const k = g.indexOf(cur);
      if (k < 0) return g[0];
      return tap ? g[(k + 1) % g.length] : cur;
    }
    let down = false;
    cv.addEventListener('pointerdown', e => { down = true; scrubTo(e.offsetX, true); moveMarker(e.offsetX / W * D.total); hideHint(); stopAuto(); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => { if (down) { scrubTo(e.offsetX); moveMarker(e.offsetX / W * D.total); } });
    cv.addEventListener('pointerup', () => down = false);
    addEventListener('keydown', e => { if (e.key === 'ArrowRight') { setPhoto(cur < 0 ? flyNear : cur + 1); hideHint(); stopAuto(); } if (e.key === 'ArrowLeft') { setPhoto(cur < 0 ? flyNear : cur - 1); hideHint(); stopAuto(); } if (e.key === 't' || e.key === 'T') { TRAIL = !TRAIL; } });
    const hint = $('hint'); let hg = false; function hideHint() { if (!hg) { hg = true; if (hint) hint.style.opacity = 0; } }
    let autoT = null; function stopAuto() { if (autoT) { clearInterval(autoT); autoT = null; } }
    function startAuto() { autoT = setInterval(() => setPhoto(cur < 0 ? flyNear : cur >= PH.length - 1 ? 0 : cur + 1), 3200); }
    function start() { const it = $('intro'); if (it) it.classList.add('gone'); started = true; resize(); setPhoto(0); startAuto(); }
    const goB = $('go'); if (goB) goB.addEventListener('click', start);
    resize();

    return {
      PH, D, stackOf, hrHex, mapXY, rEleAt, start, startAuto, stopAuto, hideHint, scrubTo, idxFromX, GLITCH_CHECK,
      setPhoto: i => setPhoto(i),
      wrapSetPhoto: f => { setPhoto = f(setPhoto); },
      get cur() { return cur; }, get flyNear() { return flyNear; },
      get burst() { return burst; }, set burst(v) { burst = v; },
      get W() { return W; }, get trail() { return TRAIL; }, set trail(v) { TRAIL = v; },
    };
  }

  /* ══ CRT 셰이더 (paik.js) ══ */
  function crt(cvs, getBurst) {
    if (!cvs) return;
    const gl = cvs.getContext('webgl') || cvs.getContext('experimental-webgl');
    if (!gl) { cvs.style.display = 'none'; return; }   // WebGL 없으면 조용히 빠진다
    const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const FS = `precision mediump float;
uniform float u_t, u_burst;
uniform vec2 u_res;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){
  vec2 uv=gl_FragCoord.xy/u_res;
  float t=u_t*1.6;
  float b=u_burst;
  float band=hash(vec2(floor(t*9.0),floor(uv.y*14.0)));
  float tear=step(0.90-b*0.35,band);
  float disp=sin(uv.y*70.0+t*14.0)*0.04*tear*(0.35+b);
  float scan=sin(uv.y*u_res.y*1.15)*0.14;
  float r=hash(vec2(uv.x+disp,uv.y)*220.0+t*7.0);
  float g2=hash(vec2(uv.x,uv.y)*220.0+t*5.0);
  float bl=hash(vec2(uv.x-disp*0.8,uv.y)*220.0+t*9.0);
  vec3 col=vec3(r,g2,bl)*0.55*(0.09+b*0.30);
  float sn=hash(uv*900.0+t*40.0);
  col+=(sn-0.5)*(0.04+0.18*tear*(0.4+b));
  float vs=smoothstep(0.0,0.05,abs(fract(uv.y-t*0.14)-0.025));
  col=mix(col+vec3(0.09)*(0.5+b),col,vs);
  col-=scan;
  float vig=uv.x*uv.y*(1.0-uv.x)*(1.0-uv.y);
  col*=clamp(pow(16.0*vig,0.32),0.0,1.0);
  gl_FragColor=vec4(max(col,0.0),1.0);
}`;
    function sh(ty, src) { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn('shader', gl.getShaderInfoLog(s)); return s; }
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr); gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uT = gl.getUniformLocation(pr, 'u_t'), uR = gl.getUniformLocation(pr, 'u_res'), uB = gl.getUniformLocation(pr, 'u_burst');
    /* 절반 해상도. 부모를 잰다(canvas 자신을 재면 되먹임) */
    function size() {
      const r = (cvs.parentElement || cvs).getBoundingClientRect();
      const w = Math.max(2, Math.round((r.width || innerWidth) / 2)), h = Math.max(2, Math.round((r.height || innerHeight) / 2));
      if (cvs.width !== w || cvs.height !== h) { cvs.width = w; cvs.height = h; }
    }
    addEventListener('resize', size); size();
    function loop(ts) {
      requestAnimationFrame(loop);
      if (!cvs.width || !cvs.height) return;
      gl.viewport(0, 0, cvs.width, cvs.height);
      gl.uniform1f(uT, ts * 0.001);
      gl.uniform2f(uR, cvs.width, cvs.height);
      const b = getBurst ? getBurst() : 0;
      gl.uniform1f(uB, Math.max(0, Math.min(1, typeof b === 'number' ? b : 0)));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    requestAnimationFrame(loop);
  }

  /* ══ CRT 껍데기 (paik.js) ══ */
  function paik(api) {
    const $ = id => document.getElementById(id);
    const w = wake($('hud'));
    const seqLab = $('seqlab'), chno = $('chno'), root = document.documentElement;
    api.wrapSetPhoto(_setPhoto => function (i) {
      _setPhoto(i);
      const p = api.PH[api.cur]; if (!p) return;
      root.style.setProperty('--hr', hrHex(p.hr));
      roll($('mkm'), p.km.toFixed(1), 'km');
      roll($('mhr'), p.hr, 'bpm');
      roll($('mele'), Math.round(p.ele), 'm');
      roll($('lat'), p.lat.toFixed(5));
      roll($('lon'), p.lon.toFixed(5));
      roll($('stime'), p.tm);
      const g = api.stackOf(api.cur), mt = $('mtype');
      if (mt) mt.textContent = (p.t === 'v' ? '▶ 영상' : '◻ 사진') + (g.length > 1 ? ' ' + (g.indexOf(api.cur) + 1) + '/' + g.length : '');
      if (seqLab) seqLab.textContent = (api.cur + 1) + ' / ' + api.PH.length + '   ' + (p.d === 7 ? '7월 답사' : '10월 본촬영');
      if (chno) chno.textContent = String(api.cur + 1).padStart(2, '0');
      w();
    });
    bigMap();
    crt($('fx'), () => api.burst);
    return w;
  }
  /* 지도를 화면 가운데 크게 쓰는 데 맞춰 선과 점을 다시 잡는다. path 가 넷이다 : 7월 / 10월 / 점선 / 지나온 길 */
  function bigMap() {
    const mps = document.querySelectorAll('#mmap path');
    mps.forEach((mp, i) => {
      if (mp.id === 'mpast') { mp.setAttribute('stroke-width', '1.1'); mp.setAttribute('opacity', '1'); mp.setAttribute('stroke', '#ece9dd'); return; }
      const july = mps.length > 1 && i === 0;
      mp.setAttribute('stroke-width', july ? '0.5' : '0.75');
      mp.setAttribute('opacity', july ? '0.3' : '0.5');
      mp.setAttribute('stroke', '#ece9dd');
    });
    const mdot = document.getElementById('mdot'), mglow = document.getElementById('mglow');
    if (mdot) mdot.setAttribute('r', '13');
    if (mglow) mglow.setAttribute('r', '34');
  }

  /* ══ 손 추적 (hand.js) ══ */
  function swing(cfg) {
    const HAND = Object.assign({ AMP: 0.045, GAP: 140, IDLE: 2500, PER: 2, FPS: 24, on: false, hands: null, steps: 0, prog: 0, lastTrig: 0, lastStep: 0, gaps: [] }, cfg);
    const TRK = new Map();
    /* 손마다 따로, 그 손의 y 가 방향을 꺾을 때 직전 극점에서 AMP 이상 움직였으면 한 번 */
    function trackSwings(paws, now) {
      const keyed = paws.length >= 2
        ? paws.slice().sort((a, b) => a.x - b.x).map((h, i) => [i ? 'R' : 'L', h])
        : [['S', paws[0]]];
      const live = new Set(keyed.map(([k]) => k));
      for (const k of [...TRK.keys()]) if (!live.has(k)) TRK.delete(k);
      let hits = 0, amp = 0;
      for (const [k, h] of keyed) {
        let t = TRK.get(k);
        if (!t) { TRK.set(k, { y: h.y, dir: 0, ext: h.y, last: 0 }); continue; }
        const dy = h.y - t.y;
        if (Math.abs(dy) < 0.0015) { t.y = h.y; continue; }
        const dir = dy > 0 ? 1 : -1;
        if (t.dir !== 0 && dir !== t.dir) {
          const travel = Math.abs(t.y - t.ext);
          amp = Math.max(amp, travel);
          if (travel >= HAND.AMP && now - t.last >= HAND.GAP) { hits++; t.last = now; }
          t.ext = t.y;
        }
        t.dir = dir; t.y = h.y;
        amp = Math.max(amp, Math.abs(h.y - t.ext));
      }
      return { hits, amp };
    }
    function onSwing(hits, now) {
      if (now - HAND.lastStep > HAND.IDLE) HAND.gaps.length = 0;
      let advanced = false;
      for (let i = 0; i < hits; i++) {
        HAND.gaps.push(now - HAND.lastStep); if (HAND.gaps.length > 6) HAND.gaps.shift();
        HAND.lastStep = now; HAND.steps++; HAND.prog++;
        if (HAND.prog >= HAND.PER) { HAND.prog = 0; advanced = true; }
      }
      return advanced;
    }
    return { HAND, TRK, trackSwings, onSwing };
  }
  function curledCount(lm) { let c = 0; [[8, 6], [12, 10], [16, 14], [20, 18]].forEach(([tip, pip]) => { if (lm[tip].y > lm[pip].y) c++; }); return c; }
  function isPaw(lm) { return curledCount(lm) <= 2; }
  const BONES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]];

  function hand(api, opts = {}) {
    const $ = id => document.getElementById(id);
    const { HAND, TRK, trackSwings, onSwing } = swing();
    const DBG = { mod: '대기', cam: '대기', vid: '-', infer: 0, fps: 0, hits: 0, seen: false, paws: 0, sig: 0, err: '' };
    const hStatus = $('hstatus'), hPrev = $('hprev'), hDot = $('hdot'), hWrap = $('hand'), hcv = $('hcv'), hcx = hcv ? hcv.getContext('2d') : null;
    const DBGON = opts.debug ?? (/[?&]debug\b/.test(location.search) || /\/b\.html$/.test(location.pathname));
    function hRender() {
      if (!hStatus) return;
      hStatus.className = 'hstatus' + (DBG.err ? ' off' : (DBG.seen ? ' live' : ''));
      if (!DBGON) {
        hStatus.textContent = DBG.err ? '카메라 없음 / 드래그로 넘기세요' : DBG.cam !== '켜짐' ? '카메라 준비 중' : '손을 펴고 저으세요';
        return;
      }
      const g = HAND.gaps, spm = g.length ? Math.round(60000 / (g.reduce((a, b) => a + b, 0) / g.length)) : 0;
      const fresh = performance.now() - HAND.lastStep < HAND.IDLE;
      hStatus.innerHTML = '모듈 ' + DBG.mod + '<br>카메라 ' + DBG.cam + ' ' + DBG.vid +
        '<br>추론 ' + DBG.fps + '/s ' + DOT + ' 펼친손 ' + DBG.paws +
        '<br>젓기 ' + HAND.steps + (fresh && spm ? ' ' + DOT + ' 분당' + spm : '') +
        '<br>흔들림 ' + (DBG.sig >= 0 ? '+' : '') + DBG.sig.toFixed(3) + ' / ' + HAND.AMP +
        (DBG.err ? '<br>' + DBG.err : '');
    }
    setInterval(() => { DBG.fps = DBG.infer; DBG.infer = 0; hRender(); }, 1000);
    function drawLM(hands) {
      if (!hcx) return;
      const w = hcv.width, h = hcv.height;
      hcx.clearRect(0, 0, w, h);
      if (!hands || !hands.length) return;
      const X = p => (1 - p.x) * w, Y = p => p.y * h;
      hands.forEach(L => {
        const paw = isPaw(L);
        hcx.strokeStyle = paw ? 'rgba(255,82,82,.95)' : 'rgba(140,150,140,.5)';
        hcx.lineWidth = paw ? 1.6 : 1;
        hcx.beginPath();
        BONES.forEach(([a, b]) => { hcx.moveTo(X(L[a]), Y(L[a])); hcx.lineTo(X(L[b]), Y(L[b])); });
        hcx.stroke();
        hcx.fillStyle = paw ? '#ece9dd' : 'rgba(236,233,221,.45)';
        L.forEach(p => hcx.fillRect(X(p) - 1.5, Y(p) - 1.5, 3, 3));
        hcx.fillStyle = paw ? '#FF5252' : 'rgba(255,82,82,.4)';
        hcx.fillRect(0, Y(L[0]) - 1, w, 1.5);
      });
    }
    const gFill = $('gfill'), gSegs = $('gsegs'), gLab = $('glab'), gWrap = $('gauge');
    function buildSegs() { if (!gSegs) return; gSegs.innerHTML = ''; for (let i = 0; i < HAND.PER; i++) gSegs.appendChild(document.createElement('i')); }
    function gaugeUpdate(sig) {
      if (!gWrap) return;
      gWrap.classList.add('show');
      const r = Math.min(1, Math.abs(sig || 0) / HAND.AMP);
      if (gFill) { gFill.style.width = (r * 100) + '%'; gFill.classList.toggle('hot', r >= 1); }
      if (gSegs) { if (gSegs.children.length !== HAND.PER) buildSegs(); for (let i = 0; i < gSegs.children.length; i++) gSegs.children[i].classList.toggle('on', i < HAND.prog); }
      if (gLab) gLab.textContent = HAND.prog + ' / ' + HAND.PER;
    }
    /* 한 번 저을 때마다 다음 '자리'로. 같은 km 에 겹친 컷은 건너뛴다 */
    function stepOnce() {
      api.stopAuto(); api.hideHint();
      const PH = api.PH, cur = api.cur;
      let i = cur < 0 ? api.flyNear : cur + 1;
      if (cur >= 0) while (i < PH.length && PH[i].km === PH[cur].km) i++;
      api.setPhoto(i >= PH.length ? 0 : i);
      if (hDot) hDot.style.left = (api.cur / (PH.length - 1) * 100) + '%';
    }
    HAND._test = (n = 1) => { const hit = onSwing(n, performance.now()); if (hit) stepOnce(); return hit; };
    HAND._feed = (ys, dt = 42) => { TRK.clear(); let t = performance.now(), n = 0; for (const y of ys) { t += dt; n += trackSwings([{ x: .5, y }], t).hits; } return n; };
    const osd = $('osd'), osdT = osd && osd.querySelector('b');
    function osdSet(on) { if (!osdT) return; const t = on ? 'TRACKING' : 'PAUSE'; if (osdT.textContent !== t) osdT.textContent = t; }
    function onResults(res) {
      const all = (res && res.multiHandLandmarks) || [];
      drawLM(all); osdSet(all.length > 0);
      if (!all.length) { DBG.seen = false; DBG.paws = 0; return; }
      DBG.seen = true; DBG.hits++;
      const paws = all.filter(isPaw).map(L => ({ x: L[9].x, y: L[0].y }));
      DBG.paws = paws.length;
      if (!paws.length) { TRK.clear(); gaugeUpdate(0); return; }
      const now = performance.now();
      const { hits, amp } = trackSwings(paws, now);
      DBG.sig = amp;
      if (onSwing(hits, now)) stepOnce();
      gaugeUpdate(amp);
    }
    async function startHand() {
      if (HAND.on) return; HAND.on = true;
      if (hWrap) { hWrap.classList.add('show'); hWrap.classList.remove('nocam'); }
      DBG.cam = '여는 중'; hRender();
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
      } catch (e) {
        HAND.on = false; DBG.cam = '거부/실패'; DBG.err = (e && e.name || '오류') + ' ' + DASH + ' 드래그로 보셔도 됩니다';
        if (hWrap) hWrap.classList.add('nocam'); hRender(); return;
      }
      hPrev.srcObject = stream;
      try { await hPrev.play(); } catch (e) { DBG.err = '재생 실패: ' + (e && e.name); }
      for (let i = 0; i < 50 && !hPrev.videoWidth; i++) await new Promise(r => setTimeout(r, 100));
      DBG.cam = '켜짐'; DBG.vid = hPrev.videoWidth + 'x' + hPrev.videoHeight; hRender();
      if (!hPrev.videoWidth) { DBG.err = '영상 크기 0 ' + DASH + ' 카메라를 다른 앱이 쓰고 있는지 확인'; hRender(); return; }
      if (hcv) { hcv.width = hPrev.clientWidth || 112; hcv.height = hPrev.clientHeight || 84; }
      if (typeof Hands === 'undefined') { DBG.mod = '로드 실패'; DBG.err = 'MediaPipe를 못 불러왔습니다 (네트워크/차단 확인)'; hRender(); return; }
      DBG.mod = '초기화 중'; hRender();
      try {
        HAND.hands = new Hands({ locateFile: f => 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/' + f });
        HAND.hands.setOptions({ maxNumHands: 2, modelComplexity: 0, minDetectionConfidence: 0.5, minTrackingConfidence: 0.4 });
        HAND.hands.onResults(onResults);
        await HAND.hands.initialize();
        DBG.mod = '준비됨';
      } catch (e) { DBG.mod = '초기화 실패'; DBG.err = String(e && e.message || e).slice(0, 90); hRender(); return; }
      hRender();
      let busy = false, last = 0;
      const tick = async ts => {
        requestAnimationFrame(tick);
        if (!HAND.on || busy || ts - last < 1000 / HAND.FPS || hPrev.readyState < 2 || !hPrev.videoWidth) return;
        last = ts; busy = true;
        try { await HAND.hands.send({ image: hPrev }); DBG.infer++; }
        catch (e) { DBG.err = '추론 오류: ' + String(e && e.message || e).slice(0, 70); }
        busy = false;
      };
      requestAnimationFrame(tick);
    }
    function stopHand() {
      if (!HAND.on) return; HAND.on = false;
      if (hPrev && hPrev.srcObject) { hPrev.srcObject.getTracks().forEach(t => t.stop()); hPrev.srcObject = null; }
      DBG.cam = '꺼짐'; DBG.seen = false; DBG.paws = 0; drawLM(null); hRender();
    }
    /* getUserMedia 는 iOS 때문에 반드시 클릭 안에서 부른다. 원본은 인트로의 Dive in */
    const goBtn = $('go'); if (goBtn) goBtn.addEventListener('click', startHand);
    addEventListener('keydown', e => { if (e.key === 'c' || e.key === 'C') { HAND.on ? stopHand() : startHand(); } });
    hRender();
    return { HAND, DBG, start: startHand, stop: stopHand, onResults, drawLM, gaugeUpdate };
  }

  window.EPCRT = { hrHex, rgbWave, rgbDiff, sn, flyTime, gapLine, roll, wake, mount, paik, crt, bigMap, swing, isPaw, hand, DIFF_BASE, DIFF_SWING };
})();
