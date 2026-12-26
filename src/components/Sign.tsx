import type { CSSProperties, ReactNode } from "react";
import { Antenna } from "./Art";

/** Cream signboard in a bevelled blue frame with gold rivets. */
export function Sign({
  children,
  className = "",
  style,
  antenna = false,
  tilt = 0,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  antenna?: boolean;
  tilt?: number;
}) {
  return (
    <div className={`sign ${className}`} style={{ ...style, rotate: `${tilt}deg` }}>
      {antenna && <Antenna className="sign-antenna" />}
      <span className="rivet l" aria-hidden="true" />
      <span className="rivet r" aria-hidden="true" />
      <div className="sign-panel">{children}</div>
    </div>
  );
}
