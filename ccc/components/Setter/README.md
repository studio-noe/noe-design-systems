# Setter

시작 시각을 정하는 검은 띠. 여기서 정한 시각으로 타임라인의 실제 시각이 계산된다.

```html
<div class="setter">
  <label for="start">시작 시각</label>
  <input type="time" id="start" value="20:00">
</div>
```

## 규칙

- `ink` 면 위에 `paper` 라벨과 `red` 시각. 시각은 `font-archivo` 700 1.9rem 표 숫자, 밑줄 `rule-2`.
- `red` 와 `ink` 의 대비는 3.91:1. 30.4px 라서 큰 글자 기준을 넘는다. 이 조합을 작은 글자에 쓰지 않는다.
- 입력은 `type="time"` 그대로 쓴다. 달력 아이콘은 `filter:invert(.5)` 와 `alpha-picker` 로 흐리게.
- 위 여백은 `gap-section`. 미리보기에서도 그대로다.
- 원본은 값이 바뀌면 블록마다 `data-at` 분을 더해 `.clock` 에 적는다. 그 스크립트는 가져오지 않았다.
