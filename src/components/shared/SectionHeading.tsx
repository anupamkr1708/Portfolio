import styles from './SectionHeading.module.css'

interface SectionHeadingProps {
  children: React.ReactNode
  highlight?: string
}

export function SectionHeading({ children, highlight }: SectionHeadingProps) {
  if (!highlight) {
    return <h2 className={styles.heading}>{children}</h2>
  }

  const text = typeof children === 'string' ? children : ''
  const parts = text.split(highlight)

  return (
    <h2 className={styles.heading}>
      {parts[0]}
      <span className={styles.highlight}>{highlight}</span>
      {parts[1]}
    </h2>
  )
}
