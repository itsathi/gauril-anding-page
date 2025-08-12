// src/app/api/status/route.ts
import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/mongodb';

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ status: '✅ Database connected successfully' }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ status: '❌ Database connection failed', error: error.message }, { status: 500 });
  }
}