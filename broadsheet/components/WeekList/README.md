# WeekList

G-LAB 전체 일정의 주차별 보기. 한 주가 한 줄(`<details>`)이고, 누르면 그 주 훈련표가 아래로 펼쳐진다.

```html
<details><summary><b>18주차</b><span class="d">12/10 / 12/13</span><span class="t">역치 2000m</span>
  <span class="l">일요일 장거리</span><span class="x"><i>이번 주</i></span></summary>
  <div class="body">...</div></details>
<script>document.querySelectorAll('details').forEach(BS.accordion)</script>
```

- 줄 : 13px, 안쪽 11px 0, 아래 hair. 열리면 아래 선이 검정이 된다.
- 줄 안 순서 : 주차 `b`(14px 800, 최소 50px), 날짜 `.d`(dim, 최소 102px), 훈련 `.t`(600), 일요일 메모 `.l`(dim, 넘치면 말줄임), 대회 `.rc`(10.5px 대문자 dim), 이번 주 `.x i`(노랑 배지).
- 지난 주 `.done`은 글자가 dim, 주차 번호 600. 최근 셋만 보이고 그 앞은 `.old`로 숨긴 뒤 맨 위 `더보기`로 연다. 접을 때는 펼쳐 둔 것도 같이 닫는다.
- 움직임 : 높이를 200ms cubic-bezier(.2,.8,.2,1)로 바꾼다. `<details>`는 높이 전환을 지원하지 않아서 Web Animations로 직접 움직이고, 도는 동안에만 `overflow:hidden`을 건다. 닫을 때는 다 줄어든 뒤에 `open`을 끈다. 움직임 줄이기 설정이면 바로 열고 닫는다.
- 860px 아래 : 대회 이름이 빠지고, 펼친 줄은 일요일 메모를 다음 줄에 전부 보여준다. 대회 이름은 펼친 본문 맨 위 `.rcline`(검정 배지)으로 대신한다.

원본에서 확인할 점

- `::details-content`와 `interpolate-size`는 `CSS.supports`가 참이어도 실제로 안 움직이는 브라우저가 있어 쓰지 않았다고 기준 문서에 적혀 있다.
- `.more b` 스타일(노란 밑줄)이 있는데 단추 글자에 `<b>`가 없어서 쓰이지 않는다.
