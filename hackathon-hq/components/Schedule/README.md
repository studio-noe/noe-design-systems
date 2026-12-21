# Schedule

날짜별로 묶은 일정, 지난 줄과 지금 줄 표시.

```html
<aside class="schedule" aria-labelledby="schedH">
  <div class="sec-head"><h2 id="schedH">Schedule</h2><button class="btn ghost small">Settings</button></div>
  <div>
    <div class="day"><span class="day-name" style="--dc:var(--blue)">Mon, Dec 21</span>
      <div class="slot past"><span class="t">9:00am</span><span class="what"><b>Kickoff</b><span class="where">Main hall</span></span></div>
      <div class="slot past"><span class="t">10:00am</span><span class="what"><b>Teams lock</b></span></div>
      <div class="slot now"><span class="t">12:30pm</span><span class="what"><b>Lunch</b><span class="now-tag">NOW</span><span class="where">Kitchen</span></span></div>
      <div class="slot"><span class="t">5:00pm</span><span class="what"><b>Check-in</b><span class="where">Online</span></span></div>
    </div>
    <div class="day"><span class="day-name" style="--dc:var(--pink)">Tue, Dec 22</span>
      <div class="slot"><span class="t">1:00pm</span><span class="what"><b>Code freeze</b></span></div>
      <div class="slot"><span class="t">2:00pm</span><span class="what"><b>Demos</b><span class="where">Main hall</span></span></div>
      <div class="slot"><span class="t">4:30pm</span><span class="what"><b>Winners</b><span class="where">Main hall</span></span></div>
    </div>
  </div>
</aside>
```

## 규칙

- `surface` 패널, 2.5px 테두리, 그림자 `lift-3`. 900px 넘으면 화면 위에서 20px 떨어져 붙는다(`sticky`).
- 날짜 칩 색은 날짜 순서대로 blue, pink, green, orange.
- 지금 줄(`.now`)은 `yellow` 면에 흔들리는 `NOW` 태그. 그날 시작한 마지막 줄이 지금이고, 그날 마지막 일정은 시작 뒤 2시간까지 지금이다.
- 지난 줄(`.past`)은 투명도 0.45 에 제목 가운데 줄.
- 시각은 브라우저 언어로 적고 `am`, `pm` 을 소문자로 붙인다.

미리보기 값 : 원본 예시 일정. 날짜는 예시.
