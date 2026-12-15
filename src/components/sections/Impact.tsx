import { results } from '@/content/results'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function Impact() {
  return (
    <section id="impact" className="scroll-mt-24 py-24 md:py-32">
      <div className="page">
        <SectionHeader title="Impact" />
        <dl className="grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {results.map((r) => (
            <div key={r.label} className="bg-ink/75 p-6 backdrop-blur-sm">
              <dt className="sr-only">{r.label}</dt>
              <dd className="font-serif text-5xl tabular-nums text-bone">{r.value}</dd>
              <p aria-hidden="true" className="mt-3 text-sm leading-snug text-bone/90">
                {r.label}
              </p>
              <p className="mt-1 text-xs text-dim">{r.basis}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
