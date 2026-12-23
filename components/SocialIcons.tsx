import { platformIcons } from "@/components/platformIcons";
import { links, platformNames, type Platform } from "@/content/site";

const order: Platform[] = ["youtube", "tiktok", "instagram", "github", "linkedin", "email"];

export default function SocialIcons({ placement }: { placement: string }) {
  return (
    <ul className="-ml-1.5 flex flex-wrap items-center gap-1 text-3xl min-[360px]:gap-2">
      {order.map((platform) => {
        const Icon = platformIcons[platform];
        return links[platform] ? (
          <li key={platform}>
            <a
              href={links[platform]}
              aria-label={platformNames[platform]}
              data-cta={`${placement}-${platform}`}
              {...(platform !== "email" && { target: "_blank", rel: "noopener noreferrer" })}
              className="block rounded-md p-1.5 text-white transition-colors hover:text-sky-300"
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        ) : null;
      })}
    </ul>
  );
}
