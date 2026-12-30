import Piece from './Piece.jsx'

export default function HomePage({ inProgress, onNewGame }) {
  return (
    <main className="home">
      <Piece color="w" type="N" className="deco knight" />
      <Piece color="w" type="K" className="deco king" />

      <p className="eyebrow">8 × 8 위의 두뇌 싸움</p>
      <h1>체스</h1>
      <p className="lead">각자 16개의 기물로 상대의 킹을 체크메이트하는 전략 게임입니다.</p>

      <div className="menu">
        <a className="button" href="#play">
          {inProgress ? '이어하기' : '게임 시작'}
        </a>
        {inProgress && (
          <a className="button outline" href="#play" onClick={onNewGame}>
            새 게임
          </a>
        )}
        <a className="button outline" href="#rules">
          규칙 보기
        </a>
      </div>
    </main>
  )
}
