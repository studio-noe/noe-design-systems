# Tag

모노 글자 12px로 쓰는 태그다. 내비게이션 항목과 섹션 라벨 두 가지로 쓴다.

## 쓰는 법

```html
<a class="pd-tag" href="#about" aria-current="true">#about</a>
<a class="pd-tag" href="#cases">#cases</a>
<span class="pd-tag" data-plain>#our advantages</span>
```

- 이름 앞에 `#`을 붙인다.
- 현재 항목은 `aria-current="true"`, 켜고 끄는 필터는 `aria-pressed="true"`로 표시한다. 둘 다 `--fg`로 채워진다.
- `data-plain`은 테두리 없는 라벨이다. 섹션 제목 위에 한 줄로 둔다.
