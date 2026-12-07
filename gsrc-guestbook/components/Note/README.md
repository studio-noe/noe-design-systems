# Note

쪽지. 게시판, 스포트라이트, 관리자 목록이 같은 쪽지를 쓴다.

```html
<div class="note c-yellow f-serif" style="--r:-1.2deg">
  <div class="msg">한마디</div><div class="by">- 닉네임</div>
</div>
```

- 색 `c-yellow | c-black | c-white | c-gray`. 검정 쪽지만 글자가 노랑이다.
- 글씨 `f-serif | f-orbit | f-black | f-cucumber | f-dos | f-gunham`. 각각 `--face`, `--fsc`(크기 배율), `--flh`(줄 간격)를 준다.
- `.msg`는 1.05em x fsc, 400, 자간 -.03em, 줄바꿈 유지(pre-wrap), 한국어 단어 단위로 끊는다(keep-all).
- `.by`는 .78em 500, 85%.
- `GUEST.cloudNote(el)`를 부르면 물결 쪽지(`.cloudy`)가 된다. 안쪽 28 / 26 / 24px.
- 기울기 `--r`는 글 id로 정한다(`GUEST.rot(id)`, -3 ~ 2.9deg). 같은 글은 늘 같은 각도다.
