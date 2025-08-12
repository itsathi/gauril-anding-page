import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { stuff } from "@/models/stuff";

async function connectDB() {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI as string);
  }
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ brand: string }> }
) {
  const params = await context.params;

  try {
    await connectDB();
    const links = await stuff.findOne();
    if (!links || !links[params.brand]) {
      return NextResponse.json({ error: "Link not found" }, { status: 404 });
    }
    return NextResponse.json({ [params.brand]: links[params.brand] });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ brand: string }> }
) {
  const params = await context.params;

  try {
    await connectDB();
    const data = await req.json(); // expects { url: "newLink" }

    let links = await stuff.findOne();
    if (!links) {
      links = new stuff({ [params.brand]: data.url });
    } else {
      links[params.brand] = data.url;
    }

    await links.save();

    return NextResponse.json({ success: true, [params.brand]: data.url });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
