import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.left}>
            <div className={styles.logo}>AK.</div>
            <div className={styles.role}>AI Engineer</div>
          </div>

          <div className={styles.center}>
            <div className={styles.copyright}>© 2026 Anupam Kumar</div>
            <div className={styles.education}>IIITM Gwalior &rsquo;25</div>
          </div>

          <div className={styles.right}>
            <a
              href="https://github.com/anupamkr1708"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/anupam-kumar-142931253/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              LinkedIn
            </a>
            <a href="mailto:anupraj1620@gmail.com" className={styles.link}>
              Email
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={styles.link}>
              Resume
            </a>
          </div>
        </div>

        <div className={styles.credit}>
          Designed &amp; engineered with Next.js &middot; TypeScript &middot; GSAP &middot; Three.js
        </div>
      </div>
    </footer>
  )
}
