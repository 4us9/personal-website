import CtaLink from "@/components/CtaLink";
import { platformIcons } from "@/components/platformIcons";
import { findMe, links, platformNames } from "@/content/site";

export default function FindMe() {
  return (
    <div className="flex flex-wrap gap-6">
      {findMe.cards.map(({ text, buttons }) => {
        const live = buttons.filter(({ platform }) => links[platform]);
        if (live.length === 0) return null;
        const name = live.map(({ platform }) => platformNames[platform]).join(" and ");
        return (
          <article key={text} className="flex grow basis-96 flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
            <div className="flex items-center gap-3">
              {live.map(({ platform }) => {
                const Icon = platformIcons[platform];
                return <Icon key={platform} aria-hidden="true" className="shrink-0 text-3xl text-white" />;
              })}
              <h3 className="text-xl font-semibold text-white">{name}</h3>
            </div>
            <p className="flex-1 leading-relaxed text-white/80">{text}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              {live.map(({ platform, text: button }) => (
                <CtaLink key={platform} href={links[platform]} cta={`find-me-${platform}`} variant="outline">
                  {button}
                </CtaLink>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
