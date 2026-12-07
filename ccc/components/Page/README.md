# Page

원본 페이지의 마크업을 통째로 옮겨 붙인 미리보기. 컴포넌트가 한 장에서 어떤 순서로 만나는지 본다.

## 순서

1. AdminBar : 진행자 모드일 때만
2. Masthead : Label, 로고 줄, 제목, Topics, Panel, DataBand
3. SectionHead `사전답변`, Tabs, Notices, Roster 또는 ByQuestion
4. Fab : 사전답변이 화면 밖일 때만
5. Setter
6. SectionHead `타임라인`, Block 다섯 개. 블록마다 Todo 와 Cue
7. Footer

## 규칙

- 전부 `<div class="wrap">` 안에 넣는다. 폭 `wrap-max`(64rem), 좌우 `pad-page`.
- `body` 에 `class="ccc"`. 진행자 모드는 `class="ccc admin"`.
- 원본 스크립트는 없다. 탭, 시각 계산, 체크 기억, 답변 불러오기는 움직이지 않는다. 실제 시각은 시작 20:00 기준으로 적어 두었다.
- 참여자 두 명의 이름과 답변은 예시다. 나머지 문구와 숫자는 CCC-03 실제 값이다.
