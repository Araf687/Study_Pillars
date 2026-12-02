export function SectionHeading({
  eyebrow,
  title,
  sub,
  dark = false,
  center = true,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`text-sm font-bold uppercase tracking-wider ${dark ? "text-brand-amber" : "text-brand-red"}`}>{eyebrow}</p>
      <h2 className={`mt-2 text-3xl font-bold leading-snug sm:text-4xl ${dark ? "text-white" : "text-navy-800"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}
