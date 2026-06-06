import { Link } from 'react-router-dom'
import GoldRule from '../../../components/GoldRule'
import {
  backLiveLearning,
  drillTitle,
  enterPractice,
  levelPrefix,
  notebookLink,
} from '../../../utils/zhDrill.js'
import { DRILL_LEVELS } from './drillConfig.js'

export default function DrillSelection() {
  return (
    <div className="page drill-page">
      <div className="drill-brand">
        <h1 className="drill-brand__title serif">{drillTitle}</h1>
        <div style={{ marginTop: '0.5rem' }}>
          <GoldRule />
        </div>
      </div>
      <p className="label-xs" style={{ marginTop: '0.75rem' }}>
        Drill Studio
      </p>
      <GoldRule />
      <div className="drill-level-list">
        {DRILL_LEVELS.map((lv, idx) => (
          <Link
            key={lv.id}
            to={`/live-learning/drill/${lv.id}/practice`}
            className="drill-level-card card"
          >
            <div className="drill-level-card__glow" aria-hidden />
            <div className="label-xs">
              {levelPrefix} {idx + 1}
            </div>
            <h2 className="drill-level-card__title serif">{lv.colloquial}</h2>
            <p className="body-copy drill-level-card__motive">{lv.motive}</p>
            <div className="drill-level-card__meta">
              <span className="drill-level-card__stars">{lv.stars}</span>
              <span className="label-xs">{lv.difficultyLabel}</span>
            </div>
            <span className="btn-primary drill-level-card__cta">{enterPractice}</span>
          </Link>
        ))}
      </div>
      <GoldRule />
      <Link to="/live-learning/drill/notebook" className="link-inline">
        {notebookLink}
      </Link>
      <div style={{ marginTop: '1rem' }}>
        <Link to="/live-learning" className="btn-secondary">
          {backLiveLearning}
        </Link>
      </div>
    </div>
  )
}
