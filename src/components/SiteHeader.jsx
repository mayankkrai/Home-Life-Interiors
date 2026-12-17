const links = [
  ["/projects/", "Projects"], ["/#ideas", "Room ideas"], ["/services/", "Services"],
  ["/about/", "About"], ["/contact/", "Contact"],
];
export default function SiteHeader() {
  const nav = links.map(([url,label]) => (
    <a key={url} href={url} onClick={e => e.currentTarget.closest("details")?.removeAttribute("open")}>{label}</a>
  ));
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a href="/" className="brand-link" aria-label="Home Life Interiors home">
          <svg width="40" height="46" viewBox="0 0 40 46" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M2 43V21a18 18 0 0 1 36 0v22H2ZM9 43V21a11 11 0 0 1 22 0v22M16 16v21M24 16v21M16 26h8" />
          </svg>
          <span><span className="brand-name">Home Life Interiors</span><span className="brand-tag">Interior design studio</span></span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">{nav}</nav>
        <a className="btn btn-gold" href="/#estimate">Cost estimator ↗</a>
        <details className="mobile-links">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">{nav}<a href="/#estimate" onClick={e => e.currentTarget.closest("details").open = false}>Cost estimator</a></nav>
        </details>
      </div>
    </header>
  );
}
