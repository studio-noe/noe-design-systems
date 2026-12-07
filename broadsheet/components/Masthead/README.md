# Masthead

지면 맨 위. 대문자 한 줄, 아래 2px 검은 선, 큰 제목, 한 줄 소개.

```html
<header class="mast">
  <div class="eyebrow"><span class="l">v1.0</span><span class="c">대회 이름</span><span class="r">제작</span></div>
  <h1>JTR <em>40J</em></h1>
  <p class="sub">한 줄 소개.</p>
</header>
```

- JTR은 세 칸(왼쪽 버전, 가운데 대회, 오른쪽 제작자)이다. 860px 아래에서 두 줄로 다시 놓이고, 430px 아래에서는 `Created by`가 빠진다.
- G-LAB은 두 칸이다. 왼쪽 앞의 `<b>`만 검게 800, 오른쪽은 대문자를 풀고 dim. 430px 아래에서 오른쪽이 사라진다.
- 제목 `h1`은 clamp(48px,10vw,120px), 행간 .86. JTR은 Pretendard 800 자간 -.045em, G-LAB은 LINE Seed JP 700 자간 -.03em이다.
- `h1 em`이 노란 형광펜이다(좌우 .06em). 형광펜은 제목에서 한 단어만 칠한다.
- 제작자 링크 `.by`는 2px 노란 밑줄, hover에 통째로 노랑. G-LAB의 `.chat`은 밑줄 없이 hover만 노랑이다.
