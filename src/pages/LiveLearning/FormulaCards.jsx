import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../../components/PageHeader'
import GoldRule from '../../components/GoldRule'
import {
  FORMULA_CARDS,
  FORMULA_CATEGORIES,
  getCategoryLabel,
  getFormulaFingerprint,
  listFormulaCards,
} from '../../utils/formulaCards.js'
import {
  listFormulaFavorites,
  toggleFormulaFavorite,
} from '../../utils/formulaFavorites.js'

export default function FormulaCards() {
  const [category, setCategory] = useState('all')
  const [flipped, setFlipped] = useState({})
  const [favIds, setFavIds] = useState(() => new Set(listFormulaFavorites()))

  const cards = useMemo(() => listFormulaCards(category), [category])

  const toggleFlip = (id) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleFav = (e, id) => {
    e.stopPropagation()
    const on = toggleFormulaFavorite(id)
    setFavIds((prev) => {
      const next = new Set(prev)
      if (on) next.add(id)
      else next.delete(id)
      return next
    })
  }

  const categoryLabel =
    FORMULA_CATEGORIES.find((c) => c.id === category)?.label ?? '全部'

  return (
    <div className="page formula-page">
      <PageHeader
        title="直播方法论"
        subtitle="Live Methodology / 方法卡片"
      />
      <GoldRule />
      <p className="body-copy" style={{ fontSize: '12px', color: 'var(--ink-light)' }}>
        指纹 {getFormulaFingerprint()}（保存 formulaCards.js 后刷新；指纹不变 = 连错
        dev 或未保存 Cmd+S）
      </p>

      <div className="formula-filters" role="tablist" aria-label="方法论分类">
        {FORMULA_CATEGORIES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={category === id}
            className={`formula-filter ${category === id ? 'formula-filter--on' : ''}`}
            onClick={() => setCategory(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <p className="label-xs formula-count">
        {categoryLabel} · {cards.length} 张
        {category === 'all' ? `（共 ${FORMULA_CARDS.length} 张）` : ''}
      </p>

      {!cards.length ? (
        <p className="body-copy">该分类暂无卡片。</p>
      ) : (
        <ul className="formula-grid">
          {cards.map((card) => {
            const isBack = flipped[card.id]
            const fav = favIds.has(card.id)
            return (
              <li key={card.id}>
                <div
                  className={`formula-card ${isBack ? 'formula-card--flipped' : ''}`}
                >
                  <button
                    type="button"
                    className={`formula-card__fav ${fav ? 'formula-card__fav--on' : ''}`}
                    aria-label={fav ? '取消收藏' : '收藏'}
                    onClick={(e) => toggleFav(e, card.id)}
                  >
                    {fav ? '★' : '☆'}
                  </button>
                  <button
                    type="button"
                    className="formula-card__flip"
                    aria-pressed={isBack}
                    onClick={() => toggleFlip(card.id)}
                  >
                    <div className="formula-card__inner">
                      <div className="formula-card__face formula-card__front">
                        <span className="label-xs">
                          {getCategoryLabel(card.category)}
                        </span>
                        <h2 className="formula-card__title serif">{card.title}</h2>
                        <p className="formula-card__formula">{card.formula}</p>
                        <span className="formula-card__hint label-xs">点击翻面</span>
                      </div>
                      <div className="formula-card__face formula-card__back">
                        <p className="label-xs">示例</p>
                        <p className="formula-card__example">{card.example}</p>
                        <p className="label-xs" style={{ marginTop: '0.75rem' }}>
                          适用场景
                        </p>
                        <p className="body-copy formula-card__when">{card.when}</p>
                        {card.avoid ? (
                          <>
                            <p className="label-xs" style={{ marginTop: '0.65rem' }}>
                              避免
                            </p>
                            <p className="body-copy formula-card__avoid">{card.avoid}</p>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <GoldRule />
      <Link to="/live-learning" className="btn-secondary">
        返回直播学习
      </Link>
    </div>
  )
}
