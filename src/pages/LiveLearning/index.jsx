import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import GoldRule from '../../components/GoldRule'

const entries = [
  {
    href: '/live-learning/formulas',
    title: '直播方法论',
    sub: 'Live Methodology',
    desc: 'PK、心法、延伸话题——拆成能直接用的方法卡片',
  },
  {
    href: null,
    title: '磨耳朵',
    sub: 'Audio Training',
    desc: '化妆通勤时听，建立职业直觉',
  },
  {
    href: '/live-learning/drill',
    title: '演武场',
    sub: 'Drill Studio',
    desc: '模拟观众弹幕与智能复盘；本地请在 .env.local 配置 DEEPSEEK_API_KEY（见 .env.example）',
  },
]

export default function LiveLearning() {
  return (
    <div className="page">
      <PageHeader title="直播学习" subtitle="Live Learning / 职业直觉" />
      <GoldRule />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {entries.map(({ href, title, sub, desc }) =>
          href ? (
            <Link
              key={title}
              to={href}
              className="card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="label-xs">{sub}</div>
              <div
                className="serif"
                style={{ fontSize: '1.35rem', marginTop: '0.25rem' }}
              >
                {title}
              </div>
              <p className="body-copy" style={{ margin: '0.35rem 0 0' }}>
                {desc}
              </p>
              <p
                className="label-xs"
                style={{ marginTop: '0.65rem', color: 'var(--gold)' }}
              >
                点击进入 →
              </p>
            </Link>
          ) : (
            <div key={title} className="card" style={{ opacity: 0.92 }}>
              <div className="label-xs">{sub}</div>
              <div
                className="serif"
                style={{ fontSize: '1.35rem', marginTop: '0.25rem' }}
              >
                {title}
              </div>
              <p className="body-copy" style={{ margin: '0.35rem 0 0' }}>
                {desc}
              </p>
              <p
                className="label-xs"
                style={{ marginTop: '0.65rem', color: 'var(--ink-light)' }}
              >
                即将接入
              </p>
            </div>
          ),
        )}
      </div>
      <div style={{ margin: '1.25rem 0' }}>
        <GoldRule />
      </div>
      <p className="body-copy" style={{ marginBottom: '0.35rem' }}>
        直播学习本（错题收藏）将在演武场流程中接入。
      </p>
      <Link to="/live-learning/drill" className="link-inline">
        前往演武场
      </Link>
    </div>
  )
}
