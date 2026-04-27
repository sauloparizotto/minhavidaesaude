"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return setMsg(error.message);
    router.push("/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center p-6">
      <form onSubmit={handleLogin} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm border border-emerald-50">
        <h1 className="text-3xl font-bold text-emerald-950">Entrar</h1>
        <p className="mt-2 text-slate-600">Acesse sua área pessoal.</p>
        <div className="mt-6 grid gap-4">
          <div><label>E-mail</label><input value={email} onChange={e=>setEmail(e.target.value)} type="email" required /></div>
          <div><label>Senha</label><input value={password} onChange={e=>setPassword(e.target.value)} type="password" required /></div>
          {msg && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{msg}</p>}
          <button className="rounded-2xl bg-emerald-700 px-5 py-3 font-bold text-white">Entrar</button>
          <Link className="text-sm text-emerald-800" href="/cadastro">Não tenho conta</Link>
        </div>
      </form>
    </main>
  );
}
