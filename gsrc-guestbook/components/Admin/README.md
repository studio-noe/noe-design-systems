# Admin

관리자(원본 `admin.html`). 폭 720px 한 줄 목록.

- 머리 : 로고 26px, 세리프 34px "방명록 관리자", 관리자에 형광펜, 아래 1px ink 선.
- `.bar` : 전체 / 숨김 / 작성 상태와 마감, CSV, 새로고침 단추.
- `.row` : 색 점 14px, 글(그 글의 서체로 17px x fsc), 닉네임과 시각, 숨기기와 삭제. 숨긴 글은 45%.
- 비밀번호 확인과 서버 호출(admin_list, admin_set_hidden, admin_delete, admin_set_lock)은 옮기지 않았다. 미리보기는 화면에서만 바뀐다.
