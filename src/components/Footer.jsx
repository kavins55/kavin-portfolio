import { SITE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="brand" style={{ fontSize: 14 }}>
          <span className="rec-dot" style={{ width: 7, height: 7 }} />
          {SITE.brand}.
        </span>

        <span>
          © {new Date().getFullYear()} {SITE.fullName} — {SITE.role}
        </span>

        <span className="footer-mono">BUILT CLEAN · READY FOR CLIENTS</span>
      </div>
    </footer>
  );
}
