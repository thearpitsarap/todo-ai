import React, { useState } from 'react'
import { sendChatMessage } from '../api.js'

export default function ChatPanel() {
  const [messages, setMessages] = useState([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const text = message.trim()
    if (!text || isSending) return

    setError('')
    setMessages((current) => [...current, { role: 'user', text }])
    setMessage('')
    setIsSending(true)

    try {
      const data = await sendChatMessage(text)
      setMessages((current) => [...current, { role: 'assistant', text: data.reply }])
    } catch (err) {
      setError(err.message || 'The AI reply could not be generated. Try again.')
    } finally {
      setIsSending(false)
    }
  }

  return <section className="chat-panel" aria-labelledby="chat-title">
    <div className="chat-heading">
      <div><p className="eyebrow">PHASE 02 / GENERATIVE AI</p><h2 id="chat-title">Ask Gemini</h2></div>
      <span className="status-dot">online</span>
    </div>
    <div className="messages" aria-live="polite">
      {messages.length === 0 && <p className="chat-empty">Ask a question to start a conversation.</p>}
      {messages.map((item, index) => <article className={`message ${item.role}`} key={`${item.role}-${index}`}>
        <span>{item.role === 'user' ? 'YOU' : 'AI'}</span>
        <p>{item.text}</p>
      </article>)}
      {isSending && <article className="message assistant thinking"><span>AI</span><p>Thinking<span className="dots">…</span></p></article>}
    </div>
    {error && <p className="error" role="alert">{error}</p>}
    <form className="chat-form" onSubmit={handleSubmit}>
      <input value={message} onChange={(event) => setMessage(event.target.value)} disabled={isSending} placeholder="Ask anything…" aria-label="Message for Gemini" />
      <button disabled={isSending}>{isSending ? 'Thinking…' : 'Send'}</button>
    </form>
  </section>
}
