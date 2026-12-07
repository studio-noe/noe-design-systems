# ShareImage

G-LAB 이번 주 훈련표를 카톡에 올릴 PNG로 굽는다. 화면에 보이는 것을 찍지 않고, 화면 밖에 지면을 하나 더 펼쳐서 찍는다.

```html
<script src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"></script>
<script>
const canvas = await BS.shot(nowHtml, { head: '<b>[G-LAB]</b> 훈련팀', foot: ['3조', 'studio-noe.github.io/g-lab'] });
</script>
```

- 지면 `.shot` : 화면 왼쪽 -20000px에 고정. 안쪽 34px 32px 30px.
- 표를 자연 폭으로 펼친다. 가로 스크롤과 첫 열 고정을 풀고 `min-width:0`, `width:max-content`. 지면 폭은 가장 넓은 표 + 64px. 잘리는 열이 없고 남는 여백도 없다.
- 화면 폭을 따르는 clamp 글자는 고정한다. 주차 34px, 요약 수치 27px, 세 칸 25px, 조 이름 23px. 어느 기기에서 만들어도 같은 이미지가 나온다.
- 위 `.shot-top`은 마스트헤드 한 줄(12px 대문자, 아래 2px 검정), 아래 `.shot-bot`은 내 조와 주소(위 1px 검정).
- 공유 단추, 토글, 전체 조 보기는 지면에서 지운다. 2배(scale 2), 흰 바탕.
- 원본은 요일 블록마다 파일을 하나씩 만들고, 공유 시트가 있으면 공유로, 없으면 0.4초 간격 내려받기로 넘긴다. 굽는 동안 단추를 잠가 두 번 눌러도 한 번만 만든다.
