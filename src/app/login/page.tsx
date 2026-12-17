"use client";
import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [err, setErr] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    const r = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    if (r.ok) location.href = "/home"; else setErr((await r.json()).error);
  }
  return (
    <form className="auth" onSubmit={submit}>
      <h1>Matchday</h1>
      <input className="field" type="email" placeholder="Почта" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input className="field" type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} required />
      {err && <p className="err">{err}</p>}
      <button className="btn">Войти</button>
      <p className="hint" style={{ marginTop: 16 }}>Нет аккаунта? <Link href="/register">Зарегистрироваться</Link></p>
    </form>
  );
}
