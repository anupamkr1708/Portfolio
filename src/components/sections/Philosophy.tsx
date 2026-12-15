import { philosophy } from '@/content/profile'

export function Philosophy() {
  return (
    <section id="about" className="scroll-mt-24 py-16 md:py-24">
      <div className="page">
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-3">
          {philosophy.map((p) => (
            <div key={p.title} className="border-t border-line-strong pt-5">
              <h2 className="font-serif text-2xl text-bone">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
