export function OlfactivePyramid({ notes }) {
  const tiers = [
    { label: 'Top Notes · First Spray', key: 'top', list: notes.top },
    { label: 'Heart Notes · Main Scent', key: 'heart', list: notes.heart },
    { label: 'Base Notes · Long-Lasting Trail', key: 'base', list: notes.base },
  ];

  return (
    <div className="grid gap-6 border border-[#F2EBDD]/10 bg-[#11100E] p-6 sm:p-8">
      <div className="flex items-center justify-between border-b border-[#F2EBDD]/10 pb-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C6A15B]">
          Fragrance Notes
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
          How It Smells Over Time
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {tiers.map((tier, index) => (
          <div
            key={tier.key}
            className="flex flex-col gap-4 border-l border-[#C6A15B]/30 pl-4"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-[#C6A15B]">0{index + 1}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                {tier.label}
              </span>
            </div>
            <ul className="space-y-3">
              {tier.list.map((note) => (
                <li key={note.name} className="group">
                  <p className="font-serif text-lg text-[#F2EBDD] transition-colors group-hover:text-[#C6A15B]">
                    {note.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A89F91]/80">
                    {note.origin}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
