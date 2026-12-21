# DropZone

스크린샷을 끌어 놓거나 붙여 넣는 칸.

```html
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px">
  <div><div class="drop" tabindex="0" role="button" aria-label="Add a screenshot"><div class="msg"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="8" width="32" height="24" rx="4" fill="var(--yellow)" stroke="var(--edge)" stroke-width="2.5"/><circle cx="14" cy="17" r="3.5" fill="var(--pink)" stroke="var(--edge)" stroke-width="2"/><path d="M6 30l10-9 7 6 5-4 8 7" fill="none" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><b>Add a screenshot</b></div><button type="button" class="btn small swap" hidden>Replace</button></div><p class="hint">기본</p></div>
  <div><div class="drop over" tabindex="0" role="button" aria-label="Add a screenshot"><div class="msg"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="8" width="32" height="24" rx="4" fill="var(--yellow)" stroke="var(--edge)" stroke-width="2.5"/><circle cx="14" cy="17" r="3.5" fill="var(--pink)" stroke="var(--edge)" stroke-width="2"/><path d="M6 30l10-9 7 6 5-4 8 7" fill="none" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><b>Add a screenshot</b></div><button type="button" class="btn small swap" hidden>Replace</button></div><p class="hint">.over : 끌어 올렸을 때, 올렸을 때</p></div>
  <div><div class="drop has busy" tabindex="0" role="button" aria-label="Add a screenshot"><div class="msg"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="4" y="8" width="32" height="24" rx="4" fill="var(--yellow)" stroke="var(--edge)" stroke-width="2.5"/><circle cx="14" cy="17" r="3.5" fill="var(--pink)" stroke="var(--edge)" stroke-width="2"/><path d="M6 30l10-9 7 6 5-4 8 7" fill="none" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg><b>Add a screenshot</b></div><button type="button" class="btn small swap" hidden>Replace</button></div><p class="hint">.has.busy : 올리는 중</p></div>
</div>
```

## 규칙

- 16:9, 2.5px `faint` 점선, 반경 `r-ticket`. 누르기, 끌어 놓기, 붙여 넣기를 받는다.
- PNG, JPEG, WebP, GIF. 폭 1600px 넘으면 줄이고 WebP 0.86 으로 다시 만든다(GIF 제외).
- 그림이 있으면 꽉 채우고 오른쪽 아래 `Replace`. 올리는 중에는 `scrim` 위 흰 `Uploading…`.
- 업로드를 쓸 수 없는 곳에서는 숨기고 링크만 받는다.

미리보기 값 : 원본 문구.
