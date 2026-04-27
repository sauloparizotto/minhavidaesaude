import { Nav } from "./Nav";
import { AuthGuard } from "./AuthGuard";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <main className="min-h-screen p-4 md:p-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[260px_1fr]">
          <Nav />
          <section>{children}</section>
        </div>
      </main>
    </AuthGuard>
  );
}