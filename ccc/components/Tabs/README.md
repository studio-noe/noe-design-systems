# Tabs

같은 데이터를 다른 기준으로 볼 때 쓰는 글자 탭.

```html
<div class="tabs" role="tablist">
  <button type="button" data-tab="person" aria-pressed="true">참여자별</button>
  <button type="button" data-tab="q" aria-pressed="false">질문별</button>
</div>
```

## 규칙

- 상자가 없다. 글자와 밑줄뿐이다. 켜진 탭은 `ink` 글자에 `red` 밑줄(`rule-3`), 꺼진 탭은 `grey`.
- 켜짐은 `aria-pressed="true"` 로 표시한다. 클래스를 따로 붙이지 않는다.
- 꺼진 탭의 `grey` 는 대비 2.83:1 이다. 700 굵기 15.2px 라도 기준에 못 미친다. 원본 그대로 두었고, 탭은 둘이나 셋까지만 쓴다.
- 포커스 선은 `red` `rule-3`.
- 원본은 고른 탭을 localStorage 에 기억한다. 미리보기 스크립트는 누름 표시만 바꾼다.
