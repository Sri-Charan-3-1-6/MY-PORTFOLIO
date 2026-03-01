import express from 'express'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 80

app.use(express.json())

// ── Serve static files from dist/ ──────────────────────────
app.use(express.static(join(__dirname, 'dist'), {
  maxAge: '1y',
  immutable: true,
  index: 'index.html',
}))

// ── API: Proxy chat to Anthropic ───────────────────────────
app.post('/api/chat', async (req, res) => {
  const apiKey = process.env.ANTHROPIC_API_KEY

  if (!apiKey) {
    return res.status(500).json({
      content: [{ text: "AI assistant is not configured yet. Please contact Sri Charan directly at sricharanpittasp6@gmail.com!" }],
    })
  }

  try {
    const { system, messages } = req.body

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 300,
        system: system || '',
        messages: messages || [],
      }),
    })

    if (!response.ok) {
      const errText = await response.text()
      console.error('Anthropic API error:', response.status, errText)
      return res.status(response.status).json({
        content: [{ text: "Something went wrong with the AI service. Feel free to email sricharanpittasp6@gmail.com instead!" }],
      })
    }

    const data = await response.json()
    return res.json(data)
  } catch (err) {
    console.error('Chat proxy error:', err)
    return res.status(500).json({
      content: [{ text: "An error occurred. Please try again or contact Sri Charan directly!" }],
    })
  }
})

// ── SPA fallback — serves index.html for all other routes ──
app.get('*', (_req, res) => {
  res.sendFile(join(__dirname, 'dist', 'index.html'))
})

app.listen(PORT, () => {
  console.log(`🚀 Portfolio server running on port ${PORT}`)
})
