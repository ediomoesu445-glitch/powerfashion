import { SectionLabel } from "@/components/ui/SectionLabel";
import { TestimonialCard } from "./TestimonialCard";
import { TESTIMONIALS } from "@/lib/products";

export function Testimonials() {
  return (
    <section className="bg-ink py-20 text-ivory lg:py-28">
      <div className="wrap">
        <SectionLabel
          eyebrow="Word of mouth"
          title="Loved across Nigeria"
          tone="light"
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard
              key={t.name}
              quote={t.quote}
              name={t.name}
              role={t.role}
              delay={i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
