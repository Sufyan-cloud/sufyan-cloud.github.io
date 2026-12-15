import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/#about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="font-semibold text-white">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-1 text-sm sm:gap-2">
            {links.map((link) => (
              <li key={link.href} className="hidden sm:block">
                <Link href={link.href} className="rounded-md px-3 py-2 text-body transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${site.email}`}
                className="rounded-full border border-white/20 px-4 py-2 font-medium text-white transition-colors hover:border-pink hover:text-pink"
              >
                Email me
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
