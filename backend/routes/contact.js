const express = require('express')
const router = express.Router()

// Optional: nodemailer for real email delivery
// Configure via .env: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_RECIPIENT
let transporter = null
try {
  const nodemailer = require('nodemailer')
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
    console.log('  Email transport configured via SMTP.')
  } else {
    console.log('  No SMTP credentials found — contact form will log to console only.')
  }
} catch {
  // nodemailer not installed — graceful fallback
}

// In-memory store for submitted messages (dev only)
const submissions = []

/**
 * POST /api/contact
 * Body: { name, email, phone?, message }
 */
router.post('/', async (req, res) => {
  const { name, email, phone, message } = req.body

  // ── Validation ─────────────────────────────────────────────────────────
  if (!name || typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 120) {
    return res.status(400).json({ error: 'Please provide your full name (2–120 characters).' })
  }
  if (!email || typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }
  if (phone !== undefined && phone !== null && phone !== '' && (typeof phone !== 'string' || phone.length > 30)) {
    return res.status(400).json({ error: 'Please provide a valid phone number.' })
  }
  if (!message || typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 5000) {
    return res.status(400).json({ error: 'Message must be between 10 and 5000 characters.' })
  }

  const submission = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: (phone && typeof phone === 'string') ? phone.trim() : null,
    message: message.trim(),
    receivedAt: new Date().toISOString(),
  }

  // ── Log to console ─────────────────────────────────────────────────────
  console.log('\n  📬 New contact form submission:')
  console.log(`     Name:    ${submission.name}`)
  console.log(`     Email:   ${submission.email}`)
  if (submission.phone) console.log(`     Phone:   ${submission.phone}`)
  console.log(`     Message: ${submission.message.slice(0, 80)}${submission.message.length > 80 ? '…' : ''}`)
  console.log(`     Time:    ${submission.receivedAt}\n`)

  submissions.push(submission)

  // ── Send email if SMTP is configured ───────────────────────────────────
  if (transporter) {
    const recipient = process.env.CONTACT_RECIPIENT || process.env.SMTP_USER
    try {
      await transporter.sendMail({
        from: `"Elite Safety Website" <${process.env.SMTP_USER}>`,
        to: recipient,
        replyTo: submission.email,
        subject: `New Contact Form Message from ${submission.name}`,
        text: [
          `Name:    ${submission.name}`,
          `Email:   ${submission.email}`,
          submission.phone ? `Phone:   ${submission.phone}` : '',
          '',
          `Message:\n${submission.message}`,
          '',
          `Received: ${submission.receivedAt}`,
        ].filter(Boolean).join('\n'),
        html: `
          <h2 style="color:#162032">New Contact Form Submission</h2>
          <table cellpadding="6" style="border-collapse:collapse">
            <tr><td><strong>Name</strong></td><td>${submission.name}</td></tr>
            <tr><td><strong>Email</strong></td><td><a href="mailto:${submission.email}">${submission.email}</a></td></tr>
            ${submission.phone ? `<tr><td><strong>Phone</strong></td><td>${submission.phone}</td></tr>` : ''}
            <tr><td><strong>Received</strong></td><td>${submission.receivedAt}</td></tr>
          </table>
          <h3 style="color:#162032;margin-top:20px">Message</h3>
          <p style="white-space:pre-wrap;background:#f5f5f5;padding:12px;border-radius:6px">${submission.message}</p>
        `,
      })
      console.log(`  ✅ Email forwarded to ${recipient}`)
    } catch (err) {
      console.error('  ⚠️  Email delivery failed:', err.message)
      // Don't fail the request — the submission was still logged
    }
  }

  return res.status(201).json({
    success: true,
    message: 'Thank you for reaching out! We will get back to you within one business day.',
    id: submission.id,
  })
})

/**
 * GET /api/contact — disabled in production; dev-only convenience route.
 */
router.get('/', (_req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(404).json({ error: 'Not found.' })
  }
  res.json({ count: submissions.length, submissions })
})

module.exports = router
