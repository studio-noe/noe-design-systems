# Tabs

같은 폭으로 나란히 놓이는 탭이다. 선택한 탭은 색이 바뀌고 삼각형 표시가 아래를 향한다.

## 쓰는 법

```html
<div class="cw-tabs" role="tablist" aria-label="진행 단계">
  <button class="cw-tab" role="tab" type="button" aria-selected="false">pick</button>
  <button class="cw-tab" role="tab" type="button" aria-selected="true">keep</button>
</div>
```

- 선택 상태는 `aria-selected="true"`로 표시한다. 선택한 탭은 tomato 채움이고, tomato 벽에서는 paper 채움이다.
- 선택을 바꾸는 동작과 탭 패널 연결은 들어 있지 않다. 쓰는 쪽에서 구현한다.
- 폭이 모자라면 탭이 다음 줄로 넘어간다.
- 탭은 2개에서 5개까지 쓴다.
