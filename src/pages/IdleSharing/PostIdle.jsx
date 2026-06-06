import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import GoldRule from '../../components/GoldRule'

export default function PostIdle() {
  return (
    <div className="page">
      <PageHeader title="发布闲置" subtitle="三步达 / hx_idle" />
      <GoldRule />
      <p className="body-copy">上传实测图、表单与预览将在后续步骤实现。</p>
      <Link
        to="/idle-sharing"
        className="btn-secondary"
        style={{ marginTop: '0.75rem' }}
      >
        返回广场
      </Link>
    </div>
  )
}
