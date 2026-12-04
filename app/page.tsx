import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ShaderAnimation from "@/components/ui/iridescent-braided-shader";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-black px-2 sm:px-4">
      <ShaderAnimation />

      <h1 className="relative z-10 flex w-full flex-col items-center justify-center text-center text-white">
        <span className="-mb-[clamp(0.15rem,0.55vw,0.55rem)] block px-[0.08em] font-sans text-[clamp(1.125rem,0.45rem+2.3vw,2.75rem)] font-extrabold italic leading-[0.9] tracking-[0.1em] [-webkit-text-stroke:0.012em_rgba(255,255,255,0.85)] text-neon-sm">
          open
        </span>
        <span className="block px-[0.04em] font-display text-[clamp(4.25rem,0.75rem+19.5vw,26rem)] font-black italic leading-[0.82] tracking-[-0.045em] [-webkit-text-stroke:0.014em_rgba(255,255,255,0.9)] text-neon-lg">
          wrapped
        </span>
      </h1>

      <p className="relative z-10 mt-10 max-w-2xl px-4 text-center font-display text-[clamp(1rem,0.75rem+1.1vw,1.65rem)] font-semibold italic tracking-tight text-white text-neon-sm sm:mt-14">
        One Wrapped for everything you listen to.
      </p>

      <div className="relative z-10 mt-6">
        <Link
          href="/auth"
          className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3 font-display text-sm font-black italic tracking-tight text-black shadow-[0_0_28px_rgba(153,230,255,0.6)] transition-transform hover:scale-[1.03] active:scale-[0.99] sm:text-base"
        >
          <span>Get my Wrapped</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
