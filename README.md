# Todo AI — Phase 1

A small full-stack todo application. This phase deliberately contains no AI: it gives you a working CRUD app to extend in later phases.

## Stack

- React + Vite frontend
- Express API
- SQLite database via `better-sqlite3`

## Run it

You need Node.js 20 or newer.

Install the dependencies once at the project root, then open two terminals.

```powershell
cd C:\Users\HP\Documents\ChatGPT\todo-ai
npm install
npm run dev:backend
```

```powershell
cd C:\Users\HP\Documents\ChatGPT\todo-ai
npm run dev:frontend
```

Then open the local URL Vite prints (usually `http://localhost:5173`). The API runs at `http://localhost:3001`.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/todos` | List todos |
| POST | `/api/todos` | Create a todo |
| PATCH | `/api/todos/:id` | Update title, completion, or due date |
| DELETE | `/api/todos/:id` | Delete a todo |

## Suggested reading order

1. `backend/server.js`
2. `backend/db.js`
3. `backend/routes/todos.js`
4. `frontend/src/api.js`
5. `frontend/src/App.jsx`

## AI learning roadmap

1. **Phase 1:** plain CRUD todo app (this project)
2. **Phase 2:** Gemini chat endpoint and a chat UI — Generative AI
3. **Phase 3:** Gemini function calling that creates/manages todos — AI agent
4. **Phase 4:** RAG and a vector database
5. **Phase 5:** multi-step planning/execution loop — Agentic AI
6. **Phase 6:** expose todo tools through an MCP server
