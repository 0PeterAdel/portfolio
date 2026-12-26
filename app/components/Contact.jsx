'use client'
import { useState } from 'react'
import { FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi'
import { email, base } from '@/utils/profile'

export default function Contact() {
  const [status, setStatus] = useState('')
  function mail(form) {
    return (
      'mailto:' +
      email +
      '?subject=' +
      encodeURIComponent('Project inquiry from ' + form.name) +
      '&body=' +
      encodeURIComponent(form.message + '\n\n' + form.name + '\n' + form.email)
    )
  }
  async function submit(event) {
    event.preventDefault()
    const payload = Object.fromEntries(new FormData(event.currentTarget))
    if (!payload.name.trim() || !payload.message.trim()) {
      setStatus('Please add your name and a project description.')
      return
    }
    if (base) {
      location.href = mail(payload)
      setStatus(
        'Send the draft in your email app, or use the email address below.',
      )
      return
    }
    const form = event.currentTarget
    setStatus('Sending…')
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(18000),
      })
      if (!r.ok || !(await r.json()).success) throw Error()
      form.reset()
      setStatus('Thanks! Your message was sent.')
    } catch {
      setStatus('Delivery could not be confirmed. Please email me directly.')
    }
  }
  return (
    <div>
      <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
        Contact with me
      </p>
      <div className="max-w-3xl text-white rounded-lg border border-[#464c6a] p-3 lg:p-5">
        <p className="text-sm text-[#d3d8e8]">
          Have a project in mind? Tell me what takes up your team’s time and
          what you’d like to change.
        </p>
        <form
          className="mt-6 flex flex-col gap-4"
          onSubmit={submit}
          action={'mailto:' + email}
          method="post"
          encType="text/plain"
        >
          <label className="flex flex-col gap-2">
            Name
            <input
              className="field"
              name="name"
              autoComplete="name"
              maxLength={90}
              required
            />
          </label>
          <label className="flex flex-col gap-2">
            Email
            <input
              className="field"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
          <label className="flex flex-col gap-2">
            Project details
            <textarea
              className="field"
              rows="3"
              name="message"
              maxLength={2500}
              required
            />
          </label>
          <input
            hidden
            tabIndex="-1"
            autoComplete="off"
            name="website"
            aria-label="Leave blank"
          />
          <button
            className="mx-auto flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 md:px-12 py-3 text-sm font-semibold uppercase tracking-wider disabled:opacity-60"
            disabled={status === 'Sending…'}
          >
            {base ? 'Open email draft' : 'Send message'} <FiArrowUpRight />
          </button>
          <div className="text-sm text-[#16f2b3] empty:hidden" role="status">
            {status}
          </div>
        </form>
      </div>
    </div>
  )
}
export function CopyEmail() {
  const [copied, copy] = useState(false)
  return (
    <button
      type="button"
      aria-label={copied ? 'Email copied' : 'Copy email address'}
      title={copied ? 'Copied' : 'Copy email'}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email)
          copy(true)
          setTimeout(() => copy(false), 2200)
        } catch {
          copy(false)
        }
      }}
    >
      {copied ? <FiCheck /> : <FiCopy />}
    </button>
  )
}
