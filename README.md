# Portfolio

The portfolio of Sufiyyan Panezai, UI/UX designer and front-end developer. Built with Next.js (exported as a static
site), TypeScript, Tailwind CSS and Motion.

**Live at [sufyan-cloud.github.io](https://sufyan-cloud.github.io)**

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to out/
```

Pushing to `main` publishes the site: GitHub Actions checks, builds and deploys it (`.github/workflows/deploy.yml`).

## How it's put together

| File | What it does |
| --- | --- |
| `app/page.tsx` | Home page |
| `app/work/game-ahead/page.tsx` | Case study: [Game Ahead](https://github.com/Sufyan-cloud/game-ahead), from card sorts and wireframes to a live web app |
| `app/work/becoming-a-friend/page.tsx` | Case study: a usability test, and the joining process rebuilt as a prototype |
| `public/playstation-history/` | My MSc web coursework from 2025: a PlayStation history site, hand-coded in HTML, CSS and JavaScript |
| `components/case-study.tsx` | Pieces both case studies share |
| `components/clip.tsx` | A silent clip with a pause button |
| `components/art-grid.tsx` | Game Ahead's colour and shape rule as a picture |
| `components/card-sorts.tsx` | The two card sorts, drawn as groups of cards |
| `components/diagram.tsx` | A diagram, or the part that's readable at this size, linked to the whole one |
| `lib/friend-flow.ts` | Both joining flows as plain data: steps, fields and research notes |
| `components/flow-demo.tsx` | The prototype's logic: current step, checking fields, the simulated payment |
| `components/flow-steps.tsx` | The prototype's screens (the fictional theatre site) |
| `components/pen-path.tsx` | Hero artwork, animated with CSS only |
| `app/globals.css` | Colours, the glass card, focus style and reduced motion |

## Decisions worth knowing

- **The flows are data.** "Before" and "after" are two lists of steps rendered by the same component, so they can't
  drift apart, and the step and field counts on the page are calculated instead of typed in.
- **Focus follows the visitor.** Each new step moves focus to its heading, and a failed check moves it to the first
  problem. Loading the page never takes focus.
- **The address depends on Gift Aid.** It's optional until Gift Aid is ticked, because
  [a declaration must include the donor's home address](https://www.gov.uk/guidance/gift-aid-declarations-claiming-tax-back-on-donations).
- **The clip behaves.** It plays only while it's on screen, always has a pause button, and waits to be started on devices
  that ask for less motion.
- **`/game-ahead/` is taken.** Game Ahead is published from its own repository at that address, so its case study keeps its
  files in `public/work/game-ahead/`.
- **The PlayStation site stays as it was handed in.** It was on Glitch, which stopped hosting projects in July 2025. Only
  its links changed: pictures load from `images/` instead of Glitch, the menu script's address is relative, the tab icon
  (Glitch's own) is gone, and the first video, which PlayStation made private, is the same video from PlayStation
  Canada's channel. Don't tidy its code or fix it for phones here: the point is that it's my own hand-written work.
  ESLint skips it.
- **Nothing is sent anywhere.** There's no server, no analytics and no real payment. The password box is masked with CSS
  so browsers don't offer to save a made-up password.
