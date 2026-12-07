# Todo

진행 중에 하나씩 지워 가는 할 일 목록.

```html
<ul class="todo">
  <li><label><input type="checkbox" checked><span class="t">라운지 입장</span></label></li>
  <li><label><input type="checkbox"><span class="t">CCC 소개, 오늘 순서</span></label></li>
  <li><label><input type="checkbox"><span class="t">이 페이지 화면공유</span></label></li>
</ul>
```

## 규칙

- 체크 칸은 1rem 직각 상자, 테두리 `rule-2`. 체크하면 `red` 로 꽉 찬다. 체크 표시 그림은 없다.
- 끝낸 줄은 `grey` 에 가운데 줄. 지나간 일이라 대비가 낮아도 된다.
- 줄 전체가 `label` 이라 글자를 눌러도 체크된다.
- 한 줄에 할 일 하나. 명사로 끝낸다. `라운지 입장`, `이 페이지 화면공유`.
- 최대 폭은 `measure-list`(34rem). 위아래와 줄 사이는 `rule-1` 선.
- 원본은 체크 상태를 localStorage 에 기억한다. 미리보기 첫 줄은 상태를 보이려고 체크해 두었다.
