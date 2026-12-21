# Awards

수상 단계에서 맨 위에 찍히는 상 카드.

```html
<div class="winners">
  <div class="sec-head"><h2>Winners</h2></div>
  <div class="awards">
    <div class="award" style="--ac:var(--yellow)"><svg viewBox="0 0 24 24" aria-hidden="true" class="burst"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="rgba(255,255,255,.6)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><span class="cat">People's choice</span><span class="proj">Lunch roulette</span><span class="by">17 votes</span></div>
    <div class="award" style="--ac:var(--pink)"><svg viewBox="0 0 24 24" aria-hidden="true" class="burst"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="rgba(255,255,255,.6)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><span class="cat">Best overall</span><span class="proj">Flaky test hunter</span><span class="by">Project #01</span></div>
    <div class="award" style="--ac:var(--blue)"><svg viewBox="0 0 24 24" aria-hidden="true" class="burst"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="rgba(255,255,255,.6)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><span class="cat">Most useful</span><span class="proj">Lunch roulette</span><span class="by">Project #03</span></div>
    <div class="award" style="--ac:var(--green)"><svg viewBox="0 0 24 24" aria-hidden="true" class="burst"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="rgba(255,255,255,.6)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><span class="cat">Best demo</span><span class="proj tbd">TBD</span></div>
  </div>
</div>
```

## 규칙

- 첫 칸은 언제나 People's choice(투표 최다, 동점이면 `&` 로 잇는다). 나머지는 설정의 상.
- 카드 색 순번은 yellow, pink, blue, green, orange, violet. 오른쪽 위에 흰 반투명 별.
- 처음 열릴 때 1.35배에서 도장 찍듯 내려앉고(`stamp`), 카드마다 160ms 씩 늦다. 화면 안에 있으면 색종이 40개.
- Most useful 카드는 `blue` 위 `on-color` 글자다(원본 검증 1).

미리보기 값 : 원본 예시 상과 표 수.
