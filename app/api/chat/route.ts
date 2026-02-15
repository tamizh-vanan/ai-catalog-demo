import { NextResponse } from "next/server";
import { generateAI } from "@/lib/ai";

export async function POST(req: Request) {
  const { message } = await req.json();
  const reply = await generateAI(message);
  return NextResponse.json({ reply });
}
