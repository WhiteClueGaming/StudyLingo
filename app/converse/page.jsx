import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { LANGUAGES } from "@/lib/languages";
import Navbar from "@/components/Navbar";
import { ArrowRight, Mic } from "lucide-react";

export default async function ConversePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen">
      <Navbar user={user} />
      <section className="mx-auto max-w-5xl px-5 pt-10 pb-20">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Mic size={26} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold">Talk to your tutor</h1>
            <p className="mt-1 text-text-muted">Pick a language, then choose a scenario and start speaking.</p>
          </div>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LANGUAGES.map((lang) => (
            <Link key={lang.code} href={`/converse/${lang.code}`} className="card group flex items-center justify-between gap-4 p-4 hover:-translate-y-0.5 transition-transform">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{lang.flag}</span>
                <div>
                  <div className="font-extrabold">{lang.name}</div>
                  <div className="text-xs text-text-muted">{lang.native}</div>
                </div>
              </div>
              <ArrowRight size={16} className="text-text-muted group-hover:translate-x-1 transition-transform" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
