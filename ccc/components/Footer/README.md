# Footer

페이지 끝. 왼쪽에 모임 이름, 오른쪽에 날짜와 장소.

```html
<footer>
  <span>👾 CCC : Claude Code Coffee</span>
  <span>2026.09.12 SAT / 디스코드 라운지</span>
</footer>
```

## 규칙

- `footer` 요소에 바로 걸린 스타일이다. 윗줄은 `rule-4`, 위 여백은 `gap-footer`(6rem). 미리보기는 여백을 지웠다.
- `font-archivo` 700 .6rem(9.6px), 자간 0.2em, 대문자. 첫 칸만 `red`, 나머지는 `grey`.
- 날짜는 `2026.09.12 SAT`, 그 뒤에 빗금과 장소.
- 좁으면 두 줄로 내려간다(`flex-wrap`).
