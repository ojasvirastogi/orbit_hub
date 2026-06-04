export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <article
      className={`rounded-lg border border-white/10 bg-white/[0.055] p-6 shadow-glow ${className}`}
    >
      <section className="h-full animate-pulse">
        <span className="block h-10 w-10 rounded-lg bg-white/10" />
        <span className="mt-8 block h-5 w-2/3 rounded bg-white/10" />
        <span className="mt-3 block h-4 w-1/2 rounded bg-white/10" />
        <span className="mt-10 block h-2 w-full rounded bg-white/10" />
      </section>
    </article>
  );
}
