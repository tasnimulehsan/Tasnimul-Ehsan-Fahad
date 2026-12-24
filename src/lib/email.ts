// Contact-form notification via Resend REST API (server-side only).
// Fail-soft: a missing key or a Resend error never blocks the submission,
// which is already saved in Admin -> Contact Submissions.
export async function sendContactNotification(doc: {
  name?: string | null
  email?: string | null
  subject?: string | null
  message?: string | null
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return
  const to = process.env.CONTACT_NOTIFY_EMAIL || 'tasnimul.ef@gmail.com'
  const from =
    process.env.CONTACT_FROM_EMAIL || 'Tasnimul Ehsan Fahad <hello@tefahad.com>'
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: doc.email || undefined,
        subject: `[tefahad.com] ${doc.subject || 'New contact message'}`,
        text: [
          `Name: ${doc.name || ''}`,
          `Email: ${doc.email || ''}`,
          `Subject: ${doc.subject || ''}`,
          '',
          doc.message || '',
          '',
          'Reply to this email to answer the sender directly.',
          'Saved in Admin -> Contact Submissions.',
        ].join('\n'),
      }),
    })
    if (!res.ok) {
      console.error('Resend contact notification failed:', res.status)
    }
  } catch (err) {
    console.error('Resend contact notification error:', err)
  }
}
