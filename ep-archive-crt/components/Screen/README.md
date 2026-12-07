# Screen

기록 화면 한 장 전체. 원본 `archive.html`의 body를 그대로 옮겼다.

- 겹(아래에서 위로) : `#cv` 글리치 캔버스 / `#fx` CRT 셰이더 / `.crt` 주사선 / `.bezel` 테두리 / `.btmdim` 바닥 어둠 / `.hud` 네 모서리 패널 / `.mapwrap` 지도 / 능선 띠와 마커 / `.intro`.
- 부팅 순서는 원본과 같다 : `EPCRT.mount()`(app.js), `EPCRT.hand(api)`(hand.js), `EPCRT.paik(api)`(paik.js).
- 필요한 id : `addr coord cv go hint intro lat lon mdot mglow mhr mkm mmap mtype pn rdg rmarker sdate stime vid`와 `fx hud chno seqlab mele` 그리고 손 추적의 `hand hbox hprev hcv osd hstatus gauge gfill gsegs glab`.
- 화면 어디든 끌면 그 거리의 컷으로 가고, 같은 자리를 다시 누르면 묶인 다음 컷으로 넘어간다. 방향키로도 넘긴다. 3.2초마다 저절로 넘어간다. T는 잔상, C는 카메라.
- 미디어는 `assets/media`의 여덟 컷만 로컬이고 나머지는 배포본 주소에서 읽는다. `?start`를 붙이면 인트로를 건너뛴다.
- 주소(카카오)는 등록된 도메인(studio-noe.github.io)에서만 뜬다. 로컬에서는 줄표로 남는다.
