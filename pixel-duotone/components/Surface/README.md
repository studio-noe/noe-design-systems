# Surface

배경과 글자색을 한 쌍으로 정하는 면이다. `.pd-surface`는 ink 배경에 tone 글자, `data-surface="tone"`을 붙이면 반대가 된다.

## 쓰는 법

```html
<section class="pd-surface">ink 면</section>
<section class="pd-surface" data-surface="tone">tone 면</section>
```

- 면은 안쪽 요소에 `--bg`, `--fg`, `--fg-muted`, `--line` 네 변수를 넘긴다. 버튼, 태그, 입력 칸은 이 변수만 읽으므로 어느 면에 놓아도 색이 맞는다.
- 모든 화면 요소는 면 안에 둔다. 면 밖에서는 변수가 없어 색이 나오지 않는다.
- 면 안에서 영역을 나눌 때는 `.pd-rule` 1px 구분선을 쓰거나, 반대 면인 `.pd-card`를 놓는다. 세 번째 배경색은 만들지 않는다.
- 여백은 면이 정하지 않는다. 쓰는 쪽에서 spacing 토큰으로 준다.
