# Tags

태그, 상태 배지, 번호, 날짜 칩, NOW, Needs 칩.

```html
<div style="display:grid;gap:16px">
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="tag y">Dec 21 – Dec 22</span><span class="tag">Hackathon</span><span class="tag dash">Example</span></div>
  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span class="badge ready">Ready</span><span class="badge open">3 open</span><span class="badge full">Full</span><span class="badge prize">★ Best overall</span><span class="badge mine">Your team</span></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;position:relative;height:40px"><span class="num" style="position:static">#01</span><span class="day-name" style="--dc:var(--blue);margin:0">Mon, Dec 21</span><span class="now-tag">NOW</span><span class="need">backend</span><span class="need">design</span></div>
</div>
```

## 규칙

- 태그와 배지는 mono 11px 700, 2px 테두리 알약. 태그는 대문자에 자간 0.04em.
- 배지 색 : Ready `green`, 자리 남음 `surface`, 꽉 참 `soft` 에 `muted`, 상 `yellow`, 내 팀 `ink`.
- 점선 태그(`.dash`)는 예시를 표시한다.
- Needs 칩은 테두리 없는 `soft` 알약 12px 700.

미리보기 값 : 원본 문구.
