import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { handleSchema, isReserved } from "@/lib/handle";

// GET /api/handle?value=football_me → { available: boolean, reason?: string }
export async function GET(req: Request) {
  const value = new URL(req.url).searchParams.get("value") ?? "";
  const parsed = handleSchema.safeParse(value);
  if (!parsed.success) {
    return NextResponse.json({ available: false, reason: parsed.error.issues[0].message });
  }
  if (isReserved(value)) {
    return NextResponse.json({ available: false, reason: "Этот ник зарезервирован" });
  }
  const taken = await prisma.user.findUnique({ where: { handleLower: value.toLowerCase() } });
  return NextResponse.json({ available: !taken, reason: taken ? "Ник уже занят" : undefined });
}
