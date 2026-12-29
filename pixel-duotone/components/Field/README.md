# Field

라벨과 한 줄 입력 칸이다. 배경은 칠하지 않고 `--fg-muted` 1px 테두리를 쓴다.

## 쓰는 법

```html
<label class="pd-field">이메일
  <input id="email" type="email" aria-invalid="true" aria-describedby="email-error">
  <span id="email-error" data-error>이메일 주소에 @가 없습니다.</span>
</label>
```

- `<label class="pd-field">` 안에 라벨 글자, `input` 또는 `textarea`, 오류 문장 순서로 넣는다.
- hover에서 테두리가 `--fg`로 바뀌고, focus에서 `--fg` 2px 외곽선이 생긴다.
- 오류는 색으로 구분하지 않는다. 색이 두 가지뿐이라 오류 색이 없다. `data-error` 문장 앞에 8px 정사각형 표시가 붙고, 입력 칸에는 `aria-invalid="true"`를 준다.
- 오류 문장에는 잘못된 내용과 고칠 방법을 적는다.
- 입력 칸마다 `id`를 준다.
