# Fab

화면 오른쪽 아래에 떠 있는 바로가기.

```html
<a class="fab" id="fab" href="#answers" hidden>사전답변 ↑</a>
```

## 규칙

- **가리키는 곳이 화면 밖일 때만 보인다.** 원본은 IntersectionObserver 로 `#answers` 가 보이면 `hidden` 을 붙인다.
- `ink` 바탕에 `paper` 글자. 올리면 `red` 바탕. 모서리는 직각이고 그림자가 없다.
- 문구는 갈 곳 이름과 방향 화살표. `사전답변 ↑`.
- 도착 지점에는 `scroll-margin-top:1.5rem` 을 준다(원본 `#answers`).
- 한 페이지에 하나.
