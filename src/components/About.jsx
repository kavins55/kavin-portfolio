import { HIGHLIGHTS, SITE } from '../data/portfolio';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal>
          <div className="about-header-row">
            <div className="about-avatar-wrap">
              <img src={SITE.profilePhoto} alt={SITE.fullName} className="about-avatar" />
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 8 }}>
                <span className="eyebrow-dot" />
                About
              </div>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}>
                {SITE.fullName}
              </h2>
              <div style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4 }}>
                {SITE.location}
              </div>
            </div>
          </div>
          <p className="about-text">{SITE.aboutBio}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="hero-meta-label">Core Strengths</div>
            <div className="project-tags" style={{ paddingTop: 2 }}>
              {SITE.softSkills.map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="highlights-grid">
          {HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 80} className="reveal-stretch">
              <div className="highlight-card">
                <div className="highlight-value">{item.value}</div>
                <div className="highlight-label">{item.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
