'use client'
import { useState } from 'react'
import { FiArrowUpRight, FiCopy, FiCheck } from 'react-icons/fi'
import { email, linkedin, base } from '@/utils/profile'

export default function Contact() {
  const [status, setStatus] = useState('')
  const [copied, copy] = useState(false)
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
        'Send the draft in your email app, or use the email address above.',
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
    <section id="contact" className="section">
      <div className="wrap contact">
        <div>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <p>
            Have a project in mind? Tell me what takes up your team’s time and
            what you’d like to change.
          </p>
          <div className="direct">
            <a href={'mailto:' + email}>{email}</a>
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
                  setStatus('Select the email address to copy it.')
                }
              }}
            >
              {copied ? <FiCheck /> : <FiCopy />}
            </button>
          </div>
          <a className="link" href={linkedin}>
            Connect on LinkedIn <FiArrowUpRight />
          </a>
        </div>
        <form
          onSubmit={submit}
          action={'mailto:' + email}
          method="post"
          encType="text/plain"
        >
          <label>
            Name
            <input name="name" autoComplete="name" maxLength={90} required />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
          <label>
            Project details
            <textarea rows="3" name="message" maxLength={2500} required />
          </label>
          <input
            hidden
            tabIndex="-1"
            autoComplete="off"
            name="website"
            aria-label="Leave blank"
          />
          <button className="pill primary" disabled={status === 'Sending…'}>
            {base ? 'Open email draft' : 'Send message'} <FiArrowUpRight />
          </button>
          <div role="status">{status}</div>
        </form>
      </div>
    </section>
  )
}
