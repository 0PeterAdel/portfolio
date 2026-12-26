import nodemailer from 'nodemailer'
import { validContact } from '@/utils/validate.mjs'

export async function POST(request) {
  const {
    TELEGRAM_BOT_TOKEN: token,
    TELEGRAM_CHAT_ID: chat_id,
    EMAIL_ADDRESS: user,
    GMAIL_PASSKEY: pass,
  } = process.env
  const fail = (status) => Response.json({ success: false }, { status })
  if (
    !request.headers.get('content-type')?.startsWith('application/json') ||
    Number(request.headers.get('content-length')) > 20000
  )
    return fail(400)
  const payload = await request.json().catch(() => null)
  if (!validContact(payload)) return fail(400)
  const { email, name, message } = payload
  const text =
    'Portfolio project inquiry\n' + name + ' <' + email + '>\n\n' + message
  const tasks = []
  if (user && pass) {
    const smtp = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
      connectionTimeout: 6000,
      socketTimeout: 9000,
    })
    tasks.push(
      smtp
        .sendMail({
          from: user,
          to: user,
          subject: 'Portfolio project inquiry',
          text,
          replyTo: email,
        })
        .then((x) => !!x.accepted?.length),
    )
  }
  if (token && chat_id) {
    tasks.push(
      fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id, text }),
        signal: AbortSignal.timeout(8000),
      }).then(async (r) => r.ok && (await r.json()).ok),
    )
  }
  if (!tasks.length) return fail(503)
  const results = await Promise.allSettled(tasks)
  return results.some((t) => t.status === 'fulfilled' && t.value)
    ? Response.json({ success: true })
    : fail(502)
}
