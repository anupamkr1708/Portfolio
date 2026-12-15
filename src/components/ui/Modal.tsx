'use client'

import { useEffect, useRef } from 'react'

/** Thin wrapper over the native <dialog>: focus trap, Escape to close, and focus return come from the browser. */
export function Modal({
  open,
  onClose,
  label,
  className = '',
  children,
}: {
  open: boolean
  onClose: () => void
  label: string
  className?: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!open && d.open) {
      d.close()
    }
  }, [open])

  useEffect(
    () => () => {
      document.documentElement.style.overflow = ''
    },
    [],
  )

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={() => {
        document.documentElement.style.overflow = ''
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      className={`m-auto max-h-none max-w-none overflow-hidden rounded-md border border-line-strong bg-ink p-0 text-bone backdrop:bg-ink/80 backdrop:backdrop-blur-sm ${className}`}
    >
      {open && children}
    </dialog>
  )
}
