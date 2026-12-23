import {
  AiFillGithub,
  AiFillInstagram,
  AiFillLinkedin,
  AiFillMail,
  AiFillYoutube,
  AiOutlineTikTok,
} from "react-icons/ai";
import { links, platformNames, type Platform } from "@/content/site";

const icons = [
  ["youtube", AiFillYoutube],
  ["tiktok", AiOutlineTikTok],
  ["instagram", AiFillInstagram],
  ["github", AiFillGithub],
  ["linkedin", AiFillLinkedin],
  ["email", AiFillMail],
] as const satisfies readonly (readonly [Platform, unknown])[];

export default function SocialIcons({ placement }: { placement: string }) {
  return (
    <ul className="-ml-1.5 flex items-center gap-2 text-3xl">
      {icons.map(([platform, Icon]) =>
        links[platform] ? (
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
        ) : null
      )}
    </ul>
  );
}
