import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { getLanguage, getTopic } from "@/lib/languages";
import Navbar from "@/components/Navbar";
import LessonViewer from "./LessonViewer";
import { ArrowLeft, Target, Mic, Image } from "lucide-react";

export default async function LessonPage({ params }) {
  const { lang: code, topic: topicId } = await params;
  const lang = getLanguage(code);
  const topic = getTopic(topicId);
  if (!lang || !topic) notFound();

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen">
      <Navbar user={user} />
      <section className="mx-auto max-w-3xl px-5 pt-8 pb-20">
        <div className="flex items-center justify-between gap-3">
          <Link href={`/learn/${code}`} className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-primary">
            <ArrowLeft size={14} /> {lang.name} topics
          </Link>
          <div className="flex flex-wrap gap-2">
            <Link href={`/vocab/${code}/${topicId}`} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-semibold hover:bg-surface-2">
              Vocab
            </Link>
            <Link href={`/practice/${code}/${topicId}`} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-semibold hover:bg-surface-2">
              Speak
            </Link>
            <Link href={`/quiz/${code}/${topicId}`} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-semibold hover:bg-surface-2">
              Quiz
            </Link>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-surface-2 text-3xl">{topic.emoji}</div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-text-muted">{lang.flag} {lang.name}</div>
            <h1 className="text-3xl font-extrabold">{topic.title}</h1>
          </div>
        </div>
        <LessonViewer langCode={code} topicId={topicId} voice={lang.voice} />
        <div className="mt-10 flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-5">
          <div>
            <div className="font-semibold">Ready to test yourself?</div>
            <div className="text-sm text-text-muted">Take a quick 6-question quiz.</div>
          </div>
          <Link href={`/quiz/${code}/${topicId}`} className="btn-primary inline-block rounded-full px-5 py-2.5 text-sm font-semibold">
            Start quiz
          </Link>
        </div>
      </section>
    </main>
  );
}
