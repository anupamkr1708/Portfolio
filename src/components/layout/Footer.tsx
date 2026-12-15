import { profile } from '@/content/profile'

export function Footer() {
  return (
    <footer className="border-t border-line pb-24 pt-10 md:pb-10">
      <div className="page flex flex-col gap-3 text-sm text-dim md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. {profile.education}.
        </p>
        <p>Built with Next.js, TypeScript, and Three.js.</p>
      </div>
    </footer>
  )
}
