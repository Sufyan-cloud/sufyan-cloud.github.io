import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArtGrid } from "@/components/art-grid";
import { Changes, Facts, Section } from "@/components/case-study";
import { Clip } from "@/components/clip";
import { site } from "@/lib/site";
import calendar from "./images/calendar.webp";
import game from "./images/game.webp";
import horror from "./images/horror.webp";
import march from "./images/march.webp";
import myList from "./images/my-list.webp";
import phoneCalendar from "./images/phone-2.webp";
import phoneHome from "./images/phone-1.webp";
import phoneList from "./images/phone-3.webp";
import similar from "./images/similar.webp";
import studio from "./images/studio.webp";
import whatsNew from "./images/whats-new.webp";
import wireCalendar from "./images/wire-calendar.webp";
import wireGame from "./images/wire-game.webp";

export const metadata: Metadata = {
  title: "A year of games, drawn as a landscape",
  description:
    "Game Ahead is a live calendar of upcoming video games. How I took it from MSc wireframes to a site that updates itself every morning.",
};

const facts = [
  { label: "My role", value: "Structure, user flow, wireframes, visual design and build" },
  { label: "When", value: "Designed in 2024 for my MSc, built in 2026" },
  { label: "Tools", value: "Axure RP, Next.js, TypeScript, Tailwind CSS, Claude Code" },
  { label: "Data", value: "About 1,200 games, from Wikipedia's release lists" },
];

const versions: { page: string; wireframe: Picture; live: Picture }[] = [
  {
    page: "Calendar",
    wireframe: { src: wireCalendar, alt: "Wireframe of the calendar: tick boxes down the side, and a grid of equal grey boxes, each with a small date." },
    live: { src: calendar, alt: "The live calendar in March 2027: large day numbers, a few big posters such as Kirby and the World Beyond, and smaller cards around them." },
  },
  {
    page: "Game page",
    wireframe: { src: wireGame, alt: "Wireframe of a game page for Final Fantasy VII Rebirth: a trailer, a description, tags, and buttons for wishlist and ignore." },
    live: { src: game, alt: "The live page for The Duskbloods: teal artwork across the top, and a paper calendar leaf showing 18 March 2027, in 93 days." },
  },
];

const changes = [
  ["Nine equal boxes on a page", "The games people read about most get a poster. The rest get a small card"],
  ["Tick boxes for each year", "The mountains. Click one to go to that week"],
  ["“TBD” in place of a date", "Their own section, in silver, until a date gives them a colour"],
  ["Six links in the menu", "Two. The calendar is the home page"],
  ["An account to keep a wishlist", "A list that needs no account. It's kept in your browser"],
];

const thoughts: { thought: string; answer: string; picture: Picture }[] = [
  {
    thought: "Hmm, I wonder what horror games are coming out",
    answer: "Type “horror games” and the mountains shrink to just those. The whole year stays behind them as a faint outline.",
    picture: { src: horror, alt: "The landscape after searching for horror games: small bright hills in front of the faded mountains of the full year." },
  },
  {
    thought: "Whoa, that's a huge list",
    answer: "Games are grouped by day, and only the best-known ones get a poster. That gives you somewhere to start.",
    picture: { src: march, alt: "Thursday 4 March: a large poster for Kirby and the World Beyond, and nine small cards for the other games that day." },
  },
  {
    thought: "I wonder what my favourite publisher is up to",
    answer: "Every studio's name is a link to its games. These are FromSoftware's.",
    picture: { src: studio, alt: "The calendar filtered to FromSoftware: The Duskbloods on 18 March 2027, and Armored Core: Prisoner's Vigil with no date yet." },
  },
  {
    thought: "I wonder if there are more games like this",
    answer: "Four more of the same kind. Sharing a rare genre counts for more than sharing a common one.",
    picture: { src: similar, alt: "Under Until Dawn 2, four more games like it: Resident Evil Veronica, Silent Hill, Alien: Isolation 2 and Amnesia: The Bunker, all with the horror artwork." },
  },
];

const checks = [
  { name: "On a phone", text: "The landscape folds into a strip at the top, so you always know where you are in the year." },
  { name: "With a keyboard", text: "Two skip links take you past the menu and the filters, straight to the first game." },
  { name: "Without motion", text: "If your device asks for less movement, everything appears in place at once." },
  { name: "In every colour", text: "Text keeps enough contrast to read (WCAG AA) in all twelve months." },
];

const routine = [
  { step: "Read", text: "A script reads three of Wikipedia's release lists, as they are today and as they were one, two, three and four weeks ago." },
  { step: "Compare", text: "Whatever is different is what's new: games added, dates set, dates moved." },
  { step: "Check", text: "If something looks wrong, like a list that has suddenly shrunk, it stops. The site stays as it was." },
  { step: "Publish", text: "If all is well, it builds every page again, about 1,250 of them." },
];

export default function GameAhead() {
  return (
    <article className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
      <Link href="/#work" className="text-sm text-muted underline underline-offset-4 hover:text-white">
        ← All work
      </Link>

      <header className="mt-6 max-w-3xl">
        <p className="text-sm text-lilac">Information architecture · Live web app</p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight text-white text-balance sm:text-5xl">
          A year of games, drawn as a landscape
        </h1>
        <p className="mt-6 text-lg">
          Game Ahead is a calendar of upcoming video games. Mountains are busy weeks, stars are games without a date, and
          every month has its own colour. I designed the first version as wireframes for my MSc, then built it as a live
          site that updates itself every morning.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.gameAhead} className="rounded-full bg-pink px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5">
            Open Game Ahead
          </a>
          <a href={site.gameAheadCode} className="rounded-full border border-white/25 px-6 py-3 font-medium text-white transition-colors hover:border-lilac hover:text-lilac">
            See the code
          </a>
        </div>
      </header>

      <div className="mt-12">
        <Clip
          src="/work/game-ahead/clip.mp4"
          poster="/work/game-ahead/clip.webp"
          width={1280}
          height={800}
          label="Game Ahead in use. The mountains shrink when Horror is chosen, then the page moves through the months, from blue January to the silver games without a date."
        >
          Choosing Horror shrinks the mountains. Further down, the sun moves through the year with you, and sets when you
          reach the games without a date.
        </Clip>
      </div>

      <Facts facts={facts} />

      <Section title="From wireframe to live site" wide>
        <p className="max-w-3xl leading-relaxed">
          My wireframes had the right parts: a calendar, filters, a page for each game and a wishlist. But everything had
          the same weight. To find out when the busy weeks were, you had to read every box.
        </p>
        {versions.map(({ page, wireframe, live }) => (
          <div key={page} className="mt-8 grid gap-4 sm:grid-cols-2">
            <Shot {...wireframe} caption={`${page}, 2024`} />
            <Shot {...live} caption={`${page}, 2026`} />
          </div>
        ))}
        <div className="mt-8">
          <Changes from="In the wireframes" to="On the live site" rows={changes} />
        </div>
      </Section>

      <Section title="Answering my own user flow" wide>
        <p className="max-w-3xl leading-relaxed">
          In my user flow, I wrote down what someone might be thinking at each step. Two years later, those thoughts became
          my checklist for the live site.
        </p>
        <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {thoughts.map(({ thought, answer, picture }) => (
            <li key={thought} className="flex flex-col">
              <p className="relative mb-5 w-fit rounded-2xl bg-lilac px-4 py-2.5 font-medium text-ink after:absolute after:-bottom-2 after:left-6 after:border-x-8 after:border-t-8 after:border-x-transparent after:border-t-lilac">
                “{thought}”
              </p>
              <Shot {...picture} />
              <p className="mt-4 text-sm leading-relaxed">{answer}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="One rule for every picture" wide>
        <p className="max-w-3xl leading-relaxed">
          Official artwork belongs to the publishers, so I couldn&apos;t use it. Instead, every picture is drawn in code and
          follows one rule: <strong className="text-white">colour tells you when, and shape tells you what</strong>.
        </p>
        <div className="glass mt-8 p-4 sm:p-8">
          <ArtGrid />
        </div>
      </Section>

      <Section title="Dates move, so I drew that too" wide>
        <p className="max-w-3xl leading-relaxed">
          Release dates often start out vague, and they slip. On the What&apos;s new page, a hollow bar is the old plan and
          a dot is an exact day, so you can see “some time in 2027” become 18 March. If a game on your list moves, the list
          tells you.
        </p>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.091fr_1fr]">
          <Shot
            src={whatsNew}
            alt="What's new: a chart with months across the top. The Duskbloods goes from a long hollow bar for 2027 to a single dot on 18 March."
            className="max-sm:aspect-square max-sm:object-cover max-sm:object-left"
          />
          <Shot
            src={myList}
            alt="My list: large countdowns of 31, 70 and 93 days beside each saved game. The Duskbloods has a yellow note saying it has a date now."
          />
        </div>
      </Section>

      <Section title="It has to work for everyone" wide>
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {[
              { src: phoneHome, alt: "The home page on a phone, with the landscape above the search box." },
              { src: phoneCalendar, alt: "March on a phone. The landscape is now a thin strip at the top." },
              { src: phoneList, alt: "My list on a phone, with a countdown beside each game." },
            ].map(({ src, alt }) => (
              <Image key={alt} src={src} alt={alt} placeholder="blur" className="rounded-xl border-2 border-white/20 sm:rounded-3xl sm:border-4" />
            ))}
          </div>
          <dl className="space-y-5">
            {checks.map(({ name, text }) => (
              <div key={name}>
                <dt className="font-medium text-white">{name}</dt>
                <dd className="mt-1 text-sm leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section title="It looks after itself" wide>
        <p className="max-w-3xl leading-relaxed">Every morning, without me:</p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {routine.map(({ step, text }, i) => (
            <li key={step} className="glass p-6">
              <p className="text-lg font-semibold text-white">
                <span className="mr-2 text-pink">{i + 1}</span>
                {step}
              </p>
              <p className="mt-2 text-sm leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="What I left out">
        <p>
          <strong className="text-white">Prices, editions and pre-orders.</strong> My user flow ended with a pre-order, but I
          didn&apos;t find an open source for shop details that I could rely on.
        </p>
        <p>
          <strong className="text-white">Trailers and system requirements.</strong> They&apos;re kept up to date elsewhere, so
          each game page links to YouTube, and to Steam if the game is coming to PC.
        </p>
        <p>
          <strong className="text-white">Reviews and comments.</strong> They need accounts, a server, and someone to look
          after what people post.
        </p>
      </Section>

      <Section title="What I'd do next">
        <p>
          <strong className="text-white">Watch people use it.</strong> Nobody has tested the live version yet. I&apos;d ask
          people to find a quiet week in spring, and see whether the mountains make sense without being explained.
        </p>
        <p>
          <strong className="text-white">Let people follow a studio.</strong> My wireframes had lists of saved developers and
          publishers. For now, you can only save games.
        </p>
      </Section>

      <p className="mt-12">
        <a href={site.gameAhead} className="inline-block rounded-full bg-pink px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5">
          Open Game Ahead
        </a>
      </p>

      <p className="mt-16 max-w-3xl border-t border-white/10 pt-6 text-sm text-muted">
        Release dates come from{" "}
        <a href="https://en.wikipedia.org/wiki/List_of_video_games_released_in_2027" className="underline underline-offset-4 hover:text-white">
          Wikipedia
        </a>{" "}
        and are shared under{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" className="underline underline-offset-4 hover:text-white">
          CC BY-SA 4.0
        </a>
        . Game names belong to their owners, and Game Ahead isn&apos;t connected to any of them. The pictures show the site on
        15 December 2026.
      </p>
    </article>
  );
}

type Picture = { src: StaticImageData; alt: string };

/** A framed picture, with an optional label under it */
function Shot({ src, alt, caption, className = "" }: Picture & { caption?: string; className?: string }) {
  return (
    <figure className="min-w-0">
      <Image src={src} alt={alt} placeholder="blur" className={`w-full rounded-xl border border-white/10 ${className}`} />
      {caption && <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
