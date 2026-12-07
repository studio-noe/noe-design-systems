# Fonts

폰트 파일은 없다. 원본이 Google Fonts 링크로 부르고, 이 시스템도 그대로 따른다.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=M+PLUS+U:wght@700;800&family=Noto+Sans+KR:wght@400;500;700;900&display=swap">
```

| 가족 | 토큰 | 부르는 굵기 | 스타일이 쓰는 굵기 |
| --- | --- | --- | --- |
| Noto Sans KR | `font-sans` | 400, 500, 700, 900 | 400, 500, 700, 900 |
| Archivo | `font-archivo` | 400, 500, 600, 700 | 600, 700 |
| M PLUS U | `font-mark` | 700, 800 | 800 |

- 링크는 원본과 한 글자도 다르지 않다. 쓰지 않는 굵기(Archivo 400 과 500, M PLUS U 700)도 원본이 부르는 대로 두었다.
- Archivo 는 `font-sans` 묶음의 둘째 자리에도 들어 있다. Noto Sans KR 에 없는 글자가 나오면 Archivo 로 넘어간다.
- 링크가 막힌 곳에서는 `Apple SD Gothic Neo`, `system-ui` 로 넘어간다. 글자 폭이 달라지니 줄바꿈을 다시 확인한다.
