import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { addNotebookEntry } from '../../../utils/notebook.js'
import { parseDiagnosis } from '../../../utils/parseDiagnosis.js'
import {
  back,
  backDrill,
  dash,
  emotionalPull,
  levelFallback,
  logicDiagnosisEn,
  logicInsight,
  logicReport,
  mouthTips,
  noDiagnosisData,
  pullFormulaLong,
  pullFormulaShort,
  retry,
  saveNotebook,
  tactical,
  tip1Missing,
  tip2Missing,
} from '../../../utils/zhDrill.js'

export default function Diagnosis() {
  const { levelId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const st = location.state

  if (!st?.question || !st?.answer || !st?.diagnosisRaw) {
    return (
      <div className="page">
        <p className="body-copy">{noDiagnosisData}</p>
        <Link to="/live-learning/drill" className="link-inline">
          {backDrill}
        </Link>
      </div>
    )
  }

  const p = parseDiagnosis(st.diagnosisRaw)

  const saveNotebookFn = () => {
    addNotebookEntry({
      levelId,
      levelLabel: st.levelTitle || `${levelFallback} ${levelId}`,
      question: st.question,
      answer: st.answer,
      insightRate: p.insightRate,
      debriefSummary: p.debrief?.slice(0, 120) || '',
      diagnosisRaw: st.diagnosisRaw,
    })
    navigate('/live-learning/drill/notebook', { replace: true })
  }

  return (
    <div className="page drill-diagnosis">
      <header className="drill-practice__nav">
        <button
          type="button"
          className="link-inline"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
          }}
          onClick={() => navigate(-1)}
        >
          {back}
        </button>
      </header>

      <h1 className="page-header__title serif" style={{ marginTop: 0 }}>
        {logicReport}
      </h1>
      <p className="label-xs">
        {logicDiagnosisEn} / {st.levelTitle}
      </p>

      <div className="drill-metrics">
        <div className="card drill-metric">
          <div className="label-xs">{logicInsight}</div>
          <div className="drill-metric__big">{p.insightRate}%</div>
          <p className="body-copy" style={{ margin: 0 }}>
            {p.insightComment || dash}
          </p>
        </div>
        <div className="card drill-metric">
          <div className="label-xs">{emotionalPull}</div>
          <div className="drill-metric__big">{p.emotionalPull}</div>
          <p className="body-copy" style={{ margin: 0, fontSize: '12px' }}>
            {pullFormulaShort}
          </p>
        </div>
      </div>

      <div
        className="card drill-formula serif"
        style={{ marginTop: '1rem', fontStyle: 'italic' }}
      >
        {pullFormulaLong}
      </div>

      <section style={{ marginTop: '1.25rem' }}>
        <h2 className="label-xs" style={{ marginBottom: '0.5rem' }}>
          {tactical}
        </h2>
        <p className="body-copy" style={{ margin: 0 }}>
          {p.debrief || st.diagnosisRaw}
        </p>
      </section>

      <section style={{ marginTop: '1rem' }}>
        <h2 className="label-xs" style={{ marginBottom: '0.5rem' }}>
          {mouthTips}
        </h2>
        <ol className="drill-tips">
          <li>{p.tip1 || tip1Missing}</li>
          <li>{p.tip2 || tip2Missing}</li>
        </ol>
      </section>

      <div className="drill-actions">
        <button
          type="button"
          className="btn-primary"
          style={{ width: '100%' }}
          onClick={saveNotebookFn}
        >
          {saveNotebook}
        </button>
        <button
          type="button"
          className="btn-secondary"
          style={{ width: '100%' }}
          onClick={() => navigate(`/live-learning/drill/${levelId}/practice`)}
        >
          {retry}
        </button>
        <Link to="/live-learning/drill" className="btn-secondary" style={{ width: '100%' }}>
          {backDrill}
        </Link>
      </div>
    </div>
  )
}
