import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    // TODO: Replace this console.log with a real service integration.
    //
    // Mailchimp (Marketing API):
    //   POST https://us{dc}.api.mailchimp.com/3.0/lists/{listId}/members
    //   Headers: Authorization: `Basic ${btoa(`anystring:${process.env.MAILCHIMP_API_KEY}`)}`
    //   Body: { email_address: email, status: 'subscribed' }
    //
    // Resend (Contacts API):
    //   const resend = new Resend(process.env.RESEND_API_KEY)
    //   await resend.contacts.create({ email, audienceId: process.env.RESEND_AUDIENCE_ID })
    //
    // Supabase:
    //   await supabase.from('waitlist').insert({ email, created_at: new Date() })

    console.log(`[CreatorOS Waitlist] New signup: ${email}`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[CreatorOS Waitlist] Error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
