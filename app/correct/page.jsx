import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { LANGUAGES } from "@/lib/languages";
import Navbar from "@/components/Navbar";
import CorrectionForm from "./CorrectionForm";
import { SpellCheck } from "lucide-react";

export default async function CorrectPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen">
      <Navbar user={user} />
      <section className="mx-auto max-w-3xl px-5 pt-10 pb-20">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-surface-2 text-primary">
            <SpellCheck size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold">Grammar check</h1>
            <p className="mt-1 text-text-muted">Get your accuracy score, spelling fixes, grammar corrections, and personal tips.</p>
          </div>
        </div>
        <CorrectionForm languages={LANGUAGES} />
      </section>
    </main>
  );
}
