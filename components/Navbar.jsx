"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, BookOpen, Mic, SpellCheck } from "lucide-react";

export default function Navbar({ user }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <header className="glass sticky top-0 z-40 border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl btn-primary text-lg font-black">S</div>
          <span className="text-lg font-extrabold">StudyLingo</span>
        </Link>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link href="/dashboard" className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium hover:bg-surface-2 sm:flex">
                <BookOpen size={15} /> Languages
              </Link>
              <Link href="/converse" className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium hover:bg-surface-2 sm:flex">
                <Mic size={15} /> Talk
              </Link>
              <Link href="/correct" className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium hover:bg-surface-2 sm:flex">
                <SpellCheck size={15} /> Grammar check
              </Link>
              <span className="hidden rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium sm:block">
                {user.name || user.email.split("@")[0]}
              </span>
              <button onClick={logout} className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-2 text-sm font-medium hover:bg-surface-2">
                <LogOut size={14} /> <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-full px-4 py-2 text-sm font-semibold hover:bg-surface-2">Sign in</Link>
              <Link href="/signup" className="btn-primary rounded-full px-4 py-2 text-sm font-semibold">Start free</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
