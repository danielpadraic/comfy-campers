import Link from "next/link";
import { site } from "@/data/site";
import { outlineButtonClass } from "@/lib/ui";

export function AboutSnippet() {
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16 lg:py-24">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-deep">About us</p>
        <h2 className="mt-3 text-balance font-display text-4xl leading-tight text-forest sm:text-5xl">
          A Nampa family that grew up camping.
        </h2>
      </div>
      <div>
        <p className="text-pretty text-lg leading-relaxed text-ink-soft">{site.about}</p>
        <Link href="/about" className={`${outlineButtonClass} mt-6`}>
          About us
        </Link>
      </div>
    </section>
  );
}
