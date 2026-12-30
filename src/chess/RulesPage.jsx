import Piece from './Piece.jsx'

const PIECES = [
  { type: 'K', name: '킹', count: 1, move: '모든 방향으로 한 칸씩 움직입니다.' },
  { type: 'Q', name: '퀸', count: 1, move: '가로, 세로, 대각선으로 원하는 만큼 움직입니다.' },
  { type: 'R', name: '룩', count: 2, move: '가로, 세로로 원하는 만큼 움직입니다.' },
  { type: 'B', name: '비숍', count: 2, move: '대각선으로 원하는 만큼 움직입니다.' },
  { type: 'N', name: '나이트', count: 2, move: 'L자(두 칸 간 뒤 옆으로 한 칸)로 움직이며, 다른 기물을 뛰어넘을 수 있습니다.' },
  { type: 'P', name: '폰', count: 8, move: '앞으로 한 칸 움직입니다. 처음에는 두 칸도 가능하며, 잡을 때는 대각선 앞 한 칸으로 갑니다.' },
]

export default function RulesPage() {
  return (
    <main className="rules">
      <a className="back" href="#">
        ← 처음으로
      </a>
      <h1>체스 규칙</h1>

      <section>
        <h2>게임의 목표</h2>
        <p>
          상대의 킹을 <strong>체크메이트</strong>하면 이깁니다. 체크메이트는 킹이 공격받고 있는데
          피할 방법이 없는 상태입니다.
        </p>
      </section>

      <section>
        <h2>준비와 진행</h2>
        <ul>
          <li>8×8 보드를 각자 오른쪽 아래 칸이 밝은 색이 되도록 놓습니다.</li>
          <li>퀸은 자기 색 칸에 놓습니다. 백 퀸은 밝은 칸, 흑 퀸은 어두운 칸입니다.</li>
          <li>백이 먼저 두고, 번갈아 한 수씩 둡니다. 차례를 건너뛸 수 없습니다.</li>
          <li>나이트를 빼면 다른 기물을 뛰어넘을 수 없습니다. (캐슬링은 예외)</li>
          <li>상대 기물이 있는 칸으로 가면 그 기물을 잡습니다.</li>
        </ul>
      </section>

      <section>
        <h2>기물의 움직임</h2>
        <ul className="pieces">
          {PIECES.map((p) => (
            <li key={p.name}>
              <span className="piece-icon" aria-hidden="true"><Piece color="b" type={p.type} /></span>
              <div>
                <h3>
                  {p.name} <small>{p.count}개</small>
                </h3>
                <p>{p.move}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>특별한 규칙</h2>
        <h3>캐슬링</h3>
        <p>
          킹을 룩 쪽으로 두 칸 옮기고, 룩을 킹이 지나간 칸에 놓습니다. 킹과 그 룩이 한 번도 움직이지
          않았고, 둘 사이가 비어 있어야 합니다. 킹이 체크 상태이거나, 지나가는 칸 또는 도착하는 칸이
          공격받고 있으면 할 수 없습니다.
        </p>
        <h3>앙파상</h3>
        <p>
          상대 폰이 두 칸 전진해 내 폰 바로 옆에 오면, 한 칸만 전진한 것처럼 대각선으로 이동해 잡을
          수 있습니다. 바로 다음 차례에만 가능합니다.
        </p>
        <h3>프로모션</h3>
        <p>폰이 마지막 줄에 도착하면 퀸, 룩, 비숍, 나이트 중 하나로 바꿉니다.</p>
      </section>

      <section>
        <h2>체크와 무승부</h2>
        <p>
          킹이 공격받는 상태를 <strong>체크</strong>라고 합니다. 킹을 옮기거나, 공격을 막거나, 공격하는
          기물을 잡아 반드시 벗어나야 합니다. 내 킹이 체크가 되는 수는 둘 수 없습니다.
        </p>
        <ul>
          <li><strong>스테일메이트</strong>: 체크가 아닌데 둘 수 있는 수가 없는 경우</li>
          <li><strong>기물 부족</strong>: 어느 쪽도 체크메이트를 만들 수 없는 경우</li>
          <li><strong>3회 동형 반복</strong>: 같은 국면이 세 번 나오면 무승부를 요청할 수 있습니다.</li>
          <li><strong>50수 규칙</strong>: 양쪽이 50수씩 두는 동안 폰 이동과 잡기가 없으면 요청할 수 있습니다.</li>
          <li><strong>합의</strong>: 두 사람이 무승부에 동의한 경우</li>
        </ul>
      </section>

      <a className="button" href="#">
        처음으로 돌아가기
      </a>
    </main>
  )
}
