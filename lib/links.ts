/**
 * Anchor targeting. In-page anchors stay in the tab; anything that leaves the
 * site opens in a new one, so a visitor never loses their place on the page.
 */

/**
 * True for destinations that leave the site. In-page anchors do not, and
 * `mailto:` hands off to a mail client rather than opening a page.
 */
export function isExternal(href: string): boolean {
  return !href.startsWith("#") && !href.startsWith("mailto:");
}

interface TargetProps {
  target?: "_blank";
  rel?: "noreferrer";
}

/** Spread onto an anchor to open external destinations in a new tab. */
export function targetProps(href: string): TargetProps {
  return isExternal(href) ? { target: "_blank", rel: "noreferrer" } : {};
}
