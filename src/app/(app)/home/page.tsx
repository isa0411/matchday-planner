import { prisma } from "@/lib/prisma";

const fmt = new Intl.DateTimeFormat("ru-RU", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export default async function Home() {
  const matches = await prisma.match.findMany({
    where: { kickoffAt: { gte: new Date() } }, orderBy: { kickoffAt: "asc" }, take: 30, include: { stadium: true },
  });
  return (
    <>
      <h1>Ближайшие матчи</h1>
      {matches.length === 0 && <p className="hint">Матчей пока нет. Выполните <code>npx prisma db seed</code>.</p>}
      {matches.map((m) => (
        <div className="post" key={m.id}>
          <div className="crest">{m.homeTeam.slice(0, 3).toUpperCase()}</div>
          <div>
            <b>{m.homeTeam} — {m.awayTeam}</b>
            <small>{m.stadium.name}, {m.stadium.city}</small>
            <small>{fmt.format(m.kickoffAt)}</small>
          </div>
          <span className="pill">Выезд</span>
        </div>
      ))}
    </>
  );
}
