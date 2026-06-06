import { runChat } from './_chatCore.js'

function sendJson(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(body))
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body
  }
  const chunks = []
  for await (const chunk of req) {
    chunks.push(chunk)
  }
  const text = Buffer.concat(chunks).toString('utf8')
  if (!text) return {}
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' })
    return
  }

  const body = await readJsonBody(req)
  if (body === null) {
    sendJson(res, 400, { error: 'Invalid JSON body' })
    return
  }

  const { messages, system } = body || {}

  try {
    const result = await runChat({ messages, system })
    if (!result.ok) {
      sendJson(res, result.status, { error: result.error })
      return
    }
    sendJson(res, 200, { content: result.content })
  } catch (error) {
    sendJson(res, 500, { error: error?.message || 'Server error' })
  }
}
