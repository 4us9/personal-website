import Image from "next/image";
import { AiFillTrophy } from "react-icons/ai";
import CtaLink from "@/components/CtaLink";
import { projects, type Project } from "@/content/site";

type ProjectCardProps = {
  project: Project;
  wide?: boolean; // full row, with the image beside the text
};

export default function ProjectCard({ project, wide = false }: ProjectCardProps) {
  const { id, image, badge, label, title, does, did, result, tags, links } = project;
  const parts = [
    [projects.doesLabel, does],
    [projects.didLabel, did],
    [projects.resultLabel, result],
  ];

  return (
    <article className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-white/10 motion-reduce:transform-none motion-reduce:transition-none ${wide ? "md:col-span-2" : ""}`}>
      {badge && (
        <p className="flex items-center gap-2 bg-sky-400 px-5 py-3 font-display text-lg sm:text-xl text-black md:px-8 md:text-2xl">
          <AiFillTrophy aria-hidden="true" className="shrink-0" />
          {badge}
        </p>
      )}

      <div className={`flex flex-1 flex-col ${wide ? "lg:grid lg:grid-cols-2 lg:items-center" : ""}`}>
        {/* thumbnail */}
        <div className={wide ? "lg:order-last lg:py-8 lg:pr-8" : ""}>
          <div className={`relative aspect-video w-full overflow-hidden ${wide ? "lg:rounded-xl" : ""}`}>
            <Image
              src={image}
              alt=""
              fill
              sizes={wide ? "(min-width: 1024px) 520px, 100vw" : "(min-width: 768px) 520px, 100vw"}
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
            />
          </div>
        </div>

        {/* body */}
        <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
          <div>
            {label && <p className="mb-2 text-sm text-sky-300">{label}</p>}
            <h3 className={`font-semibold leading-snug text-white ${wide ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}>{title}</h3>
          </div>

          <dl className="flex flex-1 flex-col gap-4">
            {parts.map(([name, text]) => (
              <div key={name}>
                <dt className="text-sm font-semibold text-white">{name}</dt>
                <dd className="mt-1 leading-relaxed text-white/80">{text}</dd>
              </div>
            ))}
          </dl>

          <ul className="flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <li key={t} className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[11px] text-sky-200">
                {t}
              </li>
            ))}
          </ul>

          {/* links OR "launching soon" */}
          {links.length > 0 ? (
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {links.map((link) => (
                <CtaLink key={link.id} href={link.href} cta={`project-${id}-${link.id}`} variant="text">
                  {link.text}
                </CtaLink>
              ))}
            </div>
          ) : (
            <p className="text-sm font-medium text-sky-300">{projects.launchingSoon}</p>
          )}
        </div>
      </div>
    </article>
  );
}
