import type { Rich } from "@/content/types";
import { RichText } from "./RichText";

/** The mono tag pills used on posters, project rows and education. */
export function Tags({ tags }: { tags: Rich[] }) {
  return (
    <div className="tags">
      {tags.map((tag, i) => (
        <span className="tag" key={i}>
          <RichText value={tag} />
        </span>
      ))}
    </div>
  );
}
