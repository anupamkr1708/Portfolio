import { profile } from '@/content/profile'
import { CopyEmail } from '@/components/ui/CopyEmail'
import { GitHubIcon, LinkedInIcon, FileIcon } from '@/components/ui/Icons'

const links = [
  { label: 'GitHub', href: profile.github, icon: GitHubIcon },
  { label: 'LinkedIn', href: profile.linkedin, icon: LinkedInIcon },
  { label: 'Résumé (PDF)', href: profile.resume, icon: FileIcon },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24 md:py-36">
      <div className="page">
        <div className="surface max-w-4xl p-8 md:p-14">
          <h2 className="max-w-[20ch] text-4xl leading-[1.05] md:text-6xl">
            Building something that has to hold up in production?
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            I’m open to AI engineering roles and contract work on retrieval, agent workflows, and the backend around them. I like working with people who think deeply, build seriously, and question how things are supposed to be done.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-block break-all font-serif text-2xl text-bone underline decoration-iris decoration-1 underline-offset-8 md:text-4xl"
          >
            {profile.email}
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <CopyEmail email={profile.email} />
            {links.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-bone"
              >
                <Icon />
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
