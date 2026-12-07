/* GSRC Guestbook : JS 로 그리고 움직이는 것
   원본 : studio-noe/gsrc-guestbook (main@18fbe5f)
   - scallop.js 의 scallop, cloudNote : 그대로 옮겼다. 원본 이름(window.scallop, window.cloudNote)으로도 부를 수 있다.
   - index.html 의 paint, setFont : 글쓰기 카드 색과 글씨 바꾸기.
   - wall.html 의 rot, span, noteHTML, render, flowPage, fit, setLayout, spot, 자동 스크롤 : 게시판.
   값과 계산은 원본 그대로다. 원본은 페이지 전역 변수(known, queue, layout)와 id(#wall, #spot)에 붙어 있었고,
   여기서는 GUEST.wall(요소들) 안에 가뒀다. Supabase 읽기와 쓰기는 옮기지 않았다. 글은 add() 로 넣는다.

   GUEST.scallop(el, {fill, stroke, b})   el 뒤에 물결 테두리 SVG 를 깐다. 크기가 바뀌면 다시 그린다
   GUEST.cloudNote(el, {b})               .note 의 c-* 색으로 물결 쪽지를 만든다 (기본 물결 9px)
   GUEST.PAL                              색 이름 → [바탕, 선, 글자]
   GUEST.composer(hero)                   글쓰기 카드. paint(color), setFont(font)
   GUEST.rot(id) / GUEST.span(id)         글 id 로 정하는 기울기(-3 ~ 2.9deg)와 벤토 칸 수
   GUEST.wall({wall, end, toast, spot, spotnote}, opts)
                                          게시판. set(posts) 처음 글, add(post) 새 글(스포트라이트 뒤 붙음), layout(k) */
(() => {
  /* ── scallop.js : draws a cloud/scalloped outline behind an element. opts: fill, stroke, b (bump size px) ── */
  function path(w,h,b){
    const iw=w-2*b, ih=h-2*b, nx=Math.max(2,Math.round(iw/(b*2.2))), ny=Math.max(2,Math.round(ih/(b*2.2)));
    const sx=iw/nx, sy=ih/ny; let d=`M${b},${b}`;
    for(let i=1;i<=nx;i++) d+=`A${sx/2},${b} 0 0 1 ${b+sx*i},${b}`;
    for(let i=1;i<=ny;i++) d+=`A${b},${sy/2} 0 0 1 ${w-b},${b+sy*i}`;
    for(let i=1;i<=nx;i++) d+=`A${sx/2},${b} 0 0 1 ${w-b-sx*i},${h-b}`;
    for(let i=1;i<=ny;i++) d+=`A${b},${sy/2} 0 0 1 ${b},${h-b-sy*i}`;
    return d+'Z';
  }
  const scallop=function(el,o={}){
    o=Object.assign({fill:'#FFD600',stroke:'#0b0b0b',b:12},o);
    el.classList.add('scallop');
    let svg=el.querySelector(':scope>svg.sc');
    if(!svg){svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','sc');
      svg.innerHTML='<path/>';el.prepend(svg);}
    const p=svg.firstChild; p.setAttribute('fill',o.fill); p.setAttribute('stroke',o.stroke); p.setAttribute('stroke-width','1.5');
    // layout box, not getBoundingClientRect: 기울어진 쪽지나 커지는 중인 스포트라이트도 제 크기로 그린다
    const draw=()=>{const w=el.offsetWidth,h=el.offsetHeight; if(!w)return; svg.setAttribute('viewBox',`0 0 ${w} ${h}`); p.setAttribute('d',path(w,h,o.b));};
    draw(); if(window.ResizeObserver){ if(el._ro)el._ro.disconnect(); el._ro=new ResizeObserver(draw); el._ro.observe(el);} return draw;
  };
  /* same scalloped frame as the hero, for post-it boxes. colors come from the note's c-* class. */
  const cloudNote=function(el,o={}){
    const PAL={yellow:['#FFD600','#0f0f02'],black:['#0f0f02','#0f0f02'],white:['#ffffff','#0f0f02'],gray:['#e9e8e0','#0f0f02']};
    const m=(el.className.match(/c-(yellow|black|white|gray)/)||[])[1]||'yellow';
    el.classList.add('cloudy');
    return scallop(el,{fill:PAL[m][0],stroke:PAL[m][1],b:o.b||9});
  };

  /* ── 색 이름 → [바탕, 선, 글자]. index.html 과 wall.html spot() 에 같은 표가 두 번 있다 ── */
  const PAL={yellow:['#FFD600','#0f0f02','#0f0f02'],black:['#0f0f02','#0f0f02','#FFD600'],white:['#ffffff','#0f0f02','#0f0f02'],gray:['#e9e8e0','#0f0f02','#0f0f02']};
  const FONTS=['serif','orbit','black','cucumber','dos','gunham'];

  /* ── index.html : 글쓰기 카드. 색을 바꾸면 물결을 다시 그리고, 글씨를 바꾸면 f-* 클래스를 갈아 끼운다 ── */
  function composer(hero){
    let color='yellow', font='serif';
    if(!hero.classList.contains('f-serif')) hero.classList.add('f-serif');
    function paint(c){ if(c) color=c; const p=PAL[color]; hero.style.setProperty('--fg',p[2]); scallop(hero,{fill:p[0],stroke:p[1],b:11}); }
    function setFont(f){ if(!FONTS.includes(f)) return;
      // classList, not className: scallop() keeps its own class on the hero
      hero.classList.replace('f-'+font,'f-'+f); font=f; }
    paint();
    return { paint, setFont, get color(){return color}, get font(){return font} };
  }

  /* ── wall.html ── */
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const rot=id=>{let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))|0;return ((Math.abs(h)%60)/10-3).toFixed(1)+'deg'};
  const hash=id=>{let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
  const span=id=>{const h=hash(id)%100;return h<12?[2,2]:h<24?[2,1]:h<34?[1,2]:[1,1]};
  function noteHTML(p,extra=''){return `<div class="note c-${p.color} f-${p.font||'serif'}" ${extra}><div class="msg">${esc(p.message)}</div><div class="by">- ${esc(p.nickname)}</div></div>`}
  const LAYOUTS={flow:'1 flow',grid:'2 grid',bento:'3 bento',feat:'4 feature'};

  function wall(E, opts={}){
    const W=E.wall, win=E.wall.ownerDocument.defaultView;
    const known=new Map(); const queue=[]; let showing=false, layout=LAYOUTS[opts.layout]?opts.layout:'flow';
    function el(p){const d=document.createElement('div');d.innerHTML=noteHTML(p,`data-id="${p.id}" style="--r:${rot(p.id)}"`);const n=d.firstChild;cloudNote(n,{b:Math.max(7,Math.round(win.innerHeight*.0095))});return n}

    function render(){
      const w=W; w.className='wall L-'+layout; w.style.columnCount='';
      const list=[...known.values()].sort((a,b)=>b.created_at.localeCompare(a.created_at));
      w.querySelectorAll('[data-id]').forEach(n=>{if(!known.has(n.dataset.id))n.remove()});
      const empty=w.querySelector('.empty'); if(empty) empty.remove();
      if(!list.length){E.end.style.height='0px';w.insertAdjacentHTML('beforeend',`<div class="empty"><div>아직 비어 있어요.<br><b>첫 한마디</b>를 남겨주세요.</div></div>`);return}
      const map=new Map([...w.querySelectorAll('[data-id]')].map(n=>[n.dataset.id,n]));
      list.forEach((p,i)=>{let n=map.get(p.id); if(!n){n=el(p);map.set(p.id,n);} const cur=w.querySelectorAll('[data-id]')[i]; if(cur!==n) w.insertBefore(n,cur||null);});
      const items=list.map(p=>map.get(p.id));
      items.forEach(n=>{n.style.display='';n.style.gridColumn='';n.style.gridRow='';n.style.fontSize='';n.style.width='';n.style.left='';n.style.top='';n.classList.remove('big')});
      if(layout==='grid'){ items.forEach((n,i)=>{if(i>=15)n.style.display='none'}); }
      else if(layout==='feat'){ items.forEach((n,i)=>{ if(i>=10)n.style.display='none'; else if(i===0){n.classList.add('big');n.style.gridRow='1 / span 3';} }); }
      else if(layout==='bento'){ let area=0; items.forEach((n,i)=>{ const [c,r]=span(list[i].id); if(area+c*r>24){n.style.display='none';return} area+=c*r; n.style.gridColumn=`span ${c}`; n.style.gridRow=`span ${r}`; if(c*r>=4)n.classList.add('big'); }); }
      else flowPage(w,items);
      fit(items);
    }
    // masonry: 카드는 전부 올린다. 한 화면에 안 들어가면 스크롤로 본다
    function flowPage(w,items){
      const cs=getComputedStyle(w);
      const padT=parseFloat(cs.paddingTop), padL=parseFloat(cs.paddingLeft), padB=parseFloat(cs.paddingBottom);
      const availW=w.clientWidth-padL-parseFloat(cs.paddingRight);
      const gx=win.innerWidth*.016, gy=win.innerHeight*.022;
      const viewH=w.clientHeight-padT-padB;
      // 칸 수는 화면 너비만 보고 정한다. 글 개수로 정하면 넓은 화면에서 카드가 한없이 길어진다
      const nc=Math.max(2,Math.min(6,Math.round(availW/340)));
      const cw=(availW-gx*(nc-1))/nc;
      const pack=sc=>{
        w.style.setProperty('--sc',sc);
        items.forEach(n=>{n.style.display='';n.style.width=cw+'px'});
        const tops=new Array(nc).fill(0);
        for(const n of items){ const h=n.offsetHeight;
          let c=0; for(let j=1;j<nc;j++) if(tops[j]<tops[c]) c=j;   // 제일 낮은 칸에 쌓는다
          n.style.left=(padL+c*(cw+gx))+'px'; n.style.top=(padT+tops[c])+'px';
          tops[c]+=h+gy; }
        return Math.max(...tops);
      };
      let h=pack(1), sc=1;
      // 글이 몇 개 없어 화면이 휑하면 넘치지 않는 선에서 카드를 키운다
      if(h<viewH*.78) for(const v of [1.25,1.55,1.9,2.3]){
        const t=pack(v); if(t>viewH){ h=pack(sc); break; } h=t; sc=v; if(h>=viewH*.78) break; }
      E.end.style.height=Math.max(0,h-gy)+'px';  // 마지막 카드 뒤 여백은 빼고
    }
    function fit(items){ // grid layouts: clamp message lines to what really fits
      items.forEach(n=>{ const m=n.querySelector('.msg'); if(!m)return; m.style.maxHeight='';m.style.flex='';
        if(layout==='flow'||n.style.display==='none'){m.style.webkitLineClamp='';return}
        const lh=parseFloat(getComputedStyle(m).lineHeight)||20; const k=Math.max(1,Math.floor(m.clientHeight/lh+0.02)); m.style.webkitLineClamp=k; m.style.maxHeight=(k*lh)+'px'; m.style.flex='0 0 auto'; });
    }
    // 가만히 두면 알아서 한 바퀴 내려갔다 올라온다. 손으로 굴리면 1분간 멈춘다
    let touched=0;
    W.addEventListener('wheel',()=>touched=Date.now(),{passive:true});
    W.addEventListener('pointerdown',()=>touched=Date.now());
    const AUTO=opts.autoScroll??15000;
    const auto=setInterval(()=>{ if(layout!=='flow'||showing||Date.now()-touched<60000)return;
      const w=W, max=w.scrollHeight-w.clientHeight; if(max<4)return;
      w.scrollTo({top: w.scrollTop>=max-4?0:Math.min(w.scrollTop+w.clientHeight*.9,max)}); },AUTO);

    let tt; function setLayout(k){ if(!LAYOUTS[k])return; layout=k; render(); const t=E.toast; if(!t)return; t.textContent='layout '+LAYOUTS[k]; t.classList.add('on'); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove('on'),1400); }
    if(opts.keys!==false) win.document.addEventListener('keydown',e=>{ const k={'1':'flow','2':'grid','3':'bento','4':'feat'}[e.key]; if(k) setLayout(k); });

    async function spot(){
      if(showing||!queue.length)return; showing=true; const p=queue.shift();
      const C=PAL[p.color]||PAL.yellow;
      E.spotnote.innerHTML=`<div class="cloud f-${p.font||'serif'}" style="color:${C[2]}"><div class="msg">${esc(p.message)}</div><div class="by">- ${esc(p.nickname)}</div></div>`;
      E.spot.classList.add('on'); scallop(E.spotnote.firstChild,{fill:C[0],stroke:C[1],b:Math.round(win.innerHeight*0.022)});
      await new Promise(r=>setTimeout(r,4500));
      E.spotnote.firstChild.classList.add('out'); await new Promise(r=>setTimeout(r,600));
      E.spot.classList.remove('on'); known.set(p.id,p); render(); showing=false; setTimeout(spot,300);
    }
    win.addEventListener('resize',()=>render());

    return {
      set(posts){ known.clear(); posts.forEach(p=>known.set(p.id,p)); render(); },
      add(post){ if(known.has(post.id)||queue.some(q=>q.id===post.id))return; queue.push(post); W.scrollTop=0; render(); spot(); }, // 새 글이 오면 맨 위로
      remove(id){ known.delete(id); render(); },
      layout:setLayout, render,
      get current(){return layout}, get showing(){return showing},
      stop(){ clearInterval(auto); }
    };
  }

  window.GUEST={scallop,cloudNote,path,PAL,FONTS,LAYOUTS,composer,rot,hash,span,esc,noteHTML,wall};
  window.scallop=window.scallop||scallop; window.cloudNote=window.cloudNote||cloudNote;
})();
