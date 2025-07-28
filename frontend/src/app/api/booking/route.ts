import { NextRequest, NextResponse } from "next/server";

// GET handler
export async function GET(req: NextRequest) {
  return NextResponse.json({ message: "GET /api/booking successful" });
}

// POST handler
export async function POST(req: NextRequest) {
  const body = await req.json();
  // Do something with the booking payload here...

  return NextResponse.json({ message: "POST /api/booking", data: body });
}
