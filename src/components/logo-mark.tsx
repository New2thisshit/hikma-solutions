/** An astrolabe in three strokes: the rim, the sun's path and the pointer. */
export default function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" fill="none">
      <circle cx="32" cy="32" r="28.5" stroke="currentColor" strokeWidth="5" />
      <circle cx="37.6" cy="26.4" r="16.5" stroke="currentColor" strokeWidth="4" />
      <path d="M11 53 53 11" stroke="#d92d17" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
