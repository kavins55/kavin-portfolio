const ITEMS = [
  'Reels & Shorts',
  'Kinetic Typography',
  'Sound Design & SFX',
  'Brand Logo Reveals',
  'Subject Cutouts',
  'Color Grading',
  'Retention Pacing',
  '4K Social Masters',
];

export default function Marquee() {
  const repeated = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="marquee-item">
            {label}
            <span className="marquee-sep" />
          </span>
        ))}
      </div>
    </div>
  );
}
