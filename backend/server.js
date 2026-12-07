import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const todos = [
  { id: 1, title: 'Test Greta import', done: false },
  { id: 2, title: 'Check backend detection', done: true },
]

app.get('/api/health', (req, res) => res.json({ status: 'ok', backend: 'node-express' }))
app.get('/api/todos', (req, res) => res.json(todos))

const port = process.env.PORT || 8000
app.listen(port, () => console.log(`API running on port ${port}`))
