import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { prisma } from "./prisma";

const NAME = "md_session";
const MAX = 60 * 60 * 24 * 30; // 30 дней

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s && process.env.NODE_ENV === "production") throw new Error("SESSION_SECRET не задан");
  return s ?? "dev-secret";
}
const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("hex");

export function setSession(userId: string) {
  const v = `${userId}.${Math.floor(Date.now() / 1000) + MAX}`;
  cookies().set(NAME, `${v}.${sign(v)}`, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: MAX,
    secure: process.env.NODE_ENV === "production",
  });
}
export const clearSession = () => cookies().delete(NAME);

export async function getUser() {
  const raw = cookies().get(NAME)?.value;
  const [id, exp, sig] = raw?.split(".") ?? [];
  if (!id || !exp || !sig) return null;
  const a = Buffer.from(sig), b = Buffer.from(sign(`${id}.${exp}`));
  if (a.length !== b.length || !timingSafeEqual(a, b) || Number(exp) < Date.now() / 1000) return null;
  const u = await prisma.user.findUnique({ where: { id } });
  return u && !u.bannedAt ? u : null;
}
