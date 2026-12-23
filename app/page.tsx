import Image from "next/image";

import CtaLink from "@/components/CtaLink";
import CurrentYear from "@/components/CurrentYear";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Facts from "@/components/Facts";
import FadeInSection from "@/components/FadeInSection";
import FindMe from "@/components/FindMe";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import SiteNav from "@/components/SiteNav";
import SocialIcons from "@/components/SocialIcons";
import { contact, findMe, footer, hero, links, projects, story } from "@/content/site";

export default function Home() {
  const [lineStart, lineEnd = ""] = hero.line.split(hero.highlight);
  const highlighted = hero.line.includes(hero.highlight);
  const [feature, ...rest] = projects.items;

  return (
    <>
      <div aria-hidden="true" className="page-gradient">
        <div className="spinning-gradient">
          <div className="blur-layer" />
        </div>
      </div>

      <SiteNav />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-6 md:gap-10 md:px-8 md:pb-10">
        <section id="hero" className="hero grid items-center gap-10 px-2 pb-6 pt-8 md:min-h-[82vh] md:grid-cols-[1.2fr_1fr] md:gap-12 md:py-14">
          <div className="hero-text flex flex-col items-start gap-4 md:gap-5">
            <p className="text-2xl tracking-wide text-white/90 md:text-4xl">{hero.eyebrow}</p>
            <h1 className="font-display text-6xl text-white lg:text-8xl">{hero.name}</h1>
            <p className="max-w-lg text-xl leading-snug text-white md:text-3xl">
              {lineStart}
              {highlighted && <span className="font-semibold text-sky-300">{hero.highlight}</span>}
              {lineEnd}
            </p>
            <p className="max-w-md leading-relaxed text-white/90">{hero.secondLine}</p>
            <div className="mt-1 flex flex-wrap gap-3">
              {links.youtube ? (
                <>
                  <CtaLink href={links.youtube} cta="hero-watch">{hero.watchButton}</CtaLink>
                  <CtaLink href="#projects" cta="hero-projects" variant="outline">{hero.projectsButton}</CtaLink>
                </>
              ) : (
                <>
                  <CtaLink href="#projects" cta="hero-projects">{hero.projectsButton}</CtaLink>
                  <CtaLink href="#contact" cta="hero-contact" variant="outline">{hero.contactButton}</CtaLink>
                </>
              )}
            </div>
            <SocialIcons placement="hero" />
          </div>

          <Image
            className="mx-auto h-auto w-full max-w-80 rounded-2xl md:mr-0 md:max-w-sm"
            src={hero.photo.src}
            alt={hero.photo.alt}
            width={hero.photo.width}
            height={hero.photo.height}
            sizes="(min-width: 768px) 384px, 320px"
            loading="eager"
          />
        </section>

        <FadeInSection>
          <Facts />
        </FadeInSection>

        <Section id="projects" heading={projects.heading}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            <ProjectCard project={feature} wide />
            {rest.map((project, i) => (
              // An odd one out takes the whole last row instead of leaving a gap.
              <ProjectCard key={project.id} project={project} wide={rest.length % 2 === 1 && i === rest.length - 1} />
            ))}
          </div>
        </Section>

        <Section id="find-me" heading={findMe.heading}>
          <FindMe />
        </Section>

        <Section id="story" heading={story.heading}>
          <ExperienceTimeline />
          <p className="mt-8 text-sm leading-relaxed text-white/80">{story.certificates}</p>
        </Section>

        <Section id="contact" heading={contact.heading}>
          <div className="flex max-w-2xl flex-col items-start gap-4">
            <p className="text-xl leading-relaxed text-white">{contact.text}</p>
            <p className="leading-relaxed text-white/80">{contact.secondLine}</p>
            <CtaLink href={links.email} cta="contact-email" className="mt-2">{contact.button}</CtaLink>
          </div>
        </Section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-4 pb-10 pt-4 text-sm text-white md:flex-row md:justify-between md:px-8">
        <SocialIcons placement="footer" />
        <p>{footer.location}</p>
        <p className="min-w-8"><CurrentYear /></p>
      </footer>
    </>
  );
}
