import type { Metadata } from "next";
import Link from "next/link";
import { FlowDemo } from "@/components/flow-demo";

export const metadata: Metadata = {
  title: "Joining as a Friend, without the detour",
  description:
    "A usability test of the Royal Ballet and Opera website with four participants, and a working before-and-after prototype of its joining process.",
};

const giftAidRules = "https://www.gov.uk/guidance/gift-aid-declarations-claiming-tax-back-on-donations";

const facts = [
  { label: "My role", value: "Planning, running the sessions, analysis, redesign and prototype" },
  { label: "Method", value: "Four moderated, remote think-aloud sessions, after a pilot" },
  { label: "When", value: "Tested in spring 2025 for my MSc, prototype built in 2026" },
  { label: "Tools", value: "Zoom, Dovetail, Next.js, TypeScript, Motion, Claude Code" },
];

const findings = [
  {
    stat: "2 of 4",
    title: "could tell it was a charity",
    body: "Everyone said they'd go to the About pages to learn about the organisation, but those didn't make it clear. One person only found out by chance, from the small print in the footer.",
  },
  {
    stat: "4 of 4",
    title: "went to “Who's Who” first",
    body: "It's where you'd expect to find the director of the Royal Ballet. The answer was on one of three About pages with very similar names.",
  },
  {
    stat: "3–5 min",
    title: "to become a Friend",
    body: "Donating took two or three steps. Becoming a Friend added a basket with four other things to buy, an account and a home address.",
  },
  {
    stat: "4 of 4",
    title: "didn't know what Gift Aid was",
    body: "It lets UK charities claim back the tax on a donation. The page said £120 would become £150, but not where the extra money comes from. What people were agreeing to was in small print under the button.",
  },
];

const changes = [
  ["Half the participants couldn't tell it was a charity", "It's the first thing the page says"],
  ["“Become a member” and “Friends area” were hard to tell apart", "One page, called “Become a Friend”"],
  ["The basket suggested four more things to buy", "No basket: one membership, one price"],
  ["Joining needed an account. Donating didn't", "You continue as a guest"],
  ["A few people didn't want to give their home address", "It's optional, unless you add Gift Aid"],
  ["Nobody knew what Gift Aid was", "What it is, who pays and what you're agreeing to, all next to the tick box"],
];

export default function CaseStudy() {
  return (
    <article className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
      <Link href="/#work" className="text-sm text-muted underline underline-offset-4 hover:text-white">
        ← All work
      </Link>

      <header className="mt-6 max-w-3xl">
        <p className="text-sm text-lilac">Usability testing · Interactive prototype</p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight text-white text-balance sm:text-5xl">
          Joining as a Friend, without the detour
        </h1>
        <p className="mt-6 text-lg">
          I watched four people use the Royal Ballet and Opera website to learn about it, donate, and become a Friend, its
          paid membership. Donating was quick. Becoming a Friend wasn&apos;t, so I rebuilt that part as a working
          prototype.
        </p>
        <a
          href="#prototype"
          className="mt-8 inline-block rounded-full bg-pink px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
        >
          Try the prototype
        </a>
      </header>

      <dl className="mt-12 grid gap-x-8 gap-y-5 border-y border-white/10 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm text-lilac">{fact.label}</dt>
            <dd className="mt-1 text-sm">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <Section title="The question">
        <p>
          The Royal Ballet and Opera is a charity, and its website has several jobs at once: selling tickets, introducing
          the ballet and opera companies, and asking for support. My brief was to find out whether someone new to it could
          work out what the organisation is, find specific facts, and support it with a donation or as a Friend.
        </p>
        <p>
          None of the four participants knew the website. They shared their screens and thought aloud while they worked
          through short tasks, such as “When was the Royal Opera created?” I worded the donation task without the word
          “donate”, to see whether they&apos;d find it on their own. Afterwards I went back through every recording by hand,
          because I didn&apos;t want to rely on an AI summary alone.
        </p>
      </Section>

      <Section title="What I found" wide>
        <ul className="grid gap-4 sm:grid-cols-2">
          {findings.map((finding) => (
            <li key={finding.title} className="glass p-6">
              <p className="text-3xl font-semibold text-white">{finding.stat}</p>
              <p className="mt-1 font-medium text-pink">{finding.title}</p>
              <p className="mt-3 text-sm leading-relaxed">{finding.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl leading-relaxed">
          Everyone reached the checkout in the end, and they liked how the site looked. But two of the four called out steps
          in joining that they didn&apos;t think were needed, so that&apos;s where I started.
        </p>
      </Section>

      <Section title="Try it: before and after" id="prototype" wide>
        <p className="max-w-3xl leading-relaxed">
          “Before” is a simplified rebuild of the joining process participants went through, with a made-up theatre.
          “After” is my redesign. The notes say what I saw in testing at each step, and what I changed.
        </p>
        <div className="mt-8">
          <FlowDemo />
        </div>
      </Section>

      <Section title="What changed, and why" wide>
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-lilac">
              <tr>
                <th scope="col" className="w-1/2 px-4 py-3 font-medium sm:px-6">
                  What I saw
                </th>
                <th scope="col" className="px-4 py-3 font-medium sm:px-6">
                  What I changed
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {changes.map(([saw, changed]) => (
                <tr key={saw}>
                  <td className="px-4 py-4 align-top sm:px-6">{saw}</td>
                  <td className="px-4 py-4 align-top text-white sm:px-6">{changed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 max-w-3xl space-y-4 leading-relaxed">
          <p>
            The address was the hardest call. A few participants didn&apos;t want to give it, but{" "}
            <a href={giftAidRules} className="text-white underline underline-offset-4 hover:text-pink">
              a charity can&apos;t claim Gift Aid without it
            </a>
            . So it&apos;s only required once you tick Gift Aid, and the form tells you why.
          </p>
          <p>
            I also designed for things going wrong. If something&apos;s missing, the form says what and takes you to it. If
            the card is declined, you&apos;re told you haven&apos;t been charged, and you keep everything you typed.
          </p>
        </div>
      </Section>

      <Section title="What I'd do next">
        <p>
          <strong className="text-white">Test my version with people.</strong> It answers what I saw, but I haven&apos;t
          watched anyone use it yet. I&apos;d give people the same joining task on both versions and compare how many finish,
          how long it takes, and where they hesitate.
        </p>
        <p>
          <strong className="text-white">Measure it live.</strong> On a real site, I&apos;d track where people drop out at
          each step and release the change behind a feature flag, so the old version is one switch away if the numbers get
          worse.
        </p>
        <p>
          <strong className="text-white">Recruit the right people.</strong> My participants were friends and family, and
          there were only four of them. That&apos;s enough to find clear problems, but not to say how common they are. Next
          time I&apos;d recruit people who go to the ballet or opera.
        </p>
      </Section>

      <p className="mt-16 max-w-3xl border-t border-white/10 pt-6 text-sm text-muted">
        This is an independent student project. It isn&apos;t affiliated with or endorsed by the Royal Ballet and Opera, and
        Northgate Theatre is fictional. The website may have changed since I tested it in 2025.
      </p>
    </article>
  );
}

type SectionProps = { title: string; id?: string; wide?: boolean; children: React.ReactNode };

function Section({ title, id, wide, children }: SectionProps) {
  return (
    <section id={id} className="mt-16 scroll-mt-24 sm:mt-20">
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <div className={`mt-5 ${wide ? "" : "max-w-3xl space-y-4 leading-relaxed"}`}>{children}</div>
    </section>
  );
}
