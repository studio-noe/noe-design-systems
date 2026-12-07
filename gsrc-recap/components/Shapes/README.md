# Shapes

머티리얼 3 익스프레시브 도형 22개. 배경 꾸밈, 티켓 안 장식, 마지막 장에 쓴다. SVG 파일은 `assets/Shapes/`.

- **무른 도형(SOFT)** : sunny, cookie9, clover4, softBurst, flower, cookie6, pill, clover8, cookie12, verySunny, circle, cookie7
- **뾰족한 도형(SPIKY)** : burst, triangle, boom, pentagon, square, diamond, gem, cookie4, softBoom, oval
- 티켓 안 장식(`.deco`)은 글 없는 자리에만, **한 장에 둘까지. 하나는 무르게, 하나는 뾰족하게.** 그래야 긴장이 생긴다. 색은 `--deco`(= 그 카드의 pop).
- 배경(`.bgz`)은 화면 가장자리에 여덟 개. 고스트 색들로 칠하고 opacity .7. 돌기, 숨쉬기, 떠다니기를 `rotate` / `scale` / `translate` 개별 속성에 따로 걸어 서로 덮어쓰지 않게 겹친다.
- 원본은 도형 넷을 한 줄로 묶어 점 160개로 다시 뽑고 사이를 모프한다(앞 절반은 머물고, 뒤에서 easeOutBack 으로 튄다). `prefers-reduced-motion` 이면 첫 모양에서 멈춘다.
- 도형은 그림이 아니다. 얼굴, 아이콘, 글자를 그 안에 넣지 않는다.
