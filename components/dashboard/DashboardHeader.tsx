"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface DashboardHeaderProps {
  onLogoutSuccess?: () => void;
}

export function DashboardHeader({ onLogoutSuccess }: DashboardHeaderProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await fetch("/api/admin-logout", { method: "POST" });
      router.push("/admin-login");
      onLogoutSuccess?.();
    } catch (error) {
      console.error("Logout error:", error);
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-amber-800 dark:text-amber-500">
          Panjabi store
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Products dashboard
        </h1>
        <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
          Create, edit, and delete products. Data is stored in Supabase.
        </p>
      </div>
      <div className="flex gap-3 flex-wrap">
        <Link
          href="/dashboard/new"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-amber-700 px-4 py-2.5 text-sm font-medium text-white shadow hover:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-950"
        >
          Add product
        </Link>
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-zinc-600 px-4 py-2.5 text-sm font-medium text-white shadow hover:bg-zinc-700 disabled:bg-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-950"
        >
          {isLoggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>
    </header>
  );
}
