"use client";

import { useEffect, useState } from "react";
import { Shell } from "@/components/Shell";
import { Card } from "@/components/Card";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {
  const [checkin, setCheckin] = useState<any>(null);
  const [health, setHealth] = useState<any>(null);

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

  useEffect(() => {
    async function load() {
      const profile_id = await getProfileId();
      if (!profile_id) return;

      const { data: lastCheckin } = await supabase
        .from("daily_checkins")
        .select("*")
        .eq("profile_id", profile_id)
        .order("checkin_date", { ascending: false })
        .limit(1)
        .single();

      const { data: lastHealth } = await supabase
        .from("health_metrics")
        .select("*")
        .eq("profile_id", profile_id)
        .order("metric_date", { ascending: false })
        .limit(1)
        .single();

      setCheckin(lastCheckin);
      setHealth(lastHealth);
    }

    load();
  }, []);

  const score =
    checkin
      ? Math.round(
          (
            Number(checkin.mood_score ?? 0) +
            Number(checkin.energy_score ?? 0) +
            Number(checkin.sleep_quality_score ?? 0) +
            Number(checkin.motivation_score ?? 0) +
            (10 - Number(checkin.anxiety_score ?? 0)) +
            (10 - Number(checkin.pain_score ?? 0))
          ) / 6
        )
      : null;

  return (
    <Shell>
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-emerald-950">Dashboard</h1>
        <p className="text-slate-600">Acompanhe sua saúde física, mental e qualidade de vida.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card title="Score do dia">
          <p className="text-4xl font-black text-emerald-700">{score ?? "--"}</p>
          <p className="text-sm text-slate-500">{score ? "Com base no último check-in" : "Faça seu check-in"}</p>
        </Card>

        <Card title="Humor">
          <p className="text-4xl font-black text-emerald-700">{checkin?.mood_score ?? "--"}</p>
        </Card>

        <Card title="Sono">
          <p className="text-4xl font-black text-emerald-700">{checkin?.sleep_quality_score ?? "--"}</p>
        </Card>

        <Card title="Energia">
          <p className="text-4xl font-black text-emerald-700">{checkin?.energy_score ?? "--"}</p>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card title="Último check-in">
          {checkin ? (
            <div className="text-sm leading-7 text-slate-700">
              <p><strong>Data:</strong> {checkin.checkin_date}</p>
              <p><strong>Ansiedade:</strong> {checkin.anxiety_score}</p>
              <p><strong>Dor:</strong> {checkin.pain_score}</p>
              <p><strong>Motivação:</strong> {checkin.motivation_score}</p>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Nenhum check-in registrado ainda.</p>
          )}
        </Card>

        <Card title="Última saúde física">
          {health ? (
            <div className="text-sm leading-7 text-slate-700">
              <p><strong>Data:</strong> {health.metric_date}</p>
              <p><strong>Peso:</strong> {health.weight_kg ? `${health.weight_kg} kg` : "-"}</p>
              <p><strong>Pressão:</strong> {health.systolic_pressure && health.diastolic_pressure ? `${health.systolic_pressure}/${health.diastolic_pressure}` : "-"}</p>
              <p><strong>FC:</strong> {health.resting_heart_rate ?? "-"}</p>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Nenhum registro físico encontrado.</p>
          )}
        </Card>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card title="Ações rápidas">
          <div className="grid gap-3">
            <Link className="rounded-2xl bg-emerald-700 px-4 py-3 text-center font-bold text-white" href="/checkin">
              Novo check-in
            </Link>
            <Link className="rounded-2xl bg-emerald-50 px-4 py-3 text-center font-bold text-emerald-900" href="/saude-fisica">
              Registrar saúde física
            </Link>
            <Link className="rounded-2xl bg-emerald-50 px-4 py-3 text-center font-bold text-emerald-900" href="/exames">
              Enviar exame
            </Link>
          </div>
        </Card>

        <Card title="Aviso">
          <p className="text-sm leading-6 text-slate-600">
            Este aplicativo não substitui consulta médica, diagnóstico ou tratamento profissional. Use as informações como apoio ao acompanhamento da sua saúde.
          </p>
        </Card>
      </div>
    </Shell>
  );
}