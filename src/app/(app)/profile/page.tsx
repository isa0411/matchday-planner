import { getUser } from "@/lib/session";
import { prisma } from "@/lib/prisma";

const ROLES: Record<string, string> = { CREATOR: "Создатель", TEAM: "Команда", MODERATOR: "Модератор" };

export default async function Profile() {
  const user = (await getUser())!;
  const mem = await prisma.memory.findMany({ where: { authorId: user.id }, select: { stadiumId: true, stadium: { select: { country: true } } } });
  const stadiums = new Set(mem.map((m) => m.stadiumId)).size;
  const countries = new Set(mem.map((m) => m.stadium.country)).size;
  return (
    <>
      <h1>@{user.handle}{ROLES[user.role] && <span className="badge">{ROLES[user.role]}</span>}</h1>
      <div className="stats">
        <div><b>{mem.length}</b><small>матчей</small></div>
        <div><b>{stadiums}</b><small>стадионов</small></div>
        <div><b>{countries}</b><small>стран</small></div>
      </div>
      <form action="/api/auth/logout" method="post"><button className="btn soft">Выйти</button></form>
    </>
  );
}
