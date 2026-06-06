import { loadJSON, saveJSON } from './storage.js'

const KEY = 'hx_formula_fav'

export function listFormulaFavorites() {
  const ids = loadJSON(KEY, [])
  return Array.isArray(ids) ? ids : []
}

export function isFormulaFavorite(id) {
  return listFormulaFavorites().includes(id)
}

export function toggleFormulaFavorite(id) {
  const set = new Set(listFormulaFavorites())
  if (set.has(id)) set.delete(id)
  else set.add(id)
  saveJSON(KEY, [...set])
  return set.has(id)
}
