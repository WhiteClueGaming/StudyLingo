import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { getProgress } from "@/lib/users";
import { LANGUAGES } from "@/lib/languages";
import Navbar from "@/components/Navbar";
import { ArrowRight, BookOpen, Mic, SpellCheck } from "lucide-react";

export default async function Dashboard() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const progress = await getProgress(user.id);

  const done = new Set(progress.lessonsCompleted);
  const langs = LANGUAGES.map((lang) => {
    const count = [...done].filter((k) => k.startsWith(`${lang.code}:`)).length;
    return { ...lang, count };
  });

  const started = langs.filter((l) => l.count > 0);
  const fresh = langs.filter((l) => l.count === 0);

  return (
    <main className="min-h-screen">
      <Navbar user={user} />

      <section className="mx-auto max-w-6xl px-5 pt-10">
        <h1 className="text-3xl font-extrabold md:text-4xl">
          Hey {user.name || user.email.split("@")[0]}
        </h1>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-8">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link href="/converse" className="card group flex items-center justify-between gap-4 p-5 hover:bg-surface-2">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent"><Mic size={22} /></div>
              <div>
                <div className="font-extrabold">Talk to your tutor</div>
                <div className="text-sm text-text-muted">Speak in real conversations.</div>
              </div>
            </div>
            <ArrowRight size={18} className="text-text-muted group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/correct" className="card group flex items-center justify-between gap-4 p-5 hover:bg-surface-2">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><SpellCheck size={22} /></div>
              <div>
                <div className="font-extrabold">Grammar check</div>
                <div className="text-sm text-text-muted">Paste anything you wrote and get corrections.</div>
              </div>
            </div>
            <ArrowRight size={18} className="text-text-muted group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {started.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pt-10">
          <h2 className="mb-4 text-lg font-bold">Continue learning</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {started.map((lang) => <LangCard key={lang.code} lang={lang} />)}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-5 pt-10 pb-20">
        <h2 className="mb-4 text-lg font-bold">{started.length ? "Start a new language" : "Choose a language"}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(started.length ? fresh : langs).map((lang) => <LangCard key={lang.code} lang={lang} />)}
        </div>
      </section>
    </main>
  );
}

function LangCard({ lang }) {
  return (
    <Link href={`/learn/${lang.code}`} className="card group flex flex-col p-5 hover:-translate-y-0.5 transition-transform">
      <div className="text-4xl">{lang.flag}</div>
      <div className="mt-4 text-xl font-extrabold">{lang.name}</div>
      <div className="text-sm text-text-muted">{lang.native}</div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-primary flex items-center gap-1.5">
          <BookOpen size={14} />
          {lang.count > 0 ? `${lang.count} lesson${lang.count === 1 ? "" : "s"} done` : "10 topics"}
        </span>
        <ArrowRight size={16} className="text-text-muted group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
