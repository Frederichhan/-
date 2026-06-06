import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import GoldRule from '../../components/GoldRule'

export default function IdleSharing() {
  return (
    <div className="page">
      <PageHeader title="闲置共享" subtitle="Idle Sharing / 高审美流转" />
      <GoldRule />
      <p className="body-copy">瀑布流、筛选与发布将在后续步骤实现。</p>
      <Link
        to="/idle-sharing/post"
        className="btn-primary"
        style={{ marginTop: '0.5rem' }}
      >
        发布闲置
      </Link>
    </div>
  )
}
