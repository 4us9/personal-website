import type { IconType } from "react-icons";
import {
  AiFillGithub,
  AiFillInstagram,
  AiFillLinkedin,
  AiFillMail,
  AiFillYoutube,
  AiOutlineTikTok,
} from "react-icons/ai";
import type { Platform } from "@/content/site";

export const platformIcons: Record<Platform, IconType> = {
  youtube: AiFillYoutube,
  tiktok: AiOutlineTikTok,
  instagram: AiFillInstagram,
  github: AiFillGithub,
  linkedin: AiFillLinkedin,
  email: AiFillMail,
};
