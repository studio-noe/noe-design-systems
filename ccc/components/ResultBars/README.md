# ResultBars

고르는 질문의 결과. 보기마다 인원, 비율, 빨간 막대.

```html
<div class="res">
  <div class="r"><div class="top"><span>아직 안 써봤어요</span><span class="n">0명 / 0%</span></div><div class="track"><div class="bar" style="width:0%"></div></div></div>
  <div class="r"><div class="top"><span>웹에서 채팅으로만 (지피티처럼)</span><span class="n">4명 / 31%</span></div><div class="track"><div class="bar" style="width:31%"></div></div></div>
  <div class="r"><div class="top"><span>파일 올리거나 이것저것 시켜봐요</span><span class="n">3명 / 23%</span></div><div class="track"><div class="bar" style="width:23%"></div></div></div>
  <div class="r"><div class="top"><span>클로드 코드 설치해서 써봤어요</span><span class="n">4명 / 31%</span></div><div class="track"><div class="bar" style="width:31%"></div></div></div>
  <div class="r"><div class="top"><span>클로드 코드 곧잘 써요</span><span class="n">2명 / 15%</span></div><div class="track"><div class="bar" style="width:15%"></div></div></div>
</div>
```

## 규칙

- 막대 너비는 비율 그대로 `style="width:31%"`. 받침(`.track`)은 높이 .5rem 이고 바탕색이 없다.
- 오른쪽 숫자(`.n`)는 `font-archivo` 700 표 숫자. `4명 / 31%` 처럼 인원 먼저, 비율 다음.
- 0명인 보기도 지우지 않는다. 막대만 비어 보인다.
- 최대 폭은 `measure-list`(34rem). 질문별 보기 안에서는 폭 제한이 풀린다.
- 미리보기는 CCC-03 의 첫 질문 실제 결과다(13명).
