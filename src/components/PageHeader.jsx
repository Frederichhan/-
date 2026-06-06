export default function PageHeader({ title, subtitle, children }) {
  return (
    <header className="page-header">
      <h1 className="page-header__title serif">{title}</h1>
      {subtitle ? <p className="page-header__subtitle label-xs">{subtitle}</p> : null}
      {children}
    </header>
  )
}
