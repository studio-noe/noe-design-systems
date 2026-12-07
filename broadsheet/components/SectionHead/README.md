# SectionHead

섹션 머리는 한 줄이다. 왼쪽에 제목, 오른쪽 끝에 작은 대문자 라벨, 아래 1px 검은 선.

```html
<section>
  <div class="shead"><h2>고도 프로파일</h2><span>CP / Cut-off</span></div>
  <p class="lede">한 줄 설명. G-LAB만 쓴다.</p>
</section>
```

- `h2` 17px 700, 자간 -.01em. 라벨 `span`은 11px 대문자 dim, 자간 .14em, `margin-left:auto`로 오른쪽 끝에 붙는다.
- 선 위 8px, 선 아래 20px. 섹션과 섹션 사이는 58px.
- G-LAB은 머리 최소 높이 34px에 라벨이 줄바꿈되지 않는다(nowrap). `.lede`는 13px dim으로 선 바로 아래(-8px)에 붙는다.
- 라벨은 기능이다. 표의 열 이름이나 데이터 출처처럼 읽는 데 필요한 것만 쓴다. 섹션 제목 위에 얹는 장식 라벨은 쓰지 않는다.
