# Facts

요약 수치. 상자가 아니라 위아래 1px 검은 선 사이에 칸을 나란히 둔다. 칸 사이만 hair로 가른다.

```html
<dl class="facts">
  <div class="fact"><dt>Distance</dt><dd>40.5<s>km</s></dd></div>
  <div class="fact"><dt>Cut-off</dt><dd>11:40</dd></div>
</dl>
```

- `dt`는 10.5px 대문자 dim, 자간 .14em. `dd`는 굵게 700, 자간 -.035em, 행간 1.
- 단위 `<s>`는 취소선을 지우고 작게 붙인다. JTR은 .45em 검정, G-LAB은 .42em dim에 inline-block.
- 크기 : JTR clamp(24px,4vw,38px), G-LAB clamp(22px,3.4vw,34px), 세 칸(`.three`) clamp(20px,3vw,30px).
- 칸 안쪽 : JTR은 왼쪽 0에 18px. G-LAB은 26px 26px 30px에 첫 칸 왼쪽과 끝 칸 오른쪽만 0.
- 860px 아래에서 두 칸씩 접힌다. G-LAB은 세 칸을 그대로 둔다.
- `mark`는 수치 하나를 노랑으로 칠한다. G-LAB은 이번 주 번호에 쓴다.
- `.prog`는 시즌 진행. 4px 노란 막대 하나. 표 안 밀도 막대와 같은 두께다.
- `.fact.tap`은 누를 수 있는 칸이다. `.todo`는 화살표가 1.8s 마다 오른쪽으로 두 번 밀리고(nudge), `.done`은 오른쪽에 7px 꺾쇠 하나.

원본에서 확인할 점

- JTR 860px 아래에서 둘째 열 칸은 왼쪽 여백이 0이라 글자가 칸 사이 hair 선에 붙는다. G-LAB은 `nth-child(2n+1)`로 이것을 고쳤다.
- G-LAB design.html의 `.prog`는 hair 트랙을 깔지만 index.html에는 트랙이 없다.
- nudge는 끝없이 반복하는 움직임이다. 기준 문서(DESIGN.md)는 모션을 시트와 아코디언 둘로만 허용한다.
