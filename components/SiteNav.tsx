"use client";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";

const items = [
  ["projects", nav.projects],
  ["find-me", nav.findMe],
  ["story", nav.story],
];

export default function SiteNav() {
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const obs = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), {
      rootMargin: "-80px 0px 0px 0px",
    });
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  // While hidden it still opens for keyboard focus, like a skip link.
  return (
    <nav
      aria-label={nav.label}
      className={`fixed inset-x-0 top-4 z-50 mx-auto flex w-max max-w-[calc(100%-1rem)] items-center gap-0.5 rounded-full border border-white/15 bg-[#050814]/90 p-1.5 text-sm text-white transition-opacity duration-300 focus-within:pointer-events-auto focus-within:opacity-100 motion-reduce:transition-none sm:gap-1 ${pastHero ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      {items.map(([id, text]) => (
        <a
          key={id}
          href={`#${id}`}
          data-cta={`nav-${id}`}
          className="whitespace-nowrap rounded-full px-2 py-2 transition-colors hover:text-sky-300 min-[360px]:px-3 sm:px-4"
        >
          {text}
        </a>
      ))}
      <a
        href="#contact"
        data-cta="nav-contact"
        className="whitespace-nowrap rounded-full bg-sky-400 px-3 py-2 min-[360px]:px-4 font-semibold text-black transition-colors hover:bg-sky-300"
      >
        {nav.contact}
      </a>
    </nav>
  );
}
