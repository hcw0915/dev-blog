import { useMemo, useState } from 'react'
import type { Todo, Filter } from './types'
import { useLocalState } from './useLocalState'

const FILTERS: Filter[] = ['all', 'active', 'done']

// 預覽會在 <html> 標上 data-locale；英文頁換成英文
const en = document.documentElement.dataset.locale === 'en'
const text = en
  ? {
      first: 'Change done to a string and watch the editor flag it',
      second: 'Add a field in types.ts',
      placeholder: 'New item…',
      add: 'Add',
    }
  : {
      first: '把 done 改成字串，看編輯器標錯',
      second: '在 types.ts 加一個欄位',
      placeholder: '新增一項…',
      add: '加入',
    }

export default function App() {
  const [todos, setTodos] = useLocalState<Todo[]>('todos', [
    { id: 1, text: text.first, done: false },
    { id: 2, text: text.second, done: true },
  ])
  const [filter, setFilter] = useState<Filter>('all')
  const [draft, setDraft] = useState('')

  const visible = useMemo(
    () => todos.filter(t => filter === 'all' || (filter === 'done') === t.done),
    [todos, filter],
  )

  const add = () => {
    if (!draft.trim()) return
    setTodos(prev => [...prev, { id: Date.now(), text: draft.trim(), done: false }])
    setDraft('')
  }
  const toggle = (id: number) =>
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))

  return (
    <main className="app">
      <h1>Todo <span className="ts">TS</span></h1>
      <form onSubmit={e => { e.preventDefault(); add() }}>
        <input value={draft} onChange={e => setDraft(e.target.value)} placeholder={text.placeholder} />
        <button type="submit">{text.add}</button>
      </form>
      <nav>
        {FILTERS.map(f => (
          <button key={f} className={f === filter ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </nav>
      <ul>
        {visible.map(t => (
          <li key={t.id} className={t.done ? 'done' : ''} onClick={() => toggle(t.id)}>{t.text}</li>
        ))}
      </ul>
    </main>
  )
}
