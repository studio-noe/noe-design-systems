# AddCard

새 프로젝트를 만드는 점선 칸.

```html
<div class="grid"><article class="card" style="--cc:var(--pink)">
  <div class="preview" style="--cc:var(--pink)"><svg viewBox="0 0 320 200" aria-hidden="true"><circle cx="36" cy="30" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="36" cy="44" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="36" cy="58" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="36" cy="72" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="50" cy="30" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="50" cy="44" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="50" cy="58" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="50" cy="72" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="64" cy="30" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="64" cy="44" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="64" cy="58" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="64" cy="72" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="78" cy="30" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="78" cy="44" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="78" cy="58" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="78" cy="72" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="92" cy="30" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="92" cy="44" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="92" cy="58" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="92" cy="72" r="2.4" fill="var(--edge)" opacity=".35"/><circle cx="230" cy="70" r="44" fill="var(--yellow)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 60L160 140H80z" fill="var(--violet)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round" transform="rotate(-14 120 100)"/><rect x="190" y="120" width="70" height="28" rx="14" fill="var(--orange)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round" transform="rotate(12 225 134)"/><path d="M40 170 q15 -22 30 0 q15 22 30 0 q15 -22 30 0" fill="none" stroke="var(--edge)" stroke-width="9" stroke-linecap="round"/><path d="M40 170 q15 -22 30 0 q15 22 30 0 q15 -22 30 0" fill="none" stroke="var(--yellow)" stroke-width="4.5" stroke-linecap="round"/></svg><span class="num">#02</span><span class="badges"><span class="badge open">3 open</span></span></div>
  <div class="card-body"><h3>Meeting cost ticker</h3><p class="pitch">Shows what a meeting costs, live.</p><div class="needs"><span class="lbl">Needs</span><span class="need">design</span><span class="need">frontend</span></div><div class="card-foot"><div class="team"><span class="avatars"><span class="av" style="background:var(--blue)" aria-hidden="true">G</span><span class="av" style="background:var(--green)" aria-hidden="true">L</span><span class="av slot-open" aria-hidden="true">+</span></span><span class="team-size">2/5</span></div><div class="actions"><button type="button" class="btn small y">Join</button></div></div></div>
</article><button type="button" class="add-card"><svg viewBox="0 0 52 52" aria-hidden="true" class="plus"><circle cx="26" cy="26" r="23" fill="var(--yellow)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 15v22M15 26h22" stroke="var(--edge)" stroke-width="3.5" stroke-linecap="round"/></svg>New project</button></div>
```

## 규칙

- 2.5px `faint` 점선, 반경 `r-card`, 최소 높이 240px. 가운데 노란 원에 +.
- 올리면 테두리가 `edge`, 바탕이 `surface`, + 가 90도 돈다(0.3s `ease-pop`).
- signup 과 build 단계에서만, Ready 필터가 아닐 때 그리드 끝에 붙는다.

미리보기 값 : 원본 문구.
