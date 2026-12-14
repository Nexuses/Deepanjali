import { NextResponse } from 'next/server';
import {
  buildContactAdminEmail,
  buildContactThankYouEmail,
  sendPair,
  type ContactPayload,
} from '@/lib/email';

function readString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactPayload>;

    const data: ContactPayload = {
      name: readString(body.name),
      email: readString(body.email),
      phone: readString(body.phone),
      subject: readString(body.subject),
      message: readString(body.message),
    };

    if (
      !data.name ||
      !data.email ||
      !data.phone ||
      !data.subject ||
      !data.message
    ) {
      return NextResponse.json(
        { ok: false, error: 'Please complete all required fields.' },
        { status: 400 },
      );
    }

    if (!isValidEmail(data.email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 },
      );
    }

    await sendPair({
      replyTo: data.email,
      admin: buildContactAdminEmail(data),
      thankYou: buildContactThankYouEmail(data),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[contact] failed to send email', error);
    return NextResponse.json(
      { ok: false, error: 'Unable to send your inquiry right now. Please try again.' },
      { status: 500 },
    );
  }
}
