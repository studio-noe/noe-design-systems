# Accordion

질문을 누르면 답이 펼쳐지는 목록이다. HTML의 `details`와 `summary`를 쓴다.

## 쓰는 법

```html
<details class="cw-accordion">
  <summary>예약을 바꿀 수 있나요?</summary>
  <p>방문 3일 전까지 날짜와 시간을 바꿀 수 있습니다.</p>
</details>
```

- 항목 사이는 2px 구분선으로 나눈다.
- 닫힌 항목의 삼각형은 아래를, 열린 항목의 삼각형은 위를 향한다.
- 여닫는 동작은 브라우저 기본 동작이다. 스크립트가 필요 없다.
- 처음부터 열어 둘 항목에는 `open` 속성을 준다.
