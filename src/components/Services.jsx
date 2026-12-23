import { SERVICES, TOOLKIT } from '../data/portfolio';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Capabilities
            </div>
            <h2 className="section-title">What I Deliver</h2>
          </div>
          <p className="section-subtitle">
            Clean, repeatable post-production built for creators, personal brands, and
            businesses looking for consistent quality.
          </p>
        </Reveal>

        <div className="services-grid">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.index} delay={idx * 75} className="reveal-stretch">
              <article className="service-card">
                <span className="service-index">{service.index}</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <div className="project-tags">
                  {service.specs.map((spec) => (
                    <span key={spec} className="tag">
                      {spec}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="toolkit-wrap">
          <div className="eyebrow" style={{ marginBottom: 4 }}>
            <span className="eyebrow-dot" />
            Editing Suite & Tools
          </div>
          <div className="toolkit-grid">
            {TOOLKIT.map((tool) => (
              <div key={tool.name} className="tool-item">
                <span className="tool-name">{tool.name}</span>
                <span className="tool-role">{tool.role}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
