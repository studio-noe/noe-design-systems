# ByQuestion

질문별 보기. 왼쪽에 요약, 오른쪽에 데이터.

```html
<div class="byq">
  <div class="qb"><p class="qt">클로드는 어디까지</p><div class="cols"><div class="sum"><p>채팅만 4명, 파일 올려서 시켜보는 단계 3명, 클로드 코드 설치 4명, 곧잘 쓰는 사람 2명.</p><p class="host">채팅 단계가 7명, 설치만 한 사람이 4명. 클로드 코드는 오늘 보여주는 것만으로도 새롭다.</p></div><div class="data"><div class="res">
    <div class="r"><div class="top"><span>아직 안 써봤어요</span><span class="n">0명 / 0%</span></div><div class="track"><div class="bar" style="width:0%"></div></div></div>
    <div class="r"><div class="top"><span>웹에서 채팅으로만 (지피티처럼)</span><span class="n">4명 / 31%</span></div><div class="track"><div class="bar" style="width:31%"></div></div></div>
    <div class="r"><div class="top"><span>파일 올리거나 이것저것 시켜봐요</span><span class="n">3명 / 23%</span></div><div class="track"><div class="bar" style="width:23%"></div></div></div>
    <div class="r"><div class="top"><span>클로드 코드 설치해서 써봤어요</span><span class="n">4명 / 31%</span></div><div class="track"><div class="bar" style="width:31%"></div></div></div>
    <div class="r"><div class="top"><span>클로드 코드 곧잘 써요</span><span class="n">2명 / 15%</span></div><div class="track"><div class="bar" style="width:15%"></div></div></div>
  </div></div></div></div>
  <div class="qb key"><p class="qt">반복하느라 지겨운 일, 엄두가 안 났던 것 <span>2명</span></p><div class="cols"><div class="sum"><p>반복 모니터링과 리포트 3명 : 데일리 PDF, 모니터링 자동화, 가격 체크</p><p>메일 2명 : 필터링, 내용 취합</p><p class="host">"매일 같은 걸 확인해서 정리한다"가 절반. 2회차 리포트 실습의 연장선. 다음 실습 후보로.</p></div><div class="data"><dl>
    <dt>참여자 A</dt><dd>매달 하는 데이터 정합성 검토</dd>
    <dt>참여자 B</dt><dd>매주 보내는 소식지 발행</dd>
  </dl><p class="miss"><b>미응답 1명</b> : 참여자 C</p></div></div></div>
</div>
```

## 규칙

- **요약 왼쪽 4칸, 데이터 오른쪽 8칸**(`.cols > .sum`, `.cols > .data`). 커밋 cc443bc 에서 정했다. 폰에서는 요약이 위로 올라간다.
- 요약(`.sum p`)은 숫자를 먼저 말한다. `Pro 9명이 중심. 무료 2명, Max 2명.`
- 진행자 메모(`.sum .host`)는 기울인 `red` 글씨고 진행자 모드(`.ccc.admin`)에서만 보인다. 미리보기는 진행자 모드로 열어 두었다.
- 가장 중요한 질문은 `.qb.key`. 제목이 `red` 가 되고 답변이 700 굵기가 된다. 한 페이지에 하나.
- 글로 답하는 질문은 제목 오른쪽에 답한 사람 수를 쓴다(`.qt span`).
- 답하지 않은 사람은 수와 이름으로 적는다(`.miss`). 커밋 93cedc9.
- 진행자 메모의 `red` 는 14.72px 에 대비 3.84:1 이라 기준에 못 미친다. 원본 그대로 두었다. 진행자 혼자 보는 글에만 쓴다.
