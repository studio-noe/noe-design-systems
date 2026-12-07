# Scallop

물결 테두리. 이 시스템의 얼굴이다. CSS가 아니라 SVG path를 요소 뒤(z-index -1)에 깐다.

```js
GUEST.scallop(el, { fill:'#FFD600', stroke:'#0f0f02', b:11 })  // 글쓰기 카드
GUEST.cloudNote(noteEl, { b:9 })                                // .note의 c-* 색으로
```

- 네 변을 b x 2.2 근처 폭의 반원 호로 나눈다. 변마다 최소 2개, 정수 개라 폭이 바뀌면 개수가 바뀐다.
- 선은 1.5px. 검은 쪽지는 바탕도 선도 #0f0f02다.
- 크기는 offsetWidth / offsetHeight로 잰다. 기울어진 쪽지나 커지는 중인 스포트라이트에서도 제 크기로 그리기 위해서다.
- ResizeObserver로 크기가 바뀔 때마다 다시 그린다.
- 물결 높이 b : 게시판 최소 7, cloudNote 기본 9, 글쓰기 11, 스포트라이트 화면 높이의 2.2%.
