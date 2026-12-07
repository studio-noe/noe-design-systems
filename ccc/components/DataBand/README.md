# DataBand

숫자 네 개를 한 줄에 놓는 띠. 머리 부분의 마지막 줄.

```html
<div class="row databand">
  <div><span class="k">05</span><span class="v">세션</span></div>
  <div><span class="k"><em>120</em></span><span class="v">분</span></div>
  <div><span class="k">20</span><span class="v">분 자기소개</span></div>
  <div><span class="k">65</span><span class="v">분 이야기</span></div>
```

## 규칙

- 12칸을 3칸씩 넷으로 나눈다. 폰에서는 한 줄에 하나씩 쌓이고 사이에 `rule-1` 선이 들어간다.
- 숫자(`.k`)는 `font-archivo` 700, 2.6rem, 표 숫자. 한 자리 수는 `05` 처럼 두 자리로 쓴다.
- 넷 중 하나만 `em` 으로 감싸 `red`. 원본은 전체 길이 `120` 이다.
- 단위와 설명(`.v`)은 `grey` 8.8px 라벨이다. 대비 2.83:1 이라 숫자 없이는 뜻이 안 통하는 말만 넣는다.
