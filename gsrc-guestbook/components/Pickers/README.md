# Pickers

색과 글씨 고르기. 글쓰기 카드 아래에 있다.

- `.swatches > .sw.c-*` : 32px 동그라미 네 개, 사이 14px. 고르면 5px 바깥에 1px 고리(`.sel::after`).
- `.fonts > .ft.f-*` : 높이 34px 알약. 칩마다 제 서체로 15px x fsc로 써서 고르기 전에 모양이 보인다. 고르면 ink 바탕 흰 글자.
- 글씨는 여섯 가지 : 기본(Noto Serif KR), 궤도(Orbit), 검은(Black Han Sans), 오이(CucumberSalad), 도스(DosStory), 군함(GunhamiTalks).
- `.sr` 줄 머리(색, 글씨)는 12px 500. 글씨 줄은 칩이 두 줄로 넘어가도 머리가 위에 붙는다(`.fr`).
