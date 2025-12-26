import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    console.log("[v0] Contact form submission:", { name, email, message })

    // Here you would typically send an email using a service like Resend, SendGrid, etc.
    // For now, we'll just log it and return success

    // Example with Resend (you would need to install @resend/node and add RESEND_API_KEY):
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'onboarding@resend.dev',
    //   to: 'Apdirahmanbashirapdullahi@gmail.com',
    //   subject: `New message from ${name}`,
    //   html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong> ${message}</p>`
    // })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error("[v0] Contact API error:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
