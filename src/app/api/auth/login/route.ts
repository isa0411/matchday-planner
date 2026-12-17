import { NextResponse } from "next/server";
import argon2 from "argon2";
import { prisma } from "@/lib/prisma";
import { setSession } from "@/lib/session";

// TODO: ограничение числа попыток входа (Redis)
export async function POST(req: Request) {
  const { email, password } = await req.json().catch(() => ({}));
  const user = typeof email === "string" ? await prisma.user.findUnique({ where: { email: email.toLowerCase() } }) : null;
  if (!user || typeof password !== "string" || !(await argon2.verify(user.passwordHash, password))) {
    return NextResponse.json({ error: "Неверная почта или пароль" }, { status: 401 });
  }
  if (!user.emailVerifiedAt) return NextResponse.json({ error: "Сначала подтвердите почту" }, { status: 403 });
  setSession(user.id);
  return NextResponse.json({ ok: true });
}
