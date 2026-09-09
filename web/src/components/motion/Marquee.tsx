import type { ReactNode } from "react";

export default function Marquee({
  children,
  className = "",
  reverse = false,
  speed = "normal",
}: {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  speed?: "normal" | "slow";
}) {
  return (
    <div className={`group flex overflow-hidden ${className}`}>
      <div
        className={`flex shrink-0 items-center ${
          speed === "slow" ? "animate-marquee-slow" : "animate-marquee"
        } ${reverse ? "[animation-direction:reverse]" : ""} group-hover:[animation-play-state:paused]`}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
