import { roles, education, achievements } from '@/content/experience'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24 md:py-32">
      <div className="page">
        <SectionHeader title="Experience" />

        <div className="divide-y divide-line border-y border-line">
          {roles.map((role) => (
            <div key={role.org} className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-14 lg:py-12">
              <div className="lg:col-span-4">
                <h3 className="text-3xl">{role.org}</h3>
                <p className="mt-2 text-bone/90">{role.title}</p>
                <p className="mt-1 text-sm text-dim">
                  {role.dates} <span aria-hidden="true">·</span> {role.where}
                </p>
              </div>
              <ul className="space-y-4 lg:col-span-8">
                {role.bullets.map((b) => (
                  <li key={b} className="relative pl-5 leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-3 before:bg-line-strong">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h3 className="text-2xl">Education</h3>
          </div>
          <div className="lg:col-span-8">
            <p className="text-bone">{education.school}</p>
            <p className="mt-1 text-sm text-dim">
              {education.degree}, {education.years}
            </p>
            <ul className="mt-6 space-y-3">
              {achievements.map((a) => (
                <li key={a} className="text-sm leading-relaxed text-muted">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
