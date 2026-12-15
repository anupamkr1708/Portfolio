export function SectionHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mb-12 max-w-2xl md:mb-16">
      <h2 className="text-4xl md:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </header>
  )
}
