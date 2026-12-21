# Hackathon HQ

사내 해커톤 운영 페이지의 디자인 시스템. 미색 바탕 위에 굵은 테두리와 오프셋 그림자를 단 스티커 카드, 포인트 여섯 색, 알약 버튼으로 행사 포스터처럼 꾸민다. 행사 이름과 카운트다운 티켓, 네 단계 알약, 내 팀 띠, 프로젝트 벽, 일정 패널, 수상 카드가 한 페이지에 있다.

## 원본 정보

- 원본 : claude.ai 아티팩트 `Hackathon HQ (Copy)`
- 기준 버전 : `1797832478-a3a6` (2026-12-21 확인)
- 글꼴 : Bricolage Grotesque, DM Sans, Space Mono (Google Fonts)
- 사용 환경 : Claude 앱 안의 아티팩트. 페이지 저장소에 설정, 프로젝트, 팀원, 표를 저장하고 여러 사람이 함께 쓴다. 저장소가 없는 곳에서는 예시를 보여 준다.
- 이 아티팩트는 다른 아티팩트의 사본(Copy)이다. 원본을 누가 만들었는지는 확인하지 못했다.

이 문서는 2026-12-21 기준 원본을 바탕으로 작성했다. 원본 디자인이 바뀌면 다시 추출하고 문서를 갱신한다.

## 견본 내용

- 미리보기 문구와 예시 프로젝트 여섯 개, 예시 일정, 예시 상은 원본 스크립트에 들어 있는 예시 값이다(`EXAMPLE_CFG`, `EXAMPLES`). 실제 사용자 기록은 없다.
- 컴포넌트 미리보기의 카드 그림은 원본의 씨앗 기반 무작위 구성 대신 고정 구성으로 그렸다. Page 미리보기는 원본 스크립트로 그린다.
- 원본 문구는 영어 그대로 두었다.

## 원칙

- **스티커** : 모든 면에 굵은 `edge` 테두리(2px, 2.5px, 3px)와 흐림 없는 오프셋 그림자. 올리면 왼쪽 위로 움직이고 그림자가 길어진다.
- **포인트 여섯** : `yellow`, `pink`, `blue`, `green`, `orange`, `violet`. 순서대로 돌려 쓰고, 그 위 글자는 언제나 `on-color`(#1B1530).
- **단계가 색** : 행사 단계 넷에 색과 도형이 하나씩 붙는다. 지금 단계의 색이 단계 알약과 내 팀 띠를 칠한다.
- **알약** : 버튼, 태그, 배지, 세그먼트, 단계는 99px 알약. 카드는 18px, 다이얼로그 20px.
- **세 서체** : Bricolage Grotesque 800 은 제목, DM Sans 는 본문과 버튼, Space Mono 는 숫자와 대문자 라벨.
- **튀는 움직임** : 등장은 넘쳤다 돌아오는 곡선(`ease-pop` 등). 색종이로 행동을 축하한다. 움직임 줄이기 설정이면 전부 멈춘다.

## 원본 검증 및 확인 사항

원본 코드에서 확인한 불일치와 한계다. 원본 값을 고치지 않고 기록한다.

1. **`blue` 위 글자 대비.** `blue`(#3D6BFF) 위 `on-color` 는 3.97:1 로 작은 글자 기준(4.5:1)에 못 미친다. Build 단계 알약(14px 700), Build 단계의 내 팀 띠(17px 700 과 13px), 셋째 수상 카드, 첫째 날 칩(11px)에 나온다. 흰 글자로 바꾸면 4.43:1 로 역시 조금 모자란다. 고치지 않고 원본 그대로 두었다.
2. **`faint` 글자 대비.** `faint`(#8F89A3)는 surface 위 3.35:1, paper 위 3.2:1 이다. 일정 장소, Needs 라벨, 빈 자리 `+`, 불러오는 중 문구, 지우기 버튼 글자에 쓴다. 없어도 뜻이 통하는 보조 정보에만 쓴다.
3. **다크 테마의 테두리.** 다크 테마의 `edge`(#0A0818)는 paper 와 1.09:1, surface 와 1.23:1 이다. 테두리와 오프셋 그림자가 거의 보이지 않아 스티커 모양이 사라진다. 테마를 바꾸는 단추는 없고, 시스템 설정이나 `data-theme` 속성으로만 바뀐다.
4. **한글 글리프.** 세 서체 모두 한글이 없다. 한국어를 쓰면 묶음 뒤쪽 `system-ui` 로 넘어가고, 묶음에 한글 서체 이름이 없어 기기마다 다른 서체가 나온다. 한국어 화면에 쓸 때는 묶음에 `"Apple SD Gothic Neo"` 같은 한글 서체를 더한다.
5. **부르고 쓰지 않는 굵기.** Bricolage Grotesque 600 을 부르지만 쓰는 규칙이 없다. 링크는 원본 그대로 두었다.
6. **CSS 안의 문구.** `a.preview::after` 의 `Demo ↗` 와 `.drop.busy::after` 의 `Uploading…` 은 CSS 의 content 값이다. 문구를 바꾸려면 CSS 를 고쳐야 한다.
7. **직접 쓴 색.** 업로드 중 글자 `#fff`, 수상 카드 별 `rgba(255,255,255,.6)` 은 토큰이 아니라 값이다. 수상 카드 색 배열(AC)은 프로젝트 색 배열(COLORS)과 같은 값을 따로 적는다.
8. **문구와 NOE 문구 규칙의 차이.** 원본 문구는 영어다. 날짜 범위에 줄표(`–`)를, 불러오는 중에 말줄임(`Loading…`)을 쓴다. NOE 규칙은 둘 다 쓰지 않는다. 이 시스템은 원본 문구를 바꾸지 않았다.

## 색상

| 토큰 | 라이트 | 다크 | 용도 |
| --- | --- | --- | --- |
| `paper` | #FBFAF6 | #15122B | 페이지 바탕, 포스터 바탕, 입력 칸 바탕, 드롭존 바탕. ink 위 글자색(btn.ink, 개수 배지). |
| `surface` | #FFFFFF | #211D3D | 카드, 일정 패널, 다이얼로그, 버튼, 알약 버튼 바탕. 포스터의 단계 알약 기본 바탕. |
| `ink` | #1B1530 | #F5F2FF | 본문 글자. paper 위 16.8:1, surface 위 17.55:1. 면으로는 btn.ink, 개수 배지, 켜진 세그먼트, 토스트, 내 팀 배지. |
| `muted` | #5E5873 | #B7B1CC | 보조 글자. 피치, 힌트, 일정 시각, 끝난 단계. surface 위 6.73:1, paper 위 6.45:1, soft 위 5.8:1. |
| `faint` | #8F89A3 | #8680A0 | 더 약한 글자와 점선. 일정 장소, Needs 라벨, 빈 자리 아바타, 점선 테두리. surface 위 3.35:1, paper 위 3.2:1 로 작은 글자 기준(4.5:1)에 못 미친다. |
| `edge` | #1B1530 | #0A0818 | 모든 굵은 테두리와 오프셋 그림자. 라이트에서는 ink 와 같은 값. 도형 외곽선도 이 색이다. |
| `soft` | #EFEDF5 | #2B2650 | 끝난 단계, 꽉 찬 배지, Needs 칩, 다이얼로그 아래 띠, ghost 버튼 올림, 드롭존 올림. |
| `yellow` | #FFC93C | 같음 | 가장 자주 쓰는 포인트. 티켓, 회차 태그, Join 버튼, 상 배지, 지금 일정 칸, 새 프로젝트 원. on-color 와 11.43:1. |
| `pink` | #FF6FA8 | 같음 | h1 밑줄, Demo & vote 단계, 투표한 버튼, NOW 태그, 일정의 둘째 날 칩. on-color 와 6.76:1. |
| `blue` | #3D6BFF | 같음 | Build 단계, 포커스 선, 첫째 날 칩. on-color 와 3.97:1 로 작은 글자 기준에 못 미친다(원본 검증 1). |
| `green` | #22B07D | 같음 | Winners 단계, Ready 배지, Submit 버튼. on-color 와 6.33:1. |
| `orange` | #FF7B3A | 같음 | 장식 도형과 프로젝트 색 순번 다섯째. on-color 와 6.81:1. |
| `violet` | #8E6CF0 | 같음 | 장식 별과 프로젝트 색 순번 여섯째. on-color 와 4.64:1. |
| `on-color` | #1B1530 | 같음 | 포인트 색 면 위의 글자. 두 테마에서 같은 값이다. |
| `danger` | #D62F45 | 같음 | 삭제 버튼 글자, 오류 문구, 지우기 버튼 올림. surface 위 4.83:1. |
| `scrim` | rgba(27, 21, 48, .5) | rgba(5, 4, 14, .7) | 다이얼로그 뒤 막, 업로드 중 드롭존 덮개. |

대비는 원본 값으로 계산했다. 기준은 4.5:1, 큰 글자(24px 이상이거나 굵은 18.66px 이상)는 3:1.

| 글자 / 바탕 | 대비 |
| --- | --- |
| `ink` / `paper` | 16.8:1 |
| `ink` / `surface` | 17.55:1 |
| `muted` / `surface` | 6.73:1 |
| `muted` / `paper` | 6.45:1 |
| `muted` / `soft` | 5.8:1 |
| `faint` / `surface` | 3.35:1, 작은 글자 기준 미달 |
| `faint` / `paper` | 3.2:1, 작은 글자 기준 미달 |
| `danger` / `surface` | 4.83:1 |
| `on-color` / `yellow` | 11.43:1 |
| `on-color` / `orange` | 6.81:1 |
| `on-color` / `pink` | 6.76:1 |
| `on-color` / `green` | 6.33:1 |
| `on-color` / `violet` | 4.64:1 |
| `on-color` / `blue` | 3.97:1, 작은 글자 기준 미달 |
| 다크 `ink` / `surface` | 14.55:1 |
| 다크 `faint` / `surface` | 4.29:1 |
| 다크 `edge` / `paper` | 1.09:1, 테두리가 보이지 않음 |

## 타이포그래피

- **Bricolage Grotesque** (`font-display`) : 800. 행사 이름, 섹션 제목, 카드 제목, 수상 프로젝트, 다이얼로그 제목.
- **DM Sans** (`font-body`) : 400, 500, 700. 본문, 버튼, 라벨.
- **Space Mono** (`font-mono`) : 400, 700. 카운트다운, 시각, 번호, 개수, 태그와 배지. 숫자는 표 숫자(`tabular-nums`).

크기는 1440x900 에서 화면에 적용되는 값이다.

| 스타일 | 서체 | 크기 / 줄높이 / 굵기 | 쓰는 곳 |
| --- | --- | --- | --- |
| `event-name` | display | 112px / 0.88 / 800 | 포스터의 행사 이름 h1. clamp(48px,8.4vw,112px), 최대 폭 11ch, 마지막 낱말에 pink 밑줄(.u). 390 폭에서 48px. |
| `section` | display | 28px / 1 / 800 | 섹션 제목 h2. 일정 패널 안에서는 22px. |
| `dialog-title` | display | 26px / 1.5 / 800 | 다이얼로그 제목 .dlg-body h3. 원본은 줄높이를 정하지 않아 body 의 1.5 를 물려받는다. |
| `award` | display | 24px / 1.05 / 800 | 수상 카드의 프로젝트 이름 .award .proj. |
| `card-title` | display | 22px / 1.05 / 800 | 프로젝트 카드 제목 .card h3. |
| `countdown` | mono | 40px / 1.05 / 700 | 티켓 카운트다운 .ticket-time. clamp(30px,3.6vw,40px), 표 숫자. 단위(.unit)는 0.5em 에 투명도 0.7. |
| `count` | mono | 13px / 1.5 / 700 | 섹션 제목 옆 개수 배지 h2 .count, 투표 수 .tally. |
| `slot-time` | mono | 12px / 1.5 / 400 | 일정 시각 .slot .t, 팀 인원 .team-size, 카드 번호 .num(700). |
| `tag` | mono | 11px / 1.5 / 700 | 태그 .tag, 배지 .badge, 날짜 칩 .day-name, 수상 분류 .award .cat, 단계 번호 .phase-n(400). 태그와 날짜 칩과 수상 분류는 대문자. |
| `now` | mono | 10px / 1.5 / 700 | 일정의 NOW 태그 .now-tag. pink 면. |
| `you-value` | body | 17px / 1.3 / 700 | 내 팀 띠의 큰 줄 .you-text .v. |
| `button-big` | body | 16px / 1.5 / 700 | 큰 버튼 .btn.big. Submit 다이얼로그의 제출 버튼. |
| `body` | body | 15px / 1.5 / 400 | 본문. 입력 칸, 수상 카드의 TBD(500). |
| `button` | body | 14px / 1.5 / 700 | 버튼 .btn, 단계 이름 .phase-name, 토스트. |
| `pitch` | body | 14px / 1.5 / 400 | 카드 설명 .pitch(muted), 요약 .summary(ink), 빈 상태 .empty-note. |
| `meta` | body | 13px / 1.5 / 500 | 작은 버튼 .btn.small(700), 세그먼트(500, 켜지면 700), 힌트, 오류 문구, 필드 라벨(700), 내 팀 띠의 설명 .s(400). |
| `small` | body | 12px / 1.5 / 700 | Needs 칩 .need, 일정 장소 .where(400), Needs 라벨(400). |

## 모양

| 토큰 | 값 | 적용 대상 |
| --- | --- | --- |
| `r-pill` | 99px | 버튼, 태그, 배지, 세그먼트, 단계 알약, 날짜 칩, 토스트, 지우기 버튼. |
| `r-dialog` | 20px | 다이얼로그. |
| `r-card` | 18px | 프로젝트 카드, 새 프로젝트 칸, 일정 패널, 수상 카드, 내 팀 띠, 불러오는 중 상자. |
| `r-card-inner` | 15px | 카드 미리보기 그림의 위쪽 두 모서리. 카드 반경에서 테두리 굵기를 뺀 값. |
| `r-ticket` | 14px | 티켓, 드롭존. |
| `r-field` | 12px | 입력 칸. |
| `r-slot` | 10px | 일정 한 줄. 지금 칸이 노랑으로 칠해질 때 보인다. |
| `line-1` | 2px | 버튼, 태그, 배지, 입력 칸, 세그먼트, 아바타 테두리. 다이얼로그 아래 띠의 윗줄. |
| `line-2` | 2.5px | 카드, 일정 패널, 수상 카드, 드롭존과 새 프로젝트 칸의 점선, 도형 외곽선. |
| `line-3` | 3px | 포스터 아랫줄, 티켓, 내 팀 띠, 다이얼로그, 포커스 선. |
| `lift-1` | 2px 2px 0 edge | 버튼 올림. |
| `lift-2` | 3px 3px 0 edge | 큰 버튼, 지금 단계 알약, 내 팀 띠 안 버튼, 올린 단계 알약. |
| `lift-3` | 4px 4px 0 edge | 프로젝트 카드, 일정 패널, 수상 카드. |
| `lift-4` | 5px 5px 0 edge | 티켓, 내 팀 띠, 큰 버튼 올림. |
| `lift-5` | 6px 6px 0 edge | 카드 올림, 다이얼로그. |

## 인터랙션과 모션

- `ease-pop` : `cubic-bezier(.3,1.5,.5,1)`. 포스터 도형 등장 0.7s, 토스트 0.25s, 새 프로젝트 + 회전 0.3s.
- `ease-drop` : `cubic-bezier(.3,1.4,.5,1)`. 카드 떨어지기 0.5s, 다이얼로그 열기 0.25s.
- `ease-stamp` : `cubic-bezier(.3,1.6,.5,1)`. 수상 카드 도장 0.55s.
- `ease-spring` : `cubic-bezier(.3,1.7,.5,1)`. 아바타 튀어나오기 0.45s, 별 채우기 0.45s.
- `ease-confetti` : `cubic-bezier(.2,.7,.4,1)`. 색종이 1.1~1.6s.
- 올림 : 버튼 1px, 카드와 단계 알약 2px 왼쪽 위로. 누르면 버튼이 오른쪽 아래로 1px, 그림자 없음.
- 지금 단계 도형은 2.4초마다 흔들리고(`wob`), NOW 태그는 1.8초마다 기운다(`nudge`).
- 포커스는 3px `blue` 선.
- `prefers-reduced-motion` 이면 모든 animation 과 transition 을 끄고 색종이를 만들지 않는다.

## 콘텐츠 작성 규칙 (원본 문구에서 확인한 것)

- 원본 문구는 영어다. 짧은 명사와 동사 하나 : `Join`, `Leave`, `Switch`, `Vote`, `Voted`, `Submit demo`, `Edit demo`.
- 상태는 숫자부터 : `3 open`, `2 votes left`, `3/5 spots filled`, `★ 17 votes`.
- 프로젝트 번호는 두 자리에 `#` : `#01`. 날짜는 `Mon, Dec 21`, 시각은 `9:00am` 처럼 소문자.
- 토스트는 한 줄 과거형 : `Joined Lunch roulette`, `Saved`, `Submitted!`, `Deleted Flaky test hunter`.
- 오류와 안내는 한 문장 명령형 : `Add a name.`, `Link must start with https://`, `Ask the owner for Contributor access.`
- 대문자 라벨은 mono 로만 : 태그, 날짜 칩, 수상 분류, 내 팀 띠의 첫 줄.

## 반응형 레이아웃

| 폭 | 바뀌는 것 |
| --- | --- |
| 900px 이하 | 본문과 일정 열이 한 열로 쌓이고 일정 패널이 고정을 푼다. 단계 알약 두 칸. |
| 560px 이하 | 좌우 여백 16px. 포스터 도형이 작아지고 오른쪽으로 밀린다. 티켓 폭 100%. 프로젝트 한 열. 일정 줄과 두 칸 줄이 접힌다. 입력 글자 16px. 단계 번호 숨김. |

## 사용 방법

1. 폰트 링크, `tokens.css`, `components/bundle.css` 를 불러온다.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Space+Mono:wght@400;700&display=swap">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
```

2. 컴포넌트 마크업은 각 `README.md` 에 있다. 클래스 이름이 원본과 같아 원본 마크업을 옮겨 붙이면 그대로 돈다.
3. 전체 화면은 `components/Page/preview.html` 의 마크업 끝에서 `hackathon.js` 를 부른다.
4. `bundle.css` 는 `body`, `h1`, `h2`, `dialog`, `*` 에 감싸지 않은 규칙을 건다. 다른 페이지에 일부만 쓸 때는 이 점을 확인한다.
5. 다크 테마는 시스템 설정을 따른다. 강제하려면 `<html data-theme="dark">` 또는 `"light"`.

`tokens.css` 는 `tokens.json` 에서 만든다. 아카이브 루트에서 `node tokens2css.js hackathon-hq`. 다크 값과 움직임 토큰은 tokens.css 에 들어가지 않고 bundle.css 에 원본처럼 있다.

## 컴포넌트

미리보기는 `components/<이름>/preview.html`, 규칙과 마크업은 같은 폴더의 `README.md` 에 있다. `index.html` 에서 전부 볼 수 있다.

- **화면** : `Page`
- **포스터** : `Poster`, `Ticket`, `Phases`
- **본문** : `YouBar`, `SectionHead`, `ProjectCard`, `CardStates`, `AddCard`, `Avatars`, `Awards`
- **옆 열** : `Schedule`
- **공통** : `Buttons`, `Tags`, `Fields`, `Dialog`, `DropZone`, `Toast`, `Shapes`, `States`

## 포함하지 않은 것

- 저장소 연결 : 설정, 프로젝트, 팀원, 표를 읽고 쓰는 부분은 `hackathon.js` 에 원본 그대로 있지만 GitHub Pages 에서는 돌지 않는다.
- 원본의 썸네일(`thumb.png`) : 아카이브 목록 썸네일은 Page 미리보기를 새로 찍었다.
- 파비콘, 공유 이미지, 로고 : 원본에 없다.
