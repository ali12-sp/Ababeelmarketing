import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, projectInterest, plotSize, message } = body;

    if (!name || !phone || !projectInterest) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Log the enquiry (in production, send email via Resend or Nodemailer)
    console.log("New enquiry:", { name, phone, email, projectInterest, plotSize, message });

    // If Resend API key is available, send email
    if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== "your_resend_api_key") {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(process.env.RESEND_API_KEY);
        await resend.emails.send({
          from: "Ababeel Website <noreply@ababeel.com.pk>",
          to: [process.env.CONTACT_EMAIL || "ababeelventure0786@gmail.com"],
          subject: `New Enquiry: ${name} — ${projectInterest}`,
          html: `
            <h2>New Property Enquiry</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Email:</strong> ${email || "Not provided"}</p>
            <p><strong>Project Interest:</strong> ${projectInterest}</p>
            <p><strong>Plot Size:</strong> ${plotSize || "Not specified"}</p>
            <p><strong>Message:</strong> ${message || "No message"}</p>
          `,
        });
      } catch (emailErr) {
        console.error("Email send failed:", emailErr);
      }
    }

    return NextResponse.json({ success: true, message: "Enquiry received! We'll contact you within 2 hours." });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "Failed to send enquiry" }, { status: 500 });
  }
}
