import { site } from "@/data/site";

export function Slogan({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      {site.slogan.map((word, index) => (
        <span key={word}>
          {index > 0 ? (
            <span className="px-[0.45em] text-amber" aria-hidden="true">
              ·
            </span>
          ) : null}
          {word}
        </span>
      ))}
    </p>
  );
}
