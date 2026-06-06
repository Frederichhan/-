import { useState } from 'react'
import { Link } from 'react-router-dom'
import { listNotebook, removeNotebookEntry } from '../../../utils/notebook.js'
import {
  backDrill,
  noSummary,
  notebookEmpty,
  notebookSub,
  notebookTitle,
  removeBtn,
} from '../../../utils/zhDrill.js'

export default function Notebook() {
  const [rows, setRows] = useState(() => listNotebook())

  const remove = (id) => {
    removeNotebookEntry(id)
    setRows(listNotebook())
  }

  return (
    <div className="page drill-notebook">
      <h1 className="page-header__title serif">{notebookTitle}</h1>
      <p className="label-xs">{notebookSub}</p>

      {!rows.length ? (
        <p className="body-copy" style={{ marginTop: '1rem' }}>
          {notebookEmpty}
        </p>
      ) : (
        <ul className="drill-notebook-list">
          {rows.map((row) => (
            <li key={row.id} className="card drill-notebook-item">
              <div className="drill-notebook-item__head">
                <span className="label-xs">{row.levelLabel}</span>
                <span className="body-copy" style={{ fontSize: '12px' }}>
                  {`${row.createdAt} | ${row.insightRate ?? '-'}%`}
                </span>
              </div>
              <p className="drill-notebook-item__q">
                {(row.question || '').slice(0, 60)}
                {(row.question || '').length > 60 ? '...' : ''}
              </p>
              <p className="body-copy" style={{ margin: '0.35rem 0 0', fontSize: '13px' }}>
                {row.debriefSummary || noSummary}
              </p>
              <button
                type="button"
                className="btn-secondary"
                style={{ marginTop: '0.65rem' }}
                onClick={() => remove(row.id)}
              >
                {removeBtn}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: '1.25rem' }}>
        <Link to="/live-learning/drill" className="link-inline">
          {backDrill}
        </Link>
      </div>
    </div>
  )
}
