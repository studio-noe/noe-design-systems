# Logos

GSRC 크루 로고. 원본 `2026/index.html` 의 `LOGO` 인라인 SVG에서 색만 정해 파일로 뽑았다.

- `gsrc-logo-ink.svg` : 글자 `ink`(#17141b), 점 두 개 `logo-dot`(#f9b200). 밝은 카드(크림, 민트, 핑크) 위.
- `gsrc-logo-white.svg` : 글자 흰색, 점 `logo-dot`. 어두운 카드(퍼플, 레드, 블루) 위.
- `gsrc-logo-ink-mono.svg` : 전부 `ink`. 옐로 카드 위(노란 점이 묻히므로).
- `favicon.svg` : 검은 둥근 사각형 안 G 마크. 탭 아이콘.
- `apple-touch-icon.png` : 홈 화면 아이콘 180px.

페이지에서는 파일 대신 SVG 를 인라인으로 넣고 `class="logo"` 를 단다. 흰 부분이 `currentColor` 라 카드 글자색을 따르고, 점(`.lg-a`)은 `logo-dot` 으로 칠해진다. 비율 265:70, 높이 clamp(30px, 5.6vmin, 62px).
