import { Eyebrow } from "@/components/ui/Section";

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: React.ReactNode }[];
}) {
  return (
    <div className="container-x py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <Eyebrow className="mb-6">Legal</Eyebrow>
        <h1 className="text-h1 font-semibold">{title}</h1>
        <p className="mt-4 text-sm text-muted">Last updated: {updated}</p>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-xl font-semibold tracking-tight">{s.heading}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-ink-2">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
