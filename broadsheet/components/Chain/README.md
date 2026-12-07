# Chain

순서가 있는 목록. 항목을 한 줄로 흘리고 사이에 옅은 화살표(#c4c4c4)를 둔다. 중요한 것만 노랑으로 채운다.

```html
<ol class="chain"><li>장수종합경기장</li><li class="cp">A1 신덕산마을</li><li>밀목재</li></ol>
<ol class="chain"><li><span><b>1</b>반복</span></li><li class="on"><span><b>2</b>인터벌</span></li></ol>
```

- 13px dim. 화살표는 `::after`의 `→`, 좌우 10px. 마지막 항목은 화살표가 없다.
- JTR `li.cp` : 검정 700에 노랑, 안쪽 5px 8px. 보급소 넷만 칠한다.
- G-LAB `li.on span` : 검정 800에 노랑, 안쪽 5px 9px. 번호 `<b>`는 700에 오른쪽 3px. 지금 단계 하나만 칠한다.
- 줄바꿈은 `flex-wrap`. 줄 사이 JTR 6px, G-LAB 4px.
