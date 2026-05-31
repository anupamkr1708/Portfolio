import styles from './SectionTag.module.css'

interface SectionTagProps {
  text: string
}

export function SectionTag({ text }: SectionTagProps) {
  return <div className={styles.tag}>{'//'} {text}</div>
}
