import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { getLanguage, getTopic } from "@/lib/languages";
import Navbar from "@/components/Navbar";
import PracticeRoom from "./PracticeRoom";
import { ArrowLeft, BookOpen } from "lucide-react";

export default async function PracticePage({ params }) {
  const { lang: code, topic: topicId } = await params;
  const lang = getLanguage(code);
  const topic = getTopic(topicId);
  if (!lang || !topic) notFound();

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen">
      <Navbar user={user} />
      <section className="mx-auto max-w-2xl px-5 pt-8 pb-20">
        <div className="flex items-center justify-between gap-3">
          <Link href={`/learn/${code}`} className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-primary">
            <ArrowLeft size={14} /> {lang.name} topics
          </Link>
          <Link href={`/learn/${code}/${topicId}`} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-semibold hover:bg-surface-2">
            <BookOpen size={14} /> Read lesson
          </Link>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-text-muted">{lang.flag} {lang.name} · Pronunciation</div>
            <h1 className="text-3xl font-extrabold">{topic.title}</h1>
          </div>
        </div>
        <PracticeRoom langCode={code} topicId={topicId} voice={lang.voice} langName={lang.name} />
      </section>
    </main>
  );
}
