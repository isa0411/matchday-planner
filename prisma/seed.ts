import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const day = (n: number, h: number) => { const d = new Date(); d.setDate(d.getDate() + n); d.setHours(h, 0, 0, 0); return d; };

async function main() {
  if (await prisma.stadium.count()) return console.log("База уже заполнена");
  const s = await Promise.all([
    prisma.stadium.create({ data: { name: "Emirates Stadium", city: "Лондон", country: "Англия", lat: 51.5549, lng: -0.1084 } }),
    prisma.stadium.create({ data: { name: "Сантьяго Бернабеу", city: "Мадрид", country: "Испания", lat: 40.4531, lng: -3.6883 } }),
    prisma.stadium.create({ data: { name: "Сан-Сиро", city: "Милан", country: "Италия", lat: 45.4781, lng: 9.1240 } }),
  ]);
  const m = [["Арсенал", "Челси", 0, 3, 18], ["Реал", "Барселона", 1, 4, 21], ["Милан", "Интер", 2, 6, 20]] as const;
  for (const [home, away, si, d, h] of m)
    await prisma.match.create({ data: { homeTeam: home, awayTeam: away, kickoffAt: day(d, h), stadiumId: s[si].id, source: "user" } });
  console.log("Тестовые стадионы и матчи добавлены");
}
main().finally(() => prisma.$disconnect());
