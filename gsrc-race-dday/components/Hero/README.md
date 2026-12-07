# Hero

무대 한 장. 왼쪽 위 대회 이름, 가운데 대회명과 큰 D-day 와 시계, 아래 단계 띠와 남은 주.

- 겹 : `.hero-bg` 두 장 / `canvas.fx` 점 원호 / `.grain` / `.shape-layer > canvas.shape` 유리 / `.poster-grain` / `.content`.
- 대회를 바꿀 때 순서 : `DDAY.crossfade` 로 빛, `glass.reseed()` 로 유리 방향, `DDAY.snap` 으로 제목, `DDAY.roll` 로 숫자.
- 숫자를 돌리는 동안에는 1초 시계가 숫자를 덮어쓰지 않게 막는다.
- 남은 날이 0 이하면 숫자는 `D–DAY`, 시계 자리는 `출발 🏁`.
- 미리보기는 무대를 누를 때마다 다음 대회로 넘어간다.
