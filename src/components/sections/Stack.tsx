import { stack } from '@/content/results'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-24 py-24 md:py-32">
      <div className="page">
        <SectionHeader title="Stack" />
        <dl className="divide-y divide-line border-y border-line">
          {stack.map((s) => (
            <div key={s.group} className="grid gap-2 py-5 md:grid-cols-12 md:gap-8">
              <dt className="font-serif text-xl text-bone md:col-span-3">{s.group}</dt>
              <dd className="leading-relaxed text-muted md:col-span-9">{s.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
