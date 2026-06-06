import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import GoldRule from '../../components/GoldRule'

export default function FanCRM() {
  return (
    <div className="page">
      <PageHeader title="粉丝档案" subtitle="Fan CRM / hx_crm" />
      <GoldRule />
      <p className="body-copy">粉丝列表、筛选与详情将在后续步骤实现。</p>
      <Link
        to="/viewer-analysis"
        className="btn-secondary"
        style={{ marginTop: '0.5rem' }}
      >
        返回观众分析
      </Link>
    </div>
  )
}
