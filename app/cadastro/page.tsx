"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function Cadastro() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setSuccess(false);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/login`,
      },
    });

    if (error) {
      setMsg(error.message);
      return;
    }

    setSuccess(true);
    setMsg(
      "Cadastro criado. Verifique seu e-mail, confirme sua conta e depois faça login."
    );
  }

  return (
    <main className="grid min-h-screen place-items-center p-6">
      <form
        onSubmit={handleSignup}
        className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm border border-emerald-50"
      >
        <h1 className="text-3xl font-bold text-emerald-950">Criar conta</h1>
        <p className="mt-2 text-slate-600">
          Comece seu acompanhamento pessoal.
        </p>

        <div className="mt-6 grid gap-4">
          <div>
            <label>E-mail</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
            />
          </div>

          <div>
            <label>Senha</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
              minLength={6}
            />
          </div>

          {msg && (
            <p
              className={`rounded-2xl p-3 text-sm ${
                success
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {msg}
            </p>
          )}

          {!success && (
            <button className="rounded-2xl bg-emerald-700 px-5 py-3 font-bold text-white">
              Cadastrar
            </button>
          )}

          {success && (
            <Link
              href="/login"
              className="rounded-2xl bg-emerald-700 px-5 py-3 text-center font-bold text-white"
            >
              Ir para login
            </Link>
          )}

          <Link className="text-sm text-emerald-800" href="/login">
            Já tenho conta
          </Link>
        </div>
      </form>
    </main>
  );
}