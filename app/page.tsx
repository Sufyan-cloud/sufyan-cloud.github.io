import Image from "next/image";
import Link from "next/link";
import { PenPath } from "@/components/pen-path";
import { site } from "@/lib/site";
import landscape from "./work/game-ahead/images/home.webp";
import playstation from "./work/playstation-history/images/home.webp";

const process = [
  { step: "Research", text: "Interviews and moderated usability tests, so the problem is real before any design." },
  { step: "Prototype", text: "User flows and wireframes first, then interactive prototypes in code." },
  { step: "Test", text: "Watching people use it, with findings backed by what they did, not just what they said." },
  { step: "Build", text: "React, TypeScript and Tailwind, with every state designed: empty, loading, error, done." },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
        <div>
          <p className="text-sm font-medium text-lilac">{site.role}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-white text-balance sm:text-5xl">
            I research, design and build interfaces that people can actually use.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-body">
            I have a BSc in Computing Science and an MSc in Human-Computer Interaction Design. I like working the whole
            way through: find the problem with real people, design the fix, then build it in code.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="rounded-full bg-pink px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5">
              See my work
            </a>
            <a href={site.linkedin} className="rounded-full border border-white/25 px-6 py-3 font-medium text-white transition-colors hover:border-lilac hover:text-lilac">
              LinkedIn
            </a>
          </div>
        </div>
        <PenPath />
      </section>

      <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-10 sm:px-6" aria-labelledby="work-heading">
        <h2 id="work-heading" className="text-2xl font-semibold text-white">
          Selected work
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Link
            href="/work/game-ahead/"
            className="glass group flex flex-col gap-6 p-6 transition-transform hover:-translate-y-1 sm:p-8"
          >
            <Image
              src={landscape}
              alt=""
              className="h-56 w-full rounded-xl border border-white/10 object-cover object-top"
              placeholder="blur"
            />
            <div>
              <p className="text-sm text-lilac">Information architecture · Live web app</p>
              <h3 className="mt-2 text-xl font-semibold text-white">A year of games, drawn as a landscape</h3>
              <p className="mt-3">
                Game Ahead is a calendar of upcoming video games. I took it from card sorts and wireframes to a live
                site that updates itself every day.
              </p>
              <span className="mt-4 inline-block font-medium text-pink">
                Read the case study <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>

          <Link
            href="/work/becoming-a-friend/"
            className="glass group flex flex-col gap-6 p-6 transition-transform hover:-translate-y-1 sm:p-8"
          >
            <StepComparison />
            <div>
              <p className="text-sm text-lilac">Usability testing · Interactive prototype</p>
              <h3 className="mt-2 text-xl font-semibold text-white">Joining as a Friend, without the detour</h3>
              <p className="mt-3">
                I tested the Royal Ballet and Opera website with four people, then rebuilt its joining process as a
                working prototype you can try: three steps instead of six.
              </p>
              <span className="mt-4 inline-block font-medium text-pink">
                Read the case study <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>

          {/* A plain link: the site is static files in public/, not a page of this app. */}
          <a
            href="/playstation-history/"
            className="glass group flex flex-col gap-6 p-6 transition-transform hover:-translate-y-1 sm:p-8 lg:col-span-2 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10"
          >
            <Image
              src={playstation}
              alt=""
              className="h-auto w-full rounded-xl border border-white/10"
              placeholder="blur"
            />
            <div>
              <p className="text-sm text-lilac">Front-end development · MSc coursework</p>
              <h3 className="mt-2 text-xl font-semibold text-white">30 years of PlayStation, coded by hand</h3>
              <p className="mt-3">
                For my MSc web module I built a five-page site about PlayStation: a console timeline, spec tables, a
                searchable list of exclusive games and a quiz. I wrote the HTML, CSS and JavaScript myself. AI only
                suggested a few colours and helped me find bugs.
              </p>
              <p className="mt-3 text-sm text-muted">
                Kept as I handed it in, in May 2025. Best on a computer: making it fit phones was the part I ran out of
                time for.
              </p>
              <span className="mt-4 inline-block font-medium text-pink">
                Visit the site <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </a>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-24 sm:px-6" aria-labelledby="process-heading">
        <h2 id="process-heading" className="text-2xl font-semibold text-white">
          How I work
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item, i) => (
            <li key={item.step} className="glass p-6">
              <span aria-hidden="true" className={`block size-4 rounded-full ring-4 ${i === process.length - 1 ? "bg-lilac ring-lilac/25" : "bg-rose ring-rose/25"}`} />
              <h3 className="mt-5 text-lg font-semibold text-white">{item.step}</h3>
              <p className="mt-2 text-sm leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-24 sm:px-6" aria-labelledby="about-heading">
        <div className="glass grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="about-heading" className="text-2xl font-semibold text-white">
              About me
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed">
              <p>
                I studied Computing Science at the University of Glasgow, then Human-Computer Interaction Design at City
                St George&apos;s, University of London. For my master&apos;s thesis I interviewed ten people about the
                deceptive and attention-grabbing design they run into on social media, and turned what they told me into a
                framework of how those patterns affect trust and well-being.
              </p>
              <p>
                I see good interface design as the bridge between people and what the technology can really do. That&apos;s
                why I care as much about the first usability test as the last line of CSS.
              </p>
            </div>
          </div>
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="text-lilac">Education</dt>
              <dd className="mt-1">MSc Human-Computer Interaction Design, City St George&apos;s, University of London, 2025</dd>
              <dd className="mt-1">BSc Computing Science (with Merit), University of Glasgow, 2023</dd>
            </div>
            <div>
              <dt className="text-lilac">I design and build with</dt>
              <dd className="mt-1">React, TypeScript, Next.js, Tailwind CSS, Motion, Axure RP, Miro, NVivo</dd>
            </div>
            <div>
              <dt className="text-lilac">Get in touch</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-white">
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}

// Small illustration for the case-study card: six steps before, three after.
function StepComparison() {
  return (
    <div className="rounded-xl border border-white/10 bg-ink/50 p-4 sm:p-5 lg:flex lg:h-56 lg:flex-col lg:justify-center" aria-hidden="true">
      {[
        { label: "Before", steps: 6, color: "bg-rose" },
        { label: "After", steps: 3, color: "bg-lilac" },
      ].map((row) => (
        <div key={row.label} className="flex items-center gap-2 py-3 sm:gap-4">
          <span className="w-12 text-sm text-muted">{row.label}</span>
          <div className="flex flex-1 items-center">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="flex flex-1 items-center last:flex-none">
                <span className={`size-3 rounded-full sm:size-4 ${i < row.steps ? row.color : "border border-white/20"}`} />
                {i < 5 && <span className={`h-0.5 flex-1 ${i < row.steps - 1 ? row.color : "bg-white/10"}`} />}
              </span>
            ))}
          </div>
          <span className="w-14 text-right text-sm text-white">{row.steps} steps</span>
        </div>
      ))}
    </div>
  );
}
