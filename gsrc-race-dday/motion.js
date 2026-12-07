/* GSRC Race Countdown : JS 로 도는 움직임과 그림
   원본 : studio-noe/gsrc-race-dday index.html (main@ccbc4bf) 의 gradients, applyStage, setBg, glass, fx, snapTitle, rollDday, makeShareImage
   값은 원본 그대로다. 원본은 페이지 전역에 붙어 있었고 여기서는 window.DDAY 하나로 묶었다.

   DDAY.bucket(n)                 남은 날 → 'hot' | 'warm' | 'cool' | 'far'
   DDAY.stageOf(days)             남은 날 → 50 | 40 | 30 | 20 | 10 (무대 단계)
   DDAY.stage(stage, cat, i)      그 단계의 무대 배경(CSS background 문자열)
   DDAY.crossfade(a, b, grad)     .hero-bg 두 장을 번갈아 900ms 로 바꾼다. 다음에 쓸 쪽을 돌려준다
   DDAY.glass(canvas, opts)       WebGL 유리 고리. reseed() 로 새 방향
   DDAY.arcs(canvas)              점으로 그린 느린 원호 넷
   DDAY.snap(el)                  제목이 위에서 떨어져 살짝 넘쳤다 선다 (400ms)
   DDAY.roll(el, days, done)      D-day 숫자가 슬롯처럼 돌다 진짜 값에 선다 (420ms)
   DDAY.shareCard(race, glassCanvas)  1080x1440 공유 카드 canvas */
(() => {
  const reduce = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ── 남은 날 색. 7 / 30 / 50 에서 끊는다 ── */
  const bucket = n => n < 0 ? 'far' : n <= 7 ? 'hot' : n <= 30 ? 'warm' : n <= 50 ? 'cool' : 'far';
  const ddText = n => n === 0 ? 'D-DAY' : (n > 0 ? 'D–' + n : '종료');

  /* ── 무대 단계. D-50 부터 10일마다 한 단계씩, 빛의 채도와 명암이 세진다 ── */
  const MARKS = [50, 40, 30, 20, 10];
  const stageOf = days => MARKS.find(m => days > m - 10) ?? 10;
  const TINT = { road: ['#2f5bff', '#12d0ff'], trail: ['#8a3ffb', '#ff3d8b'] };
  const gradients = (t, t2, gx, gy) => { const gx2 = 100 - gx, gy2 = 100 - gy; return {
    50: `radial-gradient(95% 80% at ${gx}% ${gy}%,${t}40 0%,rgba(0,0,0,0) 56%),linear-gradient(162deg,#151622 0%,#08080c 100%)`,
    40: `radial-gradient(90% 78% at ${gx}% ${gy}%,${t}5c 0%,rgba(0,0,0,0) 55%),radial-gradient(60% 60% at ${gx2}% ${gy2}%,${t2}30 0%,rgba(0,0,0,0) 60%),linear-gradient(166deg,#161022 0%,#07070a 100%)`,
    30: `radial-gradient(88% 76% at ${gx}% ${gy}%,${t}78 0%,rgba(0,0,0,0) 54%),radial-gradient(72% 64% at ${gx2}% ${gy2}%,${t2}44 0%,rgba(0,0,0,0) 60%),linear-gradient(170deg,#1a1030 0%,#060608 100%)`,
    20: `radial-gradient(96% 82% at ${gx}% ${gy}%,${t}92 0%,rgba(0,0,0,0) 54%),radial-gradient(82% 72% at ${gx2}% ${gy2}%,${t2}5c 0%,rgba(0,0,0,0) 60%),linear-gradient(176deg,#210f34 0%,#050507 100%)`,
    10: `radial-gradient(84% 74% at ${gx}% ${gy}%,${t}b0 0%,rgba(0,0,0,0) 52%),radial-gradient(88% 78% at ${gx2}% ${gy2}%,${t2}82 0%,rgba(0,0,0,0) 58%),radial-gradient(46% 46% at 52% 46%,#ffffff1f 0%,rgba(0,0,0,0) 58%),linear-gradient(182deg,#280f38 0%,#050506 100%)`,
  }; };
  /* 빛 자리는 목록의 몇 번째 대회인지(i)로 정한다. 대회를 바꾸면 빛이 다른 곳에서 뜬다 */
  const stage = (st, cat = 'road', i = 0) => { const [t, t2] = TINT[cat] || TINT.road;
    return gradients(t, t2, 15 + (i * 41 % 70), 10 + (i * 27 % 30))[st]; };
  /* 그라디언트는 트랜지션이 안 된다. 두 장을 겹쳐 두고 opacity 900ms 로 번갈아 바꾼다 */
  const crossfade = (cur, nxt, grad) => { nxt.style.background = grad; nxt.style.opacity = 1; cur.style.opacity = 0; return cur; };

  /* ── 유리 고리. 굵은 고리 둘이 맞물려 돌고 가운데 구슬이 떠 있다. 굴절은 r/g/b 를 조금씩 다르게 꺾는다 ── */
  const FS = `precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec3 uRot;uniform float uCam;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sdT(vec3 p,vec2 t){vec2 q=vec2(length(p.xz)-t.x,p.y);return length(q)-t.y;}
float map(vec3 p){
  p.yz*=r2(uRot.x);p.zx*=r2(uRot.y);p.xy*=r2(uRot.z);
  float t=uTime;
  vec3 a=p; a.yz*=r2(t*0.32); a.xy*=r2(t*0.20);
  float d=sdT(a,vec2(1.05,0.34));
  vec3 b=p; b.yz*=r2(1.5708); b.zx*=r2(t*0.32); b.xy*=r2(t*0.20+1.0);
  d=min(d,sdT(b,vec2(0.79,0.30)));
  d=min(d,length(p)-0.30);
  return d;
}
vec3 nrm(vec3 p){vec2 e=vec2(0.0012,0.0);return normalize(vec3(
  map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
vec3 env(vec3 d){
  float y=d.y*0.5+0.5;
  vec3 navy=vec3(0.028,0.034,0.058), blue=vec3(0.150,0.180,0.300), bright=vec3(0.560,0.610,0.760);
  vec3 col=mix(navy,blue,smoothstep(0.08,0.62,y));
  col=mix(col,bright,smoothstep(0.66,1.0,y));
  col+=vec3(0.42,0.33,0.30)*pow(max(-d.y,0.0),3.0)*0.12;
  return col;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
  vec3 ro=vec3(0.0,0.0,uCam);vec3 rd=normalize(vec3(uv,-1.4));
  float tt=0.0,hit=0.0;
  for(int i=0;i<110;i++){vec3 pos=ro+rd*tt;float d=map(pos);if(d<0.0013){hit=1.0;break;}tt+=d*0.8;if(tt>8.0)break;}
  vec4 o=vec4(0.0);
  if(hit>0.5){
    vec3 pos=ro+rd*tt;vec3 n=nrm(pos);
    float fres=pow(1.0-max(dot(n,-rd),0.0),3.0);
    vec3 refl=reflect(rd,n);
    vec3 tcol;
    tcol.r=env(refract(rd,n,0.635)).r;
    tcol.g=env(refract(rd,n,0.65)).g;
    tcol.b=env(refract(rd,n,0.665)).b;
    vec3 col=mix(tcol,env(refl),clamp(fres,0.0,1.0));
    col*=0.55+0.85*fres;
    col+=vec3(0.50,0.56,0.72)*pow(fres,1.8)*0.5;
    float spec=pow(max(dot(refl,normalize(vec3(0.35,0.75,0.55))),0.0),60.0);
    col+=spec*vec3(0.88,0.92,1.0)*1.0;
    o=vec4(col,clamp(0.35+0.7*fres,0.0,1.0));
  }
  gl_FragColor=o;
}`;
  /* opts.mobile 을 주지 않으면 원본처럼 화면 폭 760 으로 가른다. 폰은 카메라를 멀리(2.8), PC 는 가까이(1.7) */
  const glass = (cv, opts = {}) => {
    let gl = null;
    try { gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false, preserveDrawingBuffer: true }) || cv.getContext('experimental-webgl'); } catch (e) {}
    if (!gl) return { reseed() {} };
    const mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram();
    gl.attachShader(pr, mk(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}'));
    gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n), uRes = U('uRes'), uTime = U('uTime'), uRot = U('uRot'), uCam = U('uCam');
    const still = reduce();
    let rot = [0.5, 0.3, 0.0], target = [0.5, 0.3, 0.0];
    const frame = () => {
      const mob = opts.mobile ?? innerWidth <= 760;
      const s = Math.min(mob ? 2 : 1.6, devicePixelRatio || 1), f = mob ? 0.9 : 0.8, M = mob ? 950 : 1400;
      let w = Math.max(2, Math.round((cv.clientWidth || 300) * s * f)), h = Math.max(2, Math.round((cv.clientHeight || 300) * s * f));
      if (w > M) { h = Math.round(h * M / w); w = M; } if (h > M) { w = Math.round(w * M / h); h = M; }
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      for (let i = 0; i < 3; i++) rot[i] += (target[i] - rot[i]) * 0.05;   // 새 방향으로 프레임마다 5% 씩 다가간다
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform1f(uTime, still ? 1.4 : performance.now() / 1000);
      gl.uniform1f(uCam, opts.cam ?? (mob ? 2.8 : 1.7));
      gl.uniform3f(uRot, rot[0], rot[1], rot[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    return { reseed() { target = [Math.random() * 6.283, Math.random() * 6.283, Math.random() * 6.283]; if (still) requestAnimationFrame(frame); } };
  };

  /* ── 점 원호. 화면 밖에 중심을 둔 큰 원 넷을 따라 점 3,900개가 아주 느리게 돈다 ── */
  const arcs = c => {
    const ctx = c.getContext('2d'), still = reduce();
    let W, H, DPR, A, pts;
    const build = () => {
      DPR = Math.min(2, devicePixelRatio || 1);
      W = c.clientWidth || innerWidth; H = c.clientHeight || innerHeight;
      c.width = W * DPR; c.height = H * DPR;
      const d = Math.hypot(W, H);
      A = [
        { cx: W * 0.12, cy: H * 0.40, r: d * 0.42, spread: d * 0.055, n: 1000, sp:  0.000030 },
        { cx: W * 0.66, cy: H * 0.16, r: d * 0.56, spread: d * 0.060, n: 1100, sp: -0.000022 },
        { cx: W * 0.88, cy: H * 0.78, r: d * 0.50, spread: d * 0.050, n:  950, sp:  0.000026 },
        { cx: W * 0.28, cy: H * 0.92, r: d * 0.46, spread: d * 0.058, n:  850, sp: -0.000028 },
      ];
      pts = [];
      A.forEach((a, ai) => { for (let i = 0; i < a.n; i++) {
        const g = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;   // 선 가까이 몰리게
        pts.push({ ai, ang: Math.random() * Math.PI * 2, jit: g * a.spread });
      } });
    };
    const frame = t => {
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(214,216,228,0.45)';
      for (const p of pts) { const a = A[p.ai], ang = p.ang + t * a.sp, r = a.r + p.jit;
        const x = a.cx + Math.cos(ang) * r, y = a.cy + Math.sin(ang) * r;
        if (x < -2 || x > W + 2 || y < -2 || y > H + 2) continue; ctx.fillRect(x, y, 1, 1); }
      if (!still) requestAnimationFrame(frame);
    };
    build(); requestAnimationFrame(frame);
    let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { build(); requestAnimationFrame(frame); }, 200); });
  };

  /* ── 제목은 위에서 흐리게 떨어져 0.07em 지나쳤다 선다 ── */
  const snap = el => el.animate && el.animate([
    { transform: 'translateY(-0.55em)', opacity: 0, filter: 'blur(3px)' },
    { transform: 'translateY(0.07em)', opacity: 1, filter: 'blur(0)', offset: 0.72 },
    { transform: 'translateY(0)', opacity: 1 },
  ], { duration: 400, easing: 'cubic-bezier(.2,.9,.2,1)' });

  /* ── D-day 는 같은 자릿수 안에서 아무 숫자나 돌다가 420ms 뒤 진짜 값에 선다. 간격이 점점 벌어져 느려진다 ── */
  let rollTO = 0;
  const roll = (el, days, done) => {
    clearTimeout(rollTO);
    const fin = () => { el.textContent = days <= 0 ? 'D–DAY' : 'D–' + days; done && done(); };
    if (reduce()) return fin();
    const start = performance.now(), dur = 420, digits = String(Math.max(0, days)).length;
    const lo = digits <= 1 ? 0 : 10 ** (digits - 1), hi = 10 ** digits - 1;
    (function step() {
      const t = (performance.now() - start) / dur;
      if (t >= 1) return fin();
      el.textContent = 'D–' + (lo + Math.floor(Math.random() * (hi - lo + 1)));
      rollTO = setTimeout(step, 16 + t * t * 70);
    })();
  };

  /* ── 공유 카드. 화면을 그대로 닮은 1080x1440 PNG 용 canvas ── */
  const UIF = '"Helvetica Neue","Apple SD Gothic Neo",Arial,sans-serif', SERIFF = '"Bodoni Moda","Bodoni 72",Didot,Georgia,serif';
  const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
  const shareCard = (race, gc) => {
    const W = 1080, H = 1440, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'), tint = TINT[race.cat === 'trail' ? 'trail' : 'road'][0];
    let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a1030'); g.addColorStop(1, '#060608');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const rg = x.createRadialGradient(W * 0.34, H * 0.30, 0, W * 0.34, H * 0.30, W * 1.05);
    rg.addColorStop(0, hexA(tint, 0.55)); rg.addColorStop(0.55, hexA(tint, 0)); x.fillStyle = rg; x.fillRect(0, 0, W, H);
    try { if (gc && gc.width > 2) { const gw = W * 1.02, gh = gw * (gc.height / gc.width);
      x.globalAlpha = 0.92; x.drawImage(gc, (W - gw) / 2, H * 0.52 - gh / 2, gw, gh); x.globalAlpha = 1; } } catch (e) {}
    x.textAlign = 'left'; x.fillStyle = '#fff'; x.font = `600 30px ${UIF}`;
    x.fillText(`[${race.cat === 'trail' ? 'Trail' : 'Road'}] ${race.name}`, 64, 90);
    x.fillStyle = 'rgba(255,255,255,.72)'; x.font = `400 25px ${UIF}`; x.fillText(race.when, 64, 130);
    x.textAlign = 'center'; x.fillStyle = '#fff'; x.font = `700 44px ${UIF}`; x.fillText(race.name, W / 2, H * 0.46);
    x.font = `500 240px ${SERIFF}`; x.fillText(race.days <= 0 ? 'D–DAY' : 'D–' + race.days, W / 2, H * 0.46 + 200);
    x.font = `600 24px ${UIF}`; x.fillStyle = 'rgba(255,255,255,.6)'; x.fillText('GSRC Race Countdown © NOE', W / 2, H - 70);
    return c;
  };

  window.DDAY = { MARKS, TINT, bucket, ddText, stageOf, stage, crossfade, glass, arcs, snap, roll, shareCard };
})();
