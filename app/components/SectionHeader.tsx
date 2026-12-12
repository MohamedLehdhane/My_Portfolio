export const SECTION_WRAPPER_CLASS =
  "min-h-[100svh] scroll-mt-[76px] border-t border-cyan-900/30 pt-8 pb-12 lg:scroll-mt-[130px]";

export default function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header className="mb-8 space-y-3 text-center">
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mx-auto w-full max-w-xl break-words px-4 text-sm leading-relaxed text-slate-400 sm:text-base">
        {subtitle}
      </p>
    </header>
  );
}
