# StatCard

수치 하나와 설명 한 줄을 담는 카드다. 놓인 면과 반대 면으로 칠하고, 수치는 PixelText로 그린다.

## 쓰는 법

```html
<div class="pd-surface">
  <div class="pd-card pd-stat" data-surface="tone">
    <p>일정 안에 끝낸 프로젝트</p>
    <div class="pd-display"><px-text grade="m">95%</px-text></div>
  </div>
</div>
```

- `.pd-card`는 놓인 면과 반대 값을 `data-surface`로 직접 지정한다. ink 면 위에서는 `data-surface="tone"`, tone 면 위에서는 속성 없이 쓴다.
- 모서리 홈은 8px이고, 카드의 글자색으로 칠한다. 색이 두 가지라 카드의 글자색이 바깥 면의 배경색과 같다. 카드를 같은 면 위에 놓으면 모서리에 글자색 사각형이 보인다.
- 설명은 수치가 세는 대상을 적는다. 24자 폭에서 줄이 바뀐다.
- 수치는 64px, grade m이다.
