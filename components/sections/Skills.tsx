"use client";

import { Fragment, useEffect, useRef } from "react";
import {
  animate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useVelocity,
  type AnimationPlaybackControls,
} from "motion/react";
import { Band } from "@/components/Band";
import { Reveal } from "@/components/Reveal";
import { RichText } from "@/components/RichText";
import { SectionHead } from "@/components/SectionHead";
import { marquee, sections, skills } from "@/content";

const GUTTER = { paddingLeft: "var(--gutter)", paddingRight: "var(--gutter)" };

function Track({
  items,
  forward,
  trackRef,
}: {
  items: string[];
  forward: boolean;
  trackRef: React.Ref<HTMLDivElement>;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee__track" data-dir={forward ? "1" : "-1"} ref={trackRef}>
        {doubled.map((item, i) => (
          <Fragment key={i}>
            <span>{item}</span>
            <b>●</b>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const reduced = useReducedMotion();
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const controls = useRef<AnimationPlaybackControls[]>([]);

  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);

  useEffect(() => {
    if (reduced) return;
    const running: AnimationPlaybackControls[] = [];
    const pairs: [HTMLDivElement | null, [string, string]][] = [
      [topRef.current, ["0%", "-50%"]],
      [bottomRef.current, ["-50%", "0%"]],
    ];
    for (const [el, keyframes] of pairs) {
      if (!el) continue;
      running.push(
        animate(el, { x: keyframes }, { duration: 32, ease: "linear", repeat: Infinity }),
      );
    }
    controls.current = running;
    return () => {
      running.forEach((control) => control.stop());
      controls.current = [];
    };
  }, [reduced]);

  useMotionValueEvent(velocity, "change", (value) => {
    const boost = Math.min(6, 1 + Math.abs(value) / 700);
    controls.current.forEach((control) => {
      control.speed = boost;
    });
  });

  return (
    <Band variant="flare" hud="dark" id="skills" labelledby="skills-heading" bleed>
      <div style={GUTTER}>
        <SectionHead id="skills" meta={sections.skills} />
      </div>

      <div aria-hidden="true">
        <Track items={marquee.top} forward trackRef={topRef} />
        <Track items={marquee.bottom} forward={false} trackRef={bottomRef} />
      </div>

      <div style={GUTTER}>
        <Reveal className="skills">
          {skills.map((group) => (
            <div key={group.label}>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item, i) => (
                  <li key={i}>
                    <RichText value={item} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </Band>
  );
}
