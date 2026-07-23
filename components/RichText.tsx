import { Fragment } from "react";
import type { Rich, Segment } from "@/content/types";

function renderSegment(segment: Segment, key: number) {
  if (typeof segment === "string") return <Fragment key={key}>{segment}</Fragment>;
  if ("strong" in segment) return <strong key={key}>{segment.strong}</strong>;
  if ("accent" in segment) return <em key={key}>{segment.accent}</em>;
  return (
    <span key={key} className="todo">
      {segment.todo}
    </span>
  );
}

/** Renders a Rich content value: finished text plus any emphasis, accent or
 *  unfilled-placeholder runs. Kept free of copy — the strings come from content/. */
export function RichText({ value }: { value: Rich }) {
  if (typeof value === "string") return <>{value}</>;
  return <>{value.map((segment, i) => renderSegment(segment, i))}</>;
}
