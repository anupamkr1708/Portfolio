'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

const fieldClass =
  'w-full rounded-md border border-border bg-transparent px-4 py-3 text-sm text-text placeholder:text-subtle transition-colors focus:border-accent focus:outline-none'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    // TODO: Replace with your Formspree endpoint or EmailJS configuration
    // Example: await fetch('https://formspree.io/f/YOUR_FORM_ID', { method: 'POST', body: JSON.stringify(data) })
    console.log('Form data:', data)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-border-bright p-8 text-center"
      >
        <p className="font-display text-lg text-text">Message sent.</p>
        <p className="mt-1 text-sm text-muted">I&apos;ll be in touch soon.</p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-lg border border-border p-6 md:p-8">
      <div className="mb-5">
        <label htmlFor="name" className="u-label mb-2 block text-subtle">
          Name
        </label>
        <input id="name" type="text" className={fieldClass} {...register('name')} />
        {errors.name && <span className="mt-1.5 block text-xs text-accent">{errors.name.message}</span>}
      </div>

      <div className="mb-5">
        <label htmlFor="email" className="u-label mb-2 block text-subtle">
          Email
        </label>
        <input id="email" type="email" className={fieldClass} {...register('email')} />
        {errors.email && <span className="mt-1.5 block text-xs text-accent">{errors.email.message}</span>}
      </div>

      <div className="mb-6">
        <label htmlFor="message" className="u-label mb-2 block text-subtle">
          Message
        </label>
        <textarea id="message" rows={5} className={fieldClass} {...register('message')} />
        {errors.message && (
          <span className="mt-1.5 block text-xs text-accent">{errors.message.message}</span>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        data-cursor="link"
        className="w-full rounded-md bg-text py-3 text-sm font-semibold text-void transition-colors hover:bg-accent hover:text-text disabled:opacity-60"
      >
        {isSubmitting ? 'Sending…' : 'Send Message →'}
      </button>
    </form>
  )
}
