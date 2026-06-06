/**
 * POST /api/chat - Vercel serverless or Vite dev middleware.
 */
export async function callAI(messages, system = '') {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, system }),
  })

  let payload
  try {
    payload = await res.json()
  } catch {
    payload = {}
  }

  if (!res.ok) {
    const msg =
      typeof payload.error === 'string'
        ? payload.error
        : payload.error?.message || `AI request failed (${res.status})`
    throw new Error(msg)
  }

  if (typeof payload.content !== 'string') {
    throw new Error('Invalid AI response')
  }

  return payload.content
}
