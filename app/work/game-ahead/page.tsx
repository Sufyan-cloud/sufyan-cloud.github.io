import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArtGrid } from "@/components/art-grid";
import { CardSorts } from "@/components/card-sorts";
import { Changes, Facts, Section } from "@/components/case-study";
import { Clip } from "@/components/clip";
import { Diagram } from "@/components/diagram";
import { site } from "@/lib/site";
import calendar from "./images/calendar.webp";
import domainModel from "./images/domain-model.webp";
import game from "./images/game.webp";
import horror from "./images/horror.webp";
import march from "./images/march.webp";
import myList from "./images/my-list.webp";
import phoneCalendar from "./images/phone-2.webp";
import phoneHome from "./images/phone-1.webp";
import phoneList from "./images/phone-3.webp";
import similar from "./images/similar.webp";
import sitemap from "./images/sitemap.webp";
import studio from "./images/studio.webp";
import userFlow from "./images/user-flow.webp";
import whatsNew from "./images/whats-new.webp";
import wireCalendar from "./images/wire-calendar.webp";
import wireGame from "./images/wire-game.webp";

export const metadata: Metadata = {
  title: "A year of games, drawn as a landscape",
  description:
    "Game Ahead is a live calendar of upcoming video games. How I took it from card sorts and wireframes to a live site that updates itself every day.",
};

const facts = [
  { label: "My role", value: "Research, structure, user flow, wireframes, visual design and build" },
  { label: "When", value: "Designed in 2024 for my MSc, built in 2026" },
  { label: "Tools", value: "UXtweak, Miro, Axure RP, Next.js, TypeScript, Tailwind CSS, Claude Code" },
  { label: "Data", value: "About 1,200 games, from Wikipedia's release lists" },
];

// The calendar's filters in my wireframes, before and after two people checked them
const kept = ["Genre", "Release date", "Price", "Edition"];
const removed = ["Publisher", "Developer", "Scope"];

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

// "at" is where the thought sits in the user flow, in percentages
const thoughts: { thought: string; at: [left: number, top: number]; answer: string; picture: Picture }[] = [
  {
    thought: "Hmm, I wonder what horror games are coming out",
    at: [22.3, 5.7],
    answer: "Type “horror games” and the mountains shrink to just those. The whole year stays behind them as a faint outline.",
    picture: { src: horror, alt: "The landscape after searching for horror games: small bright hills in front of the faded mountains of the full year." },
  },
  {
    thought: "Whoa, that's a huge list",
    at: [29.3, 10.2],
    answer: "Games are grouped by day, and only the best-known ones get a poster. That gives you somewhere to start.",
    picture: { src: march, alt: "Thursday 4 March: a large poster for Kirby and the World Beyond, and nine small cards for the other games that day." },
  },
  {
    thought: "I wonder what my favourite publisher is up to",
    at: [47.7, 42.2],
    answer: "Every studio's name is a link to its games. These are FromSoftware's.",
    picture: { src: studio, alt: "The calendar filtered to FromSoftware: The Duskbloods on 18 March 2027, and Armored Core: Prisoner's Vigil with no date yet." },
  },
  {
    thought: "I wonder if there are more games like this",
    at: [70.3, 56.2],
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
          every month has its own colour. I researched and designed the first version for my MSc, then built it as a live
          site that updates itself every day.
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

      <Section title="First, I asked people" wide>
        <p className="max-w-3xl leading-relaxed">
          I compared four game stores, interviewed people about the games they like, and ran two card sorts: people put
          topics into groups, to show me how they&apos;d organise the site.
        </p>
        <div className="mt-8">
          <CardSorts />
        </div>
        <div className="mt-12">
          <Diagram
            src={sitemap}
            alt="The top of the sitemap. Under Home are six menu links: Upcoming Games, Game Release Calendar, Pre-order Games, Latest Game News, My Account and Contact us. Each one's pages are listed below it."
            link="See the whole sitemap"
            view="[--x0:0] [--y0:0] [--x1:0.36] [--y1:0.36] sm:[--x1:1] after:absolute after:inset-x-0 after:bottom-0 after:h-1/3 after:bg-linear-to-t after:from-white"
          />
          <p className="mt-4 max-w-3xl text-sm leading-relaxed">
            <strong className="text-white">The menu that came out of it.</strong> Genre only worked as a filter, so it
            isn&apos;t there. In a tree test, people looked for pages using the menu alone, and it went well.
          </p>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 md:grid-rows-[auto_auto] md:gap-y-4">
          <div className="row-span-2 grid grid-rows-subgrid gap-y-4">
            <Diagram
              src={domainModel}
              alt="Part of the domain model. Upcoming games have restrictions, such as PC exclusive or online only, and PC system requirements, which are minimum or recommended. Both sit in one box, with a pink ring around it."
              link="See the whole domain model"
              view="[--x0:0.21] [--y0:0.105] [--x1:0.625] [--y1:0.565]"
            >
              <span aria-hidden="true" className="absolute left-[38.9%] top-[21.7%] h-[9.7%] w-[18.6%] rounded-2xl border-4 border-rose" />
            </Diagram>
            <div>
              <h3 className="text-lg font-semibold text-white">Two ideas moved together</h3>
              <p className="mt-2 text-sm leading-relaxed">
                People mixed up what a PC needs to run a game with which platforms it&apos;s on. So I put the two in one
                box, and swapped CPU and GPU for “minimum” and “recommended”.
              </p>
            </div>
          </div>
          <div className="row-span-2 grid grid-rows-subgrid gap-y-4">
            <div className="glass flex flex-col justify-center p-5 lg:p-8">
              <p className="font-medium text-white">Calendar filters</p>
              <ul className="mt-3 space-y-2.5">
                {kept.map((name) => (
                  <li key={name} className="rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-white">
                    {name}
                  </li>
                ))}
              </ul>
              <p className="mt-6">Already on the Upcoming Games page</p>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {removed.map((name) => (
                  <li key={name} className="rounded-lg border border-dashed border-pink/70 px-3 py-2.5 text-white line-through lg:px-4 decoration-pink decoration-2">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Three filters went</h3>
              <p className="mt-2 text-sm leading-relaxed">
                Two people checked my wireframes. One pointed out that these three repeated another page, so I took them
                off the calendar. They also said most game launchers have a picture carousel, so the game page got one.
              </p>
            </div>
          </div>
        </div>
      </Section>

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
        <div className="mt-8">
          <Diagram
            src={userFlow}
            alt="The whole user flow, from start to end. It splits into searching and browsing the calendar, meets again at a game's page, and can loop through similar games before ending at a pre-order. Pink numbers mark the four thoughts below."
            link="See the whole user flow"
            view="bg-[#f2f2f2] [--x0:0] [--y0:-0.04] [--x1:1] [--y1:1.02] lg:[--y1:1.1]"
          >
            {thoughts.map(({ thought, at: [left, top] }, i) => (
              <Marker key={thought} className="absolute -translate-1/2 max-sm:size-4 max-sm:text-[0.625rem]" style={{ left: `${left}%`, top: `${top}%` }}>
                {i + 1}
              </Marker>
            ))}
          </Diagram>
        </div>
        <ol className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {thoughts.map(({ thought, answer, picture }, i) => (
            <li key={thought} className="flex flex-col">
              <p className="relative mb-5 ml-3 w-fit rounded-2xl bg-lilac px-4 py-2.5 font-medium text-ink after:absolute after:-bottom-2 after:left-6 after:border-x-8 after:border-t-8 after:border-x-transparent after:border-t-lilac">
                <Marker className="absolute -left-3 -top-3">{i + 1}</Marker>“{thought}”
              </p>
              <Shot {...picture} />
              <p className="mt-4 text-sm leading-relaxed">{answer}</p>
            </li>
          ))}
        </ol>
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
        <p className="max-w-3xl leading-relaxed">Every day, without me:</p>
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

/** A number that links a thought to its place in the user flow. Screen readers get the same from the list and the description. */
function Marker({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-6 place-items-center rounded-full bg-pink text-xs font-semibold text-ink ring-2 ring-ink ${className}`}
      {...props}
    />
  );
}
