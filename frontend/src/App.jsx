import React, { useEffect, useState } from 'react'
import { createTodo, deleteTodo, fetchTodos, updateTodo } from './api.js'
import ChatPanel from './components/ChatPanel.jsx'

export default function App() {
  const [todos, setTodos] = useState([])
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTodos().then(setTodos).catch((err) => setError(err.message)).finally(() => setLoading(false))
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    if (!title.trim()) return
    try {
      const todo = await createTodo({ title, dueDate })
      setTodos((current) => [todo, ...current])
      setTitle('')
      setDueDate('')
    } catch (err) { setError(err.message) }
  }

  async function toggle(todo) {
    try {
      const updated = await updateTodo(todo.id, { completed: !todo.completed })
      setTodos((current) => current.map((item) => item.id === todo.id ? updated : item))
    } catch (err) { setError(err.message) }
  }

  async function remove(id) {
    try {
      await deleteTodo(id)
      setTodos((current) => current.filter((todo) => todo.id !== id))
    } catch (err) { setError(err.message) }
  }

  return <main className="notebook">
    <header><p className="eyebrow">PHASE 01 / NO AI YET</p><h1>Todo <span>AI</span></h1><p>Build the habit before building the agent.</p></header>
    <form onSubmit={handleSubmit} className="add-form">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What needs doing?" aria-label="Todo title" />
      <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} aria-label="Due date" />
      <button>Add todo</button>
    </form>
    {error && <p className="error" role="alert">{error}</p>}
    <section className="todo-list" aria-label="Todos">
      {loading ? <p>Loading notes…</p> : todos.length === 0 ? <p className="empty">No todos yet. Add your first line above.</p> : todos.map((todo, index) => <article className={`todo ${todo.completed ? 'done' : ''}`} key={todo.id}>
        <span className="line">{String(index + 1).padStart(2, '0')}</span>
        <button className="check" onClick={() => toggle(todo)} aria-label={`Mark ${todo.title} ${todo.completed ? 'incomplete' : 'complete'}`}>{todo.completed ? '[x]' : '[ ]'}</button>
        <div><strong>{todo.title}</strong>{todo.due_date && <small>due {todo.due_date}</small>}</div>
        <button className="delete" onClick={() => remove(todo.id)} aria-label={`Delete ${todo.title}`}>×</button>
      </article>)}
    </section>
    <ChatPanel />
  </main>
}
