import { NextResponse } from 'next/server';
import { TradeService } from '@/server/services/TradeService';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { userId, position, amount } = body;

    if (!userId || !position || !amount) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (position !== 'YES' && position !== 'NO') {
      return NextResponse.json({ error: 'Invalid position' }, { status: 400 });
    }

    if (amount <= 0) {
      return NextResponse.json({ error: 'Amount must be greater than 0' }, { status: 400 });
    }

    const trade = TradeService.executeTrade(userId, id, position, amount);

    return NextResponse.json({ success: true, trade }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
