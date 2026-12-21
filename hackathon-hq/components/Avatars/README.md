# Avatars

팀원 머리글자 원과 빈 자리.

```html
<div class="team"><span class="avatars"><span class="av" style="background:var(--pink)" aria-hidden="true">D</span><span class="av" style="background:var(--blue)" aria-hidden="true">I</span><span class="av" style="background:var(--green)" aria-hidden="true">N</span><span class="av pop" style="background:var(--violet)" aria-hidden="true">K</span><span class="av slot-open" aria-hidden="true">+</span></span><span class="team-size">4/5</span></div>
```

## 규칙

- 28px 원, 2px 테두리, 왼쪽으로 8px 겹친다. 프로필 사진이 있으면 사진, 없으면 이름 첫 글자를 사용자 id 로 정한 색 위에.
- 자리가 남으면 끝에 점선 `+` 원(`slot-open`). 여섯 명까지 그린다.
- 새로 들어온 사람은 0.45s 동안 튀어나온다(`pop`). 넷째 원이 그 모양이다.
- `faint` 점선과 글자는 paper 위 3.2:1 이다.

미리보기 값 : 예시 머리글자.
