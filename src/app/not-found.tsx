import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col justify-center py-24">
      <Eyebrow className="mb-6">404</Eyebrow>
      <h1 className="text-h1 font-semibold">This page doesn&apos;t exist.</h1>
      <p className="mt-5 max-w-xl text-lead text-muted">The link may be outdated, or the page may have moved.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/work" variant="outline">
          See our work
        </ButtonLink>
      </div>
    </section>
  );
}
