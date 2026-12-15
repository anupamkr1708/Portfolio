'use client'

import { useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('failed')
    }
    setTimeout(() => setState('idle'), 2200)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full border border-line-strong px-5 py-2.5 text-sm text-bone transition-colors hover:border-bone"
    >
      {state === 'copied' ? 'Copied to clipboard' : state === 'failed' ? 'Copy failed: select the address above' : 'Copy email address'}
      <span className="sr-only" aria-live="polite">
        {state === 'copied' ? 'Email address copied' : ''}
      </span>
    </button>
  )
}
