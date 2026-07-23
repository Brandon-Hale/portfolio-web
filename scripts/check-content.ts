/**
 * Build-time guard: fails the production build while any placeholder copy
 * survives in content/. The prototype marks every gap with an orange `.todo`
 * span; those gaps are Brandon's to fill, and the print CV is the only CV
 * artefact, so shipping placeholder copy would ship a broken CV.
 *
 * Set ALLOW_PLACEHOLDER_CONTENT=true to downgrade to a warning (used for local
 * preview builds while the content is still being filled in).
 */
import { siteContent, collectTodos, profile } from "../content";

const PLACEHOLDER_CONTACTS: { label: string; value: string; hint: string }[] = [
  { label: "profile.email", value: profile.email, hint: "you@example.com" },
  { label: "profile.github", value: profile.github, hint: "https://github.com/" },
  { label: "profile.linkedin", value: profile.linkedin, hint: "https://www.linkedin.com/" },
];

function findPlaceholderContacts(): string[] {
  return PLACEHOLDER_CONTACTS.filter((c) => c.value.trim() === c.hint).map(
    (c) => `${c.label}: still ${c.hint}`,
  );
}

const gaps = [...collectTodos(siteContent), ...findPlaceholderContacts()];

if (gaps.length === 0) {
  console.log("content check: no placeholder copy found.");
  process.exit(0);
}

const allow = process.env.ALLOW_PLACEHOLDER_CONTENT === "true";
const heading = `content check: ${gaps.length} placeholder${gaps.length === 1 ? "" : "s"} still present`;

if (allow) {
  console.warn(`\n${heading} (allowed via ALLOW_PLACEHOLDER_CONTENT):`);
  for (const gap of gaps) console.warn(`  · ${gap}`);
  console.warn("");
  process.exit(0);
}

console.error(`\n${heading}. Fill these before a production build:`);
for (const gap of gaps) console.error(`  · ${gap}`);
console.error(
  "\n(Set ALLOW_PLACEHOLDER_CONTENT=true to build anyway for local preview.)\n",
);
process.exit(1);
