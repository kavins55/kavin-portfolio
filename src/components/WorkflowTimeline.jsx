import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/portfolio';
import Reveal from './Reveal';

const DECK_ITEMS = [
  {
    id: 'deck-rbi',
    type: 'video',
    stepIndex: 0,
    label: '01 Â· INGEST & CUT',
    title: 'RBI Rule â€” Studio Explainer',
    meta: '9:16 Â· Video Edit',
    src: './assets/videos/studio-reel.mp4',
    poster: './assets/posters/studio-reel.jpg',
  },
  {
    id: 'deck-burger',
    type: 'image',
    stepIndex: 1,
    label: '02 Â· DESIGN & COMPOSITE',
    title: 'Super Delicious Burger',
    meta: 'Hand-Crafted Poster',
    src: './assets/posters/brand/burger.jpg',
  },
  {
    id: 'deck-dhiya',
    type: 'video',
    stepIndex: 1,
    label: '02 Â· MOTION & REVEAL',
    title: 'Dhiya Makeover â€” Logo Sting',
    meta: '9:16 Â· Logo Animation',
    src: './assets/videos/dhiya-makeover-sfx.mp4',
    poster: './assets/posters/dhiya-makeover-sfx.jpg',
  },
  {
    id: 'deck-lemon',
    type: 'image',
    stepIndex: 2,
    label: '03 Â· COLOR & GRADE',
    title: 'Lemon Mojito Creative',
    meta: 'Hand-Crafted Poster',
    src: './assets/posters/brand/lemon.jpg',
  },
  {
    id: 'deck-temple',
    type: 'video',
    stepIndex: 2,
    label: '03 Â· AERIAL GRADE',
    title: 'Temple Aerial Drone Film',
    meta: '16:9 Â· Drone Edit',
    src: './assets/videos/drive/drive-1127.mp4',
    poster: './assets/posters/drive/drive-1127.jpg',
  },
  {
    id: 'deck-simple',
    type: 'image',
    stepIndex: 3,
    label: '04 Â· BRAND POLISH',
    title: 'Simple Facial Wash Ad',
    meta: 'Hand-Crafted Poster',
    src: './assets/posters/brand/untitled-1.jpg',
  },
  {
    id: 'deck-mouli',
    type: 'video',
    stepIndex: 3,
    label: '04 Â· SFX & MASTER',
    title: 'Mouli â€” Birthday Tribute',
    meta: '9:16 Â· Montage Reel',
    src: './assets/videos/mouli-edit.mp4',
    poster: './assets/posters/mouli-edit.jpg',
  },
  {
    id: 'deck-tb-logo',
    type: 'image',
    stepIndex: 3,
    label: '04 Â· IDENTITY LOCK',
    title: 'Tech Binders 3D Mark',
    meta: 'Brand Logo Design',
    src: './assets/logos/tech-binders.jpg',
  },
];

export default function WorkflowTimeline() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % DECK_ITEMS.length);
    }, 3600);
    return () => clearInterval(id);
  }, [autoPlay]);

  const total = DECK_ITEMS.length;
  const activeItem = DECK_ITEMS[active];
  const currentStep = WORKFLOW_STEPS[activeItem.stepIndex];

  const goTo = (idx) => {
    setActive((idx + total) % total);
  };

  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section id="workflow" className="section overflow-clip">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              3D Studio Deck &amp; Process
            </div>
            <h2 className="section-title">How I Build Every Cut</h2>
          </div>

          <div className="deck-toolbar">
            <button
              type="button"
              className="nle-play-btn"
              onClick={() => setAutoPlay((prev) => !prev)}
            >
              {autoPlay ? <Pause size={12} /> : <Play size={12} fill="currentColor" />}
              <span>{autoPlay ? 'Auto 3D' : 'Play 3D'}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setAutoPlay(false);
                goTo(active - 1);
              }}
              aria-label="Previous 3D card"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setAutoPlay(false);
                goTo(active + 1);
              }}
              aria-label="Next 3D card"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </Reveal>

        <Reveal delay={80} className="coverflow-stage">
          <div className="coverflow-floor-glow" aria-hidden="true" />
          <div className="coverflow-track">
            {DECK_ITEMS.map((item, idx) => {
              const offset = getOffset(idx);
              const abs = Math.abs(offset);
              const isActive = offset === 0;
              const isHidden = abs > 3;

              const translateX = offset * 190;
              const translateZ = isActive ? 0 : -abs * 90;
              const rotateY = isActive ? 0 : offset > 0 ? -24 : 24;
              const scale = isActive ? 1 : Math.max(0.76, 1 - abs * 0.1);
              const opacity = isHidden ? 0 : isActive ? 1 : Math.max(0.42, 1 - abs * 0.22);

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`cf-card ${isActive ? 'is-active' : ''}`}
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex: 20 - abs,
                    pointerEvents: isHidden ? 'none' : 'auto',
                  }}
                  onClick={() => {
                    setAutoPlay(false);
                    goTo(idx);
                  }}
                  aria-label={`View ${item.title}`}
                >
                  <div className="cf-media">
                    {item.type === 'video' && isActive ? (
                      <video
                        src={item.src}
                        poster={item.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                    ) : (
                      <img
                        src={item.type === 'video' ? item.poster : item.src}
                        alt={item.title}
                        loading="lazy"
                      />
                    )}
                    <span className="cf-badge">{item.label}</span>
                  </div>
                  <div className="cf-caption">
                    <div className="cf-title">{item.title}</div>
                    <div className="cf-meta">{item.meta}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={140} className="cf-info-bar">
          <div className="cf-info-copy" key={currentStep.step}>
            <div className="nle-detail-step">
              STAGE {currentStep.step} Â· {currentStep.code}
            </div>
            <div className="nle-detail-title">{currentStep.title}</div>
            <p className="nle-detail-desc">{currentStep.description}</p>
          </div>

          <div className="filter-bar">
            {WORKFLOW_STEPS.map((step, sIdx) => (
              <button
                key={step.step}
                type="button"
                className={`filter-pill ${activeItem.stepIndex === sIdx ? 'active' : ''}`}
                onClick={() => {
                  setAutoPlay(false);
                  const target = DECK_ITEMS.findIndex((d) => d.stepIndex === sIdx);
                  if (target >= 0) goTo(target);
                }}
              >
                {step.step} Â· {step.code}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
