# ThisWeek

G-LAB 이번 주 훈련. 큰 주차 번호 한 줄, 요일마다 블록 하나, 블록 안에 보조 목록과 표. 아래를 2px 검은 선으로 닫는다.

```html
<div class="now">
  <div class="hd"><span class="wk">18주차</span><span class="dt">12/10(목) / 12/13(일)</span>
    <span class="rc"><b>대회 이름</b></span><button class="shr" aria-label="공유">...</button></div>
  <div class="blk"><h3><b>목요일</b><span>트랙 인터벌 1000m</span></h3> ... </div>
</div>
```

- `.wk` clamp(26px,4vw,40px) 800. `.dt` 14px 600 dim. 대회가 있는 주는 `.rc b` 검정 반전 배지.
- 공유 단추 `.shr` : 1px 검은 테두리 상자, hover에 노랑. 꺼지면 테두리와 아이콘이 #b6b6b6.
- 블록 제목 `.blk h3` : 13px 800 대문자. 요일 `<b>`만 노랑으로 칠하고, 뒤 설명은 dim 500으로 눌러 한 덩어리로 읽힌다. 블록 사이 34px(860px 아래 22px).
- 내 조 보기 : 표를 눕히지 않고 세운다. 조 이름 `h4` 22px 800, 아래 세 칸(질주 / 회복 / 분량, 의미가 늘 같은 자리), 그 아래 라벨 목록. 끝에 `전체 조 보기`.
- 계산으로 낸 추정 수치에는 `.note.warn`을 붙인다.
