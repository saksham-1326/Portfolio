import nodemailer from "nodemailer";

// Helper function to sanitize user inputs and prevent HTML injection/XSS in email clients
const sanitizeInput = (val: string): string => {
  if (!val) return "";
  return val
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
};

// Vercel Serverless Function Handler
export default async function handler(req: any, res: any) {
  // CORS Headers
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );

  // Handle preflight options request
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  // Only allow POST requests
  if (req.method !== "POST") {
    res.status(405).json({ error: `Method ${req.method} not allowed` });
    return;
  }

  try {
    const { name, email, subject, message, _honeypot } = req.body;

    // 1. Basic Spam Protection - Honeypot Field Check
    // If a bot fills in the hidden '_honeypot' field, we silently ignore it and return a 200 success code.
    if (_honeypot && _honeypot.trim() !== "") {
      console.warn("Spam detected: Honeypot field filled by bot.");
      res.status(200).json({ success: true, message: "Message sent successfully." });
      return;
    }

    // 2. Server-side Validation
    if (!name || !email || !subject || !message) {
      res.status(400).json({ error: "Missing required fields (Name, Email, Subject, Message)." });
      return;
    }

    // Email format validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: "Invalid email format." });
      return;
    }

    // 3. Sanitize inputs
    const cleanName = sanitizeInput(name);
    const cleanEmail = sanitizeInput(email);
    const cleanSubject = sanitizeInput(subject);
    const cleanMessage = sanitizeInput(message);

    const recipientEmail = "saksham.132611@gmail.com";
    const emailSubject = `New Portfolio Enquiry - ${cleanSubject}`;

    // Email Body Template as requested
    const textContent = `New Enquiry Received

Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}

Message:
${cleanMessage}
`;

    const htmlContent = `
      <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #4f46e5; border-bottom: 2px solid #f3f4f6; padding-bottom: 10px; margin-bottom: 20px;">New Enquiry Received</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 100px;">Name:</td>
            <td style="padding: 8px 0;">${cleanName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Email:</td>
            <td style="padding: 8px 0;"><a href="mailto:${cleanEmail}" style="color: #4f46e5; text-decoration: none;">${cleanEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Subject:</td>
            <td style="padding: 8px 0;">${cleanSubject}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 15px; bg-color: #f9fafb; background-color: #f9fafb; border-radius: 8px; border-left: 4px solid #4f46e5;">
          <h4 style="margin-top: 0; margin-bottom: 10px; color: #4f46e5;">Message:</h4>
          <p style="white-space: pre-wrap; line-height: 1.6; margin: 0;">${cleanMessage}</p>
        </div>
        <p style="font-size: 11px; color: #9ca3af; margin-top: 30px; text-align: center; font-family: monospace;">
          Sent from Portfolio Contact API
        </p>
      </div>
    `;

    // 4. Send Email via Resend API or Nodemailer SMTP fallback
    if (process.env.RESEND_API_KEY) {
      console.log("Sending email via Resend API...");
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Portfolio Form <onboarding@resend.dev>",
          to: recipientEmail,
          subject: emailSubject,
          text: textContent,
          html: htmlContent,
        }),
      });

      let resData: any = {};
      try {
        resData = await response.json();
      } catch (e) {
        console.warn("Resend API response was not JSON");
      }

      if (!response.ok) {
        console.error("Resend API error response:", resData);
        throw new Error(resData.message || "Failed to send email via Resend API");
      }

      console.log("Email sent successfully via Resend.");
      res.status(200).json({ success: true, message: "Message sent successfully." });
      return;
    } else if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      console.log("Sending email via Nodemailer SMTP...");
      const host = process.env.SMTP_HOST || "smtp.gmail.com";
      const port = parseInt(process.env.SMTP_PORT || "465");
      const secure = process.env.SMTP_SECURE !== "false"; // default to secure/SSL (true)

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const mailOptions = {
        from: `"${cleanName}" <${process.env.SMTP_USER}>`,
        to: recipientEmail,
        replyTo: cleanEmail,
        subject: emailSubject,
        text: textContent,
        html: htmlContent,
      };

      await transporter.sendMail(mailOptions);
      console.log("Email sent successfully via Nodemailer.");
      res.status(200).json({ success: true, message: "Message sent successfully." });
      return;
    } else {
      console.log("No custom email provider configured. Falling back to FormSubmit.co...");
      const response = await fetch("https://formsubmit.co/ajax/el/vowexi", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          _subject: emailSubject,
          message: cleanMessage,
        }),
      });

      const resText = await response.text();
      let resData: any = {};
      try {
        resData = JSON.parse(resText);
      } catch (e) {
        console.warn("FormSubmit.co response was not JSON:", resText);
      }

      if (!response.ok) {
        console.error("FormSubmit.co API error response:", resText);
        throw new Error(resData.message || "Failed to send email via FormSubmit.co");
      }

      console.log("Email sent successfully via FormSubmit.co.");
      res.status(200).json({
        success: true,
        message: "Message sent successfully. Note: On your first submission, please check your inbox for an activation email from FormSubmit.co to activate form delivery.",
      });
      return;
    }
  } catch (error: any) {
    console.error("Email sending failure:", error);
    res.status(500).json({
      error: error.message || "Internal server error while sending message.",
    });
  }
}
