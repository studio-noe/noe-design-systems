# RouteMap

코스 지도. 지도까지 흑백으로 끌고 와서 노랑 하나만 남긴다. JTR만 쓴다.

```html
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<div class="lmap" id="map"></div>
<div class="mapnote"><span>실제 GPX 트랙 / OpenStreetMap 배경</span></div>
<script>BS.routeMap(document.getElementById('map'), { line: [[lat, lng], ...], mk: [[lat, lng, 'A1', 'p'], ...] })</script>
```

- 타일 : `filter:grayscale(1) contrast(.92) brightness(1.06)`. 타일이 오기 전 바탕은 #f2f2f2.
- 선 : 검정 3.5px(투명도 .9) 위에 노랑 1.6px를 겹친다. 노란 선이 검은 테두리를 두른 것처럼 보인다.
- 핀 `.pinlab` : 흰 바탕 검은 1px 테두리, 10px 700. `s`(출발)는 검정 반전, `p`(봉우리, 보급소)는 노랑. 그림자는 `box-shadow:none`으로 끈다.
- 높이 420px, 긴 코스는 `.tall` 520px. 휠 확대는 끈다(`scrollWheelZoom:false`). 페이지를 내리다 지도에 걸리지 않게.
- 숨은 패널 안의 지도는 그리지 않는다(`offsetParent`가 없으면 건너뛴다). 탭이나 토글을 바꾸고 60ms 뒤에 다시 부른다. 한 번 그린 지도는 `_done`으로 표시해 다시 그리지 않는다.
- 아래 링크 `a.map`은 2px 노란 밑줄, hover에 통째로 노랑.

원본에서 확인할 점

- 핀 종류 `e`(반환점)를 데이터에서 쓰는데 `.pinlab.e` 스타일이 없다. 흰 기본 핀으로 보인다.
- 핀 이름(출발과 도착을 하나로 묶은 핀, A1과 A4를 묶은 핀)과 지도 메모가 가운뎃점으로 이름을 잇는다. 경로 데이터는 원본 그대로 옮겼다.
- Leaflet 확대 단추와 출처 표시는 Leaflet 기본 모양(둥근 모서리, 회색 테두리)을 그대로 쓴다. 지면에서 유일하게 둥근 것이다.
- 타일은 OpenStreetMap 서버에서 바로 받는다. 오프라인이나 타일 서버가 막힌 곳에서는 회색 바탕에 선만 남는다.
