import PageHeader from '../../components/PageHeader'
import GoldRule from '../../components/GoldRule'

export default function Profile() {
  return (
    <div className="page">
      <PageHeader title="我的" subtitle="Profile / 本地原型" />
      <GoldRule />
      <p className="body-copy">账号与云端同步（Supabase）为后续迭代内容。</p>
    </div>
  )
}
