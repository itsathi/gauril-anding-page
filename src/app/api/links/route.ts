// api/links/route.ts
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { stuff } from "@/models/stuff"; // 👈 Import the lowercase model

async function connectDB() {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGODB_URI as string);
  }
}

export async function GET() {
  try {
    await connectDB();
    const links = await stuff.findOne(); // 👈 Use the lowercase model
    return NextResponse.json(links ? links.toObject() : {});
  } catch (error) {
    console.error("GET /api/links error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await connectDB();
    const data = await req.json();
    let links = await stuff.findOne(); // 👈 Use the lowercase model
    if (!links) {
      links = new stuff(data); // 👈 Use the lowercase model
    } else {
      Object.assign(links, data);
    }
    await links.save();
    return NextResponse.json(links);
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}