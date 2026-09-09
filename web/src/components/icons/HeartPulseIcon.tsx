type Props = {
  size?: number;
  strokeWidth?: number;
  className?: string;
};

/**
 * Custom two-part heartbeat glyph — the heart outline and the EKG trace are
 * separate paths (matching lucide's own heart-pulse path data) so the heart
 * can pulse in scale while the pulse-line itself sweeps along its stroke,
 * like a real heart-rate monitor trace, rather than the whole glyph just
 * scaling as one flat unit.
 */
export default function HeartPulseIcon({ size = 20, strokeWidth = 1.8, className = "" }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path
        d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
        className="[transform-box:fill-box] origin-center group-hover:[animation:heartbeat_0.9s_ease-in-out_2]"
      />
      <path
        d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"
        className="[stroke-dasharray:6_8] group-hover:[animation:ekg-sweep_0.9s_linear_2]"
      />
    </svg>
  );
}
