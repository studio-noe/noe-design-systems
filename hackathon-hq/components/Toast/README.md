# Toast

아래 가운데에 잠깐 뜨는 알림.

```html
<div style="position:relative;height:90px;transform:translateZ(0)"><div class="toast show" role="status" style="position:absolute;bottom:20px">Joined Lunch roulette</div></div>
```

## 규칙

- `ink` 알약에 `paper` 글자 14px 700. 화면 아래 22px.
- 아래에서 24px 올라오며 나타나고(0.25s `ease-pop`) 3.2초 뒤 사라진다.
- `role="status"`, `aria-live="polite"`.

미리보기 값 : 원본 문구.
