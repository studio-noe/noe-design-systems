# Block

타임라인 한 칸. 왼쪽 3칸에 시간, 오른쪽 8칸에 할 일.

```html
<section class="block row" data-at="25">
  <div class="col-time"><span class="lbl idx">03</span><span class="elapsed">00:25</span><span class="clock">20:25</span><span class="dur">65분</span></div>
  <div class="col-body">
    <h3>주제별 이야기</h3>
    <ul class="todo">
      <li><label><input type="checkbox"><span class="t">질문별 탭의 막히는 것에서 겹치는 고민을 주제로</span></label></li>
      <li><label><input type="checkbox"><span class="t">주제마다 해당하는 분 2, 3명이 고민 이야기</span></label></li>
      <li><label><input type="checkbox"><span class="t">비슷한 경험 있는 분은 이어서 이야기</span></label></li>
      <li><label><input type="checkbox"><span class="t">못 다룬 개인 질문은 #질문-정보에</span></label></li>
    </ul>
    <p>간단하거나 바로 알려드릴 수 있는 건 그 자리에서, 큰 건 <strong>작업 설계 방향</strong>을 같이 잡아봐요.</p>
    <div class="cue">
      <span class="lbl">진행자 대본 / 주제 넘길 때</span>
      <p>이 주제는 여기까지 할게요. 더 이야기하고 싶으신 건 #질문-정보에 남겨주시면 제가 답 드릴게요.</p>
    </div>
  </div>
</section>
```

## 규칙

- `section.block.row` 안에 `.col-time`(1번째 칸부터 3칸)과 `.col-body`(4번째 칸부터 8칸). 12번째 칸은 비워 둔다.
- 시간 칸은 위에서부터 순번(`.lbl.idx`), 경과 시간(`.elapsed`), 실제 시각(`.clock`), 길이(`.dur`).
- 경과 시간은 `00:25` 처럼 시와 분 두 자리씩. `data-at` 에는 시작부터 몇 분인지 숫자로 적는다.
- 본문은 제목(`h3`), 할 일(Todo), 한두 문장, 진행자 대본(Cue) 순서. 글줄은 `measure-text`(36rem)를 넘지 않는다.
- 블록 사이는 `rule-1` 선, 위아래 여백은 `gap-block`(3rem).
- 폰에서는 시간 칸이 가로 한 줄로 눕는다. 순번이 윗줄, 그 아래 경과 시간과 실제 시각과 길이.
- 미리보기는 대본이 보이게 진행자 모드로 열어 두었다. 실제 시각은 시작 20:00 기준이다.
