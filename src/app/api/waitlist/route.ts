import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { pool, ping } from "@/lib/db";
// Verify DB connectivity once on cold start
ping().then(() => {
  console.log("DB ping successful");
}).catch((err) => {
  console.error("DB ping failed:", err);
});


const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, 
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});


const createEmailHTML = (
  company: string | null,
  docs: string | null,
  extras?: {
    name?: string | null;
    contact?: string | null;
    role?: string | null;
    industry?: string | null;
    volume?: string | null;
    agree?: boolean | null;
  }
) => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Joining Lekana Waitlist</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #0a0a0a;">
  <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #0a0a0a;">
    <tr>
      <td style="padding: 40px 20px;">
        <table role="presentation" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #111111; border-radius: 16px; border: 1px solid #1a1a1a; border-collapse: collapse;">
          <!-- Header with big thank you text -->
          <tr>
            <td style="padding: 60px 40px 50px; text-align: center; background: linear-gradient(135deg, #007034 0%, #35E26E 100%); border-radius: 16px 16px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 42px; font-weight: 700; letter-spacing: -0.5px; line-height: 1.2;">
                Thank You for Joining the Lekana Waitlist
              </h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 50px 40px;">
              <p style="margin: 0 0 32px; color: #e5e5e5; font-size: 18px; line-height: 1.7;">
                We're thrilled to have you on board! You're now part of an exclusive group of early adopters who will get first access to Lekana.
              </p>
              
              <p style="margin: 0 0 24px; color: #d1d1d1; font-size: 16px; line-height: 1.6;">
                Lekana is your AI-powered document workspace that helps you:
              </p>
              
              <ul style="margin: 0 0 32px; padding-left: 24px; color: #d1d1d1; font-size: 16px; line-height: 2;">
                <li style="margin-bottom: 12px;">Scan PDFs and handwritten documents</li>
                <li style="margin-bottom: 12px;">Extract key fields automatically</li>
                <li style="margin-bottom: 12px;">Categorize and organize your documents</li>
                <li style="margin-bottom: 12px;">Sync clean data into your existing tools</li>
              </ul>
              
              ${
                company || docs || (extras && (extras.name || extras.contact || extras.role || extras.industry || extras.volume))
                  ? `
              <div style="background-color: #1a1a1a; border-radius: 12px; padding: 24px; margin-bottom: 32px; border: 1px solid #35E26E; border-left: 4px solid #35E26E;">
                <p style="margin: 0 0 16px; color: #35E26E; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
                  Your Information
                </p>
                ${
                  company
                    ? `<p style="margin: 0 0 12px; color: #e5e5e5; font-size: 16px;"><strong style="color: #35E26E;">Company:</strong> ${company}</p>`
                    : ""
                }
                ${
                  docs
                    ? `<p style="margin: 0; color: #e5e5e5; font-size: 16px;"><strong style="color: #35E26E;">Documents to digitize:</strong> ${docs}</p>`
                    : ""
                }
                ${
                  extras?.name
                    ? `<p style="margin: 12px 0 0; color: #e5e5e5; font-size: 16px;"><strong style=\"color: #35E26E;\">Name:</strong> ${extras.name}</p>`
                    : ""
                }
                ${
                  extras?.contact
                    ? `<p style="margin: 8px 0 0; color: #e5e5e5; font-size: 16px;"><strong style=\"color: #35E26E;\">Contact:</strong> ${extras.contact}</p>`
                    : ""
                }
                ${
                  extras?.role
                    ? `<p style="margin: 8px 0 0; color: #e5e5e5; font-size: 16px;"><strong style=\"color: #35E26E;\">Role:</strong> ${extras.role}</p>`
                    : ""
                }
                ${
                  extras?.industry
                    ? `<p style="margin: 8px 0 0; color: #e5e5e5; font-size: 16px;"><strong style=\"color: #35E26E;\">Industry:</strong> ${extras.industry}</p>`
                    : ""
                }
                ${
                  extras?.volume
                    ? `<p style="margin: 8px 0 0; color: #e5e5e5; font-size: 16px;"><strong style=\"color: #35E26E;\">Document volume:</strong> ${extras.volume}</p>`
                    : ""
                }
              </div>
              `
                  : ""
              }
              
              <div style="background-color: #1a1a1a; border-left: 4px solid #007034; padding: 20px; border-radius: 8px; margin-top: 32px;">
                <p style="margin: 0; color: #d1d1d1; font-size: 15px; line-height: 1.7;">
                  <strong style="color: #35E26E;">What's Next?</strong> We'll notify you as soon as Lekana is ready for early access. Stay tuned for updates!
                </p>
              </div>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; background-color: #0a0a0a; border-radius: 0 0 16px 16px; text-align: center; border-top: 1px solid #1a1a1a;">
              <p style="margin: 0; color: #666666; font-size: 12px; line-height: 1.6;">
                This email was sent to confirm your waitlist signup.<br>
                <span style="color: #444444;">© ${new Date().getFullYear()} Lekana. All rights reserved.</span>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, company, name, contact, role, industry, volume, agree, workflows } = body;

    // Validate email
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email is required" },
        { status: 400 }
      );
    }

    // Insert waitlist submission into PostgreSQL with individual columns
    await pool.query(
      `INSERT INTO waitlist (name, company, email, contact, role, industry, volume, workflows, agree) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [
        name ?? null,
        company ?? null,
        email,
        contact ?? null,
        role ?? null,
        industry ?? null,
        volume ?? null,
        workflows ?? null,
        agree ?? false
      ]
    );
    console.log("Waitlist insert successful for:", email);

   
    const mailOptions = {
      from: process.env.MAIL_USER,
      to: email, // Send to the client who signed up
      subject: "Welcome to the Lekana Waitlist!",
      text: `Thank you for joining the Lekana waitlist!\n\nWe're excited to have you on board. Lekana is your AI-powered document workspace that helps you scan PDFs, extract key fields, categorize documents, and sync clean data into your existing tools.\n\n${company ? `Company: ${company}\n` : ""}${workflows ? `Workflows to automate: ${workflows}\n` : ""}\nWe'll notify you as soon as Lekana is ready for early access.\n\nBest regards,\nThe Lekana Team`,
      html: createEmailHTML(company || null, (workflows ?? null), {
        name: typeof name === "string" ? name : null,
        contact: typeof contact === "string" ? contact : null,
        role: typeof role === "string" ? role : null,
        industry: typeof industry === "string" ? industry : null,
        volume: typeof volume === "string" ? volume : null,
        agree: typeof agree === "boolean" ? agree : null,
      }),
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}

