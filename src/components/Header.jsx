import logo from "../assets/skillmine-logo.png";

// The realistic Skillmine site header (makes the page feel genuine to recipients).
export default function Header() {
  return (
    <header className="sm-head">
      <div className="sm-head-in">
        <img className="sm-logo" src={logo} alt="Skillmine Technology Consulting Services" />
        <nav className="sm-nav">
          <a>Who we are</a>
          <a className="on">What we do <span className="ca">▾</span></a>
          <a>Industries</a>
          <a>Resources</a>
          <a>Careers</a>
        </nav>
        <div className="sm-head-actions">
          <span className="sm-ico" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z" /></svg>
          </span>
          <span className="sm-ico" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9.5" /><path d="M2.5 12h19M12 2.5a15 15 0 0 1 0 19 15 15 0 0 1 0-19z" /></svg>
          </span>
          <span className="sm-utils">
            <svg viewBox="0 0 24 24" fill="none" stroke="#1766c7" strokeWidth="2.2" strokeLinecap="round"><path d="M12 2.5v19M3.7 7.2l16.6 9.6M20.3 7.2L3.7 16.8" /></svg>
            <span>Skillmine Utils</span>
          </span>
        </div>
      </div>
    </header>
  );
}
