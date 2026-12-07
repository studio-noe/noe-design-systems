# WritePage

글쓰기 페이지(원본 `index.html`) 전체. 폰에서 QR을 찍고 들어오는 화면이라 한 화면(100dvh)에 다 들어간다.

- `body.gsrc-gb.gb-write` : 세로 flex. 물결 카드(`.hero`)가 남는 높이를 다 차지하고 나머지는 제 높이만.
- `.bar` : 로고 28px, 날짜(ink2 12px), 게시판 링크(밑줄 1px). 아래 1px ink 선이 양옆 끝까지 간다.
- `.hero` : 물결 카드. 색은 `GUEST.composer(hero).paint(color)`, 글씨는 `.setFont(font)`. 글자 수 0 / 200.
- `.f` 닉네임 : 세리프 300 19px, 밑줄만. 누르면 밑줄이 ink로.
- 색과 글씨 고르기는 Pickers, 단추와 오류는 Buttons, States를 본다.
- 고른 글씨와 닉네임은 localStorage(`gb_font`, `gb_nick`)에 남는다. 원본과 같다.
- 보내기는 옮기지 않았다. 미리보기는 글을 sessionStorage에 넣고 Wall로 넘어간다.
