import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AuthForm } from "@/components/auth/auth-form";
import LiningWavesShader from "@/components/ui/lining-waves-shader";

export const metadata: Metadata = {
  title: "Sign in — open wrapped",
  description: "Sign in or create your open-wrapped account.",
};

export default function AuthPage() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col justify-between overflow-x-clip bg-black text-white">
      <LiningWavesShader className="pointer-events-none z-0" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 font-display text-lg font-black italic tracking-tight text-white text-neon-sm"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>open wrapped</span>
        </Link>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-8">
        <AuthForm />
      </main>

      <footer className="relative z-10 px-4 py-5 text-center">
        <p className="text-xs italic text-zinc-400">
          open-wrapped is not affiliated with Spotify, Apple, Google or YouTube.
        </p>
      </footer>
    </div>
  );
}
