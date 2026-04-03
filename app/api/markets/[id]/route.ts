import { NextResponse } from 'next/server';
import db from '@/server/db';
import { TradeService } from '@/server/services/TradeService';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const market = db.prepare('SELECT * FROM markets WHERE id = ?').get(id);
    if (!market) {
      return NextResponse.json({ error: 'Market not found' }, { status: 404 });
    }

    const pools = db.prepare('SELECT * FROM market_pools WHERE market_id = ?').get(id);
    const trades = db.prepare('SELECT * FROM trades WHERE market_id = ? ORDER BY created_at DESC').all(id);
    
    let prices = null;
    try {
      prices = TradeService.getPrices(id);
    } catch (e) {
      // Ignore if pools not found
    }

    return NextResponse.json({ success: true, market, pools, prices, trades });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
