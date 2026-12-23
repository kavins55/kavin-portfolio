import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function VideoModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close video preview"
        >
          <X size={18} />
        </button>

        <div className="modal-media">
          <video
            src={project.videoSrc}
            poster={project.posterSrc}
            controls
            autoPlay
            playsInline
          />
        </div>

        <div className="modal-info">
          <div>
            <div className="eyebrow" style={{ marginBottom: 10 }}>
              <span className="eyebrow-dot" />
              {project.client} · {project.year}
            </div>
            <h3
              id="modal-project-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 28,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              {project.title}
            </h3>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.65 }}>
            {project.summary}
          </p>

          <div className="modal-specs">
            <div>
              <div className="hero-meta-label">Duration</div>
              <div className="hero-meta-value">{project.duration}</div>
            </div>
            <div>
              <div className="hero-meta-label">Aspect Ratio</div>
              <div className="hero-meta-value">{project.aspect}</div>
            </div>
            <div>
              <div className="hero-meta-label">Resolution</div>
              <div className="hero-meta-value">{project.resolution}</div>
            </div>
            <div>
              <div className="hero-meta-label">Frame Rate</div>
              <div className="hero-meta-value">{project.fps}</div>
            </div>
          </div>

          <div>
            <div className="hero-meta-label" style={{ marginBottom: 10 }}>
              Deliverables
            </div>
            <div className="project-tags" style={{ paddingTop: 0 }}>
              {project.deliverables.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: 8 }}>
            <a href="#contact" className="btn btn-accent" onClick={onClose}>
              Request a Similar Edit
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
