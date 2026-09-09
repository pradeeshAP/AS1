type Props = {
  size?: number;
  strokeWidth?: number;
  className?: string;
};

/**
 * Custom two-part handshake glyph — the left and right forearms are separate
 * groups so each can rotate around its own wrist on hover, reading as two
 * hands actually shaking rather than the whole icon just tilting.
 */
export default function HandshakeIcon({ size = 20, strokeWidth = 1.8, className = "" }: Props) {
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
      <g
        className="group-hover:[animation:hand-left_0.7s_ease-in-out_2]"
        style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}
      >
        <path d="M3 17 L7.7 12.4" />
        <path d="M7.7 12.4 C8.8 11.5 10 11.5 10.8 12.3 L12 13.6" />
      </g>
      <g
        className="group-hover:[animation:hand-right_0.7s_ease-in-out_2]"
        style={{ transformBox: "fill-box", transformOrigin: "100% 100%" }}
      >
        <path d="M21 17 L16.3 12.4" />
        <path d="M16.3 12.4 C15.2 11.5 14 11.5 13.2 12.3 L12 13.6" />
      </g>
      <path d="M9 15.3 L10.8 17M13.3 13.5 L14.6 14.8" opacity={0.7} />
    </svg>
  );
}
