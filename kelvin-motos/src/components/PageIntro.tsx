export default function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="border-b border-white/10 bg-black/55 backdrop-blur-[2px] px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px]">
        <p className="mb-4 text-xs font-bold tracking-[0.22em] text-[#25afcb]">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-black uppercase leading-tight tracking-tight sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-300">{text}</p>
      </div>
    </section>
  );
}
