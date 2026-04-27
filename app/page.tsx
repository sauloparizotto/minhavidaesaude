import Link from "next/link";
import { AuthGuard } from "@/components/AuthGuard";

export default function Home() {
  return (
    <AuthGuard>
      <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50 px-6 py-12">
        <section className="mx-auto max-w-5xl">
          <div className="rounded-[32px] bg-white/80 p-8 shadow-sm border border-emerald-100 md:p-14">
            <p className="mb-4 inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
              MVP HealthTech
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-emerald-950 md:text-6xl">
              Sua saúde inteira em um só lugar.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              Centralize check-ins, saúde física, exames, prontuários e acompanhamento com profissionais em uma plataforma simples, segura e acolhedora.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/cadastro" className="rounded-2xl bg-emerald-700 px-6 py-3 font-bold text-white hover:bg-emerald-800">
                Criar conta
              </Link>
              <Link href="/login" className="rounded-2xl border border-emerald-200 px-6 py-3 font-bold text-emerald-900 hover:bg-emerald-50">
                Entrar
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Check-in diário", "Registre humor, energia, ansiedade, sono e dor."],
              ["Exames e documentos", "Guarde seu histórico em um só lugar."],
              ["Profissionais", "Prepare o app para colaboração com médicos, nutris e personals."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-3xl bg-white p-6 shadow-sm border border-emerald-50">
                <h3 className="font-bold text-emerald-950">{t}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
  </AuthGuard>
  );
}
