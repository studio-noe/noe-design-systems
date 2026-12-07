# DataTable

숫자가 빽빽한 표. 머리 아래 1px 검정, 행 사이 1px hair, 마지막 행만 1px 검정으로 닫는다.

```html
<div class="scroller"><table>
  <thead><tr><th>장소</th><th>누적 km</th><th class="densh">밀도</th></tr></thead>
  <tbody><tr><td class="pl">신덕산마을</td><td class="n">4.9</td>
    <td class="dens"><span class="v">104</span><span class="track"><span class="bar" style="width:65%"></span></span></td></tr></tbody>
</table></div>
```

- `.scroller`로 감싸고 표는 `min-width:700px`. 좁은 화면에서 표를 접거나 줄이지 않고 가로로 스크롤한다. 데이터는 데이터 모양으로 둔다.
- `th` 10px 대문자 dim 600, 자간 .1em, 오른쪽 정렬(첫 칸만 왼쪽). `td` 13.5px, 안쪽 11px 0 11px 14px.
- JTR 칸 이름 : `.pl` 장소 왼쪽 500, `.n` 숫자 오른쪽, `.cp` CP 이름 800, `.cot` 컷오프 700, `.dim`과 `.dn`은 dim(하강, 고도, 제한시간).
- 밀도 막대 `.dens` : 굵은 숫자(2.6em 칸) 뒤에 62x4px 트랙(#ededed), 그 안에 노란 막대. 막대 폭은 0~160 m/km를 0~100%로 잡는다. 마지막 행의 막대는 검정이다(합계라는 표시).
- G-LAB은 값 칸이 두 줄이다. `<b>` 위에 크게, `<s>` 아래 11px dim. 크루원은 페이스보다 초를 보기 때문에 G-LAB 조별표는 초를 위에 둔다.
- G-LAB은 가로로 스크롤할 때 첫 열(조)이 왼쪽에 붙는다(sticky, 오른쪽 hair 선). 내 조 행 `tr.on`은 acc-soft 바탕.
- G-LAB 첫 열은 800 왼쪽 정렬이 기본이고, `.pl`은 500 dim이다. JTR `.pl`은 검정 500이다. 같은 이름이 두 페이지에서 다르다.
- 스크롤 막대는 5px hair, 둥글리지 않는다. hover에 #b4b4b4.

원본에서 확인할 점

- JTR 마지막 표(러너블 / 하강 대조)의 tbody 끝에 빈 `<tr></tr>`가 있다. 그래서 `tr:last-child`가 빈 행을 잡아 표를 닫는 검은 선이 그려지지 않는다.
- JTR 하강 러너블 표는 마지막 열(매우급)을 밀도 칸(`.dens`)으로 그리는데 막대가 없다. 트랙만 빈 채로 남는다.
- JTR 역방향(도사수불) 표의 첫 행은 `.dens` 안에 `.dens`가 한 번 더 들어 있다.
- JTR은 값이 없는 칸에 em dash를 쓴다. 이 미리보기는 `-`로 바꿨다.
- JTR CP 표는 A4 구간을 `8`로, 구간 페이스 표는 `8.0`으로 적는다.
