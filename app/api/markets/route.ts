import { NextResponse } from 'next/server';
import { MarketService } from '@/server/services/MarketService';
import db from '@/server/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { creatorId, title, category, endTime } = body;

    if (!creatorId || !title || !category || !endTime) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const market = MarketService.createMarket(creatorId, title, category, endTime);

    return NextResponse.json({ success: true, market }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function GET() {
  try {
    const markets = db.prepare('SELECT * FROM markets').all();
    return NextResponse.json({ success: true, markets });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
