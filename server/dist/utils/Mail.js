export function buildOtpHtml(otp, expiresInMinutes = 5) {
    return `
  <!doctype html>
  <html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>UNICART OTP</title>
    <style>
      /* Basic email-safe, inline-friendly styles */
      body { margin:0; padding:0; background:#f3f4f6; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial; }
      .container { width:100%; max-width:600px; margin:24px auto; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 4px 14px rgba(0,0,0,0.06); }
      .header { padding:20px; text-align:center; background: linear-gradient(90deg,#0ea5e9,#7c3aed); color:#fff; }
      .brand { font-size:20px; font-weight:700; letter-spacing:0.2px; margin:0; }
      .sub { font-size:13px; opacity:0.95; margin-top:6px; }
      .body { padding:28px 24px; color:#0f172a; line-height:1.5; }
      .otp-box { margin:18px auto; padding:18px 20px; border-radius:8px; text-align:center; background:#f8fafc; display:inline-block; min-width:220px; }
      .otp { font-size:28px; font-weight:800; letter-spacing:4px; margin:0; color:#111827; }
      .note { font-size:13px; color:#475569; margin-top:10px; }
      .cta { display:block; width:100%; text-align:center; margin-top:18px; }
      .btn { display:inline-block; padding:10px 18px; border-radius:8px; text-decoration:none; font-weight:600; background:#111827; color:#fff; }
      .footer { padding:16px 20px; font-size:12px; color:#64748b; text-align:center; background:#f8fafc; }
      @media (max-width:420px) {
        .otp { font-size:24px; }
        .body { padding:18px 14px; }
      }
    </style>
  </head>
  <body>
    <div class="container" role="article" aria-label="UNICART OTP Verification">
      <div class="header">
        <p class="brand">UNICART</p>
        <p class="sub">Wear Confidence 😎</p>
      </div>

      <div class="body">
        <h2 style="margin:0 0 8px 0; font-size:18px;">Your One-Time Password (OTP)</h2>
        <p style="margin:0 0 12px 0; color:#475569;">
          Use the code below to complete your sign-in. It expires in <strong>${expiresInMinutes} minutes</strong>.
        </p>

        <div class="otp-box" role="img" aria-label="OTP code">
          <p class="otp">${otp}</p>
        </div>

        <div class="note">
          <p style="margin:8px 0 0 0;">
            If you did not request this code, you can safely ignore this email — no changes were made to your account.
          </p>
          <p style="margin:10px 0 0 0;">
            Having trouble? Reply to this email or contact our support at <a href="mailto:support@unicart.example">support@unicart.example</a>.
          </p>
        </div>

        <!-- Optional verify link (if you have a verify endpoint) -->
        <!-- <div class="cta">
          <a class="btn" href="https://your-site.example/verify-otp?email=EMAIL_PLACEHOLDER&otp=${otp}">Verify OTP</a>
        </div> -->
      </div>

      <div class="footer">
        <div>Thanks,<br/>The UNICART Team</div>
        <div style="margin-top:8px;">© ${new Date().getFullYear()} UNICART. All rights reserved.</div>
      </div>
    </div>
  </body>
  </html>
  `;
}
//# sourceMappingURL=Mail.js.map