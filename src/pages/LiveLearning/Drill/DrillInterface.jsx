import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import LoadingDots from '../../../components/LoadingDots'
import { callAI } from '../../../utils/api.js'
import { buildSystemPrompt } from '../../../utils/prompts.js'
import { drillBanmuUserMessage } from '../../../utils/drillPrompts.js'
import {
  back,
  backDrill,
  genFail,
  noLevel,
  refreshQuestion,
  submitDiagnosis,
  tabText,
  tabVoice,
  textareaHint,
  textareaPh,
  voiceHint,
  voiceNoBrowser,
  voiceResultPh,
  voiceStart,
  voiceStop,
} from '../../../utils/zhDrill.js'
import { getLevel } from './drillConfig.js'

export default function DrillInterface() {
  const { levelId } = useParams()
  const navigate = useNavigate()
  const level = getLevel(levelId)
  const [tab, setTab] = useState('text')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [recording, setRecording] = useState(false)
  const recRef = useRef(null)

  const loadBanmu = useCallback(async () => {
    if (!level) return
    setLoading(true)
    try {
      const system = buildSystemPrompt(
        'You only output the single chat bullet requested. No quotes, no numbering.',
      )
      const text = await callAI(
        [{ role: 'user', content: drillBanmuUserMessage(level.id) }],
        system,
      )
      setQuestion(text.trim().replace(/^["?]|["?]$/g, ''))
    } catch (e) {
      setQuestion(`${genFail}${e.message}`)
    } finally {
      setLoading(false)
    }
  }, [level])

  useEffect(() => {
    if (!level) return
    const t = window.setTimeout(() => {
      void loadBanmu()
    }, 0)
    return () => window.clearTimeout(t)
  }, [level, loadBanmu])

  useEffect(() => {
    return () => {
      try {
        recRef.current?.stop?.()
      } catch {
        /* noop */
      }
    }
  }, [])

  if (!level) {
    return (
      <div className="page">
        <p className="body-copy">{noLevel}</p>
        <Link to="/live-learning/drill" className="link-inline">
          {backDrill}
        </Link>
      </div>
    )
  }

  const startVoice = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) {
      alert(voiceNoBrowser)
      return
    }
    const r = new SR()
    r.lang = 'zh-CN'
    r.continuous = false
    r.interimResults = false
    r.onresult = (ev) => {
      const t = ev.results?.[0]?.[0]?.transcript || ''
      setAnswer((prev) => (prev ? `${prev}\n${t}` : t))
      setRecording(false)
    }
    r.onerror = () => setRecording(false)
    r.onend = () => setRecording(false)
    recRef.current = r
    setRecording(true)
    r.start()
  }

  const stopVoice = () => {
    try {
      recRef.current?.stop?.()
    } catch {
      /* noop */
    }
    setRecording(false)
  }

  const submit = async () => {
    if (!answer.trim() || !question.trim()) return
    setLoading(true)
    try {
      const system = buildSystemPrompt(
        'You are a livestream psychology coach. Follow the user format exactly.',
      )
      const user = drillDiagnosisUserMessageCn(
        level.diagnosisArchetype,
        question,
        answer,
      )
      const diagnosisRaw = await callAI([{ role: 'user', content: user }], system)
      navigate(`/live-learning/drill/${level.id}/diagnosis`, {
        replace: false,
        state: {
          levelId: level.id,
          levelTitle: level.colloquial,
          tag: level.tag,
          question,
          answer,
          diagnosisRaw,
        },
      })
    } catch (e) {
      alert(e.message || 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page drill-practice">
      <header className="drill-practice__nav">
        <Link to="/live-learning/drill" className="link-inline">
          {back}
        </Link>
        <span className="drill-practice__level serif">{level.colloquial}</span>
      </header>

      <div className="drill-bubble">
        {loading && !question ? <LoadingDots /> : question}
      </div>

      <div style={{ marginTop: '0.75rem' }}>
        <button
          type="button"
          className="btn-secondary"
          onClick={loadBanmu}
          disabled={loading}
        >
          {refreshQuestion}
        </button>
      </div>

      <p className="drill-tag">{level.tag}</p>

      <div
        className={`drill-breath ${recording ? 'drill-breath--active' : ''}`}
        aria-hidden
      >
        <span className="drill-breath__ring drill-breath__ring--1" />
        <span className="drill-breath__ring drill-breath__ring--2" />
        <span className="drill-breath__ring drill-breath__ring--3" />
      </div>

      <div className="drill-tabs">
        <button
          type="button"
          className={`drill-tab ${tab === 'text' ? 'drill-tab--on' : ''}`}
          onClick={() => setTab('text')}
        >
          {tabText}
        </button>
        <button
          type="button"
          className={`drill-tab ${tab === 'voice' ? 'drill-tab--on' : ''}`}
          onClick={() => setTab('voice')}
        >
          {tabVoice}
        </button>
      </div>

      {tab === 'text' ? (
        <div className="drill-textarea-wrap">
          <textarea
            className="drill-textarea"
            rows={5}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder={textareaPh}
          />
          <div className="drill-textarea__hint">{textareaHint}</div>
        </div>
      ) : (
        <div className="drill-voice">
          <p className="body-copy" style={{ fontSize: '12px', color: 'var(--ink-light)' }}>
            {voiceHint}
          </p>
          <button
            type="button"
            className={`drill-mic ${recording ? 'drill-mic--on' : ''}`}
            onClick={() => (recording ? stopVoice() : startVoice())}
            aria-label={recording ? voiceStop : voiceStart}
          >
            <span className="drill-mic__icon">{recording ? '?' : '?'}</span>
          </button>
          <textarea
            className="drill-textarea"
            rows={4}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder={voiceResultPh}
          />
        </div>
      )}

      <button
        type="button"
        className="btn-primary"
        style={{ width: '100%', marginTop: '1rem' }}
        disabled={!answer.trim() || loading}
        onClick={submit}
      >
        {submitDiagnosis}
      </button>
    </div>
  )
}

function drillDiagnosisUserMessageCn(archetype, question, answer) {
  const level = archetype?.trim() || '\u901a\u7528\u89c2\u4f17\u7c7b\u578b'
  return `\u4f60\u662f\u76f4\u64ad\u95f4\u5fc3\u7406\u7b56\u7565\u987e\u95ee\uff0c\u6b63\u5728\u4e3a\u4e3b\u64ad\u505a\u5b9e\u6218\u590d\u76d8\u3002

\u5173\u5361\uff1a${level}
\u89c2\u4f17\u5f39\u5e55\uff1a${question}
\u4e3b\u64ad\u4f5c\u7b54\uff1a${answer}

\u8bf7\u4e25\u683c\u6309\u4ee5\u4e0b\u683c\u5f0f\u8f93\u51fa\uff0c\u4e0d\u8981\u52a0\u4efb\u4f55\u989d\u5916\u8bf4\u660e\uff1a

\u6d1e\u5bdf\u7387\uff1a[0-100\u7684\u6570\u5b57]%
\u6d1e\u5bdf\u8bc4\u8bed\uff1a[10\u5b57\u4ee5\u5185]
\u795e\u79d8\u611f\u5f97\u5206\uff1a[1-10]
\u5360\u6709\u6b32\u5f3a\u5ea6\uff1a[1-10]
\u900f\u660e\u5ea6\u5f97\u5206\uff1a[1-10]
\u6218\u672f\u590d\u76d8\uff1a[60-100\u5b57\uff0c\u4e2d\u7acb\u7ecf\u7eaa\u4eba\u53e3\u543b\uff0c\u6307\u51fa\u4e3b\u64ad\u56de\u7b54\u7684\u6838\u5fc3\u95ee\u9898]
\u5efa\u8bae\u4e00\uff1a[40-60\u5b57\uff0c\u5177\u4f53\u8bdd\u672f\u65b9\u5411]
\u5efa\u8bae\u4e8c\uff1a[40-60\u5b57\uff0c\u53e6\u4e00\u89d2\u5ea6\u5efa\u8bae]`
}
