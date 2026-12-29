# PixelEdge

두 면이 만나는 경계에 정사각형 칸을 흩어 그리는 `<px-edge>` 요소다. 칸의 밀도는 첫 줄에서 낮고 마지막 줄에서 높다.

## 속성

| 속성 | 값 | 기본값 |
| --- | --- | --- |
| `rows` | 줄 수 | 5 |
| `cell` | 한 칸 크기(px) | `--cell` 토큰(16px) |
| `seed` | 배치를 정하는 정수. 같은 값이면 같은 배치가 나온다 | 1 |
| `flip` | 있으면 밀도 방향을 뒤집는다 | 없음 |

## 쓰는 법

```html
<section class="pd-surface" data-surface="tone">
  ...
  <px-edge rows="5" seed="4" style="color:var(--ink)"></px-edge>
</section>
<section class="pd-surface">...</section>
```

- 칸 색은 요소의 `color`다. 다음 면의 배경색을 준다.
- 앞 면의 맨 아래에 여백 없이 붙인다.
- 장식 요소라 화면 낭독기에는 노출하지 않는다.
