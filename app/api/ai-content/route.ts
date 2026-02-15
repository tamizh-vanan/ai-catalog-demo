import { NextResponse } from "next/server";
import { generateAI } from "@/lib/ai";

export async function POST(req: Request) {
  const { prompt } = await req.json();
  const result = await generateAI(prompt);
  return NextResponse.json({ result });
}
