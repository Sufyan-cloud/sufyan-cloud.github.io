// Game Ahead's rule in one picture: the same shapes in different months, and different shapes in the same month.
// The artwork is cut from the live site (public/work/game-ahead/art.svg), and the colours use its formula.

const months: [name: string, hue: number, strength?: number][] = [
  ["Jan", 250],
  ["Mar", 190],
  ["May", 130],
  ["Jul", 70],
  ["Sept", 10],
  ["Nov", 310],
  ["No date", 230, 0.018],
];
const genres: [name: string, shape: string, window: number][] = [
  ["Horror", "horror", 148],
  ["Strategy", "strategy", 260],
  ["Survival", "survival", 96],
];

const tint = (hue: number, strength = 0.13) =>
  ({
    "--tint-back": `oklch(0.33 ${strength * 0.62} ${hue})`,
    "--tint-low": `oklch(0.45 ${strength * 0.8} ${hue})`,
    "--tint-mid": `oklch(0.62 ${strength} ${hue})`,
    "--tint-high": `oklch(0.82 ${strength * 0.9} ${hue})`,
    background: "var(--tint-back)",
  }) as React.CSSProperties;

export function ArtGrid() {
  return (
    <div
      role="img"
      aria-label="A grid of artwork. Each row is a genre with its own shapes: eyes in the dark for horror, hexagons for strategy, pine trees for survival. Each column is a month with its own colour, from blue in January through green and gold to purple in November. Games with no date are silver."
      className="grid grid-cols-7 gap-1.5 text-center text-xs sm:grid-cols-[auto_repeat(7,1fr)] sm:gap-2.5 sm:text-sm"
    >
      <span className="max-sm:hidden" />
      {months.map(([name]) => (
        <span key={name} className="self-end leading-tight">
          {name}
        </span>
      ))}
      {genres.map(([genre, shape, x]) => (
        <Row key={genre} genre={genre}>
          {months.map(([name, hue, strength]) => (
            <svg key={name} viewBox={`${x} 4 112 112`} className="aspect-square w-full rounded-md sm:rounded-xl" style={tint(hue, strength)}>
              <use href={`/work/game-ahead/art.svg#${shape}`} />
            </svg>
          ))}
        </Row>
      ))}
    </div>
  );
}

function Row({ genre, children }: { genre: string; children: React.ReactNode }) {
  return (
    <>
      <span className="pr-3 text-left max-sm:col-span-7 max-sm:pt-2 sm:self-center">{genre}</span>
      {children}
    </>
  );
}
