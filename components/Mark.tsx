import Image from "next/image";
import type { Mark as MarkData } from "@/content/types";

/** A logo slot. Falls back to typographic initials when no logo file is set.
 *  Decorative next to a visible org name, so the image carries an empty alt. */
export function Mark({ mark, small = false }: { mark: MarkData; small?: boolean }) {
  const className = small ? "mark mark--sm" : "mark";
  return (
    <span className={className} aria-hidden="true">
      {mark.logo ? (
        <Image src={mark.logo} alt="" width={56} height={56} />
      ) : (
        mark.initials
      )}
    </span>
  );
}
