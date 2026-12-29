# StepCard

번호, 도형, 제목, 설명 한 줄을 담는 카드다. 카드마다 벽 색을 하나씩 쓴다.

## 쓰는 법

```html
<article class="cw-wall cw-step" data-wall="tomato">
  <header><span class="cw-label">01</span><span class="cw-shape" data-shape="triangle" aria-hidden="true"></span></header>
  <h3 class="cw-heading" data-size="s">pick</h3>
  <p>방문할 날짜를 고른다.</p>
</article>
```

- 카드는 `.cw-wall`이다. 이웃한 카드와 다른 `data-wall`을 준다.
- 번호와 도형은 위쪽에, 제목과 설명은 아래쪽에 붙는다.
- 최소 높이는 220px이다. 카드 사이는 8px이다.
- 순서가 있는 단계에 쓴다. 번호는 두 자리로 적는다.
