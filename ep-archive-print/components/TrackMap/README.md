# TrackMap

05 BOUNDARY와 06 TRACK. 인쇄용 경계 지도를 웹에 끼운 것.

- `assets/boundary.svg`를 읽어 잉크값 #CD4E37을 currentColor로 바꿔 끼우고 색은 CSS가 잡는다. 구 경계 ink 42%, 동 경계 18% 점선, 트랙 빨강 2.8px.
- 바탕 지형 `assets/basemap_web.jpg`는 같은 viewBox 범위라 inset 0으로 얹으면 맞는다. 스위치로 켜고 끈다.
- 화면에 들어오면 트랙이 2.6s에 걸쳐 그려지고 .9초 뒤 컷 점 249개가 흰 알에 빨강 테로 앉는다(영상 r 3.4, 사진 2.6). 점 위를 지나면 읽어 주고 누르면 확대 보기.
- 축척 막대 1km는 투영 값에서 계산한다.
