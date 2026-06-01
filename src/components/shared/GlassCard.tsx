import styles from './GlassCard.module.css'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  style?: React.CSSProperties
}

export function GlassCard({
  children,
  className = '',
  hover = false,
  style,
}: GlassCardProps) {
  return (
    <div
      className={`${styles.card} ${hover ? styles.hover : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  )
}
