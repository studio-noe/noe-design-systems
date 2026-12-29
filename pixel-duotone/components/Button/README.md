# Button

면의 글자색으로 채운 버튼이다. 글자 앞에 8px 정사각형 표시가 붙고, 네 모서리에 4px 홈이 있다.

## 쓰는 법

```html
<button class="pd-button" type="button">프로젝트 문의</button>
<button class="pd-button" data-variant="outline" type="button">작업 보기</button>
<a class="pd-button" href="#contact">프로젝트 문의</a>
```

| 상태 | 표시 |
| --- | --- |
| 기본 | `--fg` 채움, `--bg` 글자 |
| outline | 채움 없음, `--fg` 1px 테두리와 글자 |
| hover | 기본은 `--fg-muted` 채움, outline은 `--fg` 채움 |
| focus | `--fg` 2px 외곽선, 2px 띄움 |
| disabled | `--fg-muted` 채움 |

- 한 묶음에 기본 버튼은 하나만 둔다. 나머지는 outline으로 쓴다.
- 라벨은 실행할 행동을 적는다.
- 높이는 40px이다.
