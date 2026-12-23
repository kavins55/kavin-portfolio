import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { DESIGN_CATEGORIES, DESIGNS } from '../data/portfolio';
import Reveal from './Reveal';

function DesignCard({ item, onOpen }) {
  const handleMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-5px)`;
    el.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <button
      type="button"
      className={`design-card tilt-card ${item.wide ? 'wide' : ''} ${item.square ? 'square' : ''}`}
      onClick={onOpen}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="design-image-wrap">
        <img src={item.imageSrc} alt={item.title} loading="lazy" />
        <span className="design-zoom-chip" aria-hidden="true">
          <Expand size={14} />
        </span>
      </div>
      <div className="design-meta">
        <div>
          <div className="design-title">{item.title}</div>
          <div className="design-sub">
            {item.client} · {item.format}
          </div>
        </div>
      </div>
    </button>
  );
}

export default function DesignGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? DESIGNS
      : DESIGNS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filtered.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex, filtered.length]);

  const activeItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="designs" className="section">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Brand &amp; Social Design
            </div>
            <h2 className="section-title">Posters, Logos &amp; Banners</h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter designs">
            {DESIGN_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="design-flex-grid">
          {filtered.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={Math.min(idx * 45, 320)}
              className={`design-flex-item ${item.wide ? 'is-wide' : ''}`}
            >
              <DesignCard item={item} onOpen={() => setLightboxIndex(idx)} />
            </Reveal>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="lightbox-shell">
            <button
              type="button"
              className="modal-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close preview"
            >
              <X size={18} />
            </button>

            <button
              type="button"
              className="lightbox-nav prev"
              onClick={() =>
                setLightboxIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
              }
              aria-label="Previous design"
            >
              <ChevronLeft size={20} />
            </button>

            <img
              src={activeItem.imageSrc}
              alt={activeItem.title}
              className="lightbox-img"
            />

            <button
              type="button"
              className="lightbox-nav next"
              onClick={() => setLightboxIndex((prev) => (prev + 1) % filtered.length)}
              aria-label="Next design"
            >
              <ChevronRight size={20} />
            </button>

            <div className="lightbox-caption">
              <span className="design-title">{activeItem.title}</span>
              <span className="footer-mono">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(filtered.length).padStart(2, '0')} · {activeItem.format}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
