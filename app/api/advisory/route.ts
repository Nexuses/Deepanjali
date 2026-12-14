import { NextResponse } from 'next/server';
import {
  buildAdvisoryAdminEmail,
  buildAdvisoryThankYouEmail,
  sendPair,
  type AdvisoryPayload,
} from '@/lib/email';

function readString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<AdvisoryPayload>;

    const data: AdvisoryPayload = {
      fullLegalName: readString(body.fullLegalName),
      corporateTitle: readString(body.corporateTitle),
      entityName: readString(body.entityName),
      fieldOfOperation: readString(body.fieldOfOperation),
      monthlyVolume: readString(body.monthlyVolume),
      serviceInterest: readString(body.serviceInterest),
      preferredDate: readString(body.preferredDate),
      preferredTime: readString(body.preferredTime),
      email: readString(body.email),
      phone: readString(body.phone),
    };

    const missing = Object.values(data).some((value) => !value);
    if (missing) {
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
      admin: buildAdvisoryAdminEmail(data),
      thankYou: buildAdvisoryThankYouEmail(data),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('[advisory] failed to send email', error);
    return NextResponse.json(
      {
        ok: false,
        error: 'Unable to book your session right now. Please try again.',
      },
      { status: 500 },
    );
  }
}
