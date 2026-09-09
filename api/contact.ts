import type { VercelRequest, VercelResponse } from "@vercel/node";
import nodemailer from "nodemailer";
import { z } from "zod";

const contactSchema = z.object({
  senderEmail: z.string().email(),
  subject: z.string().optional(),
  message: z.string().min(1),
});

function createTransport() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid request data." });
  }

  const { senderEmail, subject, message } = parsed.data;

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    return res.status(503).json({
      error:
        "Email service is not configured yet. Please contact me directly at n2k.naval@gmail.com",
    });
  }

  try {
    const transporter = createTransport();
    await transporter.sendMail({
      from: `"Naval Kishore Website" <${process.env.GMAIL_USER}>`,
      to: "n2k.naval@gmail.com",
      replyTo: senderEmail,
      subject: subject
        ? `[Website] ${subject}`
        : `[Website] New message from ${senderEmail}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #6C63FF;">New Message via navalKishore.com</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
            <tr>
              <td style="padding: 8px 0; color: #666; width: 100px;">From:</td>
              <td style="padding: 8px 0; font-weight: 500;">${senderEmail}</td>
            </tr>
            ${
              subject
                ? `<tr>
              <td style="padding: 8px 0; color: #666;">Subject:</td>
              <td style="padding: 8px 0; font-weight: 500;">${subject}</td>
            </tr>`
                : ""
            }
          </table>
          <div style="background: #f9f9f9; border-left: 4px solid #6C63FF; padding: 16px; border-radius: 4px;">
            <p style="margin: 0; white-space: pre-wrap; color: #333;">${message
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")}</p>
          </div>
          <p style="color: #999; font-size: 12px; margin-top: 24px;">
            This message was sent via the contact form on your personal website. Reply-to is set to the sender's email.
          </p>
        </div>
      `,
    });

    return res.json({ success: true });
  } catch (err) {
    console.error("Email send error:", err);
    return res
      .status(500)
      .json({ error: "Failed to send email. Please try again later." });
  }
}
