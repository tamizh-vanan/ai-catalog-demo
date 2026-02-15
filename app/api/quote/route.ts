import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { quantity } = await req.json();
  const total = quantity * 25;

  return NextResponse.json({
    total,
    message: `Estimated quote: $${total}`
  });
}
