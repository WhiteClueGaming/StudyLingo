import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { getLanguage } from "@/lib/languages";
import Navbar from "@/components/Navbar";
import ConversationRoom from "./ConversationRoom";
import { ArrowLeft } from "lucide-react";

export default async function ConverseLanguagePage({ params }) {
  const { lang: code } = await params;
  const lang = getLanguage(code);
  if (!lang) notFound();

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen">
      <Navbar user={user} />
      <section className="mx-auto max-w-3xl px-5 pt-8 pb-20">
        <Link href="/converse" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-primary">
          <ArrowLeft size={14} /> All languages
        </Link>
        <div className="mt-6 flex items-center gap-4">
          <span className="text-5xl">{lang.flag}</span>
          <div>
            <h1 className="text-3xl font-extrabold">{lang.name} conversation</h1>
            <p className="mt-1 text-text-muted">Talk freely with your AI tutor. Get gentle corrections as you go.</p>
          </div>
        </div>
        <ConversationRoom lang={lang} />
      </section>
    </main>
  );
}
