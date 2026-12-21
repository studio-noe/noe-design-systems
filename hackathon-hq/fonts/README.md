# Fonts

폰트 파일은 없다. 원본이 Google Fonts 링크로 부르고, 이 시스템도 그대로 따른다.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Space+Mono:wght@400;700&display=swap">
```

| 가족 | 토큰 | 부르는 굵기 | 스타일이 쓰는 굵기 |
| --- | --- | --- | --- |
| Bricolage Grotesque | `font-display` | 600, 800 (opsz 12~96) | 800 |
| DM Sans | `font-body` | 400, 500, 700 (opsz 9~40) | 400, 500, 700 |
| Space Mono | `font-mono` | 400, 700 | 400, 700 |

- 링크는 원본과 한 글자도 다르지 않다. 쓰지 않는 Bricolage Grotesque 600 도 원본이 부르는 대로 두었다.
- 세 가족 모두 한글이 없다. 한국어 화면에서는 묶음 뒤에 한글 서체를 더한다(README 원본 검증 4).
- 링크가 막힌 곳에서는 `system-ui` 와 `ui-monospace` 로 넘어간다. 글자 폭이 달라지니 줄바꿈을 다시 확인한다.
