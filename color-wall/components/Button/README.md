# Button

채움 버튼과 outline 버튼이다. 채움 버튼은 오른쪽 아래로 4px 밀린 단색 그림자가 있다.

## 쓰는 법

```html
<button class="cw-button" type="button">예약하기</button>
<button class="cw-button" data-variant="outline" type="button">가격 보기</button>
```

| 상태 | 표시 |
| --- | --- |
| 기본 | tomato, lilac, mint, paper 벽에서는 ink 채움에 paper 글자. green, ink 벽에서는 paper 채움에 ink 글자 |
| hover | 버튼이 오른쪽 아래로 2px 이동하고 그림자가 2px로 줄어든다 |
| outline | 채움 없음, 글자색 2px 테두리. hover에서 글자색으로 채워진다 |
| focus | 글자색 2px 외곽선, 6px 띄움 |
| disabled | `--muted` 채움, 그림자 없음 |

- 그림자에는 흐림이 없다. 색은 벽마다 정해져 있다.
- 한 묶음에 채움 버튼은 하나만 둔다.
- 영문 라벨은 소문자로 표시된다. 라벨에는 실행할 행동을 적는다.
- 높이는 48px이다.
