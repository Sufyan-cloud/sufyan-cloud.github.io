// Game Ahead's two card sorts, drawn as groups with cards under them. Each step to the right is one level deeper.
// My report describes the pattern without numbers, so this is a sketch, and the page says so. Both show 18 cards.

type Group = { name?: string; cards: number[]; deep?: boolean };

const first: Group[] = [
  { name: "Upcoming games", cards: [0, 0, 1, 1, 2, 2, 3, 3], deep: true },
  { cards: [0, 0, 0, 0, 0] },
  { cards: [0, 0, 0, 0, 0] },
  { name: "Your own group", cards: [] },
];
const second: Group[] = Array.from({ length: 6 }, () => ({ cards: [0, 0, 0] }));

export function CardSorts() {
  return (
    <div className="glass p-5 sm:p-8">
      <div className="grid gap-10 md:grid-cols-2 md:gap-12">
        <Sort
          title="First card sort"
          groups={first}
          columns="grid-cols-[1.9fr_1fr_1fr_1.2fr]"
          alt="Four groups. Upcoming games has a long trail of cards under it, going four levels deep. Two others have a short pile each. The group marked “your own group” is empty."
        >
          People could use my groups or make their own. Many put every card in mine, and “Upcoming games” ended up several
          levels deep.
        </Sort>
        <Sort title="Second card sort" groups={second} columns="grid-cols-6" alt="Six groups, each with the same number of cards under it.">
          I chose new groups, based on other stores and on what people come to do, and wrote clearer labels. This time the
          cards spread evenly.
        </Sort>
      </div>
      <p className="mt-6 text-sm text-muted">A sketch of the pattern, not exact counts.</p>
    </div>
  );
}

type SortProps = { title: string; groups: Group[]; columns: string; alt: string; children: React.ReactNode };

function Sort({ title, groups, columns, alt, children }: SortProps) {
  return (
    <div>
      <div role="img" aria-label={alt} className={`grid content-start gap-x-2 sm:gap-x-3 md:h-60 ${columns}`}>
        {groups.map(({ name, cards, deep }, i) => (
          <div key={i}>
            <p className="flex h-9 items-end pb-1.5 text-xs leading-tight">{name}</p>
            <div className={`h-6 rounded-md border border-white/40 ${cards.length ? "bg-white/15" : "border-dashed"}`} />
            {cards.map((level, j) => (
              <div
                key={j}
                className={`mt-1.5 h-3.5 rounded ${deep ? "w-[52%] bg-pink" : "w-[94%] bg-lilac"}`}
                style={{ marginLeft: `${6 + level * 14}%` }}
              />
            ))}
          </div>
        ))}
      </div>
      <h3 className="mt-6 text-lg font-semibold text-white md:mt-3">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed">{children}</p>
    </div>
  );
}
