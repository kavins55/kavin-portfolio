import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SITE } from '../data/portfolio';
import LanyardBadge from './LanyardBadge';

export default function Hero() {
  return (
    <section id="top" className="hero hero-lanyard">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <h1 className="hero-title hero-name-title">
            <span className="line-mask">
              <span className="line-inner" style={{ '--line-delay': '90ms' }}>
                Hi, I&apos;m <span className="accent">Kavin.</span>
              </span>
            </span>
          </h1>

          <div className="hero-role hero-anim" style={{ '--anim-delay': '180ms' }}>
            {SITE.role}
          </div>

          <p className="hero-lead hero-anim" style={{ '--anim-delay': '250ms' }}>
            {SITE.heroLead}
          </p>

          <div className="hero-cta hero-anim" style={{ '--anim-delay': '330ms' }}>
            <a href="#work" className="btn btn-accent">
              Watch Video Edits
              <ArrowDownRight size={16} />
            </a>
            <a href="#designs" className="btn btn-ghost">
              Posters &amp; Banners
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="hero-meta hero-anim" style={{ '--anim-delay': '420ms' }}>
            <div>
              <div className="hero-meta-label">Name</div>
              <div className="hero-meta-value">{SITE.fullName}</div>
            </div>
            <div>
              <div className="hero-meta-label">Specialty</div>
              <div className="hero-meta-value">Video, Design &amp; Web</div>
            </div>
            <div>
              <div className="hero-meta-label">Based In</div>
              <div className="hero-meta-value">Trichy, TN</div>
            </div>
          </div>
        </div>

        <div className="lanyard-column hero-reel-anim">
          <LanyardBadge />
        </div>
      </div>
    </section>
  );
}
