require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const contactRouter = require('./routes/contact')

const app = express()
const PORT = process.env.PORT || 3000

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Allow frontend dev server (Vite on :5173) to talk to this API
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
  ],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}))

// ── API Routes ──────────────────────────────────────────────────────────────
app.use('/api/contact', contactRouter)

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ── Serve Built Frontend (production) ─────────────────────────────────────
const frontendDist = path.join(__dirname, 'public')
app.use(express.static(frontendDist))
app.get('*', (_req, res) => {
  const indexFile = path.join(frontendDist, 'index.html')
  res.sendFile(indexFile, (err) => {
    if (err) {
      res.status(404).json({ error: 'Frontend not built. Run: cd ../frontend && npm run build, then copy dist/ to backend/public/' })
    }
  })
})

// ── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  Elite Safety API running at http://localhost:${PORT}`)
  console.log(`  Health check: http://localhost:${PORT}/api/health\n`)
})
