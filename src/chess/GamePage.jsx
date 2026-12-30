import { useState } from 'react'
import { applyMove, legalMoves, status } from './engine.js'
import Piece from './Piece.jsx'
import { COLORS, NAMES } from './pieces.js'

const squareName = (i) => 'abcdefgh'[i % 8] + (8 - Math.floor(i / 8))

// history: [{ state, move }] 형태이며 마지막 항목이 현재 국면입니다.
export default function GamePage({ history, setHistory, onNewGame }) {
  const [selected, setSelected] = useState(null)
  const [promotion, setPromotion] = useState(null)

  const { state, move: lastMove } = history[history.length - 1]
  const result = status(state)
  const targets = selected === null || result.over ? [] : legalMoves(state, selected)
  const checkedKing = result.check || result.reason === '체크메이트' ? state.board.indexOf(state.turn + 'K') : -1

  // 각 색이 잡은 상대 기물
  const captured = { w: [], b: [] }
  history.slice(1).forEach(({ move }, i) => {
    const before = history[i].state
    const piece = move.enPassant ? 'P' : before.board[move.to]?.[1]
    if (piece) captured[before.turn].push(piece)
  })

  const player = (color) => (
    <div className={!result.over && state.turn === color ? 'player active' : 'player'}>
      <span className={`badge ${color === 'w' ? 'white' : 'black'}`}>
        <Piece color={color} type="K" />
      </span>
      <strong>{COLORS[color]}</strong>
      <span
        className="captured"
        role="img"
        aria-label={`잡은 기물: ${captured[color].map((t) => NAMES[t]).join(', ') || '없음'}`}
      >
        {captured[color].map((type, i) => (
          <Piece key={i} color={color === 'w' ? 'b' : 'w'} type={type} />
        ))}
      </span>
    </div>
  )

  const clear = () => {
    setSelected(null)
    setPromotion(null)
  }

  const play = (move) => {
    setHistory([...history, { state: applyMove(state, move), move }])
    clear()
  }

  const onSquare = (i) => {
    if (result.over || promotion) return
    const moves = targets.filter((m) => m.to === i)
    if (moves.length > 1) setPromotion(moves)
    else if (moves.length === 1) play(moves[0])
    else setSelected(state.board[i]?.[0] === state.turn && i !== selected ? i : null)
  }

  let message = `${COLORS[state.turn]} 차례`
  if (result.check) message += ' · 체크!'
  if (result.over)
    message = result.winner ? `${result.reason}! ${COLORS[result.winner]} 승리` : `무승부 (${result.reason})`

  return (
    <main className="game">
      <nav className="game-nav">
        <a href="#">← 처음으로</a>
        <a href="#rules">규칙 보기</a>
      </nav>

      <p className="status" role="status">{message}</p>

      {player('b')}

      <div className="board">
        {state.board.map((piece, i) => {
          const classes = ['square', (Math.floor(i / 8) + (i % 8)) % 2 ? 'dark' : 'light']
          if (i === selected) classes.push('selected')
          if (lastMove && (i === lastMove.from || i === lastMove.to)) classes.push('last')
          if (i === checkedKing) classes.push('checked')
          if (targets.some((m) => m.to === i)) classes.push(piece ? 'capture' : 'target')
          const label = piece ? `${squareName(i)} ${COLORS[piece[0]]} ${NAMES[piece[1]]}` : `${squareName(i)} 빈 칸`
          return (
            <button key={i} type="button" className={classes.join(' ')} aria-label={label} onClick={() => onSquare(i)}>
              {i % 8 === 0 && <span className="coord rank" aria-hidden="true">{8 - i / 8}</span>}
              {i >= 56 && <span className="coord file" aria-hidden="true">{'abcdefgh'[i % 8]}</span>}
              {piece && <Piece color={piece[0]} type={piece[1]} />}
            </button>
          )
        })}
      </div>

      {player('w')}

      {promotion && (
        <div className="promotion">
          <span>바꿀 기물을 고르세요</span>
          {promotion.map((m) => (
            <button key={m.promotion} type="button" onClick={() => play(m)}>
              <Piece color={state.turn} type={m.promotion} /> {NAMES[m.promotion]}
            </button>
          ))}
          <button type="button" onClick={clear}>취소</button>
        </div>
      )}

      <div className="controls">
        <button
          type="button"
          disabled={history.length === 1}
          onClick={() => {
            setHistory(history.slice(0, -1))
            clear()
          }}
        >
          한 수 무르기
        </button>
        <button
          type="button"
          onClick={() => {
            onNewGame()
            clear()
          }}
        >
          새 게임
        </button>
      </div>
    </main>
  )
}
