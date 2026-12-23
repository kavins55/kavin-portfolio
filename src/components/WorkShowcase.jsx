import { useRef, useState } from 'react';
import { ArrowUpRight, Instagram, Play } from 'lucide-react';
import { CATEGORIES, INSTAGRAM_REELS, PROJECTS } from '../data/portfolio';
import Reveal from './Reveal';

function ProjectCard({ project, onOpen }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const isWide = project.aspect === '16:9';

  const handleEnter = () => {
    setHovering(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-py * 4.5).toFixed(2)}deg) rotateY(${(px * 4.5).toFixed(2)}deg) translateY(-4px)`;
    el.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const handleLeave = () => {
    setHovering(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <button
      ref={cardRef}
      type="button"
      className={`project-card tilt-card cinema-card ${isWide ? 'is-wide' : 'is-vertical'}`}
      onClick={() => onOpen(project)}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className={`cinema-media ${isWide ? 'ratio-16-9' : 'ratio-9-16'}`}>
        <img
          src={project.posterSrc}
          alt={project.title}
          loading="lazy"
          style={{ opacity: hovering ? 0 : 1 }}
        />
        <video
          ref={videoRef}
          src={project.videoSrc}
          muted
          loop
          playsInline
          preload="none"
          style={{ opacity: hovering ? 1 : 0 }}
        />

        <span className="spec-chip">
          {project.aspect} · {project.duration}
        </span>

        <span className="play-badge" aria-hidden="true">
          <Play size={16} fill="currentColor" />
        </span>
      </div>

      <div className="cinema-caption">
        <h3 className="cinema-title">{project.title}</h3>
        <span className="cinema-client">{project.client}</span>
      </div>
    </button>
  );
}

export default function WorkShowcase({ onOpenProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(activeCategory));

  const reels = filtered.filter((p) => p.aspect !== '16:9');
  const widescreens = filtered.filter((p) => p.aspect === '16:9');
  const hasRemainderOne = reels.length >= 4 && reels.length % 3 === 1 && widescreens.length >= 1;
  const pairedLandscape = hasRemainderOne ? widescreens[0] : null;
  const remainingWidescreens = hasRemainderOne ? widescreens.slice(1) : widescreens;
  const mainReels = hasRemainderOne ? reels.slice(0, reels.length - 1) : reels;
  const lastReel = hasRemainderOne ? reels[reels.length - 1] : null;

  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              Selected Work
            </div>
            <h2 className="section-title">Recent Edits &amp; Reveals</h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        {mainReels.length > 0 && (
          <div className="cinema-grid-vertical">
            {mainReels.map((project, idx) => (
              <Reveal key={project.id} delay={Math.min(idx * 45, 260)}>
                <ProjectCard project={project} onOpen={onOpenProject} />
              </Reveal>
            ))}
          </div>
        )}

        {lastReel && pairedLandscape && (
          <div className="cinema-paired-row">
            <Reveal delay={60} className="reveal-stretch">
              <ProjectCard project={lastReel} onOpen={onOpenProject} />
            </Reveal>
            <Reveal delay={120} className="reveal-stretch cinema-paired-wide">
              <ProjectCard project={pairedLandscape} onOpen={onOpenProject} />
            </Reveal>
          </div>
        )}

        {remainingWidescreens.length > 0 && (
          <div className="cinema-grid-wide" style={{ marginTop: mainReels.length > 0 || lastReel ? 28 : 0 }}>
            {remainingWidescreens.map((project, idx) => (
              <Reveal key={project.id} delay={Math.min(idx * 65, 240)}>
                <ProjectCard project={project} onOpen={onOpenProject} />
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={120} className="ig-reels-strip">
          <div className="ig-reels-header">
            <div>
              <div className="eyebrow" style={{ marginBottom: 6 }}>
                <span className="eyebrow-dot" />
                Live On Instagram
              </div>
              <h3 className="ig-reels-heading">Published Reels</h3>
            </div>
          </div>

          <div className="ig-reels-grid">
            {INSTAGRAM_REELS.map((reel) => (
              <a
                key={reel.id}
                href={reel.url}
                target="_blank"
                rel="noreferrer"
                className="ig-reel-card"
              >
                <div className="ig-reel-top">
                  <span className="ig-reel-icon">
                    <Instagram size={16} />
                  </span>
                  <ArrowUpRight size={16} className="ig-reel-arrow" />
                </div>
                <div className="ig-reel-title">{reel.title}</div>
                <div className="ig-reel-meta">
                  {reel.handle} · @{reel.code}
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
