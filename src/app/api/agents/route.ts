import { NextRequest, NextResponse } from 'next/server';
import { createAgentSchema } from '@/domain/agents/agent.schemas';
import { createAgent, listAgents } from '@/domain/agents/agent.service';

export async function GET() {
  const agents = await listAgents();
  return NextResponse.json({ agents });
}

export async function POST(request: NextRequest) {
  const raw = await request.formData().catch(() => null);

  const body = raw
    ? Object.fromEntries(raw.entries())
    : await request.json();

  const parsed = createAgentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Dados inválidos.', details: parsed.error.flatten() }, { status: 400 });
  }

  await createAgent(parsed.data);

  return NextResponse.redirect(new URL('/agentes', request.url));
}
