"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { mainNav, site } from "@/data/site";

export function HeaderFallback() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-3 sm:h-[4.5rem] sm:px-6">
        <Logo />
      </div>
    </header>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenPath(null);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-3 sm:h-[4.5rem] sm:px-6">
        <Logo />
        <nav className="ml-6 hidden items-center gap-1 md:flex" aria-label="Main">
          {mainNav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber ${
                  active
                    ? "bg-forest-soft text-forest"
                    : "text-ink-soft hover:bg-cream-dark hover:text-forest"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden h-11 items-center gap-2 rounded-full bg-amber px-4 text-sm font-bold text-forest-deep transition hover:bg-amber-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber sm:inline-flex"
          >
            <PhoneIcon />
            {site.phone}
          </a>
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="grid h-11 w-11 place-items-center rounded-full bg-amber text-forest-deep transition hover:bg-amber-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber sm:hidden"
          >
            <PhoneIcon />
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-forest md:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpenPath((current) => (current === pathname ? null : pathname))}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      {open ? (
        <nav id="site-menu" aria-label="Mobile" className="border-t border-line bg-cream px-3 py-3 md:hidden">
          <ul className="flex flex-col gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenPath(null)}
                    className={`flex h-12 items-center rounded-2xl px-3 text-base font-bold ${
                      active ? "bg-forest-soft text-forest" : "text-ink hover:bg-cream-dark"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function isActive(pathname: string, href: string) {
  if (href === "/trailers") {
    return pathname === "/trailers" || pathname.startsWith("/trailers/");
  }
  return pathname === href;
}
