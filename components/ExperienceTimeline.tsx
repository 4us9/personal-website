"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiAward, FiBookOpen, FiCpu, FiTrendingUp, FiVideo } from "react-icons/fi";
import { story } from "@/content/site";
import { useToday } from "@/lib/today";
import styles from "./ExperienceTimeline.module.css";

const icons = {
  video: FiVideo,
  award: FiAward,
  cpu: FiCpu,
  growth: FiTrendingUp,
  school: FiBookOpen,
};

export default function ExperienceTimeline() {
  const today = useToday();
  const frame = useRef<HTMLDivElement>(null);
  const smoke = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = frame.current;
    const video = smoke.current;
    if (!element || !video) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(element);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const scene = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.45,
          onToggle: ({ isActive }) => {
            element.toggleAttribute("data-in-view", isActive);
            if (isActive) {
              // Keep the poster visible when the browser restricts playback.
              void video.play().catch(() => {});
            } else {
              video.pause();
            }
          },
        },
      });

      scene.fromTo(element, { "--arc-position": "-12%" }, { "--arc-position": "112%", duration: 1 }, 0)
        .fromTo(video, { y: 12 }, { y: -12, duration: 1 }, 0);

      gsap.utils.toArray<HTMLElement>(`.${styles.card}`).forEach((card) => {
        gsap.fromTo(card, { y: 16, opacity: 0.75 }, {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: card.parentElement, start: "top 95%", end: "top 65%", scrub: 0.45 },
        });
      });

      return () => {
        video.pause();
        element.removeAttribute("data-in-view");
      };
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={frame} className={styles.frame} style={{ "--entries": story.entries.length } as React.CSSProperties}>
      <div aria-hidden="true" className={styles.field}>
        <video
          ref={smoke}
          className={styles.smoke}
          src="/experience/evaporating-smoke.mp4"
          poster="/experience/smoke.webp"
          width={512}
          height={272}
          preload="none"
          muted
          playsInline
          loop
          disablePictureInPicture
        />
        <div className={styles.lightning}>
          <div className={styles.tree} />
          <div className={styles.charge} />
        </div>
      </div>
      <ol className={styles.timeline}>
        {story.entries.map(({ when, title, line, icon, now }, i) => {
          const Icon = icons[icon];
          const current = !!now && !!today && today >= now.from && today <= now.until;
          return (
            <li key={title} className={`${i % 2 ? styles.right : styles.left} ${current ? styles.current : ""}`}>
              <article className={styles.card}>
                <div className={styles.meta}>
                  <Icon aria-hidden="true" className={styles.icon} />
                  <span>{when}</span>
                  {current && <span className={styles.now}>{story.nowLabel}</span>}
                </div>
                <h3>{title}</h3>
                <p className={styles.description}>{line}</p>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
