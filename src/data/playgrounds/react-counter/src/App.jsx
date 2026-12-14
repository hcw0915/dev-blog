import { useState } from 'react'
import Counter from './Counter'

// 預覽會在 <html> 標上 data-locale；英文頁換成英文
const en = document.documentElement.dataset.locale === 'en'

export default function App() {
  const [history, setHistory] = useState([])

  return (
    <main className="app">
      <h1>React Counter</h1>
      <p className="hint">
        {en ? (
          <>Try changing <code>step</code> in <code>src/Counter.jsx</code>, or watch each click logged in the console.</>
        ) : (
          <>試著改 <code>src/Counter.jsx</code> 的 step，或在 console 看每次點擊的紀錄。</>
        )}
      </p>
      <Counter onChange={n => setHistory(h => [...h, n])} />
      <p className="history">
        {en ? 'History: ' : '歷史：'}
        {history.length ? history.join(' → ') : en ? '(no clicks yet)' : '（還沒點）'}
      </p>
    </main>
  )
}
