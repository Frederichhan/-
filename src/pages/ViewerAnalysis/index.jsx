import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import GoldRule from '../../components/GoldRule'

export default function ViewerAnalysis() {
  return (
    <div className="page">
      <PageHeader
        title="观众分析"
        subtitle="Viewer Analysis / 情绪资产管理"
      />
      <GoldRule />
      <p className="body-copy">
        快速录入、AI 动机图谱与行动指令将在此实现。下一步可继续做本模块。
      </p>
      <div className="card" style={{ marginBottom: '0.75rem' }}>
        <div className="label-xs" style={{ marginBottom: '0.5rem' }}>
          深夜复盘
        </div>
        <Link to="/viewer-analysis/deep-night" className="link-inline">
          深夜复盘电台
        </Link>
      </div>
      <div className="card">
        <div className="label-xs" style={{ marginBottom: '0.5rem' }}>
          档案
        </div>
        <Link to="/viewer-analysis/crm" className="link-inline">
          粉丝档案（CRM）
        </Link>
      </div>
    </div>
  )
}
