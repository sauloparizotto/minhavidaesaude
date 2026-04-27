"use client";

import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

const items = [
  ["Dashboard", "/dashboard"],
  ["Check-in", "/checkin"],
  ["Saúde Física", "/saude-fisica"],
  ["Exames", "/exames"],
];

export function Nav() {
  const router = useRouter();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <nav className="rounded-3xl bg-white p-4 shadow-sm border border-emerald-50">
      <div className="mb-4">
        <p className="text-lg font-bold text-emerald-900">
          Minha Vida e Saúde
        </p>
        <p className="text-xs text-emerald-700">
          Sua saúde inteira em um só lugar
        </p>
      </div>

      <div className="grid gap-2">
        {items.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            className="rounded-2xl px-3 py-2 text-sm font-medium text-emerald-900 hover:bg-emerald-50"
          >
            {label}
          </Link>
        ))}

        <button
          onClick={handleLogout}
          className="mt-4 rounded-2xl bg-red-50 px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-100"
        >
          Sair
        </button>
      </div>
    </nav>
  );
}