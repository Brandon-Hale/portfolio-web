import type { Rich, Segment } from "@/content";

function renderSegment(segment: Segment, index: number) {
  if (typeof segment === "string") return segment;
  if ("strong" in segment) {
    return (
      <strong key={index} className="rich-strong">
        {segment.strong}
      </strong>
    );
  }
  if ("accent" in segment) {
    return (
      <em key={index} className="rich-accent">
        {segment.accent}
      </em>
    );
  }
  return (
    <mark key={index} className="rich-todo" data-todo="">
      {segment.todo}
    </mark>
  );
}

/** Renders a Rich value. Unfilled todo gaps render as a visible marker. */
export function RichText({ value }: { value: Rich }) {
  if (typeof value === "string") return <>{value}</>;
  return <>{value.map(renderSegment)}</>;
}
