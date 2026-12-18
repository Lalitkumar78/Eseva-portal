import nodemailer from "nodemailer";

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

function getTransporter() {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    return null;
  }
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
  }
  return transporter;
}

export async function sendOtpEmail(toEmail: string, otp: string): Promise<boolean> {
  const t = getTransporter();

  // No Gmail credentials configured — caller falls back to demo mode
  // (returning the OTP in the API response instead of emailing it).
  if (!t) return false;

  await t.sendMail({
    from: `"eSeva Portal" <${process.env.GMAIL_USER}>`,
    to: toEmail,
    subject: "Your eSeva Portal login code",
    text: `Your OTP is ${otp}. It expires in 5 minutes. Do not share this code with anyone.`,
    html: `
      <div style="font-family: sans-serif; max-width: 420px; margin: auto;">
        <h2 style="color:#0B3D62;">eSeva Portal login code</h2>
        <p>Use this one-time code to log in. It expires in 5 minutes.</p>
        <p style="font-size: 28px; font-weight: 700; letter-spacing: 4px; color:#0B3D62;">${otp}</p>
        <p style="color:#5B6472; font-size: 13px;">If you didn't request this, you can ignore this email.</p>
      </div>
    `,
  });

  return true;
}
