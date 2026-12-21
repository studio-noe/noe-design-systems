# YouBar

내 처지와 다음 할 일을 단계 색 띠 하나로 보여 준다.

```html
<div style="display:grid;gap:4px"><div class="you" style="--pc:var(--yellow)">
  <svg viewBox="0 0 24 24" aria-hidden="true" class="you-shape"><circle cx="12" cy="12" r="9" fill="var(--surface)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg>
  <div class="you-text"><span class="k">Sign-ups are open</span><span class="v">Pitch or join</span><span class="s">Up to 5 per team.</span></div>
  <button type="button" class="btn ink">New project</button>
</div><div class="you" style="--pc:var(--blue)">
  <svg viewBox="0 0 24 24" aria-hidden="true" class="you-shape"><rect x="4" y="4" width="16" height="16" rx="3" fill="var(--surface)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg>
  <div class="you-text"><span class="k">Your team</span><span class="v">#03 Lunch roulette</span><span class="s">No demo yet.</span></div>
  <button type="button" class="btn ink">Submit demo</button>
</div><div class="you" style="--pc:var(--pink)">
  <svg viewBox="0 0 24 24" aria-hidden="true" class="you-shape"><path d="M12 3.5 21 20H3z" fill="var(--surface)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg>
  <div class="you-text"><span class="k">Voting is open</span><span class="v"><span><span class="stars"><svg viewBox="0 0 24 24" aria-hidden="true" class="on"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="var(--surface)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="transparent" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="transparent" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg></span>2 votes left</span></span><span class="s">Any team but yours.</span></div>
  
</div></div>
```

## 규칙

- 배경은 지금 단계 색(`--pc`). 테두리 3px, 반경 `r-card`, 그림자 `lift-4`. 왼쪽에 지금 단계 도형을 `surface` 색으로.
- 세 줄 글자 : `.k` 11px 대문자 mono(투명도 0.75), `.v` 17px 700, `.s` 13px(투명도 0.85).
- 팀이 없으면 New project, 빌드 중 데모가 없으면 Submit demo, 투표 중에는 남은 표를 별로 보여 준다. 쓴 표는 `surface` 별이 튀어나오며 채워진다(`starIn`).
- Winners 단계에서는 숨긴다.

미리보기 값 : 원본 문구. 팀 이름은 원본 예시 프로젝트.
