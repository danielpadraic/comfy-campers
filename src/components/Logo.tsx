import Image from "next/image";
import Link from "next/link";

export function Logo({ tone = "forest" }: { tone?: "forest" | "cream" }) {
  const wordmark = tone === "cream" ? "text-cream" : "text-forest";

  return (
    <Link
      href="/"
      className={`inline-flex min-w-0 items-center gap-2 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber ${wordmark}`}
    >
      <Image
        src="/logo.png"
        alt=""
        width={520}
        height={520}
        priority
        className="h-11 w-11 shrink-0 sm:h-12 sm:w-12"
      />
      <span className="font-display text-[1.05rem] leading-none tracking-tight sm:text-[1.35rem]">
        Comfy Campers
      </span>
    </Link>
  );
}
