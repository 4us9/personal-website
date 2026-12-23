"use client";

import { useEffect, useRef } from "react";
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

  // The scroll effects are in the CSS. This only plays the smoke while it's on screen.
  useEffect(() => {
    const element = frame.current;
    const video = smoke.current;
    if (!element || !video) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    const update = () => {
      const active = onScreen && !reduced.matches;
      element.toggleAttribute("data-in-view", active);
      // The poster stays visible when the browser restricts playback.
      if (active) void video.play().catch(() => {});
      else video.pause();
    };
    const obs = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; update(); });
    obs.observe(element);
    reduced.addEventListener("change", update);
    return () => {
      obs.disconnect();
      reduced.removeEventListener("change", update);
      video.pause();
    };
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
        </div>
        <div className={styles.shade} />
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
