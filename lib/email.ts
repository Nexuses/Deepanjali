import nodemailer from 'nodemailer';

// PNG is required for email clients — WebP is poorly supported and often
// looks pixelated after Gmail/Outlook image proxies re-encode it.
const LOGO_URL =
  'https://nexuses.s3.us-east-2.amazonaws.com/Group_9__1__1784610916350_h8av.png';

const THEME = {
  gold: '#e3b859',
  goldSoft: '#d4af37',
  ink: '#0a0908',
  inkSoft: '#1a1612',
  cream: '#f7f1e4',
  muted: '#6b6560',
  white: '#ffffff',
} as const;

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export type AdvisoryPayload = {
  fullLegalName: string;
  corporateTitle: string;
  entityName: string;
  fieldOfOperation: string;
  monthlyVolume: string;
  serviceInterest: string;
  preferredDate: string;
  preferredTime: string;
  email: string;
  phone: string;
};

const FIELD_LABELS: Record<string, string> = {
  jewellery: 'Jewellery Manufacturing',
  treasury: 'Corporate Treasury',
  wholesale: 'Wholesale Trading',
  wealth: 'Private Wealth / Family Office',
  institutional: 'Institutional Investor',
};

const VOLUME_LABELS: Record<string, string> = {
  'under-1cr': 'Under ₹1 Cr',
  '1-5cr': '₹1 Cr - ₹5 Cr',
  '5-25cr': '₹5 Cr - ₹25 Cr',
  '25cr-plus': '₹25 Cr+',
};

const SERVICE_LABELS: Record<string, string> = {
  hedging: 'Corporate Treasury Hedging',
  procurement: 'Wholesale Manufacturing Procurement',
  refinery: 'High-Volume Refinery Contracts',
  wealth: 'Private Wealth & Allocation Strategy',
};

const TIME_LABELS: Record<string, string> = {
  '10:00': '10:00 AM',
  '11:30': '11:30 AM',
  '14:00': '2:00 PM',
  '16:00': '4:00 PM',
  '18:00': '6:00 PM',
};

function labelOf(map: Record<string, string>, value: string): string {
  return map[value] || value;
}

function formatAdvisory(data: AdvisoryPayload) {
  return {
    ...data,
    fieldOfOperation: labelOf(FIELD_LABELS, data.fieldOfOperation),
    monthlyVolume: labelOf(VOLUME_LABELS, data.monthlyVolume),
    serviceInterest: labelOf(SERVICE_LABELS, data.serviceInterest),
    preferredTime: labelOf(TIME_LABELS, data.preferredTime),
  };
}

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT || '587');
  const secure =
    String(process.env.SMTP_SECURE || 'false').toLowerCase() === 'true';

  return nodemailer.createTransport({
    host: requireEnv('SMTP_HOST'),
    port,
    secure,
    auth: {
      user: requireEnv('SMTP_USER'),
      pass: requireEnv('SMTP_PASS'),
    },
  });
}

function emailShell(options: {
  title: string;
  eyebrow: string;
  bodyHtml: string;
  footerNote: string;
}): string {
  const { title, eyebrow, bodyHtml, footerNote } = options;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="margin:0;padding:0;background:${THEME.cream};font-family:Georgia,'Times New Roman',serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${THEME.cream};padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${THEME.white};border:1px solid rgba(10,9,8,0.08);">
            <tr>
              <td style="background:${THEME.ink};padding:28px 32px;text-align:center;border-bottom:3px solid ${THEME.gold};">
                <img
                  src="${LOGO_URL}"
                  alt="Dipanjali Gold &amp; Trading"
                  width="220"
                  border="0"
                  style="display:block;margin:0 auto;width:220px;max-width:100%;height:auto;border:0;outline:none;text-decoration:none;"
                />
              </td>
            </tr>
            <tr>
              <td style="padding:36px 32px 12px;background:${THEME.white};">
                <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${THEME.goldSoft};font-weight:700;">
                  ${escapeHtml(eyebrow)}
                </p>
                <h1 style="margin:0 0 20px;font-size:28px;line-height:1.25;color:${THEME.ink};font-weight:400;">
                  ${escapeHtml(title)}
                </h1>
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px 32px;background:${THEME.white};">
                <div style="height:1px;background:rgba(10,9,8,0.1);margin-bottom:20px;"></div>
                <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${THEME.muted};">
                  ${escapeHtml(footerNote)}
                </p>
                <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:${THEME.inkSoft};">
                  Dipanjali Gold &amp; Trading<br />
                  Deira Gold Souq, Dubai
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function detailRows(
  rows: Array<{ label: string; value: string }>,
): string {
  return rows
    .map(
      ({ label, value }) => `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid rgba(10,9,8,0.08);vertical-align:top;width:38%;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${THEME.goldSoft};font-weight:700;">
          ${escapeHtml(label)}
        </td>
        <td style="padding:12px 0;border-bottom:1px solid rgba(10,9,8,0.08);vertical-align:top;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:${THEME.ink};">
          ${escapeHtml(value).replace(/\n/g, '<br />')}
        </td>
      </tr>`,
    )
    .join('');
}

function detailsTable(rows: Array<{ label: string; value: string }>): string {
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;">
      ${detailRows(rows)}
    </table>`;
}

export function buildContactAdminEmail(data: ContactPayload) {
  const html = emailShell({
    eyebrow: 'New Website Inquiry',
    title: 'Contact form submission',
    footerNote:
      'This message was sent from the Dipanjali website contact form.',
    bodyHtml: `
      <p style="margin:0 0 20px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:${THEME.inkSoft};">
        A new inquiry was submitted. Full details are below.
      </p>
      ${detailsTable([
        { label: 'Name', value: data.name },
        { label: 'Email', value: data.email },
        { label: 'Phone', value: data.phone },
        { label: 'Subject', value: data.subject },
        { label: 'Message', value: data.message },
      ])}
    `,
  });

  return {
    subject: `New inquiry from ${data.name}: ${data.subject}`,
    html,
    text: [
      'New website inquiry',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Subject: ${data.subject}`,
      `Message: ${data.message}`,
    ].join('\n'),
  };
}

export function buildContactThankYouEmail(data: ContactPayload) {
  const html = emailShell({
    eyebrow: 'Inquiry Received',
    title: `Thank you, ${data.name}.`,
    footerNote:
      'If you did not submit this inquiry, you can safely ignore this email.',
    bodyHtml: `
      <p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:${THEME.inkSoft};">
        We have received your inquiry and assigned it to our trading desk. A licensed desk professional will respond within 24 business hours.
      </p>
      <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:${THEME.goldSoft};font-weight:700;">
        Your submission
      </p>
      ${detailsTable([
        { label: 'Subject', value: data.subject },
        { label: 'Phone', value: data.phone },
        { label: 'Message', value: data.message },
      ])}
      <p style="margin:0;padding:16px 18px;background:${THEME.cream};border-left:3px solid ${THEME.gold};font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:${THEME.inkSoft};">
        For urgent live spot confirmations, call our trading desk or message us on WhatsApp Business.
      </p>
    `,
  });

  return {
    subject: 'Thank you for contacting Dipanjali Gold & Trading',
    html,
    text: [
      `Thank you, ${data.name}.`,
      'We have received your inquiry and will respond within 24 business hours.',
      `Subject: ${data.subject}`,
      `Message: ${data.message}`,
    ].join('\n'),
  };
}

export function buildAdvisoryAdminEmail(raw: AdvisoryPayload) {
  const data = formatAdvisory(raw);
  const html = emailShell({
    eyebrow: 'Private Advisory Request',
    title: 'New advisory session booking',
    footerNote:
      'This message was sent from the Dipanjali private advisory form.',
    bodyHtml: `
      <p style="margin:0 0 20px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:${THEME.inkSoft};">
        A new private advisory session request was submitted.
      </p>
      ${detailsTable([
        { label: 'Full Legal Name', value: data.fullLegalName },
        { label: 'Corporate Title', value: data.corporateTitle },
        { label: 'Entity / Company', value: data.entityName },
        { label: 'Field of Operation', value: data.fieldOfOperation },
        { label: 'Monthly Volume', value: data.monthlyVolume },
        { label: 'Service Interest', value: data.serviceInterest },
        { label: 'Preferred Date', value: data.preferredDate },
        { label: 'Preferred Time', value: data.preferredTime },
        { label: 'Email', value: data.email },
        { label: 'Phone', value: data.phone },
      ])}
    `,
  });

  return {
    subject: `Advisory booking: ${data.fullLegalName}`,
    html,
    text: [
      'New advisory session booking',
      `Name: ${data.fullLegalName}`,
      `Title: ${data.corporateTitle}`,
      `Entity: ${data.entityName}`,
      `Field: ${data.fieldOfOperation}`,
      `Volume: ${data.monthlyVolume}`,
      `Service: ${data.serviceInterest}`,
      `Date: ${data.preferredDate}`,
      `Time: ${data.preferredTime}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
    ].join('\n'),
  };
}

export function buildAdvisoryThankYouEmail(raw: AdvisoryPayload) {
  const data = formatAdvisory(raw);
  const html = emailShell({
    eyebrow: 'Session Request Received',
    title: `Thank you, ${data.fullLegalName}.`,
    footerNote:
      'If you did not request this session, you can safely ignore this email.',
    bodyHtml: `
      <p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:${THEME.inkSoft};">
        Your private advisory request has been received. A senior desk strategist will confirm your session within 24 hours and share a pre-consultation briefing ahead of your appointment.
      </p>
      ${detailsTable([
        { label: 'Preferred Date', value: data.preferredDate },
        { label: 'Preferred Time', value: data.preferredTime },
        { label: 'Service Interest', value: data.serviceInterest },
        { label: 'Entity', value: data.entityName },
      ])}
      <p style="margin:0;padding:16px 18px;background:${THEME.cream};border-left:3px solid ${THEME.gold};font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:${THEME.inkSoft};">
        Please keep this confirmation for your records. We look forward to speaking with you.
      </p>
    `,
  });

  return {
    subject: 'Thank you — your advisory session request was received',
    html,
    text: [
      `Thank you, ${data.fullLegalName}.`,
      'Your private advisory request has been received. We will confirm within 24 hours.',
      `Preferred date: ${data.preferredDate}`,
      `Preferred time: ${data.preferredTime}`,
      `Service: ${data.serviceInterest}`,
    ].join('\n'),
  };
}

export async function sendPair(options: {
  replyTo: string;
  admin: { subject: string; html: string; text: string };
  thankYou: { subject: string; html: string; text: string };
}) {
  const transporter = createTransporter();
  const from = requireEnv('FROM_EMAIL');
  const to = requireEnv('TO_EMAIL');

  await transporter.sendMail({
    from,
    to,
    replyTo: options.replyTo,
    subject: options.admin.subject,
    html: options.admin.html,
    text: options.admin.text,
  });

  await transporter.sendMail({
    from,
    to: options.replyTo,
    subject: options.thankYou.subject,
    html: options.thankYou.html,
    text: options.thankYou.text,
  });
}
