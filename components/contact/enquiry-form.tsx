'use client'

import { useActionState, useState } from 'react'
import { ArrowUpRight, Check, Loader2 } from 'lucide-react'
import { submitEnquiry, type EnquiryState } from '@/app/contact/actions'
import { projectTypes, budgetRanges } from '@/lib/enquiry'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const initial: EnquiryState = { status: 'idle' }

const fieldBase =
  'w-full border-0 border-b border-foreground/20 bg-transparent px-0 py-3 text-lg text-foreground outline-none transition-colors placeholder:text-foreground/30 focus:border-gold aria-[invalid=true]:border-destructive'

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="label-mono text-muted-foreground">
        {label}
        {required && (
          <span className="text-gold" aria-hidden="true">
            {' *'}
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function EnquiryForm() {
  const [state, action, pending] = useActionState(submitEnquiry, initial)
  const [startedAt] = useState(() => Date.now())
  const e = state.errors ?? {}
  const aria = (k: keyof typeof e) => ({
    'aria-invalid': e[k] ? true : undefined,
    'aria-describedby': e[k] ? `${k}-error` : undefined,
  })

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-6 border-t border-gold/40 pt-10">
        <span className="flex size-12 items-center justify-center rounded-full border border-gold text-gold">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <p className="font-serif text-4xl leading-tight md:text-5xl">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-10">
      <input type="hidden" name="startedAt" value={startedAt} />
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <Field id="name" label="Full name" required error={e.name}>
          <input id="name" name="name" required autoComplete="name" maxLength={100} className={fieldBase} {...aria('name')} />
        </Field>
        <Field id="brand" label="Business or brand name">
          <input id="brand" name="brand" autoComplete="organization" maxLength={120} className={fieldBase} />
        </Field>
        <Field id="email" label="Email address" required error={e.email}>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={200} className={fieldBase} {...aria('email')} />
        </Field>
        <Field id="projectType" label="Project type" required error={e.projectType}>
          <select id="projectType" name="projectType" required defaultValue="" className={cn(fieldBase, 'cursor-pointer')} {...aria('projectType')}>
            <option value="" disabled className="bg-background">Select a project type</option>
            {projectTypes.map((t) => (
              <option key={t} value={t} className="bg-background">{t}</option>
            ))}
          </select>
        </Field>
        <Field id="budget" label="Approximate budget" required error={e.budget}>
          <select id="budget" name="budget" required defaultValue="" className={cn(fieldBase, 'cursor-pointer')} {...aria('budget')}>
            <option value="" disabled className="bg-background">Select a range</option>
            {budgetRanges.map((b) => (
              <option key={b} value={b} className="bg-background">{b}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="description" label="Project description" required error={e.description}>
        <textarea
          id="description"
          name="description"
          required
          rows={5}
          minLength={20}
          maxLength={4000}
          placeholder="What are you hoping to create?"
          className={cn(fieldBase, 'resize-y leading-relaxed')}
          {...aria('description')}
        />
      </Field>

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="label-mono text-muted-foreground">
          <span className="text-gold">*</span> Required fields
        </p>
        <button
          type="submit"
          disabled={pending}
          className="sheen-on-hover group inline-flex items-center justify-center gap-3 bg-gold-metal px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-opacity disabled:opacity-60"
        >
          {pending ? (
            <>
              Sending
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            </>
          ) : (
            <>
              Send Enquiry
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div aria-live="polite">
        {state.status === 'error' && state.message && (
          <p role="alert" className="border-l-2 border-destructive pl-4 text-sm leading-relaxed text-destructive">
            {state.message}{' '}
            <a href={`mailto:${site.email}`} className="link-underline text-foreground">
              {site.email}
            </a>
          </p>
        )}
      </div>
    </form>
  )
}
