import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import GoldRule from '../../components/GoldRule'

const shortcuts = [
  { to: '/viewer-analysis', title: '观众分析', desc: '动机图谱 / 行动指令' },
  { to: '/live-learning', title: '直播学习', desc: '话术 / 磨耳朵 / 演武场' },
  { to: '/idle-sharing', title: '闲置共享', desc: '道具与服饰流转' },
]

export default function Home() {
  return (
    <div className="page">
      <PageHeader
        title="HostExpert"
        subtitle="主播智囊 / 情绪资产与职业经纪"
      />
      <GoldRule />
      <p className="body-copy">
        泛娱乐主播的情绪资产管理与职业经纪 AI
        平台。提效、通俗、利他：从无效陪聊到可执行的动词指令。
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {shortcuts.map(({ to, title, desc }) => (
          <Link
            key={to}
            to={to}
            className="card"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div className="label-xs" style={{ marginBottom: '0.35rem' }}>
              快捷入口
            </div>
            <div className="serif" style={{ fontSize: '1.35rem', color: 'var(--ink)' }}>
              {title}
            </div>
            <p className="body-copy" style={{ margin: '0.35rem 0 0' }}>
              {desc}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
