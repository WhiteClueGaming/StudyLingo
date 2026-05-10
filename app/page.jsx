import Link from "next/link";
import { LANGUAGES } from "@/lib/languages";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl btn-primary text-lg font-black">
            S
          </div>
          <span className="text-lg font-extrabold">StudyLingo</span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-sm font-semibold hover:bg-surface"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="btn-primary rounded-full px-4 py-2 text-sm font-semibold"
          >
            Start free
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 pt-16 pb-20 text-center">
        <h1 className="text-5xl font-black tracking-tight md:text-6xl">
          Learn grammar in any language.
          <br />
          <span className="gradient-text">Actually understand it.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-text-muted">
          AI Lessons, Conversation Tutor and Grammer Correction
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/signup"
            className="btn-primary inline-block rounded-full px-8 py-3 text-base font-bold"
          >
            Start for free
          </Link>
          <Link
            href="/login"
            className="inline-block rounded-full border border-border px-8 py-3 text-base font-semibold hover:bg-surface"
          >
            Sign in
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {LANGUAGES.map((l) => (
            <span
              key={l.code}
              className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm"
            >
              {l.flag} {l.name}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-20">
        <div className="card p-6">
          <h2 className="text-white text-lg font-bold mb-3">
            Why Choose StudyLingo?
          </h2>
          <h4 className="text-text-muted">
            StudyLingo helps you learn languages smarter with AI-powered tools
            designed for modern learners. From interactive language lessons and
            real-time grammar correction to personalized quizzes and an
            intelligent AI tutor available 24/7, StudyLingo makes learning
            easier, faster, and more engaging. Whether you're a beginner
            improving basic communication or an advanced learner practicing
            conversations and writing skills, StudyLingo provides an all-in-one
            platform to help you build confidence, learn naturally, and study
            anytime, anywhere.
          </h4>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-20">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "AI Lessons",
              body: "Here at StudyLingo, you can take lessons on various languages in simple and efficient manner.",
            },
            {
              title: "Smart Quizzes",
              body: "Take quizzes after taking a lesson. Mistakes come with explanations.",
            },
            {
              title: "Conversation Mode",
              body: "Talk with your AI tutor to improve your conversation skills.",
            },
            {
              title: "Grammer Correction",
              body: "We also provide grammer correction correction feature which provides you with detailed analysis.",
            },
          ].map((f) => (
            <div key={f.title} className="card p-6">
              <div className="text-lg font-bold">{f.title}</div>
              <p className="mt-2 text-sm text-text-muted">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
