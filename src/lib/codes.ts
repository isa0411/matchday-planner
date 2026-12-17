import { createHash, randomInt } from "crypto";
import { prisma } from "./prisma";

const hash = (c: string) => createHash("sha256").update(c).digest("hex");

export async function issueCode(userId: string) {
  const code = String(randomInt(100000, 1000000));
  await prisma.emailCode.deleteMany({ where: { userId } });
  await prisma.emailCode.create({
    data: { userId, codeHash: hash(code), expiresAt: new Date(Date.now() + 15 * 60 * 1000) },
  });
  return code;
}

// Код живёт 15 минут, 5 попыток
export async function checkCode(userId: string, code: string) {
  const rec = await prisma.emailCode.findFirst({ where: { userId } });
  if (!rec || rec.expiresAt < new Date() || rec.attempts >= 5) return false;
  if (rec.codeHash !== hash(code)) {
    await prisma.emailCode.update({ where: { id: rec.id }, data: { attempts: { increment: 1 } } });
    return false;
  }
  await prisma.emailCode.delete({ where: { id: rec.id } });
  return true;
}
