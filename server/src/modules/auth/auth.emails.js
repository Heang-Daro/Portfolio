import { env } from '../../config/env.js';

function buildLink(path, token) {
  const origin = env.CLIENT_URL.split(',')[0].trim().replace(/\/+$/, '');
  return `${origin}${path}?token=${encodeURIComponent(token)}`;
}

// The copy is fixed on purpose: including user-supplied text such as a name would let
// anyone send their own message to any address by registering it.
function buildMessage({ to, subject, intro, action, link, footer }) {
  return {
    to,
    subject,
    text: `${intro}\n\n${action}:\n${link}\n\n${footer}\n`,
    html: `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f1f5f9;font-family:Arial,sans-serif;color:#0f172a">
    <div style="max-width:480px;margin:0 auto;padding:32px;background:#ffffff;border-radius:12px">
      <h1 style="margin:0 0 16px;font-size:20px">${subject}</h1>
      <p style="margin:0 0 24px;line-height:1.5">${intro}</p>
      <p style="margin:0 0 24px">
        <a href="${link}" style="display:inline-block;padding:12px 20px;background:#4f46e5;color:#ffffff;text-decoration:none;border-radius:8px">${action}</a>
      </p>
      <p style="margin:0 0 16px;font-size:13px;line-height:1.5;word-break:break-all">If the button does not work, open this link:<br>${link}</p>
      <p style="margin:0;font-size:13px;line-height:1.5;color:#475569">${footer}</p>
    </div>
  </body>
</html>`,
  };
}

export function passwordResetEmail({ to, token }) {
  return buildMessage({
    to,
    subject: 'Reset your PortfolioHub password',
    intro: 'We received a request to reset the password for your PortfolioHub account.',
    action: 'Choose a new password',
    link: buildLink('/reset-password', token),
    footer:
      'This link expires in 1 hour and can be used once. If you did not ask for it, you can ignore this email and your password will not change.',
  });
}

export function verificationEmail({ to, token }) {
  return buildMessage({
    to,
    subject: 'Verify your PortfolioHub email',
    intro: 'Please confirm that this email address belongs to your PortfolioHub account.',
    action: 'Verify email address',
    link: buildLink('/verify-email', token),
    footer:
      'This link expires in 24 hours. If you did not create a PortfolioHub account, you can ignore this email.',
  });
}
