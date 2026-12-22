export function Arrow({angle = 0, size = 20}: {angle?: number; size?: number}) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{transform: `rotate(${angle}deg)`}}>
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}
