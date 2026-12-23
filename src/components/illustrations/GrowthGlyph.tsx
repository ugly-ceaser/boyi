/**
 * Six-stage seed-to-plant glyphs used by the journey timeline.
 * Same line family as the hero: forest stems, sage leaves, clay seed.
 */
const leaf = (x: number, y: number, len: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  const tx = x + len * Math.cos(a);
  const ty = y + len * Math.sin(a);
  const mx = (x + tx) / 2;
  const my = (y + ty) / 2;
  const px = -Math.sin(a) * len * 0.34;
  const py = Math.cos(a) * len * 0.34;
  return `M${x} ${y}Q${(mx + px).toFixed(1)} ${(my + py).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}Q${(mx - px).toFixed(1)} ${(my - py).toFixed(1)} ${x} ${y}Z`;
};

const SEED = "M32 41c2.6 0 3.6 2.8 3.6 5.2 0 2.4-1.6 4-3.6 4s-3.6-1.6-3.6-4c0-2.4 1-5.2 3.6-5.2z";
const CUP = "M22 48h20M24 48l3 12h10l3-12";

export function GrowthGlyph({ stage, className }: { stage: 0 | 1 | 2 | 3 | 4 | 5; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {stage === 0 && (
        <>
          <path d="M18 56h28" stroke="#B3A991" strokeWidth="1.5" />
          <path d={SEED} transform="translate(0 3)" stroke="#A47A52" strokeWidth="1.6" fill="#A47A52" fillOpacity=".25" />
        </>
      )}
      {stage >= 1 && <path d={CUP} stroke="#23251F" strokeWidth="1.6" />}
      {stage === 1 && (
        <>
          <path d="M28 54h2M33 57h2" stroke="#A47A52" strokeWidth="1.6" />
          <path d={SEED} transform="translate(0 8)" stroke="#A47A52" strokeWidth="1.6" fill="#A47A52" fillOpacity=".25" />
        </>
      )}
      {stage >= 2 && <path d="M32 60v4M32 61c-2 1-3 2-4 3M32 61c2 1 3 2 4 3" stroke="#8AA47A" strokeWidth="1.4" />}
      {stage === 2 && (
        <>
          <path d="M32 48v-8" stroke="#1F4A36" strokeWidth="1.8" />
          <path d={leaf(32, 41, 9, -150)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
          <path d={leaf(32, 41, 9, -30)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
        </>
      )}
      {stage === 3 && (
        <>
          <path d="M32 48c0-6 1-12 0-20" stroke="#1F4A36" strokeWidth="1.8" />
          <path d={leaf(32, 40, 12, -160)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
          <path d={leaf(32, 33, 13, -20)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
        </>
      )}
      {stage === 4 && (
        <>
          <path d="M32 48c0-10 1-20 0-32" stroke="#1F4A36" strokeWidth="1.8" />
          <path d={leaf(32, 42, 14, -165)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
          <path d={leaf(32, 34, 16, -15)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
          <path d={leaf(32, 24, 12, -150)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
        </>
      )}
      {stage === 5 && (
        <>
          <path d="M32 48c0-12 1-26 0-40" stroke="#1F4A36" strokeWidth="1.8" />
          <path d={leaf(32, 42, 16, -165)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
          <path d={leaf(32, 34, 18, -15)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
          <path d={leaf(32, 25, 15, -158)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
          <path d={leaf(32, 17, 13, -30)} stroke="#1F4A36" strokeWidth="1.3" fill="#8AA47A" />
          <circle cx="27" cy="10" r="2.2" stroke="#A47A52" strokeWidth="1.3" fill="#A47A52" fillOpacity=".3" />
          <circle cx="36" cy="6" r="2.2" stroke="#A47A52" strokeWidth="1.3" fill="#A47A52" fillOpacity=".3" />
        </>
      )}
    </svg>
  );
}
