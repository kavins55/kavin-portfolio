import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE } from '../data/portfolio';

function formatTimecode(date) {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  const ff = String(Math.floor((date.getMilliseconds() / 1000) * 30)).padStart(2, '0');
  return `${hh}:${mm}:${ss}:${ff}`;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [timecode, setTimecode] = useState(() => formatTimecode(new Date()));

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setTimecode(formatTimecode(new Date()));
    }, 100);
    return () => clearInterval(id);
  }, []);

  const links = [
    { label: 'Work', href: '#work' },
    { label: 'Designs', href: '#designs' },
    { label: 'Web', href: '#websites' },
    { label: 'Workflow', href: '#workflow' },
    { label: 'About', href: '#about' },
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div
          className="scroll-progress"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label={`${SITE.brand} Home`}>
            <span className="rec-dot" aria-hidden="true" />
            <span>{SITE.brand}.</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {links.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <span className="nav-timecode" title="Live Studio Timecode (30fps)">
              TC {timecode}
            </span>
            <a href="#contact" className="btn btn-primary nav-cta-desktop">
              Book a Cut
            </a>
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {links.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn-accent"
          style={{ marginTop: 8 }}
          onClick={() => setMenuOpen(false)}
        >
          Book a Cut
        </a>
      </div>
    </>
  );
}
