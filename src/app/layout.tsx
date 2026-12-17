import "./globals.css";

export const metadata = { title: "Matchday Planner", description: "Дневник матчей на карте и планировщик выездов" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" /></head>
      <body>{children}</body>
    </html>
  );
}
