# Ticket

슬라이드 한 장을 담는 티켓. 모든 장이 이 틀 안에 들어간다.

## 구조

```html
<section class="slide on h2">            <!-- h0~h7 이 색을 고른다 -->
  <div class="deckcard">
    <i class="ghost g2"></i><i class="ghost g1"></i>   <!-- 뒤로 비스듬히 깔리는 카드 두 장 -->
    <div class="ticket">
      <div class="face"> … 내용 … </div>
      <i class="tear"></i>                              <!-- 뜯는 점선 -->
      <div class="stub"><span class="sec">섹션</span><i class="bars"></i><span class="no">NO. 01</span></div>
    </div>
    <b class="sticker">🏅</b>                           <!-- 모서리 이모지 하나 -->
  </div>
</section>
```

## 규칙

- 면은 `--card`, 글자는 `--on`. 색은 `.h0`~`.h7` 클래스 하나로 정하고 그 안의 모든 선, 흐린 글자, 장식이 거기서 따라 나온다. 색을 직접 칠하지 않는다.
- 덱에서는 이웃한 장이 같은 색이 되지 않게 순서를 짠다. 원본 순서 예: `[5,1,6,0,4,2,3,7,…]`.
- 티켓 양옆 홈은 `--bg` 로 판다. 티켓을 `--bg` 가 아닌 바탕에 올리면 홈 색도 그 바탕으로 바꾼다.
- `.sharp` 는 한 덱에 한 장만. 전부 둥글면 다 같은 목소리가 된다.
- 스티커는 장마다 이모지 하나. 문장 장(`.say`)과 표지에서는 오른쪽 아래로 크게 내려앉는다.
- `.slide.on` 이 붙는 순간 티켓이 떨어지고(drop .5s), 고스트가 부채처럼 펴진다(fan .55s).

## 쓰는 쪽이 줄 것

섹션 이름(`.sec`), 장 번호(`.no`), 색 번호, 스티커 이모지.
