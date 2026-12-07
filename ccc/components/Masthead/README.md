# Masthead

페이지 머리. 눈썹 라벨, 로고 줄, 제목, 주제 칩, 빨간 패널, 숫자 띠가 한 묶음이다.

```html
<header class="mast">
  <span class="lbl">[CCC-03] / 화상밋업</span>
  <div class="row mastgrid">
    <div class="headline">
      <p class="mark">👾 CCC : Claude Code Coffee</p>
      <h1>화상밋업 :<br><em>클로드.. 어떻게 쓰세요?</em></h1>
      <div class="topics">
        <span class="lbl tl">오늘 나누는 것</span>
        <ul>
          <li>하는 일</li>
          <li>클로드 활용</li>
          <li>막히는 것</li>
          <li>자동화하고 싶은 일</li>
        </ul>
      </div>
    </div>
    <div class="panel">
      <dl>
        <div><dt>정원</dt><dd>20명</dd></div>
        <div><dt>길이</dt><dd>120분</dd></div>
        <div class="wide"><dt>장소</dt><dd>디스코드 라운지</dd></div>
      </dl>
    </div>
  </div>
  <div class="row databand">
    <div><span class="k">05</span><span class="v">세션</span></div>
    <div><span class="k"><em>120</em></span><span class="v">분</span></div>
    <div><span class="k">20</span><span class="v">분 자기소개</span></div>
    <div><span class="k">65</span><span class="v">분 이야기</span></div>
  </div>
</header>
```

## 규칙

- 12칸 그리드(`.row.mastgrid`)에서 제목 묶음(`.headline`)이 8칸, 패널(`.panel`)이 4칸. 폰에서는 한 칸으로 쌓인다.
- 제목은 두 줄. 첫 줄은 무엇인지(`화상밋업 :`), 둘째 줄은 `em` 으로 감싼 빨간 물음.
- 로고 줄 `.mark` 는 `font-mark`(M PLUS U) 를 쓰는 유일한 자리다.
- 머리 부분은 CCC-02 와 같은 짜임이다(커밋 b1e9dd8). 회차가 바뀌어도 순서를 바꾸지 않는다.
- 숫자 띠는 맨 아래에 붙고, 그 윗줄(`rule-6`)이 페이지에서 가장 굵은 선이다.
