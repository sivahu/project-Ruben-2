import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/lib/auth";
import { SidebarNav } from "@/components/dashboard/Sidebar";
import { LogOut } from "lucide-react";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/app");
  }

  const initials = (session.user.name ?? session.user.email ?? "U")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="flex min-h-screen bg-cream">
      {/* sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col bg-forest-deep p-4 md:flex">
        <Link href="/app" className="flex items-center gap-2 px-2 py-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime text-sm font-bold text-forest-deep">
            R
          </span>
          <span className="text-lg font-semibold tracking-tight text-paper">
            Ruben
          </span>
        </Link>

        <div className="mt-4 flex flex-1 flex-col">
          <SidebarNav />

          <div className="mt-auto space-y-3">
            <div className="rounded-xl bg-paper/5 p-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-lime">
                Trial plan
              </p>
              <p className="mt-1 text-xs leading-relaxed text-paper/60">
                Draft-only mode · EU hosting · full audit trail
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-paper/5 p-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime text-xs font-bold text-forest-deep">
                {initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-paper">
                  {session.user.name ?? "Workspace user"}
                </p>
                <p className="truncate text-[10px] text-paper/50">
                  {session.user.email}
                </p>
              </div>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <button
                  type="submit"
                  title="Sign out"
                  className="rounded-lg p-1.5 text-paper/50 transition-colors hover:bg-paper/10 hover:text-paper"
                >
                  <LogOut size={15} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </aside>

      {/* main */}
      <div className="flex-1 md:pl-60">
        <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">{children}</main>
      </div>
    </div>
  );
}
