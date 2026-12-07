# Profile

고도 프로파일. SVG를 직접 그린다. 차트 라이브러리가 없다.

```html
<div class="profwrap">
  <svg viewBox="0 0 1200 280" preserveAspectRatio="none" class="profile" role="img" aria-label="고도 프로파일">
    <line class="grid" .../><text class="gridlabel">800</text>
    <path class="area" d="M 0,280 L ... Z"/><path class="line" d="M ..."/>
    <line class="cpline" .../><circle class="cpdot" r="4" .../>
    <text class="cplabel">A1</text><text class="cpcot">09:50</text>
  </svg>
</div>
<div class="axis"><span>0 km</span><span>20</span><span>40.5 km</span></div>
```

아래에서 위로 겹 다섯 장이다.

1. `.grid` : 200m 마다 가로 눈금, #e6e6e6 1px. 왼쪽 끝에 `.gridlabel` 9px #9a9a9a.
2. `.area` : 고도 아래 면. 노랑 채움.
3. `.line` : 고도 선. 검정 1.5px, 꺾이는 곳 round.
4. `.cpline` : CP 세로선. 검정 1px, 2 3 점선, 투명도 .45. 위 끝에 CP 이름(11px 800)과 컷오프 시각(10px #555).
5. `.cpdot` : 고도선 위 CP 자리. 검은 점 r=4.

- 선에는 모두 `vector-effect:non-scaling-stroke`. 가로로 늘려도 선 굵기가 그대로다.
- 바탕 `.profwrap`은 hair 1px 테두리에 #fafafa. 높이 280px, 860px 아래 200px. 비교용 2단(`.two`)은 viewBox 높이 200.
- 축 `.axis`는 SVG 밖 HTML이다. 양 끝에 단위를 붙이고 가운데는 숫자만.
- 세로축은 그래프마다 다르다. 비교할 때는 절대 고도가 아니라 오르내림의 배치를 본다고 주석으로 밝힌다.

원본에서 확인할 점

- 이 SVG를 만든 스크립트는 저장소에 없다. 페이지에는 다 그려진 SVG만 들어 있다. 그래서 그리는 함수는 옮기지 못했고, 원본 SVG 세 장을 글자 하나 바꾸지 않고 `assets/Data/`에 옮겼다.
- `preserveAspectRatio="none"`이라 화면 폭이 바뀌면 SVG 안의 글자(눈금 숫자, CP 이름)와 점까지 가로로 늘어나거나 눌린다. 폰에서는 글자가 홀쭉해지고 점이 타원이 된다.
- `.two h3 b`의 노란 채움은 CSS에만 있고 JTR 마크업에서는 쓰지 않는다. 같은 모양은 G-LAB 블록 제목(`.blk h3 b`)에서 쓴다.
