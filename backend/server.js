import cors from 'cors'
import express from 'express'
import todosRouter from './routes/todosResource.js'

const app = express()
const port = 3001

app.use(cors())
app.use(express.json())
app.use('/api/todos', todosRouter)

app.listen(port, () => console.log(`Todo API listening at http://localhost:${port}`))