# SideNav

메뉴 하나에 영역 하나를 보여 주는 메뉴. `nav.bnav#bnav`.

## 규칙

- 721px 이상 : 화면 아래 가운데(bottom 20px)에 고정된 흰 알약 메뉴. 버튼 폭 92px 넷, 전체 폭 384px, 안쪽 여백 5px. 그림자 `shadow-bnav`. 글자 11.5px, 아이콘 19px.
- 720px 이하 : 화면 아래(좌우 16px, 아래 8px + safe-area)에 고정된 전체 폭 흰 알약 메뉴. 그림자 `shadow-bnav-phone`. 글자 10.5px, 아이콘 17px.
- 선택된 메뉴는 `aria-pressed="true"` 이고 `hero` 면에 `ink-on-hero` 글자, 600. 선택되지 않은 메뉴는 `muted`.
- 마켓 모집 버튼에는 새 공고가 있을 때 빨간 N 배지(`.nbadge`, `badge-new`, 16px 원)를 붙인다. 721px 이상은 버튼 오른쪽 위(top 3px, right 22px), 720px 이하는 14px 크기로 아이콘 오른쪽 위.
- 원본에는 721px 이상에서 왼쪽 세로 메뉴를 만드는 규칙이 남아 있고 맨 끝 규칙이 덮어쓴다(README 검증 항목 12).
- 아이콘은 24x24 viewBox 의 선 아이콘(stroke 1.5)을 마크업에 직접 넣는다. 데스크톱 20px, 폰 17px. 홈 외의 아이콘 세 개(목록, 표, 막대)는 이 시스템에서 새로 그렸다.
- 720px 이하에서만, 아래로 48px 넘게 스크롤하면 `.away` 클래스가 붙어 메뉴가 아래로 이동하고(transform translateY(160%), opacity 0, 0.22s ease) 위로 24px 넘게 스크롤하면 다시 나타난다. 맨 위 40px 안에서는 항상 보인다.

미리보기는 `preview.html`. 값은 가상의 도자 공방 견본 데이터다.
