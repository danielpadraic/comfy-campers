import type { Metadata } from "next";
import Link from "next/link";
import { amberButtonClass, outlineButtonClass } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start px-4 py-20 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-deep">404</p>
      <h1 className="mt-3 font-display text-5xl leading-tight text-forest">
        That page isn&apos;t on the lot.
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        The link might be old. The trailers are still here.
      </p>
      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link href="/trailers" className={amberButtonClass}>
          Browse Trailers
        </Link>
        <Link href="/" className={outlineButtonClass}>
          Back home
        </Link>
      </div>
    </div>
  );
}
