const API_URL = 'http://localhost:3001/api/todos'

async function request(path = '', options) {
  const response = await fetch(`${API_URL}${path}`, options)
  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(data.error || 'Something went wrong.')
  }
  return response.status === 204 ? null : response.json()
}

export const fetchTodos = () => request()
export const createTodo = (todo) => request('', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(todo) })
export const updateTodo = (id, changes) => request(`/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(changes) })
export const deleteTodo = (id) => request(`/${id}`, { method: 'DELETE' })
export const sendChatMessage = (message) => request('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message }),
})
