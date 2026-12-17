import { NextResponse } from "next/server";
import argon2 from "argon2";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { handleSchema, isReserved } from "@/lib/handle";
import { issueCode } from "@/lib/codes";
import { sendCode } from "@/lib/mail";

const schema = z.object({
  handle: handleSchema,
  email: z.string().email().max(254),
  password: z.string().min(8, "Пароль: минимум 8 символов").max(100),
});

export async function POST(req: Request) {
  const p = schema.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: p.error.issues[0].message }, { status: 400 });
  const { handle, password } = p.data;
  const email = p.data.email.toLowerCase();
  if (isReserved(handle)) return NextResponse.json({ error: "Этот ник зарезервирован" }, { status: 400 });

  const exists = await prisma.user.findFirst({
    where: { OR: [{ handleLower: handle.toLowerCase() }, { email }] },
  });
  if (exists) return NextResponse.json({ error: "Ник или почта уже заняты" }, { status: 409 });

  const user = await prisma.user.create({
    data: { handle, handleLower: handle.toLowerCase(), email, passwordHash: await argon2.hash(password) },
  });
  await sendCode(email, await issueCode(user.id));
  return NextResponse.json({ ok: true });
}
