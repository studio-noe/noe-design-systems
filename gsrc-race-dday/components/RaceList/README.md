# RaceList

오른쪽 일정 목록. 머리, 종류 탭, 대회 줄, 끝난 대회 접기, 아래 개수.

```html
<ul class="races"><li class="sel">
  <span class="dot" style="background:var(--hot)"></span>
  <div><div class="row-h"><span class="name">대회명</span><span class="tag">Road</span></div><div class="date">12/12 (토) 08:00</div></div>
  <div class="dday" style="color:var(--hot)">D–5</div>
</li></ul>
```

- 점과 D-day 색은 `DDAY.bucket(남은 날)`.
- 고른 줄 `.sel` : 흰색 7% 바탕과 왼쪽 2px accent 막대.
- 종류 태그는 All 탭에서만 붙는다. 참가 수 `.sig` 는 내가 참가했으면 accent(`.sig.me`).
- 끝난 대회는 아래 `종료된 대회 N개` 로 접힌다. 펼치면 줄 전체 opacity .4, 누를 수 없다(`.ro`).
