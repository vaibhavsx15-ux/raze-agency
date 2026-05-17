import { NextResponse } from "next/server";
import { Resend } from "resend";

// Initialize lazily to prevent build-time crashes
const getResendClient = () => {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
};

export async function POST(req: Request) {
  try {
    const resend = getResendClient();
    
    if (!resend) {
      console.error("RAZE AI Error: RESEND_API_KEY is missing.");
      return NextResponse.json(
        { success: false, message: "Neural credentials missing. Please check Vercel configuration." },
        { status: 500 }
      );
    }

    const { name, email, business, phone, message } = await req.json();

    // Basic Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Required fields are missing." },
        { status: 400 }
      );
    }

    // Email Sending
    const data = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
      to: process.env.CONTACT_RECEIVER_EMAIL || "vaibhavsx15@gmail.com",
      subject: `New Inquiry: ${name} from ${business || "General"}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #c1121f; text-transform: uppercase;">New Agency Inquiry</h2>
          <hr />
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Business:</strong> ${business || "N/A"}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "N/A"}</p>
          <p><strong>Message:</strong></p>
          <p style="background: #f9f9f9; padding: 15px; border-radius: 5px;">${message}</p>
          <hr />
          <p style="font-size: 12px; color: #888;">Submitted at: ${new Date().toLocaleString()}</p>
        </div>
      `,
    });

    if (data.error) {
      console.error("Resend API Error:", data.error);
      return NextResponse.json(
        { success: false, message: "Neural Bridge Fault: Email delivery failed." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry synchronized successfully. Our strategy team will reach out shortly.",
    });

  } catch (error: any) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal Neural Blackout: Please try again later." },
      { status: 500 }
    );
  }
}
