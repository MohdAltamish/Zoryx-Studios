import type { ContactPayload } from './validation';

export interface EmailSendResult {
  ok: boolean;
  error?: string;
}

export interface EmailProvider {
  sendEnquiry(payload: ContactPayload): Promise<EmailSendResult>;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export class ResendEmailProvider implements EmailProvider {
  constructor(
    private readonly apiKey: string,
    private readonly toEmail: string,
    private readonly fromEmail: string,
  ) {}

  async sendEnquiry(payload: ContactPayload): Promise<EmailSendResult> {
    const subject = `New enquiry: ${payload.service} from ${payload.name}`;
    const text = [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Business: ${payload.business || '—'}`,
      `Service: ${payload.service}`,
      payload.budget ? `Budget: ${payload.budget}` : null,
      '',
      'Message:',
      payload.message,
    ]
      .filter(Boolean)
      .join('\n');

    const html = `
      <div style="font-family: sans-serif; color: #0A0A0A; line-height: 1.5;">
        <h2>New project enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
        <p><strong>Business:</strong> ${escapeHtml(payload.business || '—')}</p>
        <p><strong>Service:</strong> ${escapeHtml(payload.service)}</p>
        ${payload.budget ? `<p><strong>Budget:</strong> ${escapeHtml(payload.budget)}</p>` : ''}
        <hr />
        <p style="white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
      </div>
    `;

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: this.fromEmail,
          to: [this.toEmail],
          reply_to: payload.email,
          subject,
          text,
          html,
        }),
      });

      if (!response.ok) {
        return { ok: false, error: `Upstream email provider returned ${response.status}` };
      }

      return { ok: true };
    } catch (err) {
      console.error('ResendEmailProvider error:', err instanceof Error ? err.message : 'unknown');
      return { ok: false, error: 'Failed to connect to email provider' };
    }
  }
}

export class MockEmailProvider implements EmailProvider {
  async sendEnquiry(_payload: ContactPayload): Promise<EmailSendResult> {
    // Privacy by default: never store or log visitor message contents.
    return { ok: true };
  }
}

export function getEmailProvider(): EmailProvider {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  const isConfigured =
    Boolean(apiKey) &&
    Boolean(toEmail) &&
    Boolean(fromEmail) &&
    !toEmail?.includes('[TODO') &&
    !fromEmail?.includes('[TODO');

  if (isConfigured && apiKey && toEmail && fromEmail) {
    return new ResendEmailProvider(apiKey, toEmail, fromEmail);
  }

  return new MockEmailProvider();
}
