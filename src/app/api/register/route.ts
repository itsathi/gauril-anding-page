import { connectDB } from '../../../lib/mongodb';
import User from '../../../models/user';
import { NextResponse } from 'next/server';


export async function POST(req: Request) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    // Log the data you receive from the frontend
    console.log('Received data:', { email, password });

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: 'User already exists' }, { status: 409 });
    }

    // This is the line that's most likely causing the issue
    await User.create({ email, password });

    return NextResponse.json({ message: 'User registered successfully' }, { status: 201 });
  } catch (error: any) {
    // Log the full error to your terminal
    console.error("❌ Registration error:", error);
    return NextResponse.json({ message: 'Internal Server Error', error: error.message }, { status: 500 });
  }
}