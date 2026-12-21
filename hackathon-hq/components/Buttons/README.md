# Buttons

알약 버튼과 색, 크기, 상태.

```html
<div style="display:grid;gap:18px">
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <button class="btn">Default</button><button class="btn ink">Create</button><button class="btn y">Join</button><button class="btn p">Pink</button><button class="btn g">Submit</button><button class="btn ghost">Cancel</button><button class="btn ghost danger">Delete</button><button class="btn" disabled>Full</button>
  </div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <button class="btn small">Add</button><button class="btn small y">Join</button><button class="btn small g">Submit demo</button><button class="btn ghost small">Edit</button><button class="btn small vote-btn" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="var(--yellow)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg>Vote</button><button class="btn small vote-btn" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="var(--surface)" stroke="var(--edge)" stroke-width="2.5" stroke-linejoin="round"/></svg>Voted</button>
  </div>
  <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center">
    <button class="btn g big">Submit</button><button class="btn ink big">New project</button>
  </div>
</div>
```

## 규칙

- 기본 : 2px `edge` 테두리, `surface` 면, 14px 700. 올리면 왼쪽 위로 1px 에 `lift-1`, 누르면 오른쪽 아래로 1px 에 그림자 없음.
- 색 : `ink`(주요 행동), `y`(Join), `p`, `g`(제출). `ghost` 는 테두리 없이 `muted` 글자, 올리면 `soft` 면. `danger` 는 글자만 빨강.
- 크기 : `small` 13px, `big` 16px 에 `lift-2`(올리면 `lift-4`).
- 끈 버튼은 투명도 0.45, 움직이지 않는다.
- 투표 버튼(`vote-btn`)은 `aria-pressed` 로 켜고 끈다.

미리보기 값 : 원본 문구.
