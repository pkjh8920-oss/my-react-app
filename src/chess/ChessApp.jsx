import { useEffect, useState } from 'react'
import GamePage from './GamePage.jsx'
import HomePage from './HomePage.jsx'
import RulesPage from './RulesPage.jsx'
import { newGame } from './engine.js'
import './chess.css'

const firstHistory = () => [{ state: newGame(), move: null }]

// 주소 뒤의 #play, #rules 로 화면을 구분합니다. 브라우저 뒤로 가기가 그대로 동작합니다.
export default function ChessApp() {
  const [hash, setHash] = useState(window.location.hash)
  // 규칙을 보고 와도 대국이 유지되도록 여기에 둡니다.
  const [history, setHistory] = useState(firstHistory)

  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const reset = () => setHistory(firstHistory())

  let page = <HomePage inProgress={history.length > 1} onNewGame={reset} />
  if (hash === '#rules') page = <RulesPage />
  if (hash === '#play') page = <GamePage history={history} setHistory={setHistory} onNewGame={reset} />

  const theme = { '#play': 'is-game', '#rules': '' }[hash] ?? 'is-home'

  return <div className={`chess ${theme}`}>{page}</div>
}
