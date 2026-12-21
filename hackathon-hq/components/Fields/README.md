# Fields

입력 칸, 두 칸 줄, 일정 줄, 상 줄, 오류 문구.

```html
<div class="dlg-body" style="padding:0">
  <div class="field"><label for="sName">Name</label><input class="inp" id="sName" value="Hack Week"></div>
  <div class="row2">
    <div class="field"><label for="sTeam">Team size</label><input class="inp mono" id="sTeam" type="number" min="1" max="20" value="5"></div>
    <div class="field"><label for="sVotes">Votes each</label><input class="inp mono" id="sVotes" type="number" min="1" max="10" value="3"></div>
  </div>
  <div class="dlg-section">
    <span class="lbl">Schedule</span>
    <div class="rows">
      <div class="srow"><input class="inp mono" type="datetime-local" value="2026-12-21T09:00" aria-label="Date and time"><input class="inp" placeholder="What" value="Kickoff" aria-label="What"><input class="inp" placeholder="Where" value="Main hall" aria-label="Where"><button type="button" class="x" aria-label="Remove item">×</button></div>
      <div class="srow"><input class="inp mono" type="datetime-local" value="2026-12-21T10:00" aria-label="Date and time"><input class="inp" placeholder="What" value="Teams lock" aria-label="What"><input class="inp" placeholder="Where" value="" aria-label="Where"><button type="button" class="x" aria-label="Remove item">×</button></div>
    </div>
    <div><button type="button" class="btn small">Add</button></div>
  </div>
  <div class="dlg-section">
    <span class="lbl">Awards</span>
    <span class="hint">People's choice comes from votes.</span>
    <div class="rows">
      <div class="arow"><input class="inp" placeholder="Award name" value="Best overall" aria-label="Award name"><select class="inp" aria-label="Winner"><option>No winner yet</option><option selected>#01 Flaky test hunter</option></select><button type="button" class="x" aria-label="Remove award">×</button></div>
    </div>
  </div>
  <div class="err" role="alert">Every item needs a time.</div>
</div>
```

## 규칙

- 입력 칸은 2px `edge` 테두리, 반경 `r-field`, `paper` 면. 포커스는 3px `blue`.
- 라벨은 13px 700, 보조 설명은 `small` 로 오른쪽에 `faint`.
- 일정 줄은 날짜 196px, 무엇, 어디 110px, 지우기 30px. 560px 이하에서 두 줄로 접힌다.
- 지우기(`.x`)는 30px 원, 올리면 `soft` 면에 `danger` 글자.
- 오류(`.err`)는 13px 500 `danger`, 높이를 비워 둬 나타나도 칸이 밀리지 않는다.
- 560px 이하에서 입력 글자를 16px 로 키워 iOS 확대를 막는다.

미리보기 값 : 원본 설정 다이얼로그 문구.
