import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/viewer-analysis', label: '观众分析', icon: '👥' },
  { to: '/live-learning', label: '直播学习', icon: '🎯' },
  { to: '/idle-sharing', label: '闲置共享', icon: '✨' },
  { to: '/profile', label: '我的', icon: '👤' },
]

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="主导航">
      {tabs.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `bottom-nav__item${isActive ? ' bottom-nav__item--active' : ''}`
          }
        >
          <span className="bottom-nav__icon" aria-hidden="true">
            {icon}
          </span>
          <span className="bottom-nav__label">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
