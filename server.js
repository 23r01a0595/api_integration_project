const express = require('express')
const bodyParser = require('body-parser')
const path = require('path')
const app = express()
const PORT = 3000

app.use(bodyParser.json())
app.use(express.static(__dirname))

let items = []
let idCounter = 1

// API Routes
app.get('/api/items', (req, res) => {
  res.json(items)
})

app.post('/api/items', (req, res) => {
  const { name } = req.body
  const newItem = { id: idCounter++, name }
  items.push(newItem)
  res.json(newItem)
})

app.put('/api/items/:id', (req, res) => {
  const { id } = req.params
  const { name } = req.body
  const item = items.find(i => i.id == id)
  if (!item) return res.status(404).send('Item not found')
  item.name = name
  res.json(item)
})

app.delete('/api/items/:id', (req, res) => {
  const { id } = req.params
  items = items.filter(i => i.id != id)
  res.json({ message: 'Item deleted' })
})

// Serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`))
