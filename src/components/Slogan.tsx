import { site } from "@/data/site";

export function Slogan({ className = "" }: { className?: string }) {
  return <p className={className}>{site.slogan}</p>;
}
