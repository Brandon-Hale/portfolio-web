import { marquee } from "@/content";
import { Marquee } from "../Marquee";

export function Ticker() {
  return <Marquee items={marquee} />;
}
