import ShaderAnimation from "@/components/ui/iridescent-braided-shader";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-black px-2 sm:px-4">
      <ShaderAnimation />
      <h1 className="relative z-10 flex w-full flex-col items-center justify-center text-center text-white">
        <span
          className="-mb-[clamp(0.15rem,0.55vw,0.55rem)] block px-[0.08em] font-sans text-[clamp(1.125rem,0.45rem+2.3vw,2.75rem)] font-bold italic leading-[0.9] tracking-[0.1em]"
          style={{
            textShadow:
              "0 0 8px rgba(255, 255, 255, 0.8), 0 0 18px rgba(153, 230, 255, 0.55), 0 0 38px rgba(38, 115, 255, 0.4)",
          }}
        >
          open
        </span>
        <span
          className="block px-[0.04em] font-display text-[clamp(4.25rem,0.75rem+19.5vw,26rem)] font-black italic leading-[0.82] tracking-[-0.045em] [-webkit-text-stroke:0.014em_rgba(255,255,255,0.9)]"
          style={{
            textShadow:
              "0 0 12px rgba(255, 255, 255, 0.8), 0 0 28px rgba(153, 230, 255, 0.55), 0 0 64px rgba(38, 115, 255, 0.4)",
          }}
        >
          wrapped
        </span>
      </h1>
    </main>
  );
}
