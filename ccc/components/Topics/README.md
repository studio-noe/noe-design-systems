# Topics

오늘 다룰 주제를 검은 칩으로 늘어놓는다.

```html
<div class="topics">
  <span class="lbl tl">오늘 나누는 것</span>
  <ul>
    <li>하는 일</li>
    <li>클로드 활용</li>
    <li>막히는 것</li>
    <li>자동화하고 싶은 일</li>
  </ul>
</div>
```

## 규칙

- 칩은 `ink` 바탕에 `paper` 글자(15.02:1). 모서리는 직각이다.
- 칩 하나에 낱말 하나나 짧은 구 하나. 문장을 넣지 않는다.
- 위에 `.lbl.tl` 라벨이 붙는다. 넘치면 다음 줄로 내려간다(`flex-wrap`).
