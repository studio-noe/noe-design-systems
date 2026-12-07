# FactTiles

문장 장 아래에 핵심 숫자를 크게 세우는 칸. 문장 안에만 두면 한 줄 설명에 묻혀 안 읽힌다.

```html
<div class="facts">
  <div class="fact" style="--i:0"><b>10,685<small>km</small></b><span>챌린지 누적 거리</span></div>
</div>
```

- 바탕은 `--pop`, 모서리 `corner-lg-inc`. 숫자 700 굵기, 단위는 0.42em.
- 어림수는 앞에 `<small class="ab">약</small>`.
- 칸은 둘에서 넷. 폰에서 셋이면 2+1 로 한 칸이 비므로 첫 칸을 한 줄 통으로 크게 세운다(CSS 가 알아서 한다).
- `--i` 로 차례대로 솟는다(90ms 간격).
- 숫자 칸이 들어간 장은 스티커가 모서리로 돌아가고 큰 장식 도형(`.d1`)은 빠진다.
