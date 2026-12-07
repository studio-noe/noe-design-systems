# Sheet

G-LAB의 덮이는 화면. 주차 상세, 내 조 고르기, 조 투표, 훈련표 공유가 모두 같은 시트 하나를 쓴다.

```html
<div class="scrim" id="scrim"></div>
<aside class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-t">
  <div class="sheet-hd"><h3 id="sheet-t"></h3><span class="wd"></span><button type="button">닫기</button></div>
  <div class="sheet-bd"></div>
</aside>
<script>const S = BS.sheet(sheet, scrim); S.open('12주차', '10/29(목)', '<div class="blk">...</div>')</script>
```

- 넓은 화면 : 오른쪽에서 들어오는 패널. 폭 min(640px,94vw), 왼쪽 2px 검은 선.
- 860px 아래 : 아래에서 올라오는 시트. 최대 86vh, 위 2px 검은 선.
- 움직임 : 시트 200ms cubic-bezier(.2,.8,.2,1), 덮개(검정 42%) 160ms linear. 닫힐 때는 움직임이 끝난 뒤에 `visibility:hidden`이 걸린다. 화면 밖에서 들어오는 것이라 어디서 왔는지 보여 주려고 움직인다.
- 머리 `.sheet-hd`는 스크롤해도 위에 붙는다. 제목 19px 800, 날짜 13px dim, 닫기는 11px 대문자에 2px 노란 밑줄.
- 열 때 몸 스크롤을 막고, 포커스를 닫기 단추로 옮긴다. 닫으면 연 자리로 포커스를 돌려준다. Esc와 덮개 누르기로 닫힌다.
- 본문 부품 : `.pick` 행 전체가 단추(고른 행 노랑, 마지막 행 아래 검정), `.chk` 체크 행(체크 색은 노랑, 꺼지면 .45), `.vote-pick` 조 단추 격자(PC 한 줄 아홉, 폰 5 + 4, 고른 것 검정 반전), `.vres` 투표 결과(조가 세로, 이름이 가로, 내 이름만 노랑).

원본에서 확인할 점

- `aria-modal="true"` 인데 포커스를 시트 안에 가두지 않는다. Tab을 누르면 뒤 지면으로 나간다.
- 기준 문서는 모션 둘(시트, 아코디언)이라 하고 design.html은 바텀시트 하나뿐이라고 적는다. 서로 다르다.
