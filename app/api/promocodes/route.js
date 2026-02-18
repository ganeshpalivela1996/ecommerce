import { NextResponse } from 'next/server';

const PROMO_CODES = [
  { code: 'SAVE10', discount: 10, type: 'percent', description: '10% off your order' },
  { code: 'SAVE20', discount: 20, type: 'percent', description: '20% off your order' },
  { code: 'FLAT50', discount: 50, type: 'flat', description: '$50 off your order' },
  { code: 'NEWUSER', discount: 15, type: 'percent', description: '15% off for new users' },
  { code: 'SUMMER30', discount: 30, type: 'percent', description: '30% off summer sale' },
];

export async function GET() {
  return NextResponse.json(PROMO_CODES);
}

export async function POST(request) {
  const { code } = await request.json();
  const promo = PROMO_CODES.find((p) => p.code === code?.toUpperCase());
  if (!promo) return NextResponse.json({ error: 'Invalid promo code' }, { status: 400 });
  return NextResponse.json({ valid: true, ...promo });
}
