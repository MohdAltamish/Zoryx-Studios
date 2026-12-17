import { NextRequest, NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validation';
import { checkRateLimit } from '@/lib/rate-limit';
import { getEmailProvider } from '@/lib/email';

const MIN_FILL_MS = 3000;

function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return req.headers.get('x-real-ip') ?? 'local';
}

function redirectContact(_req: NextRequest, query: string): NextResponse {
  return new NextResponse(null, {
    status: 303,
    headers: {
      Location: `/contact${query}`,
    },
  });
}

export async function POST(req: NextRequest) {
  const contentType = req.headers.get('content-type') ?? '';
  const isJson = contentType.includes('application/json');

  let rawBody: Record<string, unknown> = {};
  try {
    if (isJson) {
      rawBody = (await req.json()) as Record<string, unknown>;
    } else {
      const formData = await req.formData();
      rawBody = Object.fromEntries(formData.entries());
    }
  } catch {
    if (!isJson) return redirectContact(req, '?error=validation');
    return NextResponse.json({ ok: false, message: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    if (!isJson) return redirectContact(req, '?error=validation');
    return NextResponse.json({ ok: false, fieldErrors }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot check: silently pretend success to bots
  if (data.website.trim().length > 0) {
    if (!isJson) return redirectContact(req, '?sent=1');
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // Timing check: reject submissions faster than 3 seconds
  if (data.ts > 0 && Date.now() - data.ts < MIN_FILL_MS) {
    if (!isJson) return redirectContact(req, '?error=timing');
    return NextResponse.json(
      { ok: false, message: 'Please take a moment to review your message and try again.' },
      { status: 400 },
    );
  }

  // IP rate limit: 5 requests per 10 minutes
  const ip = extractClientIp(req);
  const { allowed } = checkRateLimit(ip);
  if (!allowed) {
    if (!isJson) return redirectContact(req, '?error=rate');
    return NextResponse.json(
      { ok: false, message: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429 },
    );
  }

  const provider = getEmailProvider();
  const result = await provider.sendEnquiry(data);

  if (!result.ok) {
    console.error('Contact enquiry send failed:', result.error);
    if (!isJson) return redirectContact(req, '?error=server');
    return NextResponse.json(
      { ok: false, message: 'Could not send your message. Please try again.' },
      { status: 502 },
    );
  }

  if (!isJson) return redirectContact(req, '?sent=1');
  return NextResponse.json({ ok: true }, { status: 200 });
}
