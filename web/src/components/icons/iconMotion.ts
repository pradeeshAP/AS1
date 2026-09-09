/**
 * Per-icon hover animation classes. Each keyframe is chosen to match what the
 * icon actually depicts (a heart beats, a phone rings, a pin drops) rather
 * than a generic rotate/scale applied to every icon alike.
 */
export const iconAnim = {
  heartbeat: "[transform-box:fill-box] origin-center group-hover:[animation:heartbeat_0.9s_ease-in-out_2]",
  spin: "[transform-box:fill-box] origin-center group-hover:[animation:icon-spin_1s_linear_1]",
  float: "[transform-box:fill-box] origin-center group-hover:[animation:drift-puff_1s_ease-in-out_2]",
  ring: "[transform-box:fill-box] origin-center group-hover:[animation:icon-wiggle_0.6s_ease-in-out_2]",
  bounce: "[transform-box:fill-box] origin-center group-hover:[animation:bounce-soft_0.7s_ease-in-out_2]",
  swing: "[transform-box:fill-box] origin-top group-hover:[animation:swing-bag_0.8s_ease-in-out_2]",
  flicker: "[transform-box:fill-box] origin-center group-hover:[animation:flicker-bolt_0.7s_ease-in-out_2]",
  pop: "[transform-box:fill-box] origin-center group-hover:[animation:pop-check_0.5s_ease-out_1]",
  pin: "[transform-box:fill-box] origin-bottom group-hover:[animation:pin-drop_0.55s_ease-out_1]",
  squish: "[transform-box:fill-box] origin-top group-hover:[animation:clasp-pop_0.5s_ease-in-out_1]",
  glow: "group-hover:[animation:glow-pulse_1s_ease-in-out_2]",
  drive: "[transform-box:fill-box] origin-center group-hover:[animation:truck-drive_0.6s_ease-in-out_2]",
  tick: "[transform-box:fill-box] origin-center group-hover:[animation:clock-tick_0.5s_ease-in-out_2]",
  grow: "[transform-box:fill-box] origin-bottom group-hover:[animation:bar-grow_0.6s_ease-in-out_2]",
} as const;
