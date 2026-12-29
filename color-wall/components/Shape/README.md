# Shape

삼각형, 정사각형, 원, 반원 네 가지 도형이다. 벽의 강조색으로 칠한다.

## 쓰는 법

```html
<span class="cw-shape" data-shape="triangle" aria-hidden="true"></span>
<span class="cw-shape" aria-hidden="true"></span>
<span class="cw-shape" data-shape="circle" style="--size:96px" aria-hidden="true"></span>
<span class="cw-shape" data-shape="half" aria-hidden="true"></span>
```

- `data-shape`를 빼면 정사각형이다.
- 크기는 `--size`로 정한다. 기본값은 64px이다. 반원의 높이는 크기의 절반이다.
- 색을 바꿀 때는 `background`에 팔레트 토큰을 준다.
- 카드 하나에 도형 하나를 쓴다. 같은 묶음의 카드에는 서로 다른 도형을 쓴다.
- 장식으로 쓸 때는 `aria-hidden="true"`를 준다. 뜻을 전할 때는 `role="img"`와 `aria-label`을 준다.
