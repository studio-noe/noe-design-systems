# Page

포스터, 내 팀 띠, 프로젝트 벽, 일정 패널이 한 장에 만나는 전체 화면.

마크업은 `preview.html` 에 있다. 원본 `index.html` 의 body 그대로이고, 끝에서 `hackathon.js` 를 부른다.

## 규칙

- 원본 마크업과 원본 스크립트(`hackathon.js`)를 그대로 쓴다. 이 미리보기는 저장소에 붙지 않아 예시 설정과 예시 프로젝트 여섯 개를 그린다.
- 본문은 `main.wrap` 두 열 그리드다. 왼쪽 `minmax(0,1fr)`, 오른쪽 `aside-width`(290px), 사이 `gap-main`(32px). 900px 이하에서 한 열로 쌓이고 일정 패널이 고정을 푼다.
- 단계(`phase`)가 화면을 바꾼다. signup 과 build 에서는 Join 과 새 프로젝트 칸, vote 에서는 별 투표, winners 에서는 수상 카드와 투표 수가 나온다.
- 페이지를 고칠 수 있는 사람(`admin`)만 단계 알약을 눌러 단계를 바꾸고 Settings 를 연다.

미리보기 값 : 원본 예시 값(EXAMPLE_CFG, EXAMPLES). 일정 시각은 오늘 날짜에 맞춰 계산된다.
