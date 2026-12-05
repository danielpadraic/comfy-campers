import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Slogan } from "@/components/Slogan";
import { footerNav, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t-4 border-amber bg-forest-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo tone="cream" />
          <Slogan className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-cream" />
          <p className="mt-3 max-w-xs text-sm leading-6 text-cream/75">
            Stay on the lot in Nampa, or tow a trailer out of town.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-amber">Explore</p>
          <ul className="mt-3">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-sm font-semibold hover:text-amber"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-amber">Pickup</p>
          <address className="mt-4 text-sm leading-6 not-italic">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block min-h-11 py-2 leading-6 hover:text-amber"
            >
              {site.street}
              <br />
              {site.cityLine}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </address>
          <p className="mt-2 text-sm leading-6 text-cream/75">{site.hours}</p>
          <p className="text-sm leading-6 text-cream/75">{site.hoursNote}</p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-amber">Talk to us</p>
          <a
            href={site.phoneHref}
            className="mt-4 inline-flex min-h-11 items-center text-lg font-bold hover:text-amber"
          >
            {site.phone}
          </a>
          <a
            href={site.emailHref}
            className="inline-flex min-h-11 items-center text-sm font-semibold break-words hover:text-amber"
          >
            {site.email}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 {site.name}</p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
