"use client";
import { useState } from "react";
import Link from "next/link";

export default function Register() {
  const [f, setF] = useState({ handle: "", email: "", password: "" });
  const [code, setCode] = useState(""); const [step, setStep] = useState<"form" | "code">("form");
  const [err, setErr] = useState(""); const [hint, setHint] = useState("");
  const post = (url: string, body: object) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

  async function checkHandle() {
    if (!f.handle) return;
    const d = await (await fetch(`/api/handle?value=${encodeURIComponent(f.handle)}`)).json();
    setHint(d.available ? "Ник свободен" : d.reason);
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    if (step === "form") {
      const r = await post("/api/auth/register", f);
      if (r.ok) setStep("code"); else setErr((await r.json()).error);
    } else {
      const r = await post("/api/auth/verify", { email: f.email, code });
      if (r.ok) location.href = "/home"; else setErr((await r.json()).error);
    }
  }
  return (
    <form className="auth" onSubmit={submit}>
      <h1>Регистрация</h1>
      {step === "form" ? (<>
        <input className="field" placeholder="Ник (латиница, цифры, _)" value={f.handle} onChange={(e) => setF({ ...f, handle: e.target.value })} onBlur={checkHandle} required />
        {hint && <p className="hint">{hint}</p>}
        <input className="field" type="email" placeholder="Почта" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
        <input className="field" type="password" placeholder="Пароль (от 8 символов)" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required />
      </>) : (<>
        <p className="hint">Мы отправили код на {f.email}. В режиме разработки он печатается в консоли сервера.</p>
        <input className="field" inputMode="numeric" placeholder="Код из письма" value={code} onChange={(e) => setCode(e.target.value)} required />
      </>)}
      {err && <p className="err">{err}</p>}
      <button className="btn">{step === "form" ? "Продолжить" : "Подтвердить"}</button>
      <p className="hint" style={{ marginTop: 16 }}>Уже есть аккаунт? <Link href="/login">Войти</Link></p>
    </form>
  );
}
