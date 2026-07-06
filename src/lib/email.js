import nodemailer from 'nodemailer';

/**
 * Sends a real notification email via Nodemailer SMTP.
 * If credentials are not configured, falls back to logging to the console.
 * @param {object} messageData - Name, email, subject, message content
 * @returns {Promise<boolean>} Success status
 */
export async function sendNotificationEmail({ name, email, subject, message }) {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.SMTP_TO || 'vaishnavmontu3@gmail.com';

  // Check if credentials are not configured or are placeholder values
  const isPlaceholder = !user || !pass || user.includes('your-sending-email') || pass.includes('your-gmail-app-password');

  if (isPlaceholder) {
    // Fallback simulator for development/no credentials
    await new Promise(resolve => setTimeout(resolve, 800));
    
    console.log('\n==================================================');
    console.log(`[EMAIL SEND SIMULATOR] Dispatching notification...`);
    console.log(`To: ${to}`);
    console.log(`From: ${email} (${name})`);
    console.log(`Subject: New Portfolio Contact: ${subject}`);
    console.log(`Body:`);
    console.log(message);
    console.log('==================================================\n');
    
    return true;
  }

  try {
    // Configure Nodemailer SMTP transporter
    const transporter = nodemailer.createTransport({
      host: host,
      port: parseInt(port, 10) || 465,
      secure: port === '465', // true for 465, false for 587
      auth: {
        user: user,
        pass: pass,
      },
    });

    const mailOptions = {
      from: `"${name}" <${user}>`, // Authenticated SMTP sender address
      replyTo: email,             // Visitor's reply-to email address
      to: to,
      subject: `New Portfolio Message: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 25px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #0f172a; color: #f8fafc;">
          <div style="background-color: #06b6d4; padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
            <h2 style="color: #0f172a; margin: 0; font-size: 22px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px;">New Inbox Inquiry</h2>
          </div>
          <div style="padding: 25px; background-color: #1e293b; border-radius: 0 0 8px 8px; border: 1px solid #334155; border-top: none;">
            <p style="font-size: 14px; color: #94a3b8; margin-bottom: 25px; line-height: 1.5;">You received a new message from your portfolio contact form:</p>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #cbd5e1; width: 100px; border-bottom: 1px solid #334155;">Name:</td>
                <td style="padding: 10px 0; color: #f8fafc; border-bottom: 1px solid #334155;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #cbd5e1; border-bottom: 1px solid #334155;">Email:</td>
                <td style="padding: 10px 0; color: #06b6d4; border-bottom: 1px solid #334155;"><a href="mailto:${email}" style="color: #06b6d4; text-decoration: none; font-weight: bold;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #cbd5e1; border-bottom: 1px solid #334155;">Subject:</td>
                <td style="padding: 10px 0; color: #f8fafc; border-bottom: 1px solid #334155;">${subject}</td>
              </tr>
            </table>
            <div style="background-color: #0f172a; padding: 20px; border-radius: 8px; border-left: 4px solid #06b6d4; border-top: 1px solid #334155; border-right: 1px solid #334155; border-bottom: 1px solid #334155;">
              <h4 style="margin: 0 0 12px 0; color: #06b6d4; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Message:</h4>
              <p style="margin: 0; font-size: 14px; color: #cbd5e1; line-height: 1.6; white-space: pre-wrap;">${message}</p>
            </div>
            <hr style="border: 0; border-top: 1px solid #334155; margin: 30px 0;" />
            <p style="font-size: 11px; color: #64748b; text-align: center; margin: 0; font-weight: 600;">Sent automatically from your Next.js Executive Portfolio Console.</p>
          </div>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`[SMTP EMAIL SUCCESS] Message sent: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error('[SMTP EMAIL ERROR] Failed to send email via SMTP:', error);
    throw new Error('Email delivery failed: ' + error.message);
  }
}
