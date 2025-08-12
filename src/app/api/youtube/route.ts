import { connectDB } from "@/lib/mongodb";
import { stuff } from "@/models/stuff";
import { NextResponse } from "next/server";

/**
 * GET - Fetch release links
 */
export async function GET() {
  try {
    await connectDB();
    const links = await stuff.find({});
    return NextResponse.json(links, { status: 200 });
  } catch (error: any) {
    console.error("❌ Fetch error:", error);
    return NextResponse.json({ message: "Internal Server Error", error: error.message }, { status: 500 });
  }
}

/**
 * POST - Add new release links
 */
export async function POST(req: Request) {
  try {
    await connectDB();
    const data = await req.json();
    const newStuff = await stuff.create(data);
    return NextResponse.json({ message: "Links created successfully", newStuff }, { status: 201 });
  } catch (error: any) {
    console.error("❌ Creation error:", error);
    return NextResponse.json({ message: "Internal Server Error", error: error.message }, { status: 500 });
  }
}

/**
 * PUT - Update existing release links
 */
export async function PUT(req: Request) {
  try {
    await connectDB();
    const updates = await req.json();

    const updatedStuff = await stuff.findOneAndUpdate({}, updates, { new: true, upsert: true });
    return NextResponse.json({ message: "Links updated successfully", updatedStuff }, { status: 200 });
  } catch (error: any) {
    console.error("❌ Update error:", error);
    return NextResponse.json({ message: "Internal Server Error", error: error.message }, { status: 500 });
  }
}
