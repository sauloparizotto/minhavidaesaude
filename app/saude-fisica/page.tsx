"use client";

import { useEffect, useState } from "react";
import { Shell } from "@/components/Shell";
import { supabase } from "@/lib/supabase";

export default function SaudeFisica() {
  const [form, setForm] = useState({
    weight_kg: "",
    systolic_pressure: "",
    diastolic_pressure: "",
    resting_heart_rate: "",
    glucose_mg_dl: "",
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
      .from("health_metrics")
      .select("*")
      .eq("profile_id", profile_id)
      .order("metric_date", { ascending: false })
      .limit(10);

    setHistory(data ?? []);
  }

  useEffect(() => {
    loadHistory();
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();

    const profile_id = await getProfileId();
    if (!profile_id) return setMsg("Perfil não encontrado.");

    const payload: any = {
      profile_id,
      metric_date: new Date().toISOString().slice(0, 10),
      notes: form.notes,
    };

    Object.entries(form).forEach(([key, value]) => {
      if (key !== "notes" && value !== "") payload[key] = Number(value);
    });

    const { error } = await supabase.from("health_metrics").insert(payload);

    if (error) return setMsg(error.message);

    setMsg("Registro salvo.");
    setForm({
      weight_kg: "",
      systolic_pressure: "",
      diastolic_pressure: "",
      resting_heart_rate: "",
      glucose_mg_dl: "",
      notes: "",
    });

    loadHistory();
  }

  return (
    <Shell>
      <h1 className="text-3xl font-extrabold text-emerald-950">Saúde física</h1>

      <form onSubmit={save} className="mt-6 grid gap-4 rounded-3xl bg-white p-6 shadow-sm border border-emerald-50 md:grid-cols-2">
        <div>
          <label>Peso kg</label>
          <input value={form.weight_kg} onChange={(e) => setForm({ ...form, weight_kg: e.target.value })} type="number" step="0.01" />
        </div>

        <div>
          <label>Pressão sistólica</label>
          <input value={form.systolic_pressure} onChange={(e) => setForm({ ...form, systolic_pressure: e.target.value })} type="number" />
        </div>

        <div>
          <label>Pressão diastólica</label>
          <input value={form.diastolic_pressure} onChange={(e) => setForm({ ...form, diastolic_pressure: e.target.value })} type="number" />
        </div>

        <div>
          <label>FC repouso</label>
          <input value={form.resting_heart_rate} onChange={(e) => setForm({ ...form, resting_heart_rate: e.target.value })} type="number" />
        </div>

        <div>
          <label>Glicemia</label>
          <input value={form.glucose_mg_dl} onChange={(e) => setForm({ ...form, glucose_mg_dl: e.target.value })} type="number" />
        </div>

        <div className="md:col-span-2">
          <label>Observações</label>
          <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>

        {msg && <p className="md:col-span-2 rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-800">{msg}</p>}

        <button className="md:col-span-2 rounded-2xl bg-emerald-700 px-5 py-3 font-bold text-white">
          Salvar
        </button>
      </form>

      <section className="mt-8 rounded-3xl bg-white p-6 shadow-sm border border-emerald-50">
        <h2 className="text-xl font-bold text-emerald-950">Histórico recente</h2>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="py-2">Data</th>
                <th>Peso</th>
                <th>PA</th>
                <th>FC</th>
                <th>Glicemia</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="py-3">{item.metric_date}</td>
                  <td>{item.weight_kg ? `${item.weight_kg} kg` : "-"}</td>
                  <td>
                    {item.systolic_pressure && item.diastolic_pressure
                      ? `${item.systolic_pressure}/${item.diastolic_pressure}`
                      : "-"}
                  </td>
                  <td>{item.resting_heart_rate ?? "-"}</td>
                  <td>{item.glucose_mg_dl ?? "-"}</td>
                </tr>
              ))}

              {history.length === 0 && (
                <tr>
                  <td className="py-4 text-slate-500" colSpan={5}>
                    Nenhum registro encontrado.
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