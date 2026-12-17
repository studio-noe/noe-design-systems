/* NOE dashboard : 화면을 그리는 스크립트
   원본 : claude.ai 아티팩트 "NOE dashboard" (버전 1797492354-71ad) 의 <script>.
   함수 이름, 계산, 마크업 문자열은 원본 그대로다. 바꾼 곳은 다음과 같다.
   1. 데이터 D 는 원본에 실제 기록이 들어 있다. 여기서는 assets/sample-data.js 의 window.NOEDASH_DATA(견본)를 읽는다.
   2. 외부 서비스에서 기록을 불러오는 부분과 분류 규칙은 옮기지 않았다.
   3. 모집 공고 목록은 원본에서 페이지 저장소(db)의 컬렉션에서만 온다. 미리보기에서는 D.events 를 US.events 의 처음 값으로 넣는다.
      외부 항목 목록(TODOS)은 원본에서 불러오기로만 채운다. 미리보기에서는 D.todos 를 처음 값으로 넣는다.
   4. 원본에 정의만 있고 부르지 않는 함수 detail, cats, etc 와 쓰지 않는 상수 COL, col 은 옮기지 않았다.
   5. 화면 내용은 원본과 다른 가상의 도자 공방 운영 기록으로 바꿨다. 분류, 작업 종류, 가마, 출처 이름과 화면 문구가 모두 원본과 다르다. 원본의 시간표는 가마 예약표로 바꿨다. 메뉴 값, id, 클래스 이름도 원본과 다르게 바꿨다.
   6. 원본은 완료한 메모를 외부 캘린더에 일정으로 넣는다(doneToCal). 이 시스템은 저장소의 done 값만 바꾼다.
   7. 미리보기를 같은 모습으로 다시 그리려고 window.__NOW 와 window.__TAB 을 더했다. 원본에는 window.__TODAY 만 있다.
   window.__TODAY 를 'YYYY-MM-DD' 로 주면 그날을 오늘로 그린다. 없으면 한국 시각의 오늘이다.
   window.__NOW 를 'HH:MM' 으로 주면 그 시각을 지금으로 쓴다. window.__TAB 은 처음 열 메뉴(home, list, table, stats)다. */
const D=window.NOEDASH_DATA;
const CATS=["주문","작업","수업","가마","회의","납품","전시","촬영","재료","견학","공부","휴무","출장","장비","마켓","메모","기타"];
const US={rems:[],memos:[],goals:[],events:(D.events||[]).slice(),tables:[]};
let TODOS=(D.todos||[]).slice(),todoLoaded=false,remAll=false;
/* 정기 확인: 주기마다 주문 메모와 오늘 카드에 뜨고, 체크하면 다음 주기까지 숨김 */
const VISITS=[{id:"glaze",title:"유약 재고 확인",url:"https://example.com/glaze-stock",every:14}];
const visitLast=v=>{const d=US.rems.find(x=>x.id==="visit-"+v.id);return d&&d.last||""};
const dueVisits=()=>VISITS.filter(v=>{const l=visitLast(v);return !l||dayShift(l,v.every)<=TODAY});
const todoList=()=>{const dn={};US.rems.forEach(d=>{dn[d.id]=!!d.done});return TODOS.map(e=>Object.assign({},e,{done:!!dn[e.id]}))};
let mode="mine";
const OPEN_ST=["신청가능","모집예정","접수중","진행전"],SOON_ST=["모집예정","진행전"];
const CLOSED_ST=["마감","종료"];
/* 새 공고 표시 : firstSeen 이 NEW_SINCE 이후이고 오늘부터 2일 안이면 N 배지 */
const NEW_SINCE="2026-12-08";
function dayShift(d,n){const x=new Date(d+"T00:00:00Z");x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10)}
const isNewEv=p=>{const f=String(p.firstSeen||"").slice(0,10);return !!f&&f>=NEW_SINCE&&f>=dayShift(TODAY,-2)&&f<=TODAY};
const openEvents=()=>US.events.filter(p=>p.status&&!CLOSED_ST.includes(p.status)&&!p.skip);
const evDates=p=>(Array.isArray(p.dates)&&p.dates.length?p.dates:(p.date?[p.date]:[])).slice().sort();
const SRC_URL={"공예 마켓 협회":"https://example.com/a","시립 공예관":"https://example.com/b","지역 문화센터":"https://example.com/c"};
const md=d=>(+d.slice(5,7))+"."+(+d.slice(8));
const SUBS=["물레","핸드빌딩","유약","정리","굽깎기","기타"];
const SUBOF={100:"물레",101:"물레",103:"물레",102:"핸드빌딩",1101:"유약",402:"정리",104:"굽깎기"};
const WD=["일","월","화","수","목","금","토"];
const kstDay=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(new Date());
const TODAY=window.__TODAY||kstDay(),CUR=TODAY.slice(0,7);
const addM=(m,n)=>{let y=+m.slice(0,4),mo=+m.slice(5)-1+n;y+=Math.floor(mo/12);mo=((mo%12)+12)%12;return y+"-"+String(mo+1).padStart(2,"0")};
const months=[];for(let m="2026-01";m<=addM(CUR,2);m=addM(m,1))months.push(m);
const isRun=s=>s===100||s===101||s===103;
const SPORT={100:"물레",101:"물레",102:"핸드빌딩",103:"물레",104:"굽깎기",402:"정리",1101:"유약"};
let stat={},maxKm=1;
function rebuild(){
  stat={};months.forEach(m=>stat[m]={sa:0,sb:0,nA:0,nB:0,str:0,skate:0,hike:0,days:new Set(),sec:0,acts:[],ev:[]});
  D.acts.forEach(a=>{const s=stat[a[0].slice(0,7)];if(!s)return;s.acts.push(a);s.days.add(a[0]);s.sec+=a[3];
    if(isRun(a[1])){s.sa+=a[2];s.nA++}else if(a[1]===102){s.sb+=a[2];s.nB++}else if(a[1]===402)s.str++;else if(a[1]===1101)s.skate++;else if(a[1]===104)s.hike++});
  D.ev.forEach(e=>{const s=stat[e[0].slice(0,7)];if(s)s.ev.push(e)});
  maxKm=Math.max(1,...months.map(m=>Math.max(stat[m].sa,stat[m].sb)));
}
rebuild();
let cur=months.indexOf(CUR),sub=null;const fsel=new Set();
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nm=a=>{const s=SPORT[a[1]]||"",n=a[4];return n?s+" / "+n:s};
const longest=s=>{const d={};s.acts.forEach(a=>{if(isRun(a[1])||a[1]===102)d[a[0]]=(d[a[0]]||0)+a[2]});return Math.max(0,...Object.values(d))};
const f1=n=>(Math.round(n*10)/10).toFixed(1);

function strip(){
  $("strip").innerHTML=months.map((m,i)=>{const s=stat[m],fut=m>CUR;
    return `<button class="cell${fut?" future":""}${m===CUR?" today":""}" data-i="${i}" aria-current="${i===cur}" aria-label="${m}">
      <span class="bar">${fut?"":`<i style="height:${Math.round(s.sa/maxKm*54)}px"></i><i class="t" style="height:${Math.round(s.sb/maxKm*54)}px"></i>`}</span>
      <span class="mm">${+m.slice(5)}<small>월</small></span>
      ${i===0||m.slice(5)==="01"?`<span class="yr">${m.slice(0,4)}</span>`:""}</button>`}).join("");
}
function head(){
  const m=months[cur],s=stat[m],fut=m>CUR;
  $("mNum").textContent=String(+m.slice(5));$("mYear").textContent=m.slice(0,4);
  const st=$("mState");st.className="state"+(m===CUR?" now":fut?" future":"");
  st.textContent="";st.hidden=true;
  $("prev").disabled=cur===0;$("next").disabled=cur===months.length-1;
  const dn=m===CUR?+TODAY.slice(8):new Date(+m.slice(0,4),+m.slice(5),0).getDate();
  const met=new Set(s.ev.filter(e=>e[2]==="수업"&&e[0]<=TODAY).map(e=>e[0])).size,exd=[...s.days].filter(d=>d<=TODAY).length;
  const cells=fut?[["-","","점토"],["-","","작업일"],["-","","수업"]]
    :[[f1(s.sa+s.sb),"kg","점토"],[exd,"/"+dn+"d","작업일"],[met,"/"+dn+"d","수업"]];
  $("facts").innerHTML=cells.map(c=>`<div class="fact"><b>${c[0]}<small>${c[1]}</small></b><span>${c[2]}</span></div>`).join("");
}
function nextDay(d){const x=new Date(d+"T00:00:00Z");x.setUTCDate(x.getUTCDate()+1);return x.toISOString().slice(0,10)}
const SUBNAME={"물레":"물레","핸드빌딩":"핸드빌딩","유약":"유약","정리":"정리","굽깎기":"굽깎기"};
function actTitle(a,k){const pre=SUBNAME[k]?SUBNAME[k]+" ":"";const n=a[4];const p=[pre+(a[2]>0?a[2].toFixed(2)+"kg / ":"")+Math.round(a[3]/60)+"'"];if(n)p.push(n);return p.join(" / ")}
function monthItems(m,useFilter){
  const s=stat[m],by={},f=useFilter&&fsel.size?fsel:null,sb=useFilter&&fsel.has("작업")?sub:null;
  const push=(d,o)=>(by[d]=by[d]||[]).push(o);
  if(useFilter&&mode==="list"){openEvents().filter(pkOn).forEach(p=>evDates(p).forEach(d=>{if(d.slice(0,7)===m)push(d,{c:p.source||"모집",s:"",t:p.title+(SOON_ST.includes(p.status)?" ("+p.status+")":""),tm:[p.time,p.place].filter(Boolean).join(" "),ev:true,u:[p.applyUrl,p.url,SRC_URL[p.source]].find(x=>/^https:\/\//.test(x||""))||""})}));return by}
  s.ev.forEach(e=>{if(f&&!f.has(e[2]))return;if(sb&&e[2]==="작업"&&e[4]!==sb)return;
    const end=e[1]||e[0];for(let d=e[0];d<=end;d=nextDay(d)){if(d.slice(0,7)===m)push(d,{c:e[2],s:e[4],t:e[3],rec:!!e[8],done:!!e[9],tm:e[2]==="수업"&&d===e[0]&&e[5]?e[5]+(e[6]?"~"+e[6]:""):"",t0:d===e[0]?(e[5]||""):"",t1:d===e[0]?(e[7]||e[6]||""):""})}});
  if(!f||f.has("작업"))s.acts.forEach(a=>{const k=SUBOF[a[1]]||"기타";if(sb&&k!==sb)return;push(a[0],{c:"작업",s:k,t:actTitle(a,k),log:true,km:a[2],min:a[3]/60})});
  {
    if(!f||f.has("주문"))todoList().forEach(r=>{if(r.date&&r.date.slice(0,7)===m)push(r.date,{c:"주문",s:"",t:r.title,t0:r.time||"",t1:"",tm:r.time||"",rem:true,done:!!r.done})});
    if(!f||f.has("주문"))US.memos.forEach(x=>{if(x.calEv)return;if(x.date&&x.date.slice(0,7)===m)push(x.date,{c:"주문",s:"",t:x.text,memo:true,done:!!x.done})});
  }
  Object.keys(by).forEach(d=>{let its=by[d];
    const recs=its.filter(o=>o.rec);
    if(recs.length){const rs=new Set(recs.map(o=>o.s)),nl=its.filter(o=>o.log&&o.s!=="기타").length;
      its=its.filter(o=>o.rec||!(o.c==="작업"&&!o.log&&rs.has(o.s))&&!(o.log&&(rs.has(o.s)||(o.s!=="기타"&&recs.length>=nl))))}
    its.filter(o=>o.c==="작업"&&!o.log&&o.s).forEach(ev=>{const lg=its.filter(o=>o.log&&o.s===ev.s);if(!lg.length)return;
      const km=lg.reduce((x,o)=>x+o.km,0),min=lg.reduce((x,o)=>x+o.min,0);
      ev.t+=" / "+(SUBNAME[ev.s]?SUBNAME[ev.s]+" ":"")+(km>=0.1?km.toFixed(2)+"kg / ":"")+Math.round(min)+"'";its=its.filter(o=>!lg.includes(o))});
    by[d]=its.map((o,i)=>[o,i]).sort((a,b)=>(CATS.indexOf(a[0].c)-CATS.indexOf(b[0].c))||(SUBS.indexOf(a[0].s)-SUBS.indexOf(b[0].s))||(a[1]-b[1])).map(x=>x[0])});
  return by;
}
function rangeDay(ds){for(const p of D.range){if(ds>=p[0]&&ds<=p[1])return p[2]}return 0}
const CNAME={},cn=c=>CNAME[c]||c;
const lab=o=>o.c==="견학"&&(o.s==="전시"||isDated(o.t))?"전시":cn(o.c)+(o.s?(o.c==="작업"?(o.s==="기타"?"":" "+(SHORT[o.s]||o.s)):" / "+o.s):"");
function groups(its){const g=[];its.forEach(o=>{const l=lab(o),last=g[g.length-1];if(last&&last.l===l)last.items.push(o);else g.push({l,c:o.c,items:[o]})});return g}
const SHORT={"물레":"①","핸드빌딩":"②","유약":"③","정리":"④","굽깎기":"⑤","기타":"기타"};
let selDay=null;
function chips(){
  if(mode==="list"){const ps=openEvents(),ks=[...new Set(ps.map(pkOf))];[...pkSel].forEach(k=>{if(!ks.includes(k))pkSel.delete(k)});
    $("chips").innerHTML=ks.length>1?`<button class="chip" aria-pressed="${!pkSel.size}" data-k="">전체 ${ps.length}</button>`+ks.map(k=>`<button class="chip" aria-pressed="${pkSel.has(k)}" data-k="${esc(k)}">${esc(k)} ${ps.filter(p=>pkOf(p)===k).length}</button>`).join("")+(pkSel.size?`<button class="chip clr" data-k="" aria-label="필터 해제" title="필터 해제"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.6-3.7M13 2.6v2.9h-2.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`:""):"";return}
  const all=monthItems(months[cur],false),flat=Object.values(all).flat();
  const have=CATS.filter(c=>fsel.has(c)||flat.some(o=>o.c===c));
  let h=`<button class="chip" aria-pressed="${!fsel.size}" data-c="">전체</button>`+have.map(c=>`<button class="chip cat-chip" aria-pressed="${fsel.has(c)}" data-c="${c}">${cn(c)}</button>`).join("")+(fsel.size?`<button class="chip clr" data-c="" aria-label="필터 해제" title="필터 해제"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.6-3.7M13 2.6v2.9h-2.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`:"");
  if(fsel.has("작업")){const hs=SUBS.filter(k=>k===sub||flat.some(o=>o.c==="작업"&&o.s===k));
    h+=`<span class="subchips"><button class="chip sm" aria-pressed="${!sub}" data-s="">작업 전체</button>`+hs.map(k=>`<button class="chip sm" aria-pressed="${sub===k}" data-s="${k}">${k}</button>`).join("")+`</span>`}
  $("chips").innerHTML=h;
}
function timeline(){
  const m=months[cur],by=monthItems(m,true),days=Object.keys(by).sort().reverse();
  $("tlCount").textContent="";
  if(!days.length){$("timeline").innerHTML=`<p class="empty">${fsel.size?"이 달에는 "+(sub&&fsel.size===1?sub:[...fsel].join(", "))+" 기록이 없습니다.":m>CUR?"아직 잡힌 일정이 없습니다.":"기록된 일정이 없습니다."}</p>`;return}
  let html="",lined=false;
  const wk=d=>{const x=new Date(d+"T00:00:00");x.setDate(x.getDate()-((x.getDay()+6)%7));return x.getTime()};
  days.forEach((d,di)=>{const plan=d>TODAY,wkEnd=days[di+1]&&wk(days[di+1])!==wk(d)&&!(m===CUR&&plan&&days[di+1]<=TODAY);
    if(!plan&&!lined&&m===CUR){html+=`<div class="todayline">오늘 ${+TODAY.slice(5,7)}.${+TODAY.slice(8)}</div>`;lined=true}
    const w=new Date(d+"T00:00:00").getDay();
    html+=`<div class="day${plan?" plan":""}${wkEnd?" wkend":""}" id="d-${d}"><div class="d"><b>${+d.slice(8)}</b><span class="${w===0||w===6?"we":""}">${WD[w]}</span></div><div class="items">`+
      groups(by[d]).map(g=>`<div class="item"><span class="c"><span class="tag" data-c="${g.c}" title="${esc(g.items[0].c+(g.items[0].s?" / "+g.items[0].s:""))}">${g.l}</span></span><span class="t">${g.items.map(o=>`<span class="tt">${esc(o.t)}</span>`+(o.tm?`<time>${o.tm}</time>`:"")).join("<br>")}</span></div>`).join("")+`</div></div>`});
  $("timeline").innerHTML=html;
}
function calendar(){
  const m=months[cur],y=+m.slice(0,4),mo=+m.slice(5),n=new Date(y,mo,0).getDate(),first=new Date(y,mo-1,1).getDay(),by=monthItems(m,true);
  let h=WD.map((w,i)=>`<div class="wd${i===0||i===6?" we":""}">${w}</div>`).join("");
  for(let i=0;i<first;i++)h+=`<div class="cc blank"></div>`;
  for(let d=1;d<=n;d++){
    const ds=m+"-"+String(d).padStart(2,"0"),w=(first+d-1)%7,its=by[ds]||[],evs=its.filter(o=>!o.log&&!o.rec),logs=its.filter(o=>o.log),recs=its.filter(o=>o.rec);
    const agg={};logs.forEach(o=>{const a=agg[o.s]=agg[o.s]||{km:0,min:0};a.km+=o.km;a.min+=o.min});
    const pills=SUBS.filter(k=>agg[k]).map(k=>`<span class="pill" title="${k}" aria-label="${k}">${SHORT[k]}<b>${(agg[k].km>=0.1?f1(agg[k].km)+"kg / ":"")+Math.round(agg[k].min)+"'"}</b></span>`).join("")+recs.map(o=>`<span class="pill" title="${esc(o.t)}" aria-label="${esc(o.t)}">${SHORT[o.s]||""}<b>${esc(o.t.split(" / ")[0].replace(/^유형 \d\s+(?=\d)/,""))}</b></span>`).join("");
    const cls=["cc",w===0||w===6?"we":"",ds>TODAY?"plan":"",ds===TODAY?"today":"",["","pd","pd pdp"][rangeDay(ds)]].filter(Boolean).join(" ");
    const show=evs;
    h+=`<div class="${cls}${its.length?" has":""}" data-d="${ds}"${its.length?` role="button" tabindex="0" aria-label="${d}일 기록 보기"`:""}><div class="hd"><span class="n">${d}</span></div>`+
      [...CATS,...new Set(show.map(o=>o.c).filter(c=>!CATS.includes(c)))].filter(c=>show.some(o=>o.c===c)||(c==="작업"&&pills)).map(c=>`<div class="grp"><div class="tg" data-c="${c}">${cn(c)}</div>`+(c==="작업"&&pills?`<div class="pills">${pills}</div>`:"")+
        show.filter(o=>o.c===c).map(o=>o.u?`<a class="ci" href="${esc(o.u)}" target="_blank" rel="noopener"><span class="tt">${esc(o.t)}<i aria-hidden="true"> ↗</i></span>${o.tm?`<time>${esc(o.tm)}</time>`:""}</a>`:`<div class="ci${o.done?" dn":""}"><span class="tt">${esc(o.t)}</span>${o.tm?`<time>${o.tm}</time>`:""}</div>`).join("")+`</div>`).join("")+
      `</div>`;
  }
  const tail=(7-(first+n)%7)%7;for(let i=0;i<tail;i++)h+=`<div class="cc blank"></div>`;
  $("cal").innerHTML=h;
}
function todayPanel(){
  const cache={},items=d=>{const m=d.slice(0,7);if(!stat[m])return[];return((cache[m]=cache[m]||monthItems(m,false))[d]||[])};
  const now=window.__NOW||new Intl.DateTimeFormat("ko-KR",{timeZone:"Asia/Seoul",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date()).replace(/^24/,"00");
  const w=new Date(TODAY+"T00:00:00").getDay();
  $("tdDate").textContent=`${+TODAY.slice(5,7)}월 ${+TODAY.slice(8)}일 ${WD[w]}요일`;
  const done=[],left=[];
  items(TODAY).forEach(o=>{if(o.memo)return;if(o.done&&o.c==="주문"&&!o.rem){done.push(o);return}if(o.rem){(o.done?done:left).push(o);return}
    if(o.log||(o.c==="작업"&&/kg$|분$|\d'$/.test(o.t)&&!o.t0))done.push(o);else if(o.t0&&(o.t1||o.t0)<=now)done.push(o);else left.push(o)});
  const byTime=(a,b)=>(a.late?"0":"1")+(a.t0||"99")<(b.late?"0":"1")+(b.t0||"99")?-1:1;
  const rows=[];
  done.sort(byTime).slice(-2).forEach(o=>rows.push({w:o.t0||"오늘",t:o.t,s:"한 일 / "+lab(o),dn:true,td:true}));
  dueVisits().forEach(v=>rows.length<3&&rows.push({w:"오늘",td:true,t:v.title,s:"주문 / "+v.every+"일마다",u:v.url}));
  left.sort(byTime).slice(0,3-rows.length).forEach(o=>rows.push({w:o.late?"지연":o.t0||"오늘",td:!o.late,t:o.t,s:lab(o)+(o.late?" / "+o.late+" 예정이었음":"")}));
  for(let m=CUR,i=0;i<4&&stat[m]&&rows.length<3;m=addM(m,1),i++){const by=cache[m]=cache[m]||monthItems(m,false);
    Object.keys(by).sort().forEach(d=>{if(d<=TODAY)return;by[d].forEach(o=>{if(o.memo||o.log||rows.length>=3)return;
      rows.push({w:(d.slice(0,4)===TODAY.slice(0,4)?"":d.slice(2,4)+".")+(+d.slice(5,7))+"."+(+d.slice(8))+" "+WD[new Date(d+"T00:00:00").getDay()],dd:"D-"+Math.round((Date.parse(d+"T00:00:00Z")-Date.parse(TODAY+"T00:00:00Z"))/864e5),t:o.t,s:(o.t0?o.t0+" / ":"")+lab(o)})})})}
  $("tdLeft").innerHTML=rows.map(r=>`<div class="trow${r.dn?" dn":""}"><time${r.td?' class="td"':""}>${esc(r.w)}${r.dd?`<span class="dday">${r.dd}</span>`:""}</time><div>${r.u?`<a class="tlink" href="${esc(r.u)}" target="_blank" rel="noopener"><b class="tt">${esc(r.t)}<i aria-hidden="true"> ↗</i></b></a>`:`<b class="tt">${esc(r.t)}</b>`}<small>${esc(r.s)}</small></div></div>`).join("");
  $("tdLeft").parentNode.hidden=!rows.length;$("tdNext").innerHTML="";
}
function chart(){
  const m=months[cur],s=stat[m],n=new Date(+m.slice(0,4),+m.slice(5),0).getDate();
  if(m>CUR||!s.acts.length){$("chart").innerHTML="";return}
  const day=Array.from({length:n},()=>[0,0]);
  s.acts.forEach(a=>{const i=+a[0].slice(8)-1;if(isRun(a[1]))day[i][0]+=a[2];else if(a[1]===102)day[i][1]+=a[2]});
  const mx=Math.max(5,...day.map(d=>d[0]+d[1])),W=340,H=120,L=4,B=18,T=14,bw=(W-L)/n;
  let g=`<line x1="0" x2="${W}" y1="${T}" y2="${T}" stroke="var(--line)" stroke-dasharray="2 3"/><text x="${W}" y="${T-4}" text-anchor="end">${f1(mx)} kg</text><line x1="0" x2="${W}" y1="${H-B}" y2="${H-B}" stroke="var(--ink)"/>`;
  day.forEach((d,i)=>{const x=L+i*bw,h=H-B-T,r=d[0]/mx*h,t=d[1]/mx*h;
    if(r)g+=`<rect x="${x+1}" y="${H-B-r}" width="${bw-2}" height="${r}" fill="var(--series-a)"/>`;
    if(t)g+=`<rect x="${x+1}" y="${H-B-r-t}" width="${bw-2}" height="${t}" fill="var(--series-b)"/>`;
    if(i===0||(i+1)%5===0)g+=`<text x="${x+bw/2}" y="${H-4}" text-anchor="middle">${i+1}</text>`;
    if(m===CUR&&i+1===+TODAY.slice(8))g+=`<circle cx="${x+bw/2}" cy="${H-B+0.5}" r="3" fill="var(--accent)"/>`});
  $("chart").innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="일별 점토 사용량">${g}</svg>`;
}
function body(){
  const m=months[cur],s=stat[m];
  if(m>CUR){$("statRows").innerHTML=`<p class="empty">아직 시작하지 않은 달입니다.</p>`;$("best").innerHTML="";return}
  const h=Math.floor(s.sec/3600),mi=Math.round(s.sec%3600/60);
  const rows=[["물레 점토",f1(s.sa),"kg / "+s.nA+"회"],["핸드빌딩 점토",f1(s.sb),"kg / "+s.nB+"회"],["정리",s.str,"회"],["유약",s.skate,"회"],["굽깎기",s.hike,"회"],["총 작업 시간",h,"시간 "+mi+"분"]].filter(r=>r[0]==="물레 점토"||r[0]==="핸드빌딩 점토"||r[0]==="총 작업 시간"||r[1]>0);
  const dim=new Date(+m.slice(0,4),+m.slice(5),0).getDate();if(D.meals[m]!=null)rows.push(["재고 확인한 날 (저장본)",D.meals[m],"/ "+dim+"일"]);
  $("statRows").innerHTML=rows.map(r=>`<div class="row"><span>${r[0]}</span><b>${r[1]}<small>${r[2]}</small></b></div>`).join("");
  const top=s.acts.filter(a=>a[2]>0&&(isRun(a[1])||a[1]===102||a[1]===104)).sort((a,b)=>b[2]-a[2]).slice(0,3);
  $("best").innerHTML=top.length?`<li class="sub" style="display:block;margin:0">점토 사용 상위 3건</li>`+top.map(a=>`<li><span class="dd">${+a[0].slice(5,7)}.${+a[0].slice(8)}</span><span class="nm">${esc(nm(a))}</span><span class="km">${a[2].toFixed(2)} kg</span></li>`).join(""):"";
}
/* 두 줄을 넘는 제목: 앞과 끝 낱말을 남기고 가운데를 줄임 */
function clampTitles(root){
  (root||document).querySelectorAll(".tt").forEach(el=>{
    if(el.classList.contains("open"))return;
    if(el.dataset.suf===undefined){const i=el.querySelector("i");el.dataset.suf=i?i.outerHTML:"";if(i)i.remove();el.dataset.full=el.textContent}
    const full=el.dataset.full,suf=el.dataset.suf,put=s=>{el.textContent=s;if(suf)el.insertAdjacentHTML("beforeend",suf)};put(full);
    if(!el.offsetParent)return;
    const cs=getComputedStyle(el),inl=cs.display==="inline",lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.4;
    const fits=()=>inl?el.getClientRects().length<=2:el.offsetHeight<=lh*2+2;
    if(fits()){el.removeAttribute("title");return}
    el.title=full;
    const words=full.split(" ");let tail=words.length>1?words[words.length-1]:full.slice(-6);
    if(tail.length>14)tail=tail.slice(-8);
    const head=full.slice(0,full.length-tail.length).trimEnd();
    let lo=0,hi=head.length;
    while(lo<hi){const m=Math.ceil((lo+hi)/2);put(head.slice(0,m).trimEnd()+"… "+tail);if(fits())lo=m;else hi=m-1}
    put(head.slice(0,lo).trimEnd()+"… "+tail);
  });
}
/* 줄인 제목: 클릭하거나 길게 누르면 전체 제목, 다시 누르면 접기 (링크는 펼친 뒤 한 번 더 누르면 열림) */
function ttOpen(el){el.classList.add("open");el.textContent=el.dataset.full;if(el.dataset.suf)el.insertAdjacentHTML("beforeend",el.dataset.suf)}
let ttHold=0,ttHeld=null;
document.addEventListener("click",e=>{const el=e.target.closest&&e.target.closest(".tt");if(!el)return;
  const cut=el.hasAttribute("title");if(ttHeld===el){ttHeld=null;e.preventDefault();e.stopPropagation();return}
  if(cut&&!el.classList.contains("open")){e.preventDefault();e.stopPropagation();ttOpen(el);return}
  if(el.classList.contains("open")&&!el.closest("a")){e.preventDefault();e.stopPropagation();el.classList.remove("open");clampTitles(el.parentElement)}},true);
document.addEventListener("pointerdown",e=>{const el=e.target.closest&&e.target.closest(".tt[title]");if(!el||el.classList.contains("open"))return;clearTimeout(ttHold);ttHold=setTimeout(()=>{ttOpen(el);ttHeld=el},450)});
["pointerup","pointercancel","pointerleave"].forEach(k=>document.addEventListener(k,()=>clearTimeout(ttHold)));
let clampT=0;addEventListener("resize",()=>{clearTimeout(clampT);clampT=setTimeout(()=>clampTitles(),150)});
function render(){listPanel();tablePanel();todayPanel();strip();head();chips();timeline();calendar();chart();body();requestAnimationFrame(()=>clampTitles());
  const c=document.querySelector('.cell[aria-current="true"]');if(c&&c.scrollIntoView)c.scrollIntoView({block:"nearest",inline:"nearest"})}
function go(i){if(i<0||i>=months.length)return;cur=i;try{history.replaceState(null,"","#m-"+months[cur])}catch(e){location.hash="m-"+months[cur]}render()}
$("strip").addEventListener("click",e=>{const b=e.target.closest(".cell");if(b)go(+b.dataset.i)});
$("chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;if("k" in b.dataset){const k=b.dataset.k;if(!k)pkSel.clear();else if(pkSel.has(k))pkSel.delete(k);else pkSel.add(k);const sx=$("chips").scrollLeft;chips();$("chips").scrollLeft=sx;listPanel();calendar();return}if("s" in b.dataset)sub=b.dataset.s||null;else{const c=b.dataset.c;if(!c)fsel.clear();else if(fsel.has(c))fsel.delete(c);else fsel.add(c);if(!fsel.has("작업"))sub=null}const sx=$("chips").scrollLeft;chips();$("chips").scrollLeft=sx;timeline();calendar()});
$("prev").onclick=()=>go(cur-1);$("next").onclick=()=>go(cur+1);
addEventListener("keydown",e=>{if(e.key==="ArrowLeft")go(cur-1);if(e.key==="ArrowRight")go(cur+1)});
function fromHash(){const h=location.hash.replace("#m-",""),i=months.indexOf(h);if(i>=0)cur=i}
addEventListener("hashchange",()=>{fromHash();render()});
fromHash();render();

function isDated(x){return /(?:^|[\s,])(?:19|20)\d{2}(?=$|[\s,])/.test(x)}

/* ---- 항목 목록 : 페이지 저장소(db)에 남긴다 ---- */
let db=null,dbReady={rems:false,memos:false,goals:false};
const COLL={rems:"items_r",memos:"items_m",goals:"items_g",events:"events",tables:"tables"};
function parseWhen(v){
  v=String(v||"").trim();if(!v)return{date:"",due:""};
  const y0=+TODAY.slice(0,4),ok=(y,m,d)=>{const x=new Date(y,m-1,d);return x.getFullYear()===y&&x.getMonth()===m-1&&x.getDate()===d};
  const iso=(y,m,d)=>y+"-"+String(m).padStart(2,"0")+"-"+String(d).padStart(2,"0");
  let m=v.match(/^(\d{4})\s*[-.\/년]\s*(\d{1,2})\s*[-.\/월]\s*(\d{1,2})\s*일?\.?$/);
  if(m&&ok(+m[1],+m[2],+m[3]))return{date:iso(+m[1],+m[2],+m[3]),due:""};
  m=v.match(/^(\d{1,2})\s*[-.\/월]\s*(\d{1,2})\s*일?\.?$/);
  if(m&&ok(y0,+m[1],+m[2])){let y=y0;if(iso(y,+m[1],+m[2])<TODAY)y++;return{date:iso(y,+m[1],+m[2]),due:""}}
  return{date:"",due:v};
}
function userLists(){
  const del=(k,id)=>`<button class="del" data-k="${k}" data-id="${esc(id)}" aria-label="삭제">삭제</button>`;
  const rows=[];
  US.memos.forEach(x=>{if(x.date&&x.date<TODAY&&!x.done)return;if(x.date&&x.date<TODAY)return;rows.push({date:x.date||"",due:x.due||"",time:"",title:x.text,k:"memos",id:x.id,done:!!x.done,del:true})});
  const goals=db&&dbReady.goals?US.goals:D.goals.map(g=>({id:"",title:g[1],due:g[0],done:false}));
  goals.forEach(g=>rows.push({date:/^\d{4}-\d\d-\d\d$/.test(g.due||"")?g.due:"",due:/^\d{4}-\d\d-\d\d$/.test(g.due||"")?"":(g.due||""),time:"",title:g.title,k:g.id?"goals":"",id:g.id,done:!!g.done,del:!!g.id}));
  dueVisits().forEach(v=>{const l=visitLast(v);rows.push({date:TODAY,due:"",time:"",title:v.title,k:"visit",id:v.id,url:v.url,note:v.every+"일마다"+(l?", 지난 확인 "+(+l.slice(5,7))+"."+(+l.slice(8)):""),done:false,del:false})});
  const sk=r=>(r.done?"1":"0")+(r.date?"0"+r.date+(r.time||""):r.due?"1"+r.due:"2");
  rows.sort((a,b)=>sk(a)<sk(b)?-1:sk(a)>sk(b)?1:0);
  const when=r=>r.date?(r.date.slice(0,4)===TODAY.slice(0,4)?"":r.date.slice(0,4)+".")+(+r.date.slice(5,7))+"."+(+r.date.slice(8))+" "+WD[new Date(r.date+"T00:00:00").getDay()]+(r.time?" "+esc(r.time):""):r.due?esc(r.due):"미정";
  const row=r=>`<div class="urow${r.done?" done":""}">${r.k?`<input type="checkbox" data-k="${r.k}" data-id="${esc(r.id)}" ${r.done?"checked":""} ${db?"":"disabled"} aria-label="완료">`:"<span></span>"}<div>${r.url?`<a class="tlink" href="${esc(r.url)}" target="_blank" rel="noopener"><b>${esc(r.title)} ↗</b></a>`:`<b>${esc(r.title)}</b>`}<small>${r.note?esc(r.note):when(r)}</small></div>${r.del?del(r.k,r.id):"<span></span>"}</div>`;
  $("remList").innerHTML=rows.length?(remAll?rows:rows.slice(0,5)).map(row).join("")+(rows.length>5?`<button class="umore" id="remMore">${remAll?"5건만 보기":"나머지 "+(rows.length-5)+"건 보기"}</button>`:""):"";
  $("cRem").textContent=rows.filter(r=>!r.done).length||"";
}
const VEN={a:["큰 전기가마","https://example.com/kiln-a"],b:["작은 전기가마","https://example.com/kiln-b"],c:["시유 전기가마","https://example.com/kiln-c"],d:["가스가마","https://example.com/kiln-d"],e:["라쿠가마","https://example.com/kiln-e"],f:["시험가마","https://example.com/kiln-f"],g:["장작가마","https://example.com/kiln-g"],h:["공동가마 동","https://example.com/kiln-h"],i:["공동가마 서","https://example.com/kiln-i"]};
/* 가마 사용 안내 : 바로 쓸 수 있는 가마부터. 출처는 2026.12.01에 확인한 작업 일지 */
const NOTES_ORDER=["f","e","a","b","c","d","g","h","i"];
const NOTES={
f:{free:"바로 사용",fee:"최고 1230℃, 선반 1단. 유약 시험 타일 전용",how:"예약 없이 사용, 끝나면 기록지에 이름",where:"2층 시유실",src:"작업 일지"},
e:{free:"바로 사용",fee:"최고 1000℃, 한 번에 다완 2점. 비 오는 날 사용 안 함",how:"사용 전 장갑과 집게 확인",where:"마당 가마실",src:"작업 일지"},
a:{free:"하루 전 예약",fee:"최고 1250℃, 선반 4단. 재벌은 600분 안팎",how:"예약 시트에 이름과 단수 기재",where:"1층 작업실 안쪽",src:"작업 일지"},
b:{free:"하루 전 예약",fee:"최고 1250℃, 선반 4단. 초벌은 480분 안팎",how:"예약 시트에 이름과 단수 기재",where:"1층 작업실 안쪽",src:"작업 일지"},
c:{free:"하루 전 예약",fee:"최고 1230℃, 선반 3단. 시유 작품 전용",how:"예약 시트에 이름과 단수 기재",where:"1층 작업실 창가",src:"작업 일지"},
d:{free:"관리자 확인",paid:1,fee:"최고 1300℃, 환원 소성. 가스 사용량은 작업 일지에 기록",how:"관리자와 함께 점화",where:"마당 가마실",src:"작업 일지"},
g:{free:"관리자 확인",paid:1,fee:"한 달에 한 번 공동 소성. 장작 준비는 전날까지",how:"공동 소성 명단에 이름 기재",where:"공동 작업장 뒤뜰",src:"작업 일지"},
h:null,i:null};
let tbNotesOpen=false;
let tbDate="",tbVenue="",tbAfter="18:30";
try{const v=localStorage.getItem("tbAfter");if(v!==null)tbAfter=v}catch(e){}
const addMin=(hm,mn)=>{const x=(+hm.slice(0,2))*60+(+hm.slice(3))+mn;return String(Math.floor(x/60)%24).padStart(2,"0")+":"+String(x%60).padStart(2,"0")};
function tablePanel(){
  const on=mode==="table";$("tbBox").hidden=!on;if(!on)return;
  const byD={};Object.keys(D.tb||{}).forEach(k=>byD[k]={date:k,s:D.tb[k],updatedAt:D.tbAt});US.tables.forEach(d=>{if(!d.date||!Array.isArray(d.s)||!d.s.length)return;const cov=String(d.v||""),keep=((byD[d.date]||{}).s||[]).filter(x=>cov&&!cov.includes(String(x).split("|")[1]));byD[d.date]={date:d.date,s:d.s.concat(keep),updatedAt:d.updatedAt}});
  const docs=Object.values(byD).filter(d=>d.date>=TODAY).sort((a,b)=>a.date<b.date?-1:1);
  if(!docs.some(d=>d.date===tbDate))tbDate=docs.length?docs[0].date:"";
  $("tbDates").innerHTML=docs.map(d=>{const dt=new Date(d.date+"T00:00:00");return `<button class="chip" data-d="${d.date}" aria-pressed="${d.date===tbDate}"><small>${d.date===TODAY?"오늘":WD[dt.getDay()]}</small><b>${+d.date.slice(8)}</b></button>`}).join("");
  $("tbAfter").value=tbAfter;
  const doc=docs.find(d=>d.date===tbDate),now=new Date(),nowHM=window.__NOW||String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
  const all=(doc?doc.s:[]).map(x=>{const p=String(x).split("|");return{t:p[0]||"",v:p[1]||"",n:p[2]||"",sc:p[3]||"",mn:+p[4]||0,r:p[5]||"",f:p[6]||"",u:p[7]||""}}).filter(o=>VEN[o.v]&&/^\d\d:\d\d$/.test(o.t));
  const timed=all.filter(o=>(!tbAfter||o.t>=tbAfter)&&(tbDate!==TODAY||o.t>=nowHM));
  const cnt={};timed.forEach(o=>cnt[o.v]=(cnt[o.v]||0)+1);
  if(tbVenue&&!VEN[tbVenue])tbVenue="";
  $("tbVenues").innerHTML=`<button class="chip" data-v="" aria-pressed="${!tbVenue}">전체 가마</button>`+Object.keys(VEN).map(k=>`<button class="chip" data-v="${k}" aria-pressed="${tbVenue===k}">${VEN[k][0]}${cnt[k]?" "+cnt[k]:""}</button>`).join("");
  const pk=k=>{const p=NOTES[k],sel=k===tbVenue?" sel":"";if(!p)return `<div class="nrow none${sel}"><span class="pkn">${VEN[k][0]}</span><span class="pkb no">사용 안내 없음</span></div>`;
    return `<div class="nrow${sel}"><div class="pkh"><span class="pkn">${VEN[k][0]}</span><span class="pkb${p.paid?" paid":""}">${esc(p.free)}</span></div><p class="pkf">${esc(p.fee)}</p><small>${esc(p.where)} / ${esc(p.how)} / 출처: ${esc(p.src)}</small></div>`};
  $("tbNotesBtn").setAttribute("aria-expanded",String(tbNotesOpen));$("tbNotesBtn").textContent=tbNotesOpen?"사용 안내 닫기":"사용 안내";
  $("tbNotes").innerHTML=tbNotesOpen?NOTES_ORDER.filter(k=>VEN[k]).concat(Object.keys(VEN).filter(k=>!NOTES_ORDER.includes(k))).map(pk).join(""):"";
  const show=timed.filter(o=>!tbVenue||o.v===tbVenue).sort((a,b)=>a.t<b.t?-1:a.t>b.t?1:0);
  $("tbCount").textContent=doc?show.length+"회":"";
  $("tbList").innerHTML=show.length?show.map(o=>{const so=o.f==="마감",href=/^https:\/\//.test(o.u)?o.u:VEN[o.v][1];
    return `<div class="tbrow${so?" so":""}"><time>${o.t}</time><div><b>${esc(o.n)}</b><small><a href="${esc(href)}" target="_blank" rel="noopener">${VEN[o.v][0]}</a>${o.sc?" / "+esc(o.sc):""}${o.mn?" / "+o.mn+"분, "+addMin(o.t,o.mn)+" 종료":""}${o.r?" / "+esc(o.r)+(/^\d+$/.test(o.r)?"세":""):""}</small></div>${o.f?`<span class="fl${so?" so":""}">${esc(o.f)}</span>`:"<span></span>"}</div>`}).join("")
    :`<div class="tempty">${!docs.length?"저장된 가마 예약이 없습니다.":"조건에 맞는 예약이 없습니다."}</div>`;
  const up=doc&&doc.updatedAt?doc.updatedAt:"";
  const upD=up?new Date(up):null,upS=upD?(upD.getMonth()+1)+"."+upD.getDate()+" "+String(upD.getHours()).padStart(2,"0")+":"+String(upD.getMinutes()).padStart(2,"0")+"에 읽음. ":"";
  $("tbNote").innerHTML=upS+`출처: 가마 예약 시트. 소성 시간은 적재량과 날씨에 따라 달라질 수 있습니다. 가마 이름을 누르면 사용 기록 시트가 열립니다.`;
}
$("tbDates").addEventListener("click",e=>{const b=e.target.closest("button[data-d]");if(!b)return;tbDate=b.dataset.d;tablePanel()});
$("tbNotesBtn").addEventListener("click",()=>{tbNotesOpen=!tbNotesOpen;tablePanel()});
$("tbVenues").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;tbVenue=b.dataset.v;tablePanel()});
$("tbAfter").addEventListener("change",e=>{tbAfter=e.target.value;try{localStorage.setItem("tbAfter",tbAfter)}catch(x){}tablePanel()});
const TABMODE={home:"mine",list:"list",table:"table"};
function setTab(tb){document.body.dataset.tab=tb;document.querySelectorAll("#bnav button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.tab===tb)));
  if(TABMODE[tb]&&mode!==TABMODE[tb]){mode=TABMODE[tb];if(tb==="list"){const ds=openEvents().flatMap(p=>evDates(p)).filter(d=>d>=TODAY).sort(),m0=ds.length?ds[0].slice(0,7):CUR;cur=months.indexOf(months.includes(m0)?m0:CUR)}render()}
  const st=$("strip"),c=st.querySelector('[aria-current="true"]');if(c&&st.offsetParent!==null)st.scrollLeft=c.offsetLeft-st.clientWidth/2+c.offsetWidth/2}
(function(){let ly=window.scrollY,acc=0;const nv=$("bnav");
  window.addEventListener("scroll",()=>{const y=window.scrollY,d=y-ly;ly=y;if(Math.abs(d)>200){acc=0;return}acc=(acc>0)===(d>0)?acc+d:d;
    if(y<40||acc<-24)nv.classList.remove("away");else if(acc>48)nv.classList.add("away")},{passive:true})})();
$("bnav").addEventListener("click",e=>{const b=e.target.closest("button[data-tab]");if(!b)return;setTab(b.dataset.tab);window.scrollTo(0,0)});
let uOpen="memo";
function uTabs(){
  const ids={memo:"uMemo",goal:"uGoal"};
  for(const k in ids)$(ids[k]).hidden=k!==uOpen;
  document.querySelectorAll("#uTabs button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.u===uOpen)));
}
$("uTabs").addEventListener("click",e=>{const b=e.target.closest("button[data-u]");if(!b)return;uOpen=b.dataset.u;uTabs()});
$("remList").addEventListener("click",e=>{if(e.target.closest("#remMore")){remAll=!remAll;userLists()}});
const goDay=e=>{if(e.type==="keydown"&&e.key!=="Enter"&&e.key!==" ")return;if(e.target.closest("a"))return;const c=e.target.closest(".cc.has");if(!c)return;const r=document.getElementById("d-"+c.dataset.d);if(!r)return;e.preventDefault();r.scrollIntoView({behavior:"smooth",block:"start"});r.classList.remove("hit");void r.offsetWidth;r.classList.add("hit")};
$("cal").addEventListener("click",goDay);$("cal").addEventListener("keydown",goDay);
$("uAddBtn").addEventListener("click",()=>{const bx=$("uAddBox"),open=bx.hidden;bx.hidden=!open;$("uAddBtn").setAttribute("aria-expanded",String(open));$("uAddBtn").textContent=open?"닫기":"+ 등록";if(open)$("memoText").focus()});
const pkSel=new Set();
const pkOf=p=>evKind(p)||"기타";
const pkOn=p=>!pkSel.size||pkSel.has(pkOf(p));
function evKind(p){
  const g=String(p.genre||"").trim(),s=String(p.title||"")+" "+g;
  const R=[[/포럼|심포지엄|토론/,"포럼"],[/강연|특강|렉처|토크|마스터클래스/,"강연"],[/전시|展/,"전시"],[/연극/,"연극"],[/콘서트|리사이틀|연주|음악회|공연|오페라|뮤지컬|무용|댄스/,"공연"],[/워크숍|워크샵|클래스|교실|강좌|교육|아카데미|수업/,"교육"],[/축제|페스티벌|마켓/,"축제"],[/공모|모집|어워즈|시상/,"공모"]];
  for(const [r,k] of R)if(r.test(s))return k;
  return g.length<=4?g:"";
}
function listPanel(){
  const on=mode==="list";$("evBox").hidden=!on;
  $("modes").closest("section").dataset.mode=mode;
  $("recTitle").textContent=mode==="table"?"가마 예약":mode==="list"?"마켓 모집":"날짜별 기록";
  if(on){const n=openEvents().filter(pkOn).length;$("recTitle").innerHTML=`마켓 모집 <span class="cnt" aria-label="${n}건">${n}</span>`}
  document.querySelectorAll("#modes button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode)));
  {const nn=openEvents().filter(isNewEv).length,nb=$("evN");nb.hidden=!nn;nb.setAttribute("aria-label","새 공고 "+nn+"건")}
  if(!on)return;
  const nextOf=p=>evDates(p).find(d=>d>=TODAY)||evDates(p).pop()||"";
  const ps=openEvents().filter(pkOn).sort((a,b)=>(isNewEv(b)-isNewEv(a))||((nextOf(a)||"9999")<(nextOf(b)||"9999")?-1:1));
  $("evSrc").textContent=[...new Set(ps.map(p=>p.source).filter(Boolean))].join(", ");
  const line=(k,v)=>v?`<small><i>${k}</i> ${esc(v)}</small>`:"";
  $("evList").innerHTML=ps.length?ps.map(p=>{
    const ds=evDates(p),own=/^https:\/\//.test(p.url||""),href=own?p.url:(SRC_URL[p.source]||"");
    const when=p.when||ds.map(md).join(", ");
    const nw=isNewEv(p);
    return `<div class="erow${nw?" new":""}"><span class="dd">${evKind(p)?`<i class="kw" data-k="${esc(evKind(p))}">${esc(evKind(p))}</i>`:""}${nextOf(p)?md(nextOf(p)):""}</span><div>${nw?`<i class="nb" aria-label="새 공고">N</i>`:""}<b>${esc(p.title)}</b>`
      +line("일시",when||"목록에 없음")+line("신청",[p.apply,p.applyPeriod].filter(Boolean).join(" / ")||"목록에 없음")
      +line("장소",p.place)+line("참가비",p.fee)
      +`<div class="elinks">`+(/^https:\/\//.test(p.applyUrl||"")?`<a class="elink" href="${esc(p.applyUrl)}" target="_blank" rel="noopener" aria-label="신청 페이지 열기">신청 페이지<i aria-hidden="true">↗</i></a>`:"")
      +(href?`<a class="elink" href="${esc(href)}" target="_blank" rel="noopener" aria-label="${own?"상세 페이지 열기":esc(p.source)+" 목록 열기"}">${own?"상세 페이지":esc(p.source)+" 목록"}<i aria-hidden="true">↗</i></a>`:"")+`</div>`
      +`</div><span class="st">${esc(p.status||"")}</span></div>`}).join("")
    :`<div class="tempty">${db?"등록된 모집 공고가 없습니다.":"이 화면에서는 모집 공고를 불러올 수 없습니다."}</div>`;
  const last=US.events.map(p=>p.lastSeen||"").sort().pop();
  $("evNote").textContent=(last?md(last.slice(0,10))+"에 확인. ":"")+"매일 새벽 공예 마켓 협회, 시립 공예관, 지역 문화센터 홈페이지 목록의 첫 페이지를 확인합니다.";
}
$("modes").addEventListener("click",e=>{const b=e.target.closest("button[data-mode]");if(!b||b.dataset.mode===mode)return;mode=b.dataset.mode;render();const tb=Object.keys(TABMODE).find(k=>TABMODE[k]===mode);if(tb&&document.body.dataset.tab!=="stats")setTab(tb)});
function setForms(on){document.querySelectorAll(".frm input,.frm button").forEach(el=>el.disabled=!on)}
async function initDb(){
  $("memoDate").value="";setForms(false);userLists();
  if(!window.claude||!window.claude.use){$("dbNote").textContent="주문 메모를 저장하려면 Claude 앱에서 이 페이지를 열어 주세요.";return}
  try{db=await window.claude.use("db")}catch(e){}
  if(!db){$("dbNote").textContent="현재 환경에서는 주문 메모를 저장할 수 없습니다.";return}
  setForms(true);$("dbNote").textContent="";
  const timer=setTimeout(()=>{$("dbNote").textContent="주문 메모를 불러오지 못했습니다. 현재 표시된 내용은 최신 정보가 아닐 수 있습니다."},10000);
  Object.keys(COLL).forEach(k=>db.collection(COLL[k]).onSnapshot(s=>{
    US[k]=s.docs.map(d=>Object.assign({id:d.id},d.data()));
    if(!s.metadata||!s.metadata.fromCache){dbReady[k]=true;if(dbReady.rems&&dbReady.memos&&dbReady.goals){clearTimeout(timer);$("dbNote").textContent=""}}
    userLists();render();
  },e=>{clearTimeout(timer);setForms(false);$("dbNote").textContent="저장소에 연결할 수 없어 주문 메모를 저장하지 못했습니다."}));
}
const dbFail=e=>{$("dbNote").textContent=e&&e.code==="quota_exceeded"?"저장 공간이 가득 찼습니다. 기존 주문 메모를 삭제한 뒤 다시 저장해 주세요.":"저장하지 못했습니다. 잠시 후 다시 시도해 주세요."};
async function addTo(k,data,form){
  if(!db)return null;const btn=form.querySelector("button");btn.disabled=true;
  try{const ref=await db.collection(COLL[k]).add(Object.assign({at:new Date().toISOString()},data));form.querySelector("input[type=text]").value="";$("dbNote").textContent="";return ref}
  catch(e){dbFail(e);return null}finally{btn.disabled=false}
}
$("fMemo").addEventListener("submit",e=>{e.preventDefault();const text=$("memoText").value.trim();if(text)(async()=>{const w=parseWhen($("memoDate").value);if(await addTo("memos",{text,date:w.date,due:w.due,done:false},e.target))$("memoDate").value=""})()});
$("fGoal").addEventListener("submit",async e=>{e.preventDefault();const title=$("goalText").value.trim();if(!title)return;const due=$("goalDue").value.trim();if(await addTo("goals",{title,due,done:false},e.target))$("goalDue").value=""});
document.querySelector(".today").addEventListener("change",e=>{const el=e.target;if(el.type!=="checkbox"||!el.dataset.id||!db)return;el.disabled=true;
  if(el.dataset.k==="visit"){db.collection(COLL.rems).doc("visit-"+el.dataset.id).set({last:TODAY,at:new Date().toISOString()}).catch(dbFail);return}
  (el.dataset.k==="rems"?db.collection(COLL.rems).doc(el.dataset.id).set({done:el.checked,at:new Date().toISOString()}):db.collection(COLL[el.dataset.k]).doc(el.dataset.id).update({done:el.checked})).catch(dbFail)});
document.querySelector(".today").addEventListener("click",e=>{const el=e.target.closest(".del");if(!el||!db)return;el.disabled=true;db.collection(COLL[el.dataset.k]).doc(el.dataset.id).delete().catch(dbFail)});

initDb();
if(window.__TAB)setTab(window.__TAB);
