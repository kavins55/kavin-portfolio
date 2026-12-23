import { useEffect, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { SITE } from '../data/portfolio';

export default function LanyardBadge() {
  const badgeRef = useRef(null);
  const strapPathRef = useRef(null);
  const strapWeaveRef = useRef(null);
  const strapHighlightRef = useRef(null);
  const frontGlareRef = useRef(null);
  const backGlareRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const physics = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    rotZ: 0,
    hoverRotX: 0,
    hoverRotY: 0,
    flipAngle: 0,
    targetFlip: 0,
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    time: 0,
  });

  useEffect(() => {
    physics.current.targetFlip = flipped ? 180 : 0;
  }, [flipped]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;

    const tick = () => {
      const p = physics.current;
      p.time += 0.016;

      if (!p.dragging) {
        const k = 0.08;
        const damping = 0.85;
        const swayX = reduced ? 0 : Math.sin(p.time * 1.25) * 4.5;
        const swayY = reduced ? 0 : Math.cos(p.time * 0.95) * 2.5;

        const ax = (swayX - p.x) * k;
        const ay = (swayY - p.y) * k;
        p.vx = (p.vx + ax) * damping;
        p.vy = (p.vy + ay) * damping;
        p.x += p.vx;
        p.y += p.vy;
      }

      // Smoothly interpolate 3D flip angle (0° front ↔ 180° back)
      p.flipAngle += (p.targetFlip - p.flipAngle) * 0.11;

      const targetRotZ = Math.max(-24, Math.min(24, -p.x * 0.14 - p.vx * 0.32));
      p.rotZ += (targetRotZ - p.rotZ) * 0.18;

      const dragRotY = Math.max(-20, Math.min(20, p.x * 0.14));
      const dragRotX = Math.max(-16, Math.min(16, -p.y * 0.1));
      const totalRotY = dragRotY + p.hoverRotY + p.flipAngle;
      const totalRotX = dragRotX + p.hoverRotX;

      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotateZ(${p.rotZ.toFixed(2)}deg) rotateY(${totalRotY.toFixed(2)}deg) rotateX(${totalRotX.toFixed(2)}deg)`;
      }

      // Dynamic holographic + glass reflection on both sides
      const gx = 50 + (dragRotY + p.hoverRotY) * 2.6;
      const gy = 30 - totalRotX * 2.6;
      const glareBg = `radial-gradient(260px circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 110, 72, 0.1) 30%, rgba(96, 165, 250, 0.08) 52%, transparent 72%)`;
      if (frontGlareRef.current) frontGlareRef.current.style.background = glareBg;
      if (backGlareRef.current) backGlareRef.current.style.background = glareBg;

      // Realistic curved woven lanyard strap path
      const endX = 175 + p.x;
      const endY = 98 + p.y;
      const ctrlX = 175 + p.x * 0.42;
      const ctrlY = Math.max(26, endY * 0.46);
      const strapD = `M 162 0 Q ${ctrlX - 11} ${ctrlY} ${endX - 10} ${endY} L ${endX + 10} ${endY} Q ${ctrlX + 11} ${ctrlY} 188 0 Z`;
      if (strapPathRef.current) strapPathRef.current.setAttribute('d', strapD);
      if (strapWeaveRef.current) strapWeaveRef.current.setAttribute('d', strapD);
      if (strapHighlightRef.current) {
        strapHighlightRef.current.setAttribute(
          'd',
          `M 171 0 Q ${ctrlX - 2} ${ctrlY} ${endX - 2} ${endY}`
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerDown = (e) => {
    if (e.target.closest('.id-flip-btn')) return;
    const p = physics.current;
    p.dragging = true;
    p.moved = false;
    p.startX = e.clientX;
    p.startY = e.clientY;
    p.originX = p.x;
    p.originY = p.y;
    p.vx = 0;
    p.vy = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const p = physics.current;
    if (p.dragging) {
      const dx = e.clientX - p.startX;
      const dy = e.clientY - p.startY;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) p.moved = true;
      const clampedX = Math.max(-175, Math.min(175, (p.originX + dx) * 0.88));
      const clampedY = Math.max(-35, Math.min(175, (p.originY + dy) * 0.85));
      p.vx = clampedX - p.x;
      p.vy = clampedY - p.y;
      p.x = clampedX;
      p.y = clampedY;
    } else if (!window.matchMedia('(pointer: coarse)').matches) {
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      p.hoverRotY = px * 22;
      p.hoverRotX = -py * 18;
    }
  };

  const handlePointerUp = () => {
    const p = physics.current;
    if (!p.dragging) return;
    p.dragging = false;
    if (!p.moved) {
      setFlipped((prev) => !prev);
    } else {
      p.vx *= 1.12;
      p.vy *= 1.12;
    }
    setDragging(false);
  };

  const handlePointerLeave = () => {
    physics.current.hoverRotX = 0;
    physics.current.hoverRotY = 0;
  };

  return (
    <div className="lanyard-stage real-3d">
      {/* Brushed metal mounting bar */}
      <div className="lanyard-anchor" aria-hidden="true">
        <span className="lanyard-pin" />
      </div>

      {/* Photorealistic woven nylon lanyard strap */}
      <svg className="lanyard-strap-svg" viewBox="0 0 350 540" aria-hidden="true">
        <defs>
          <linearGradient id="wovenBase" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#19191f" />
            <stop offset="48%" stopColor="#d9381e" />
            <stop offset="100%" stopColor="#141418" />
          </linearGradient>
          <pattern id="nylonWeave" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="rgba(255,255,255,0.14)" strokeWidth="1.4" />
            <line x1="3" y1="0" x2="3" y2="6" stroke="rgba(0,0,0,0.28)" strokeWidth="1.2" />
          </pattern>
        </defs>
        <path
          ref={strapPathRef}
          d="M 162 0 Q 164 46 165 98 L 185 98 Q 186 46 188 0 Z"
          fill="url(#wovenBase)"
        />
        <path
          ref={strapWeaveRef}
          d="M 162 0 Q 164 46 165 98 L 185 98 Q 186 46 188 0 Z"
          fill="url(#nylonWeave)"
          style={{ mixBlendMode: 'overlay' }}
          opacity="0.7"
        />
        <path
          ref={strapHighlightRef}
          d="M 171 0 Q 173 46 173 98"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      {/* Double-sided 3D physical badge */}
      <div
        ref={badgeRef}
        className={`id-badge-3d ${dragging ? 'is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        role="button"
        tabIndex={0}
        aria-label="Interactive realistic 3D ID badge for Kavin S — drag to bounce, click to flip"
      >
        {/* Brushed chrome metal carabiner clasp */}
        <div className="chrome-clasp" aria-hidden="true">
          <div className="clasp-collar" />
          <div className="clasp-swivel" />
          <div className="clasp-hook" />
        </div>

        {/* FRONT FACE */}
        <div className="id-face id-front">
          <div className="id-glare" ref={frontGlareRef} aria-hidden="true" />
          <div className="id-carbon-tex" aria-hidden="true" />

          <div className="id-slot-bezel" aria-hidden="true">
            <div className="id-slot" />
          </div>

          <div className="id-header">
            <span className="id-pass-pill">
              <span className="rec-dot" style={{ width: 6, height: 6 }} />
              STUDIO PASS
            </span>
            <span className="id-year">ID · 2026</span>
          </div>

          <div className="id-photo-window">
            <img
              src={SITE.profilePhoto}
              alt={SITE.fullName}
              className="id-photo"
              draggable={false}
            />
            <div className="id-photo-sheen" aria-hidden="true" />
          </div>

          <div className="id-identity">
            <div className="id-name">
              KAVIN<span className="accent">.S</span>
            </div>
            <div className="id-role">Video Editor · Designer · Dev</div>
            <div className="id-loc">Trichy, Tamil Nadu</div>
          </div>

          <div className="id-holo-seal" aria-hidden="true" />

          <div className="id-divider" />

          <div className="id-footer">
            <div className="id-barcode" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  style={{ width: i % 5 === 0 ? '3px' : i % 3 === 0 ? '2px' : '1px' }}
                />
              ))}
            </div>
            <span className="id-drag-hint">
              {dragging ? 'RELEASE TO BOUNCE' : 'DRAG TO PULL · CLICK TO FLIP'}
            </span>
          </div>
        </div>

        {/* BACK FACE */}
        <div className="id-face id-back">
          <div className="id-glare" ref={backGlareRef} aria-hidden="true" />
          <div className="id-carbon-tex" aria-hidden="true" />

          <div className="id-slot-bezel" aria-hidden="true">
            <div className="id-slot" />
          </div>

          <div className="id-mag-stripe" aria-hidden="true" />

          <div className="id-back-body">
            <div className="id-back-label">ACCESS CREDENTIAL</div>
            <div className="id-back-title">Kavin S Studio</div>

            <div className="id-back-rows">
              <div>
                <span>EMAIL</span>
                <strong>{SITE.contact.email}</strong>
              </div>
              <div>
                <span>WHATSAPP</span>
                <strong>{SITE.contact.phoneDisplay}</strong>
              </div>
              <div>
                <span>DISCIPLINES</span>
                <strong>Reels · Logos · Posters · Web</strong>
              </div>
            </div>

            <div className="id-signature-box">
              <span className="id-signature">Kavin S</span>
              <span className="id-sig-label">AUTHORIZED CREATOR</span>
            </div>
          </div>

          <div className="id-footer">
            <span className="id-drag-hint">CLICK TO FLIP FRONT</span>
          </div>
        </div>

        <button
          type="button"
          className="id-flip-btn"
          onClick={(e) => {
            e.stopPropagation();
            setFlipped((prev) => !prev);
          }}
          title="Flip 3D Badge"
          aria-label="Flip ID badge"
        >
          <RotateCw size={13} />
        </button>
      </div>
    </div>
  );
}
