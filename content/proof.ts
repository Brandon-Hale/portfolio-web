import type { ProofStat } from "./types";

/**
 * The proof row. Every figure here must be defensible in an interview — these
 * are drawn from the resume, not estimated.
 */
export const proof: ProofStat[] = [
  { id: "members", value: "1.3M+", label: "myRAC members served while at RAC" },
  { id: "uptime", value: "99.9%", label: "uptime across 5+ enterprise apps" },
  { id: "deploys", value: "80%", label: "faster deployments via CI/CD" },
  { id: "queries", value: "45%", label: "faster queries after schema redesign" },
];
