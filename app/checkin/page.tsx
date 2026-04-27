"use client";

import { useEffect, useState } from "react";
import { Shell } from "@/components/Shell";
import { supabase } from "@/lib/supabase";

export default function Checkin() {
  const [form, setForm] = useState({
    mood_score: 5,
    energy_score: 5,
    anxiety_score: 5,
    sleep_quality_score: 5,
    pain_score: 0,
    motivation_score: 5,
    notes: "",
  });

  const [history, setHistory] = useState<any[]>([]);
  const [msg, setMsg] = useState("");

  async function getProfileId() {
    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;
    if (!user) return null;

    const { data } = await supabase
      .from("profiles")
      .select("id")
      .eq("user_id", user.id)
      .single();

    return data?.id ?? null;
  }

  async function loadHistory() {
    const profile_id = await getProfileId();
    if (!profile_id) return;

    const { data } = await supabase
      .from("daily_checkins")
      .select("*")
      .eq("profile_id", profile_id)
      .order("checkin_date", { ascending: false })
      .limit(10);

    setHistory(data ?? []);
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");

    const profile_id = await getProfileId();
    if (!profile_id) return setMsg("Perfil não encontrado. Complete o onboarding.");

    const { error } = await supabase.from("daily_checkins").upsert(
      {
        profile_id,
        checkin_date: new Date().toISOString().slice(0, 10),
        ...form,
      },
      { onConflict: "profile_id,checkin_date" }
    );

    if (error) return setMsg(error.message);

    setMsg("Check-in salvo com sucesso.");
    loadHistory();
  }

  function setField(key: string, value: any) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  const sliders = [
    ["mood_score", "Humor"],
    ["energy_score", "Energia"],
    ["anxiety_score", "Ansiedade"],
    ["sleep_quality_score", "Qualidade do sono"],
    ["pain_score", "Dor"],
    ["motivation_score", "Motivação"],
  ];

  return (
    <Shell>
      <h1 className="text-3xl font-extrabold text-emerald-950">Check-in diário</h1>

      <form onSubmit={save} className="mt-6 rounded-3xl bg-white p-6 shadow-sm border border-emerald-50">
        <div className="grid gap-5">
          {sliders.map(([key, label]) => (
            <div key={key}>
              <label>{label}: {(form as any)[key]}</label>
              <input
                type="range"
                min="0"
                max="10"
                value={(form as any)[key]}
                onChange={(e) => setField(key, Number(e.target.value))}
              />
            </div>
          ))}

          <div>
            <label>Observações</label>
            <textarea value={form.notes} onChange={(e) => setField("notes", e.target.value)} rows={4} />
          </div>

          {msg && <p className="rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-800">{msg}</p>}

          <button className="rounded-2xl bg-emerald-700 px-5 py-3 font-bold text-white">
            Salvar check-in
          </button>
        </div>
      </form>

      <section className="mt-8 rounded-3xl bg-white p-6 shadow-sm border border-emerald-50">
        <h2 className="text-xl font-bold text-emerald-950">Histórico recente</h2>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="py-2">Data</th>
                <th>Humor</th>
                <th>Energia</th>
                <th>Ansiedade</th>
                <th>Sono</th>
                <th>Dor</th>
                <th>Motivação</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="py-3">{item.checkin_date}</td>
                  <td>{item.mood_score}</td>
                  <td>{item.energy_score}</td>
                  <td>{item.anxiety_score}</td>
                  <td>{item.sleep_quality_score}</td>
                  <td>{item.pain_score}</td>
                  <td>{item.motivation_score}</td>
                </tr>
              ))}

              {history.length === 0 && (
                <tr>
                  <td className="py-4 text-slate-500" colSpan={7}>
                    Nenhum check-in registrado ainda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </Shell>
  );
}