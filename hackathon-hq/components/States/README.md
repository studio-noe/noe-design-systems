# States

불러오는 중과 빈 상태.

```html
<div style="display:grid;gap:18px">
  <div class="grid"><div class="loading">Loading…</div></div>
  <p class="empty-note">No projects yet.</p>
  <p class="empty-note">All full.</p>
  <div class="schedule" style="position:static"><div class="sec-head"><h2>Schedule</h2></div><p class="empty-note">No schedule yet.</p></div>
</div>
```

## 규칙

- 불러오는 중은 2.5px `faint` 점선 상자에 `Loading…`.
- 빈 상태는 14px `muted` 한 줄 : `No projects yet.`, `All full.`, `No demos yet.`, `No schedule yet.`
- 10초 안에 저장소에 닿지 못하면 `Can't reach live data yet.` 토스트.

미리보기 값 : 원본 문구.
