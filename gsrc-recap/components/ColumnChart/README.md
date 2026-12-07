# ColumnChart

세로 막대 차트. 월별, 요일별, 회차별처럼 한 줄로 늘어선 값에 쓴다.

```html
<div class="cols">
  <div class="col top" style="--i:9;--v:1"><div class="bw"><span class="cv">95<small>건</small></span><i></i></div><span class="cl">10월</span></div>
</div>
```

- `--v` 는 최댓값 대비 비율(0~1). 막대는 `--on` 30% 로 칠하고 **최댓값 하나만**(`.top`) `--on` 으로 꽉 칠한다. 값과 축 이름도 그 칸만 진하게.
- 막대 윗모서리 `corner-sm`. 축선은 2px `--hair`.
- 폰에서는 값 뒤 단위를 뗀다. 막대가 9개 넘으면 이웃 숫자와 붙는다.
- 장이 열리면 막대가 45ms 간격으로 솟는다.
- 미리보기의 값은 예시다.
