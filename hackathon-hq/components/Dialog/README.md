# Dialog

만들기, 제출, 설정, 안내에 쓰는 다이얼로그.

```html
<dialog open aria-labelledby="projDlgT" style="position:static;margin:0">
  <form method="dialog" novalidate>
    <div class="dlg-scroll"><div class="dlg-body">
      <h3 id="projDlgT">New project</h3>
      <div class="field"><label for="pTitle">Name</label><input class="inp" id="pTitle" maxlength="60" autocomplete="off" placeholder="Flaky test hunter"></div>
      <div class="field"><label for="pPitch">Pitch</label><textarea class="inp" id="pPitch" maxlength="160" rows="2" placeholder="What it does"></textarea></div>
      <div class="field"><label for="pNeeds">Needs</label><input class="inp" id="pNeeds" maxlength="80" autocomplete="off" placeholder="design, backend"></div>
      <div class="err" role="alert">Add a name.</div>
    </div></div>
    <div class="dlg-foot">
      <button type="button" class="btn ghost danger">Delete</button>
      <div class="right">
        <button type="button" class="btn ghost">Cancel</button>
        <button type="submit" class="btn ink">Create</button>
      </div>
    </div>
  </form>
</dialog>
```

## 규칙

- 3px 테두리, 반경 `r-dialog`, 그림자 `lift-5`, 폭 `min(540px, 100vw - 32px)`. 뒤 막은 `scrim`.
- 열릴 때 0.25s 동안 아래에서 올라오며 커진다(`dlg`).
- 본문 22px 여백, 아래 띠는 2px 윗줄에 `soft` 면. 삭제는 왼쪽, 취소와 확인은 오른쪽.
- 삭제는 한 번 누르면 `Confirm delete` 로 바뀌고 두 번째에 지운다.
- 미리보기는 모달이 아닌 `open` 상태로 놓았다.

미리보기 값 : 원본 문구.
