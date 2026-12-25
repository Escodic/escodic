// Top of every inner page: breadcrumb, label, H1 and intro.
export default function PageHeader({ crumbs = [], label, title, intro, children }) {
  return (
    <header className="page-head">
      <div className="wrap">
        <div className="crumbs" role="navigation" aria-label="Breadcrumb">
          <a href="/">Home</a>
          {crumbs.map(([text, href]) => (
            <span key={text}>
              {' / '}
              {href ? <a href={href}>{text}</a> : <span aria-current="page">{text}</span>}
            </span>
          ))}
        </div>
        {label && <span className="label">{label}</span>}
        <h1>{title}</h1>
        {intro && <p className="intro">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
