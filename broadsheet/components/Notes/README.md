# Notes

주석, 보조 목록, 링크. 상자 대신 왼쪽 선 하나, 또는 노란 밑줄 하나로 구분한다.

```html
<p class="note"><b>요점</b> 덧붙이는 말.</p>
<p class="note warn"><b>주의</b> 덧붙이는 말.</p>
<ul class="rules"><li class="sec">꼭지</li><li>항목</li></ul>
<a class="map" href="#">구글 지도에서 코스 보기 &rarr;</a>
```

- `.note` : 왼쪽 3px 노란 선, 안쪽 왼쪽 16px. 13.5px #333에 `<b>`만 순흑 700. 최대 74ch. 경고는 `.warn`으로 선만 검게 바꾼다.
- 주석 위 여백은 JTR 22px, G-LAB 14px.
- G-LAB `ul.rules` : hair 테두리에 #fafafa 지면, 12.5px dim, 행간 1.7. 불릿은 기본 마커 대신 3px 사각 점(#b6b6b6). `li.sec`는 불릿 없는 검은 800 꼭지. 861px 이상에서 두 단으로 나뉘고 꼭지는 두 단을 가로지른다. `<b>`는 검정 800, `<mark>`는 노랑.
- 링크 : `a.map`(JTR)과 `a.go`(G-LAB)는 2px 노란 밑줄, hover에 통째로 노랑. `.allview`는 같은 모양을 12px로 줄인 것.

원본에서 확인할 점

- `ul.rules`의 테두리와 #fafafa 지면은 기준 문서가 말하는 상자 없음 원칙에서 벗어난 유일한 상자다. G-LAB 원본 주석은 본문과 섞이지 않게 하려는 것이라고 적었다.
