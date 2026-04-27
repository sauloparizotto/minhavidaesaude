"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkSession() {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        router.replace("/login");
        return;
      }

      setChecking(false);
    }

    checkSession();
  }, [router]);

  if (checking) {
    return (
      <main className="grid min-h-screen place-items-center bg-emerald-50 p-6">
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm border border-emerald-100">
          <p className="text-lg font-bold text-emerald-950">
            Verificando acesso...
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Aguarde um instante.
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}