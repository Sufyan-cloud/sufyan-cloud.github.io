import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          Designed and built by {site.name} with Next.js, TypeScript, Tailwind CSS and Motion.
        </p>
        <ul className="flex gap-5">
          <li>
            <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-white">
              Email
            </a>
          </li>
          <li>
            <a href={site.linkedin} className="underline underline-offset-4 hover:text-white">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
