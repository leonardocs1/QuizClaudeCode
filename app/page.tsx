import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <span className="text-5xl" aria-hidden="true">
        🤖
      </span>
      <h1 className="text-3xl font-extrabold sm:text-4xl">
        Quiz Claude Code
      </h1>
      <p className="max-w-md text-foreground/70">
        Verdadeiro ou Falso: 30 afirmações sobre o Claude Code, do básico ao
        avançado. Responda rápido, mantenha o streak e não perca suas 3
        vidas.
      </p>
      <Link
        href="/quiz"
        className="rounded-xl bg-accent px-10 py-4 text-lg font-bold text-white transition active:scale-95"
      >
        Jogar
      </Link>
    </main>
  );
}
