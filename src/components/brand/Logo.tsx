type LogoProps = {
  /** "full" includes the roots under the seed; "compact" omits them for small sizes. */
  variant?: "full" | "compact";
  /** "ink" for light grounds, "reversed" for the forest ground. */
  tone?: "ink" | "reversed";
  className?: string;
  title?: string;
};

/**
 * BOYI wordmark. The "O" is a seed with a sprout: the same seed whose
 * story the hero animation tells. Monoline, round caps, matching the
 * line-art illustration system.
 */
export function Logo({ variant = "compact", tone = "ink", className, title = "BOYI" }: LogoProps) {
  const ink = tone === "ink" ? "#23251F" : "#F5F1E8";
  const leafA = tone === "ink" ? "#1F4A36" : "#F5F1E8";
  const full = variant === "full";
  return (
    <svg
      className={className}
      viewBox={full ? "0 0 140 80" : "0 0 140 66"}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={title}
    >
      <g stroke={ink} strokeWidth={3.6}>
        <path d="M8 22V62M8 22H19a10 10 0 0 1 0 20H8M8 42H21a10 10 0 0 1 0 20H8" />
        <path d="M60 22C68.5 22 74 32 74 43.5C74 54 68 62 60 62C52 62 46 54 46 43.5C46 32 51.5 22 60 22Z" />
        <path d="M88 22L101 42L114 22M101 42V62" />
        <path d="M130 22V62" />
      </g>
      <path d="M60 22V11" stroke={leafA} strokeWidth={3.6} />
      <path d="M60 12.5C53.5 13 49 9 48.5 2.5C55 2.5 59.5 6 60 12.5Z" fill={leafA} stroke={leafA} />
      <path d="M60 12.5C61 6 66 2 72.5 2.5C72 9 67 12.8 60 12.5Z" fill="#8AA47A" stroke="#8AA47A" />
      {full && (
        <path
          d="M60 62V67M60 67C59 71 56 74 51 76M60 67C61.5 71 65 73.5 70 74.5M60 67V77"
          stroke="#8AA47A"
          strokeWidth={2}
        />
      )}
    </svg>
  );
}
