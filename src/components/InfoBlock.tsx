export default function InfoBlock({ eyebrow, title, children }: { eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white py-14 text-ink">
      <div className="mx-auto max-w-3xl px-4">
        {eyebrow && <p className="text-sm font-bold uppercase tracking-wider text-plum">{eyebrow}</p>}
        <h2 className="mt-2 font-display text-3xl font-black leading-tight sm:text-4xl">{title}</h2>
        <div className="prose-ld mt-6 space-y-4 text-lg leading-relaxed text-ink/85">{children}</div>
      </div>
    </section>
  );
}
