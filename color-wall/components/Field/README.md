# Field

라벨과 한 줄 입력 칸이다. 입력 칸은 아래쪽 2px 선만 있다.

## 쓰는 법

```html
<label class="cw-field">전화번호
  <input id="tel" type="tel" aria-invalid="true" aria-describedby="tel-error">
  <span id="tel-error" data-error>전화번호 뒷자리 4자리를 입력해 주세요.</span>
</label>
```

- `<label class="cw-field">` 안에 라벨 글자, `input` 또는 `textarea`, 오류 문장 순서로 넣는다.
- 오류는 색으로 구분하지 않는다. `data-error` 문장 앞에 삼각형 표시가 붙고, 입력 칸에는 `aria-invalid="true"`를 준다.
- 오류 문장에는 잘못된 내용과 고칠 방법을 적는다.
- placeholder는 `--muted` 색이다. `tomato` 벽에서는 입력한 글자와 색이 같으므로 placeholder를 쓰지 않는다.
- 입력 칸마다 `id`를 준다.
