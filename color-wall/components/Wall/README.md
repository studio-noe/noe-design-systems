# Wall

배경색 하나와 그 위에 놓이는 글자색, 강조색을 함께 정하는 면이다. `data-wall`로 여섯 가지 중 하나를 고른다.

## 쓰는 법

```html
<section class="cw-wall" data-wall="lilac">
  <h2 class="cw-heading">book <em>it</em></h2>
</section>
```

| data-wall | 배경 | 글자 | 강조 | 글자 대비 |
| --- | --- | --- | --- | --- |
| `tomato` | tomato | paper | ink | 4.49:1 |
| `lilac` | lilac | ink | green | 10.37:1 |
| `green` | green | paper | mint | 9.19:1 |
| `mint` | mint | ink | green | 12.17:1 |
| `paper` (기본) | paper | ink | tomato | 16.96:1 |
| `ink` | ink | paper | lilac | 16.96:1 |

- 벽은 안쪽 요소에 `--bg`, `--fg`, `--accent`, `--muted`를 넘긴다. 컴포넌트는 이 변수만 읽는다.
- 섹션 하나에 벽 하나를 쓴다. 이어지는 두 섹션에 같은 벽을 쓰지 않는다.
- `tomato` 벽의 글자 대비는 4.49:1로 기준 4.5:1에 0.01 모자란다. 긴 문단은 다른 벽에 둔다. `tomato` 벽에서는 `--muted`가 글자색과 같다.
- 여백은 벽이 정하지 않는다. 쓰는 쪽에서 spacing 토큰으로 준다.
