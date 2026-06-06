/**
 * Shared LLM call for Vercel api/chat and Vite dev middleware.
 * DeepSeek (OpenAI-compatible chat/completions).
 */

function pickEnv(env, key) {
  const v = env?.[key]
  return typeof v === 'string' && v.trim() ? v.trim() : ''
}

function toOpenAiMessages(system, messages) {
  const out = []
  const sys = (system || '').trim()
  if (sys) out.push({ role: 'system', content: sys })
  for (const m of messages || []) {
    const role = m?.role
    if (role !== 'user' && role !== 'assistant') continue
    const c = m?.content
    out.push({
      role,
      content: typeof c === 'string' ? c : JSON.stringify(c ?? ''),
    })
  }
  return out
}

/**
 * @param {{ messages: unknown[], system?: string }} body
 * @param {Record<string, string | undefined>} [env] merged env in Vite dev; defaults to process.env on Vercel
 */
export async function runChat(body, env = process.env) {
  const apiKey = pickEnv(env, 'DEEPSEEK_API_KEY')
  if (!apiKey) {
    return { ok: false, status: 503, error: 'Missing DEEPSEEK_API_KEY' }
  }

  const base = (
    pickEnv(env, 'DEEPSEEK_API_BASE') || 'https://api.deepseek.com'
  ).replace(/\/$/, '')
  const url = `${base}/v1/chat/completions`
  const model = pickEnv(env, 'DEEPSEEK_MODEL') || 'deepseek-chat'

  const openAiMessages = toOpenAiMessages(body.system, body.messages)
  if (openAiMessages.length === 0) {
    return { ok: false, status: 400, error: 'No messages to send' }
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: 1000,
      messages: openAiMessages,
    }),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const errMsg =
      data.error?.message ||
      (typeof data.error === 'string' ? data.error : null) ||
      'DeepSeek request failed'
    return { ok: false, status: response.status, error: errMsg }
  }

  const content = data.choices?.[0]?.message?.content || ''
  return { ok: true, status: 200, content }
}
