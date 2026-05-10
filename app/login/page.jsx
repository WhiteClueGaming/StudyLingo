import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <div className="card p-8">
        <Link href="/" className="mb-8 flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl btn-primary text-lg font-black">S</div>
          <span className="text-lg font-extrabold">StudyLingo</span>
        </Link>
        <h1 className="text-3xl font-extrabold">Welcome back</h1>
        <p className="mt-2 text-text-muted">
          No account?{" "}
          <Link href="/signup" className="font-semibold text-primary hover:underline">Create one</Link>
        </p>
        <div className="mt-8">
          <LoginForm />
        </div>
        </div>
      </div>
    </main>
  );
}
