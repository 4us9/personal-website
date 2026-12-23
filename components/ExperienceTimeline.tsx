"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiCpu, FiVideo } from "react-icons/fi";
import styles from "./ExperienceTimeline.module.css";

const roles = [
  {
    title: "Content Creator",
    organization: "YouTube",
    date: "2021 — 2024",
    description: "Produced 60 videos, including one that reached over 200,000 views.",
    icon: FiVideo,
    current: false,
  },
  {
    title: "AI Automation Developer",
    organization: "EdvisingU",
    date: "Since October 2026",
    description: "Building a workflow that turns course material into long-form videos and short clips.",
    icon: FiCpu,
    current: true,
  },
];

export default function ExperienceTimeline({ headingClass }: { headingClass: string }) {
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
        .fromTo(video, { y: 12 }, { y: -12, duration: 1 }, 0)
        .fromTo(`.${styles.past} article`, { y: 14, opacity: 0.55 }, { y: 0, opacity: 1, duration: 0.22 }, 0.04)
        .fromTo(`.${styles.present} article`, { y: 18, opacity: 0.55 }, { y: 0, opacity: 1, duration: 0.25 }, 0.24)
        .fromTo(`.${styles.now}`, { "--halo": "3px" }, { "--halo": "12px", duration: 0.18 }, 0.41);

      return () => {
        video.pause();
        element.removeAttribute("data-in-view");
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section id="experience" aria-labelledby="experience-heading" className={styles.section}>
      <div className="max-w-6xl mx-auto px-8 md:px-16">
        <div className={styles.heading}>
          <h2 id="experience-heading" className={headingClass}>Work Experience</h2>
        </div>
        <div ref={frame} className={styles.frame}>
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
            {roles.map(({ title, organization, date, description, icon: Icon, current }) => (
              <li key={title} className={current ? styles.present : styles.past}>
                <article className={styles.card}>
                  <div className={styles.meta}>
                    <Icon aria-hidden="true" className={styles.icon} />
                    <span>{date}</span>
                    {current && <span className={styles.now}>NOW</span>}
                  </div>
                  <h3>{title}</h3>
                  <p className={styles.organization}>{organization}</p>
                  <p className={styles.description}>{description}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
