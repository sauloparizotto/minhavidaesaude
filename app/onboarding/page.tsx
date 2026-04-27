"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function Onboarding() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [mainGoal, setMainGoal] = useState("");
  const [msg, setMsg] = useState("");

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    const { data } = await supabase.auth.getUser();
    const user = data.user;
    if (!user) return setMsg("Faça login novamente.");

    const { error } = await supabase.from("profiles").upsert({
      user_id: user.id,
      full_name: fullName,
      main_goal: mainGoal
    });

    if (error) return setMsg(error.message);
    router.push("/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center p-6">
      <form onSubmit={saveProfile} className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-sm border border-emerald-50">
        <h1 className="text-3xl font-bold text-emerald-950">Complete seu perfil</h1>
        <div className="mt-6 grid gap-4">
          <div><label>Nome completo</label><input value={fullName} onChange={e=>setFullName(e.target.value)} required /></div>
          <div><label>Objetivo principal de saúde</label><textarea value={mainGoal} onChange={e=>setMainGoal(e.target.value)} /></div>
          {msg && <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">{msg}</p>}
          <button className="rounded-2xl bg-emerald-700 px-5 py-3 font-bold text-white">Salvar e continuar</button>
        </div>
      </form>
    </main>
  );
}
