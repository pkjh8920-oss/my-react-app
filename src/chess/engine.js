// 체스 규칙 계산. 화면과 무관한 순수 함수만 둡니다.
// 보드는 64칸 배열이며 0번이 a8, 63번이 h1 입니다. 기물은 'wK', 'bP' 처럼 색+종류로 적습니다.

const DIAGONAL = [[-1, -1], [-1, 1], [1, -1], [1, 1]]
const STRAIGHT = [[-1, 0], [1, 0], [0, -1], [0, 1]]
const KNIGHT = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]
const STEPS = { N: KNIGHT, K: [...DIAGONAL, ...STRAIGHT] }
const SLIDES = { B: DIAGONAL, R: STRAIGHT, Q: [...DIAGONAL, ...STRAIGHT] }

const other = (color) => (color === 'w' ? 'b' : 'w')
const inside = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8

export function newGame() {
  const back = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
  const board = [
    ...back.map((t) => 'b' + t),
    ...Array(8).fill('bP'),
    ...Array(32).fill(null),
    ...Array(8).fill('wP'),
    ...back.map((t) => 'w' + t),
  ]
  const state = { board, turn: 'w', castle: { wK: true, wQ: true, bK: true, bQ: true }, ep: null, half: 0 }
  return { ...state, seen: [positionKey(state)] }
}

export function isAttacked(board, square, by) {
  const r = Math.floor(square / 8)
  const c = square % 8
  const has = (y, x, types) => {
    const p = inside(y, x) && board[y * 8 + x]
    return Boolean(p) && p[0] === by && types.includes(p[1])
  }

  // 폰은 진행 방향의 대각선을 공격합니다.
  const pawnRow = r + (by === 'w' ? 1 : -1)
  if (has(pawnRow, c - 1, 'P') || has(pawnRow, c + 1, 'P')) return true
  if (STEPS.N.some(([dr, dc]) => has(r + dr, c + dc, 'N'))) return true
  if (STEPS.K.some(([dr, dc]) => has(r + dr, c + dc, 'K'))) return true

  const ray = (directions, types) =>
    directions.some(([dr, dc]) => {
      let y = r + dr
      let x = c + dc
      while (inside(y, x)) {
        if (board[y * 8 + x]) return has(y, x, types)
        y += dr
        x += dc
      }
      return false
    })
  return ray(DIAGONAL, 'BQ') || ray(STRAIGHT, 'RQ')
}

export function inCheck(state, color = state.turn) {
  return isAttacked(state.board, state.board.indexOf(color + 'K'), other(color))
}

// 자기 킹의 안전을 아직 따지지 않은 수
function candidateMoves(state, from) {
  const { board, turn, ep, castle } = state
  const piece = board[from]
  const type = piece[1]
  const r = Math.floor(from / 8)
  const c = from % 8
  const moves = []
  const add = (to, extra) => moves.push({ from, to, ...extra })

  if (type === 'P') {
    const dir = turn === 'w' ? -1 : 1
    const addPawn = (to) => {
      const row = Math.floor(to / 8)
      if (row === 0 || row === 7) for (const promotion of ['Q', 'R', 'B', 'N']) add(to, { promotion })
      else add(to)
    }
    const one = from + dir * 8
    if (!board[one]) {
      addPawn(one)
      if (r === (turn === 'w' ? 6 : 1) && !board[one + dir * 8]) add(one + dir * 8, { double: true })
    }
    for (const dc of [-1, 1]) {
      if (!inside(r + dir, c + dc)) continue
      const to = (r + dir) * 8 + c + dc
      if (board[to] && board[to][0] !== turn) addPawn(to)
      else if (to === ep) add(to, { enPassant: true })
    }
    return moves
  }

  for (const [dr, dc] of STEPS[type] || SLIDES[type]) {
    let y = r + dr
    let x = c + dc
    while (inside(y, x)) {
      const target = board[y * 8 + x]
      if (!target || target[0] !== turn) add(y * 8 + x)
      if (target || STEPS[type]) break
      y += dr
      x += dc
    }
  }

  const home = turn === 'w' ? 60 : 4
  if (type === 'K' && from === home && !inCheck(state)) {
    const enemy = other(turn)
    const free = (...squares) => squares.every((s) => !board[s])
    const safe = (...squares) => squares.every((s) => !isAttacked(board, s, enemy))
    if (castle[turn + 'K'] && board[home + 3] === turn + 'R' && free(home + 1, home + 2) && safe(home + 1, home + 2))
      add(home + 2, { castle: 'K' })
    if (castle[turn + 'Q'] && board[home - 4] === turn + 'R' && free(home - 1, home - 2, home - 3) && safe(home - 1, home - 2))
      add(home - 2, { castle: 'Q' })
  }
  return moves
}

function movedBoard(board, move) {
  const next = board.slice()
  const color = board[move.from][0]
  next[move.to] = move.promotion ? color + move.promotion : board[move.from]
  next[move.from] = null
  if (move.enPassant) next[move.to + (color === 'w' ? 8 : -8)] = null
  if (move.castle) {
    const [rookFrom, rookTo] = move.castle === 'K' ? [move.from + 3, move.from + 1] : [move.from - 4, move.from - 1]
    next[rookTo] = next[rookFrom]
    next[rookFrom] = null
  }
  return next
}

export function legalMoves(state, from) {
  if (state.board[from]?.[0] !== state.turn) return []
  const enemy = other(state.turn)
  return candidateMoves(state, from).filter((move) => {
    const board = movedBoard(state.board, move)
    return !isAttacked(board, board.indexOf(state.turn + 'K'), enemy)
  })
}

export const allMoves = (state) => state.board.flatMap((_, i) => legalMoves(state, i))

// 3회 반복 판정용. 앙파상은 실제로 잡을 수 있을 때만 다른 국면으로 봅니다.
function positionKey(state) {
  const { board, turn, castle, ep } = state
  const canCapture = ep !== null && board.some((p, i) => p === turn + 'P' && legalMoves(state, i).some((m) => m.enPassant))
  const rights = Object.keys(castle).filter((k) => castle[k]).join('')
  return [board.map((p) => p || '.').join(''), turn, rights, canCapture ? ep : '-'].join(' ')
}

export function applyMove(state, move) {
  const piece = state.board[move.from]
  const capture = Boolean(state.board[move.to]) || Boolean(move.enPassant)

  // 킹이나 룩이 움직이거나 룩이 잡히면 캐슬링 권리가 사라집니다.
  const castle = { ...state.castle }
  const lost = { 60: ['wK', 'wQ'], 63: ['wK'], 56: ['wQ'], 4: ['bK', 'bQ'], 7: ['bK'], 0: ['bQ'] }
  for (const square of [move.from, move.to]) for (const key of lost[square] || []) castle[key] = false

  const next = {
    board: movedBoard(state.board, move),
    turn: other(state.turn),
    castle,
    ep: move.double ? (move.from + move.to) / 2 : null,
    half: piece[1] === 'P' || capture ? 0 : state.half + 1,
  }
  return { ...next, seen: [...state.seen, positionKey(next)] }
}

function insufficientMaterial(board) {
  const rest = board.map((p, i) => ({ p, i })).filter(({ p }) => p && p[1] !== 'K')
  if (rest.length === 0) return true
  if (rest.length === 1 && 'BN'.includes(rest[0].p[1])) return true
  // 비숍만 남았고 모두 같은 색 칸에 있는 경우
  const shade = ({ i }) => (Math.floor(i / 8) + (i % 8)) % 2
  return rest.every(({ p }) => p[1] === 'B') && rest.every((x) => shade(x) === shade(rest[0]))
}

// 3회 반복과 50수 규칙은 요청 없이 자동으로 무승부 처리합니다.
export function status(state) {
  const check = inCheck(state)
  if (allMoves(state).length === 0)
    return check ? { over: true, winner: other(state.turn), reason: '체크메이트' } : { over: true, reason: '스테일메이트' }
  if (insufficientMaterial(state.board)) return { over: true, reason: '기물 부족' }
  if (state.seen.filter((k) => k === state.seen.at(-1)).length >= 3) return { over: true, reason: '3회 동형 반복' }
  if (state.half >= 100) return { over: true, reason: '50수 규칙' }
  return { over: false, check }
}
