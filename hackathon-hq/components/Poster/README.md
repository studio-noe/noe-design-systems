# Poster

행사 이름, 날짜 태그, 카운트다운 티켓, 단계 알약과 장식 도형을 담은 머리 부분.

```html
<header class="poster">
  <svg class="shapes" viewBox="0 0 640 330" aria-hidden="true"><circle cx="470" cy="120" r="92" fill="var(--blue)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round" stroke-width="3"/><path d="M300 300a80 80 0 0 1 160 0z" fill="var(--pink)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round" stroke-width="3"/><rect x="560" y="170" width="70" height="70" rx="10" fill="var(--blue)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round" stroke-width="3" transform="rotate(18 595 205)"/><path d="M372 40l44 76h-88z" fill="var(--green)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round" stroke-width="3"/><g><path d="M520 290 q22 -26 44 0 t44 0 t44 0" fill="none" stroke="var(--edge)" stroke-width="12" stroke-linecap="round"/><path d="M520 290 q22 -26 44 0 t44 0 t44 0" fill="none" stroke="var(--orange)" stroke-width="6" stroke-linecap="round"/></g><path d="M600 40l8 17 18 2-13 12 4 18-17-9-17 9 4-18-13-12 18-2z" fill="var(--violet)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round" stroke-width="3"/><g><circle cx="250" cy="150" r="3" fill="var(--edge)" opacity=".5"/><circle cx="266" cy="150" r="3" fill="var(--edge)" opacity=".5"/><circle cx="282" cy="150" r="3" fill="var(--edge)" opacity=".5"/><circle cx="298" cy="150" r="3" fill="var(--edge)" opacity=".5"/><circle cx="314" cy="150" r="3" fill="var(--edge)" opacity=".5"/><circle cx="330" cy="150" r="3" fill="var(--edge)" opacity=".5"/><circle cx="250" cy="166" r="3" fill="var(--edge)" opacity=".5"/><circle cx="266" cy="166" r="3" fill="var(--edge)" opacity=".5"/><circle cx="282" cy="166" r="3" fill="var(--edge)" opacity=".5"/><circle cx="298" cy="166" r="3" fill="var(--edge)" opacity=".5"/><circle cx="314" cy="166" r="3" fill="var(--edge)" opacity=".5"/><circle cx="330" cy="166" r="3" fill="var(--edge)" opacity=".5"/><circle cx="250" cy="182" r="3" fill="var(--edge)" opacity=".5"/><circle cx="266" cy="182" r="3" fill="var(--edge)" opacity=".5"/><circle cx="282" cy="182" r="3" fill="var(--edge)" opacity=".5"/><circle cx="298" cy="182" r="3" fill="var(--edge)" opacity=".5"/><circle cx="314" cy="182" r="3" fill="var(--edge)" opacity=".5"/><circle cx="330" cy="182" r="3" fill="var(--edge)" opacity=".5"/><circle cx="250" cy="198" r="3" fill="var(--edge)" opacity=".5"/><circle cx="266" cy="198" r="3" fill="var(--edge)" opacity=".5"/><circle cx="282" cy="198" r="3" fill="var(--edge)" opacity=".5"/><circle cx="298" cy="198" r="3" fill="var(--edge)" opacity=".5"/><circle cx="314" cy="198" r="3" fill="var(--edge)" opacity=".5"/><circle cx="330" cy="198" r="3" fill="var(--edge)" opacity=".5"/></g></svg>
  <div class="wrap">
    <div class="head-row">
      <div class="title-block">
        <div class="eyebrow"><span class="tag y">Mon, Dec 21 – Tue, Dec 22</span><span class="tag dash">Example</span></div>
        <h1>Hack <span class="u">Week</span></h1>
      </div>
      <div class="ticket">
  <div class="ticket-label">Next: <b>Code freeze</b> at 1:00 PM</div>
  <div class="ticket-time">02:14:09</div>
</div>
    </div>
    <ol class="phases" aria-label="Event phase"><li class="phase done" style="--pc:var(--yellow)"><div class="phase-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="var(--soft)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><span class="phase-name">Sign up</span><span class="phase-n">1</span></div></li><li class="phase now" style="--pc:var(--blue)"><div class="phase-btn" aria-current="step"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" fill="var(--blue)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><span class="phase-name">Build</span><span class="phase-n">2</span></div></li><li class="phase" style="--pc:var(--pink)"><div class="phase-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 21 20H3z" fill="var(--pink)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><span class="phase-name">Demo &amp; vote</span><span class="phase-n">3</span></div></li><li class="phase" style="--pc:var(--green)"><div class="phase-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="var(--green)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><span class="phase-name">Winners</span><span class="phase-n">4</span></div></li></ol>
  </div>
</header>
```

## 규칙

- `header.poster` 아래에 3px `edge` 선. 장식 도형 `svg.shapes` 는 오른쪽 위로 화면 밖까지 나가고 `pointer-events:none`.
- h1 은 `fluid-event-name`, 최대 폭 11ch. 스크립트가 마지막 낱말을 `.u` 로 감싸 pink 밑줄(62%에서 90% 높이 띠)을 긋는다. 한 낱말이면 전체를 감싼다.
- 제목 묶음과 티켓은 `flex-end` 로 아래를 맞추고, 좁아지면 티켓이 아래 줄로 내려간다.
- 도형은 0.7s `ease-pop` 으로 0 에서 커지며 회전해 들어온다. 도형마다 0.05s 에서 0.55s 까지 늦게 시작한다.

미리보기 값 : 원본 예시 값.
