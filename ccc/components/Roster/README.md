# Roster

참여자별 답변. 한 사람이 한 덩어리.

```html
<div class="roster">
  <div class="p"><div class="nm">참여자 A</div><dl>
    <dt>수준</dt><dd>웹에서 채팅으로만 (지피티처럼) / Pro / 윈도우</dd>
    <dt>하는 일</dt><dd>회계</dd>
    <dt>클로드로</dt><dd>엑셀 자료를 분석하고 새 표를 만들어요</dd>
    <dt>막히는 것</dt><dd>상황마다 말로 풀어 설명하는 데 시간이 오래 걸려요</dd>
    <dt class="key">하고 싶은 것</dt><dd class="key">매달 하는 데이터 정합성 검토</dd>
  </dl></div>
  <div class="p"><div class="nm">참여자 B</div><dl>
    <dt>수준</dt><dd>클로드 코드 설치해서 써봤어요 / Max / 맥</dd>
    <dt>하는 일</dt><dd>작은 스튜디오 운영</dd>
    <dt>클로드로</dt><dd>수업 자료를 홍보 글로 바꿔요</dd>
    <dt class="key">하고 싶은 것</dt><dd class="key">매주 보내는 소식지 발행</dd>
    <dt>질문</dt><dd>다른 분들은 세션을 몇 개씩 켜두시나요</dd>
  </dl></div>
</div>
```

## 규칙

- 이름(`.nm`)은 900 굵기 1.1rem. 그 아래 `dl` 이 6rem(`col-label`) 이름 칸과 답변 칸으로 나뉜다. 폰에서는 한 칸으로 쌓인다.
- 항목 이름(`dt`)은 `grey` 8.8px 라벨. 가장 중요한 질문 하나만 `.key` 를 붙여 `red` 라벨과 700 굵기 답변으로 올린다.
- 답하지 않은 항목은 줄째로 뺀다. 빈 줄을 남기지 않는다.
- 첫 줄 `수준` 은 고르는 질문 세 개의 답을 빗금으로 이은 것이다.
- 이름과 답변은 말줄임하지 않는다. 길면 줄이 바뀐다.
- 진행자 모드에서는 덩어리 끝에 삭제 버튼(`.del`)이 붙는다. DeleteButton 참고.
