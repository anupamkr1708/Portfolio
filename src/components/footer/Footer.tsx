import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <div className={styles.left}>
          <div className={styles.logo}>AK.</div>

          <div className={styles.role}>
            AI & Platform Engineer
          </div>
        </div>

        <div className={styles.center}>
          <div className={styles.copyright}>
            © 2026 Anup Kumar
          </div>

          <div className={styles.education}>
            IIITM Gwalior ’25
          </div>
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
            href="https://linkedin.com/in/anup-kumar-sharma-142931253/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            LinkedIn
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            Resume
          </a>
        </div>

      </div>
    </footer>
  )
}