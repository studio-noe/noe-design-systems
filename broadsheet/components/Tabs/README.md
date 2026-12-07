# Tabs

최상위 전환. 아래 2px 검은 선 위에, 고른 탭만 검은 글자와 4px 노란 밑줄이 붙는다. 노랑이 선이 되는 유일한 곳이다.

```html
<div class="tabs" role="tablist">
  <button role="tab" aria-controls="p1" aria-selected="true">대회 코스</button>
  <button role="tab" aria-controls="p2" aria-selected="false">비교</button>
</div>
<div role="tabpanel" id="p1">...</div>
<div role="tabpanel" id="p2" hidden>...</div>
<script>BS.tabs(document.querySelector('.tabs'))</script>
```

- 밑줄은 `border-bottom:4px`에 `margin-bottom:-3px`이라 2px 검은 선을 덮고 1px 아래로 나온다.
- 첫 탭은 왼쪽 여백이 0이라 본문 왼쪽 끝과 맞는다.
- JTR : 14px, 안쪽 12px 20px 10px. 860px 아래 13px에 좌우 14px. `BS.tabs`가 좌우 화살표 키를 받는다.
- G-LAB : 15px, 안쪽 10px 18px 9px. 탭 줄 오른쪽 끝(`.tabctl`)에 그 탭의 보조 토글이 붙는다. 이번 주 탭에는 전체 / 내 조, 전체 일정 탭에는 주차별 / 달력. `BS.board`가 이 둘을 같이 바꾼다.
- 탭과 뷰 토글은 층위가 다르다. 위 층은 밑줄, 아래 층은 테두리 상자(ViewToggle)다.

원본에서 확인할 점

- G-LAB 탭에는 화살표 키 처리가 없다. JTR에는 있다.
- G-LAB 탭 단추에는 `aria-controls`가 없고 패널에 `role="tabpanel"`도 없다. `data-t`와 `data-tab`으로만 이어진다.
