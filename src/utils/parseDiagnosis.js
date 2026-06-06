/**
 * Parse structured diagnosis text from the model (Chinese labels).
 */

const L = {
  rate: '\u6d1e\u5bdf\u7387',
  comment: '\u6d1e\u5bdf\u8bc4\u8bed',
  mystery: '\u795e\u79d8\u611f\u5f97\u5206',
  possession: '\u5360\u6709\u6b32\u5f3a\u5ea6',
  transparency: '\u900f\u660e\u5ea6\u5f97\u5206',
  debrief: '\u6218\u672f\u590d\u76d8',
  tip1: '\u5efa\u8bae\u4e00',
  tip2: '\u5efa\u8bae\u4e8c',
}

function splitLabelValue(line) {
  const t = line.trim()
  if (!t) return null
  const sep = t.includes('\uff1a') ? '\uff1a' : ':'
  const i = t.indexOf(sep)
  if (i === -1) return null
  return { key: t.slice(0, i).trim(), val: t.slice(i + 1).trim() }
}

function extractDebrief(raw) {
  const lines = raw.split('\n')
  const out = []
  let on = false
  for (const line of lines) {
    const t = line.trim()
    if (t.startsWith(L.debrief)) {
      on = true
      const rest = splitLabelValue(t)
      if (rest?.val) out.push(rest.val)
      continue
    }
    if (on && t.startsWith(L.tip1)) break
    if (on && t) out.push(t)
  }
  return out.join('\n').trim()
}

export function parseDiagnosis(text) {
  const raw = (text || '').trim()
  const lineMap = {}
  for (const line of raw.split('\n')) {
    const pair = splitLabelValue(line)
    if (pair) lineMap[pair.key] = pair.val
  }

  const pick = (k) => lineMap[k] || ''

  const insightRateStr = pick(L.rate).replace(/%/g, '')
  const insightRate = Math.min(100, Math.max(0, parseInt(insightRateStr, 10) || 0))
  const insightComment = pick(L.comment)
  const mystery = Math.min(10, Math.max(1, parseInt(pick(L.mystery), 10) || 5))
  const possession = Math.min(10, Math.max(1, parseInt(pick(L.possession), 10) || 5))
  const transparency = Math.min(10, Math.max(1, parseInt(pick(L.transparency), 10) || 5))

  const debrief = extractDebrief(raw) || pick(L.debrief)
  const tip1 = pick(L.tip1)
  const tip2 = pick(L.tip2)

  const safeT = Math.max(1, transparency)
  const emotionalPull = +((mystery * possession) / safeT).toFixed(1)

  return {
    raw,
    insightRate,
    insightComment,
    mystery,
    possession,
    transparency,
    emotionalPull,
    debrief,
    tip1,
    tip2,
  }
}
