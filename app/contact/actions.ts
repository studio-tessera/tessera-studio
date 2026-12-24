'use server'

import { projectTypes, budgetRanges } from '@/lib/enquiry'

export type EnquiryState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'name' | 'email' | 'projectType' | 'budget' | 'description', string>>
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const get = (k: string) => String(formData.get(k) ?? '').trim()

  // Spam protection: honeypot field and minimum time on page.
  if (get('website')) return { status: 'success', message: 'Thank you. Your enquiry has been received.' }
  const startedAt = Number(get('startedAt'))
  if (!startedAt || Date.now() - startedAt < 3000) {
    return { status: 'error', message: 'That was a little quick. Please review your details and try again.' }
  }

  const data = {
    name: get('name'),
    brand: get('brand'),
    email: get('email'),
    projectType: get('projectType'),
    budget: get('budget'),
    description: get('description'),
  }

  const errors: EnquiryState['errors'] = {}
  if (data.name.length < 2 || data.name.length > 100) errors.name = 'Please enter your full name.'
  if (!EMAIL_RE.test(data.email) || data.email.length > 200) errors.email = 'Please enter a valid email address.'
  if (!(projectTypes as readonly string[]).includes(data.projectType)) errors.projectType = 'Please choose a project type.'
  if (!(budgetRanges as readonly string[]).includes(data.budget)) errors.budget = 'Please choose a budget range.'
  if (data.description.length < 20 || data.description.length > 4000)
    errors.description = 'Please describe your project in at least 20 characters.'
  if (data.brand.length > 120) data.brand = data.brand.slice(0, 120)

  if (Object.keys(errors).length) {
    return { status: 'error', message: 'Please correct the highlighted fields.', errors }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL || 'Tessera Enquiries <onboarding@resend.dev>'

  if (!apiKey || !to) {
    console.error('[enquiry] RESEND_API_KEY or CONTACT_TO_EMAIL is not configured; enquiry not delivered.')
    return {
      status: 'error',
      message: 'Online enquiries are not available right now. Please email us directly instead.',
    }
  }

  const rows = [
    ['Name', data.name],
    ['Business / brand', data.brand || '—'],
    ['Email', data.email],
    ['Project type', data.projectType],
    ['Budget', data.budget],
  ]
  const html = `<h2>New project enquiry</h2><table>${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table><p>${escapeHtml(data.description).replace(/\n/g, '<br>')}</p>`

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Project enquiry: ${data.name.slice(0, 60)}`,
        html,
      }),
    })
    if (!res.ok) throw new Error(`Resend responded ${res.status}`)
  } catch (err) {
    console.error('[enquiry] delivery failed', err)
    return { status: 'error', message: 'Something went wrong sending your enquiry. Please try again or email us directly.' }
  }

  return { status: 'success', message: 'Thank you. Your enquiry has been sent, and we will be in touch soon.' }
}
