"use client";

import type { CSSProperties, ReactNode, Ref } from "react";

export type BandVariant = "ice" | "ink" | "blue" | "flare";
export type HudSignal = "dark" | "light";

interface BandProps {
  variant: BandVariant;
  /** Signals the fixed header whether to invert as this band passes under it. */
  hud: HudSignal;
  id?: string;
  /** Id of the heading that labels this section, for aria-labelledby. */
  labelledby?: string;
  as?: "section" | "header" | "footer";
  /** Drops the horizontal gutter so children (e.g. the marquee) run full-bleed. */
  bleed?: boolean;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLElement>;
  children: ReactNode;
}

/**
 * The ground-colour primitive. Every section is a Band. It sets the background
 * and overrides the four contextual variables (--hair, --muted and the
 * fg/bg pair) that children read from, so no child ever hardcodes a colour.
 */
export function Band({
  variant,
  hud,
  id,
  labelledby,
  as: Tag = "section",
  bleed = false,
  className,
  style,
  ref,
  children,
}: BandProps) {
  const classes = ["band", `band--${variant}`, className].filter(Boolean).join(" ");
  const merged: CSSProperties | undefined = bleed
    ? { paddingLeft: 0, paddingRight: 0, ...style }
    : style;
  return (
    <Tag
      ref={ref}
      id={id}
      className={classes}
      data-hud={hud}
      aria-labelledby={labelledby}
      style={merged}
    >
      {children}
    </Tag>
  );
}
