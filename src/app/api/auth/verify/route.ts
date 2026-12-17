import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkCode } from "@/lib/codes";
import { setSession } from "@/lib/session";

export async function POST(req: Request) {
  const { email, code } = await req.json().catch(() => ({}));
  const user = typeof email === "string" ? await prisma.user.findUnique({ where: { email: email.toLowerCase() } }) : null;
  if (!user || typeof code !== "string" || !(await checkCode(user.id, code.trim()))) {
    return NextResponse.json({ error: "Неверный или просроченный код" }, { status: 400 });
  }
  await prisma.user.update({ where: { id: user.id }, data: { emailVerifiedAt: new Date() } });
  setSession(user.id);
  return NextResponse.json({ ok: true });
}
