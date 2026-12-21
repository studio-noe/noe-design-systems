# SectionHead

섹션 제목과 개수 배지, 필터 세그먼트.

```html
<div class="sec-head">
  <h2 id="projH">Projects <span class="count">6</span></h2>
  <div class="seg" role="group" aria-label="Filter projects">
    <button type="button" aria-pressed="true">All</button><button type="button" aria-pressed="false">Open</button><button type="button" aria-pressed="false">Ready</button>
  </div>
</div>
<div class="examples-note"><span class="tag dash">Example</span><span>Sample projects</span></div>
```

## 규칙

- h2 는 28px 800, 옆 개수는 `ink` 면 알약에 mono 13px.
- 세그먼트(`.seg`)는 2px 테두리 알약 안에 버튼 셋. 켜진 버튼은 `aria-pressed="true"` 로 `ink` 면에 `paper` 글자.
- 고른 필터는 브라우저 저장소(`hq-filter`)에 남는다.
- 예시를 보여 줄 때는 아래에 점선 `Example` 태그와 한 줄 안내.

미리보기 값 : 원본 문구.
