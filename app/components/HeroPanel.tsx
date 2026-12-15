// Hero visual for inner pages: an ordered path of steps, each with a short note.
// Server-rendered, no motion. The list is the accessible version of the diagram.

export type HeroTone = "default" | "highlight" | "blocked" | "ok";

export type HeroItem = { label: string; note: string; tone?: HeroTone };

// Keeps long source text to one readable line in the panel.
export function short(text: string, max = 110): string {
  if (text.length <= max) return text;
  // Prefer the first full sentence when it fits, so the note never stops mid-thought.
  const first = text.split(". ")[0];
  if (first.length <= max) return first.endsWith(".") ? first : first + ".";
  return text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

export function HeroPanel({ caption, items }: { caption: string; items: HeroItem[] }) {
  return (
    <figure className="hero-diagram" aria-label={caption}>
      <p className="hero-diagram-caption">{caption}</p>
      <ol className="hero-diagram-path">
        {items.map((item, i) => {
          const tone = item.tone ?? "default";
          const cls = tone === "highlight" ? " is-boundary" : tone === "blocked" ? " is-blocked" : tone === "ok" ? " is-ok" : "";
          return (
            <li key={`${i}-${item.label}`} className={`hero-node${cls}`}>
              <span className="hero-node-index" aria-hidden="true">{i + 1}</span>
              <div>
                <p className="hero-node-label">{item.label}</p>
                <p className="hero-node-note">{item.note}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
