import { loadJSON, saveJSON } from './storage.js'

const KEY = 'hx_notebook'
const MAX = 30

export function listNotebook() {
  return loadJSON(KEY, [])
}

export function addNotebookEntry(entry) {
  const list = loadJSON(KEY, [])
  const row = {
    id: Date.now(),
    createdAt: new Date().toISOString().slice(0, 10),
    ...entry,
  }
  const next = [row, ...list].slice(0, MAX)
  saveJSON(KEY, next)
  return row
}

export function removeNotebookEntry(id) {
  const list = loadJSON(KEY, [])
  saveJSON(
    KEY,
    list.filter((row) => row.id !== id),
  )
}
