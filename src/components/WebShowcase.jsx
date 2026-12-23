import { ArrowUpRight, Github } from 'lucide-react';
import { WEB_PROJECTS } from '../data/portfolio';
import Reveal from './Reveal';

export default function WebShowcase() {
  const handleMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-5px)`;
    el.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="websites" className="section">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Web Projects
            </div>
            <h2 className="section-title">Live Websites Built</h2>
          </div>
          <p className="section-subtitle">
            Responsive websites and web apps designed, developed, and deployed live for
            brands and real-world use cases.
          </p>
        </Reveal>

        <div className="web-flex-grid">
          {WEB_PROJECTS.map((project, idx) => (
            <Reveal key={project.index} delay={idx * 65} className="web-flex-item reveal-stretch">
              <article
                className="web-card tilt-card"
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
              >
                <div className="web-card-top">
                  <span className="service-index">{project.index}</span>
                  <span className="web-cat">{project.category}</span>
                </div>
                <h3 className="service-title">{project.title}</h3>
                <p className="service-desc">{project.description}</p>
                <div className="web-links">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Live Site
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    <Github size={14} />
                    Code
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
