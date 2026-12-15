// Pieces that every case study shares, so they all read the same way.

type SectionProps = { title: string; id?: string; wide?: boolean; children: React.ReactNode };

export function Section({ title, id, wide, children }: SectionProps) {
  return (
    <section id={id} className="mt-16 scroll-mt-24 sm:mt-20">
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <div className={`mt-5 ${wide ? "" : "max-w-3xl space-y-4 leading-relaxed"}`}>{children}</div>
    </section>
  );
}

export function Facts({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <dl className="mt-12 grid gap-x-8 gap-y-5 border-y border-white/10 py-6 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="text-sm text-lilac">{fact.label}</dt>
          <dd className="mt-1 text-sm">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Two columns: how it was, and what I did about it */
export function Changes({ from, to, rows }: { from: string; to: string; rows: string[][] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10">
      <table className="w-full text-left text-sm">
        <thead className="bg-white/5 text-lilac">
          <tr>
            <th scope="col" className="w-1/2 px-4 py-3 font-medium sm:px-6">
              {from}
            </th>
            <th scope="col" className="px-4 py-3 font-medium sm:px-6">
              {to}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {rows.map(([before, after]) => (
            <tr key={before}>
              <td className="px-4 py-4 align-top sm:px-6">{before}</td>
              <td className="px-4 py-4 align-top text-white sm:px-6">{after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
