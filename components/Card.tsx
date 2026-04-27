export function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm border border-emerald-50">
      <h2 className="mb-3 text-lg font-bold text-emerald-950">{title}</h2>
      {children}
    </div>
  );
}
