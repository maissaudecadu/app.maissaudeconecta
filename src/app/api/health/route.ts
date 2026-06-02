import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.json({
    ok: true,
    service: 'mais-saude-conecta-saas',
    version: '0.2.0',
  });
}
