import FadeInSection from "@/components/FadeInSection";

type SectionProps = {
  id: string;
  heading: string;
  children: React.ReactNode;
};

export default function Section({ id, heading, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <FadeInSection>
        <div className="panel px-5 py-12 sm:px-10 md:px-14 md:py-16">
          <h2 id={`${id}-heading`} className="mb-8 font-display text-4xl text-white md:mb-10 md:text-5xl">
            {heading}
          </h2>
          {children}
        </div>
      </FadeInSection>
    </section>
  );
}
