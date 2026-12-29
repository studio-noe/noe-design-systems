# color wall

섹션마다 벽 색 하나를 정하고, 기본 도형과 굵은 소문자 제목으로 내용을 구분하는 디자인 시스템이다. 서비스 소개, 예약, 가격 안내처럼 섹션이 차례로 이어지는 랜딩 페이지에 쓴다.

## 원칙

1. **섹션 하나에 벽 하나.** 벽은 배경색, 글자색, 강조색을 한 묶음으로 정한다. 이어지는 섹션은 다른 벽을 쓴다.
2. **색은 여섯 가지다.** tomato, lilac, green, mint, paper, ink. 그라데이션과 흐린 그림자는 쓰지 않는다.
3. **도형은 네 가지다.** 삼각형, 정사각형, 원, 반원. 아이콘 대신 쓴다.
4. **영문 제목은 소문자로 쓴다.** display 글꼴 700으로 크게 쓰고, 낱말 하나를 강조색으로 바꿀 수 있다.
5. **모서리는 직각이다.** radius는 원과 반원 도형에만 쓴다.
6. **영역은 2px 선으로 나눈다.** 카드 테두리와 배경 음영으로 나누지 않는다.

## 색

| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `tomato` | `#d4351b` | 벽 배경, paper 벽과 ink 벽의 강조색 |
| `lilac` | `#cbbaf3` | 벽 배경, ink 벽의 강조색 |
| `green` | `#0c4c3a` | 벽 배경, lilac 벽과 mint 벽의 강조색 |
| `mint` | `#a5dfc0` | 벽 배경, green 벽의 강조색 |
| `paper` | `#f7f5fa` | 벽 배경, 어두운 벽의 글자색 |
| `ink` | `#151416` | 벽 배경, 밝은 벽의 글자색 |

벽마다 글자색과 강조색이 정해져 있다.

| 벽 | 글자 | 글자 대비 | 강조 | 강조 대비 |
| --- | --- | --- | --- | --- |
| tomato | paper | 4.49:1 | ink | 3.78:1 |
| lilac | ink | 10.37:1 | green | 5.62:1 |
| green | paper | 9.19:1 | mint | 6.59:1 |
| mint | ink | 12.17:1 | green | 6.59:1 |
| paper | ink | 16.96:1 | tomato | 4.49:1 |
| ink | paper | 16.96:1 | lilac | 10.37:1 |

- tomato 벽의 글자 대비 4.49:1은 본문 기준 4.5:1에 0.01 모자란다. tomato 벽에는 제목, 버튼, 짧은 문장만 두고 긴 문단은 다른 벽에 둔다.
- tomato 벽의 강조색 ink(3.78:1)와 paper 벽의 강조색 tomato(4.49:1)는 24px 이상 글자와 도형에만 쓴다.
- 보조 글자색 `--muted`는 글자색 75%와 배경색 25%를 섞은 값이다. tomato 벽에서는 섞으면 3.1:1로 떨어져서 글자색을 그대로 쓴다.
- 상태를 뜻하는 색(오류, 성공)은 없다. 상태는 삼각형 표시와 문장으로 알린다.

## 글자

| 역할 | 글꼴 | 쓰는 곳 |
| --- | --- | --- |
| display | League Spartan 700(영문), Gothic A1 800(한글) | 제목, 수치, 버튼, 탭 |
| body | Schibsted Grotesk 500 / 600(영문), Gothic A1 500 / 600(한글) | 본문, 설명, 라벨 |

세 글꼴 모두 Google Fonts에서 불러온다. 글꼴 파일은 시스템에 들어 있지 않다.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gothic+A1:wght@500;600;800&family=League+Spartan:wght@700&family=Schibsted+Grotesk:wght@500;600&display=swap">
```

| 스타일 | 크기 / 줄 높이 | 쓰는 곳 |
| --- | --- | --- |
| `display-xl` | 120px / 0.9 | 첫 화면 제목 |
| `display-l` | 72px / 0.95 | 섹션 제목 |
| `display-m` | 40px / 1 | 묶음 제목 |
| `display-s` | 24px / 1.1 | 카드 제목 |
| `control` | 19px / 1 | 버튼, 탭, 입력 칸 라벨 |
| `body` | 16px / 24px | 본문 |
| `body-s` | 14px / 20px | 설명 |
| `label` | 12px / 16px | 항목 이름, 카드 번호 |

- 제목, 버튼, 탭, 입력 칸 라벨의 영문은 CSS로 소문자가 된다. 한글에는 영향이 없다.
- `label`의 영문은 대문자가 된다.
- 본문 한 줄은 65자 안팎으로 둔다.

## 레이아웃

- 1440px 폭에서 12단, 좌우 여백 40px, 단 사이 24px이다.
- 화면 좌우 여백은 16px 이상으로 둔다.
- 벽 위아래 여백은 96px, 벽 안 묶음 사이는 64px이다.
- 카드 사이는 8px, 탭 사이는 4px이다.
- 움직임은 버튼 hover의 2px 이동 하나다. 전환 시간은 없다.

## 아이콘

아이콘 세트는 없다. 도형 네 가지를 쓴다. 탭, 아코디언, 오류 문장의 방향 표시는 10px 삼각형이다. 로고는 정하지 않았다. 이름은 display 글꼴 소문자로 적는다.

## 문구

- 영문 제목은 짧은 동사구로 쓴다. 예 : pick it / book it / keep it.
- 버튼 라벨에는 실행할 행동을 적는다.
- 수치 설명에는 그 수치가 세는 대상을 적는다.
- 오류 문장에는 잘못된 내용과 고칠 방법을 적는다.

## 쓰는 법

1. Google Fonts 스타일시트, `tokens.css`, `components/bundle.css` 순서로 불러온다. 스크립트는 없다. `tokens.css`는 `node tokens2css.js color-wall`로 `tokens.json`에서 만든다.
2. 페이지를 `.cw-wall` 섹션으로 나누고 `data-wall`로 벽을 고른다.
3. 벽 안에 제목과 컴포넌트를 놓는다.

```html
<section class="cw-wall" data-wall="tomato" style="padding:96px 40px">
  <h1 class="cw-heading" data-size="xl">pick a day, <em>book it</em></h1>
  <button class="cw-button" type="button">예약하기</button>
</section>
```

## 컴포넌트

| 이름 | 클래스 | 내용 |
| --- | --- | --- |
| Wall | `.cw-wall` | 배경색, 글자색, 강조색을 함께 정한다 |
| Shape | `.cw-shape` | 삼각형, 정사각형, 원, 반원 |
| Button | `.cw-button` | 채움과 outline 두 가지 |
| Tabs | `.cw-tabs`, `.cw-tab` | 같은 폭으로 나란히 놓이는 탭 |
| Tag | `.cw-tag` | 테두리로 감싼 짧은 라벨 |
| StepCard | `.cw-wall.cw-step` | 번호, 도형, 제목, 설명 |
| Stat | `.cw-stat` | 구분선 아래의 수치와 설명 |
| Accordion | `.cw-accordion` | 누르면 펼쳐지는 질문과 답 |
| Field | `.cw-field` | 라벨과 입력 칸 |

제목은 `.cw-heading`, 항목 이름은 `.cw-label`, 구분선은 `.cw-rule`, 보조 글자는 `.cw-muted` 클래스로 쓴다.

## 출처와 범위

- 참고한 화면 : Behance의 Homebound 랜딩 프로젝트(https://www.behance.net/gallery/260106691/Homebound-lending-dom-izdannyj-kak-kniga). 섹션마다 벽 색을 바꾸는 구조, 기본 도형, 굵은 소문자 제목을 참고했다.
- 여섯 색의 값은 그 프로젝트의 팔레트 이미지에 적힌 값이다. 그 이미지는 white, black, bottle green으로 부르고, 이 시스템은 paper, ink, green으로 부른다.
- League Spartan과 Schibsted Grotesk도 그 이미지에 적힌 글꼴이다. 한글용 Gothic A1은 이 시스템에서 골랐다.
- 12단과 좌우 여백 40px은 그 이미지의 그리드 설명에서 가져왔다. 단 사이 24px과 나머지 간격은 이 시스템에서 정했다.
- 대비 수치는 이 시스템에서 계산했다. 참고 이미지는 paper와 tomato의 대비를 4.5:1로 적었고 계산값은 4.49:1이다.
- 참고 화면의 3D 장면, 책 표지 그림, 사진, 로고, 문구는 가져오지 않았다.
- 들어 있지 않은 것 : 대각선 줄무늬 배경, 가격 슬라이더, 책 넘김 같은 모션, 달력이나 시간 선택 같은 예약 전용 컴포넌트, 모바일 내비게이션.
