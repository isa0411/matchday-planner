import { z } from "zod";

// Ник: латиница, цифры и «_», 5–32 символа (как в Telegram)
export const handleSchema = z
  .string()
  .regex(/^[A-Za-z][A-Za-z0-9_]{4,31}$/, "5–32 символа: латиница, цифры, «_», начинается с буквы");

// Зарезервированные слова: их нельзя занять, чтобы не выдавать себя за команду
export const RESERVED = new Set([
  "admin", "administrator", "creator", "owner", "support", "moderator",
  "team", "staff", "matchday", "official", "system", "help", "root",
]);

export function isReserved(handle: string): boolean {
  return RESERVED.has(handle.toLowerCase());
}
