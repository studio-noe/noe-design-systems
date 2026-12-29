# Pixel Duotone

제목 글자를 픽셀로 바꾸고, 색은 두 가지만 쓰는 디자인 시스템이다. 스튜디오 소개, 예약, 랜딩처럼 화면 수가 적은 웹페이지에 쓴다.

## 원칙

1. **색은 두 가지다.** 화면의 모든 색은 `ink`와 `tone`, 그리고 둘을 정해진 비율로 섞은 네 값에서 나온다. 세 번째 색, 그라데이션, 그림자는 쓰지 않는다.
2. **영역은 반전으로 나눈다.** 면은 ink 배경에 tone 글자이거나 그 반대다. 카드는 놓인 면과 반대 면으로 칠한다. 같은 면 안에서는 1px 구분선으로 나눈다.
3. **제목 글자는 픽셀로 바꾼다.** 40px 이상 제목과 수치는 `<px-text>`로 그린다. 본문, 라벨, 버튼 글자는 바꾸지 않는다.
4. **모서리는 직각이다.** radius는 0이다. 버튼과 카드는 모서리에 정사각형 홈을 낸다.
5. **치수는 4px 단위다.** 여백, 홈, 픽셀 한 칸 크기를 spacing과 pixel 토큰에서 고른다.

## 색

| 토큰 | 만드는 법 | 쓰는 곳 |
| --- | --- | --- |
| `ink` | 테마가 정한 어두운 색 | ink 면 배경, tone 면 글자 |
| `tone` | 테마가 정한 밝은 색 | tone 면 배경, ink 면 글자 |
| `tone-muted` | tone 65% + ink 35% | ink 면의 보조 글자, 입력 칸 테두리 |
| `ink-muted` | ink 72% + tone 28% | tone 면의 보조 글자, 입력 칸 테두리 |
| `ink-line` | tone 20% + ink 80% | ink 면의 1px 구분선 |
| `tone-line` | ink 20% + tone 80% | tone 면의 1px 구분선 |

테마는 두 색의 짝이다. 테마를 바꾸면 여섯 값이 함께 바뀐다.

| 테마 | ink | tone | tone / ink 대비 | tone-muted / ink | ink-muted / tone |
| --- | --- | --- | --- | --- | --- |
| Rose | `#141414` | `#ffb3ad` | 10.79:1 | 5.16:1 | 5.53:1 |
| Cobalt | `#0d1233` | `#b4c0ff` | 10.36:1 | 5.01:1 | 5.39:1 |
| Butter | `#17150c` | `#f2d66b` | 12.71:1 | 5.93:1 | 6.05:1 |

- 글자는 `ink`, `tone`, 두 muted 색으로만 쓴다. 표의 조합은 모두 4.5:1 이상이다.
- `ink-line`과 `tone-line`은 대비가 낮다. 구분선에만 쓰고 글자와 컨트롤 테두리에는 쓰지 않는다.
- 상태를 뜻하는 색(오류, 성공)은 없다. 상태는 8px 정사각형 표시와 문장으로 알린다.
- 테마를 새로 만들 때는 ink와 tone의 대비가 10:1 이상인 짝을 고르고, 나머지 네 값은 위 비율로 계산한다.

컴포넌트는 토큰을 직접 읽지 않는다. `.pd-surface`가 넘기는 `--bg`, `--fg`, `--fg-muted`, `--line`을 읽는다.

## 글자

| 역할 | 글꼴 | 쓰는 곳 |
| --- | --- | --- |
| display | Playfair Display(영문), Gowun Batang(한글), 700 | 제목, 수치 |
| body | IBM Plex Sans KR, 400 / 500 | 본문, 버튼, 입력 칸 |
| mono | IBM Plex Mono, 500 | `#` 태그와 섹션 라벨 |

세 글꼴 모두 Google Fonts에서 불러온다. 글꼴 파일은 시스템에 들어 있지 않다. 페이지마다 아래 스타일시트를 연결한다.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@700&family=IBM+Plex+Mono:wght@500&family=IBM+Plex+Sans+KR:wght@400;500&family=Playfair+Display:ital,wght@0,700;1,700&display=swap">
```

- 제목 안에서 강조할 영문 낱말은 이탤릭으로 쓴다. Gowun Batang에는 이탤릭이 없어 한글에는 적용되지 않는다.
- 본문 한 줄은 65자 안팎으로 둔다.

## 픽셀 글자

`<px-text>`는 글꼴 파일을 바꾸지 않는다. 화면에 적용된 글꼴로 글자를 그린 뒤 정사각형 칸으로 낮춘다. 그래서 한글과 영문에 같은 방식으로 적용된다.

| 글자 크기 | grade | 한 칸 | 글자 높이의 칸 수 |
| --- | --- | --- | --- |
| 96px (`display-xl`) | `l` | 6px | 16 |
| 64px (`display-l`) | `m` | 4px | 16 |
| 40px (`display-m`) | `s` | 2px | 20 |
| 28px (`display-s`) 이하 | 쓰지 않음 | | |

- 한 칸은 글자 크기의 1/16 이하로 둔다. 1/12로 그렸을 때는 가는 획이 끊어져 낱말을 읽기 어려웠다.
- 칸은 1비트다. 반투명한 칸이 없어 색이 두 가지로 유지된다.
- 한 화면에서 픽셀 글자는 제목과 수치에만 쓴다. 문단 전체를 픽셀로 바꾸지 않는다.
- 면이 바뀌는 경계에는 `<px-edge>`를 둘 수 있다. 정사각형 칸의 밀도가 줄마다 높아지며 다음 면의 색으로 채워진다.

## 모양과 간격

- radius 토큰은 `radius-none` 하나다.
- 버튼의 모서리 홈은 4px(`space-1`), 카드의 홈은 8px(`space-2`)이다.
- 카드 안쪽 여백은 24px, 카드 사이는 32px, 섹션 위아래는 64px이다.
- 화면 좌우 여백은 16px 이상으로 둔다.
- 움직임은 정의하지 않았다. `<px-text>`와 `<px-edge>`는 정지 화면으로 그려진다.

## 아이콘

아이콘 세트는 없다. 버튼 글자 앞과 오류 문장 앞의 8px 정사각형 표시만 쓴다. 로고도 정하지 않았다. 이름은 display 글꼴의 `<px-text>`로 적는다.

## 문구

- 섹션 라벨과 내비게이션 항목은 `#about`처럼 `#` 뒤에 이름을 붙여 mono 글꼴로 쓴다.
- 버튼 라벨은 실행할 행동을 적는다.
- 수치 카드의 설명은 그 수치가 세는 대상을 적는다.
- 오류 문장에는 잘못된 내용과 고칠 방법을 적는다.

## 쓰는 법

1. Google Fonts 스타일시트, `tokens.css`, `components/bundle.css`, `components/bundle.js` 순서로 불러온다. React 같은 라이브러리는 필요 없다. `tokens.css`는 `node tokens2css.js pixel-duotone`으로 `tokens.json`에서 만든다.
2. `<html data-theme="rose">`로 테마를 고른다. `cobalt`, `butter`로 바꿀 수 있다.
3. 화면을 `.pd-surface` 면으로 나누고, 그 안에 컴포넌트를 놓는다.

```html
<section class="pd-surface" data-surface="tone" style="padding:64px 16px 0">
  <span class="pd-tag" data-plain>#about</span>
  <h1 class="pd-display" data-size="xl"><px-text grade="l">Pixel Duotone</px-text></h1>
  <button class="pd-button" type="button">프로젝트 문의</button>
  <px-edge style="color:var(--ink)"></px-edge>
</section>
```

## 컴포넌트

| 이름 | 종류 | 내용 |
| --- | --- | --- |
| PixelText | `<px-text>` 요소 | 글자를 정사각형 칸으로 바꿔 그린다 |
| PixelEdge | `<px-edge>` 요소 | 두 면의 경계에 칸을 흩어 그린다 |
| Surface | `.pd-surface` | 배경과 글자색 한 쌍을 정한다 |
| Button | `.pd-button` | 기본과 outline 두 가지 |
| Tag | `.pd-tag` | 내비게이션 항목과 섹션 라벨 |
| StatCard | `.pd-card.pd-stat` | 수치 하나와 설명 한 줄 |
| Field | `.pd-field` | 라벨과 입력 칸 |

## 출처와 범위

- 참고한 화면 : Behance의 lunö studio 웹사이트 프로젝트(https://www.behance.net/gallery/259249681/lunoe-studio-website-for-design-studio). 픽셀로 낮춘 제목 글자와 두 색으로 줄인 팔레트를 참고했다.
- Rose 테마의 두 값(`#141414`, `#ffb3ad`)은 그 프로젝트의 브랜드북 이미지에 적힌 색상 값이다. Cobalt와 Butter는 이 시스템에서 새로 정했다.
- 참고 화면은 픽셀화된 글꼴 파일(Redaction 35)을 쓴다. 이 시스템은 글꼴 파일 대신 캔버스로 글자를 낮춘다. 글꼴, 직각 모서리와 홈, 컴포넌트 구조는 이 시스템에서 정했다.
- 참고 화면의 로고, 일러스트, 문구는 가져오지 않았다.
- 들어 있지 않은 것 : 아이콘 세트, 모션, 달력이나 시간 선택 같은 예약 전용 컴포넌트, 모바일 내비게이션.
