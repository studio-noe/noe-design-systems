# ViewToggle

탭 아래 층의 보조 전환. 1px 검은 테두리로 묶고, 고른 칸만 노랑으로 채운다. 칸 사이도 1px 검은 선이다.

```html
<div class="vt" role="group" aria-label="데이터 기준">
  <button type="button" data-v="meas" aria-pressed="true">실측</button>
  <button type="button" data-v="gpx" aria-pressed="false">GPX</button>
</div>
<div data-view="meas">...</div>
<div data-view="gpx" hidden>...</div>
<script>BS.views(document.querySelector('.vt'))</script>
```

- 12px 700, 자간 .02em, 안쪽 7px 16px. 꺼진 칸은 dim, 눌린 칸은 검은 글자에 노랑.
- 상태는 `aria-pressed`로 둔다. 탭이 아니라 토글이기 때문이다.
- G-LAB `.vt.mini`는 안쪽 6px 13px. 내 조 단추는 조 이름을 `<b>` 800으로 적고 뒤에 작은 삼각형(10px)을 붙인다. 누르면 조를 고르는 시트가 열린다는 표시다.
- G-LAB 페이스 계산기의 레인 고르기도 같은 토글이다(PaceTools). 안쪽 9px 12px, 13px 800.
- JTR 원본은 단추를 id(vm, vg)로 이었다. `BS.views`는 `data-v`로 받는다.
