# Ticket

다음 일정까지 남은 시간을 세는 노란 티켓.

```html
<div style="display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start">
  <div class="ticket">
  <div class="ticket-label">Next: <b>Code freeze</b> at 1:00 PM</div>
  <div class="ticket-time">02:14:09</div>
</div>
  <div class="ticket"><div class="ticket-label">Next: <b>Demos</b> at 2:00 PM</div><div class="ticket-time">1<span class="unit">d</span>03<span class="unit">h</span>20<span class="unit">m</span></div></div>
  <div class="ticket"><div class="ticket-label">Done</div><div class="ticket-time">That's a wrap</div></div>
</div>
```

## 규칙

- 양 옆 가운데에 반지름 9px 반원 홈을 `mask` 로 판다. 테두리 3px, 반경 `r-ticket`, 그림자 `lift-4`.
- 24시간 안이면 `HH:MM:SS`, 하루 이상이면 `1d 03h 20m` 처럼 단위를 `.unit`(0.5em, 투명도 0.7)으로 붙인다. 1초마다 다시 센다.
- 일정이 없으면 `No schedule yet` 과 `--:--:--`, 일정이 모두 지나면 `Done` 과 `That's a wrap`.
- 560px 이하에서 폭 100%.

미리보기 값 : 원본 문구 형식. 시각은 예시.
