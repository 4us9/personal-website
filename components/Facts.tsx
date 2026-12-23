"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { facts, type Fact } from "@/content/site";
import { termFact, useToday } from "@/lib/today";

const format = (n: number) => Math.round(n).toLocaleString("en-US");

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const counter = { value: 0 };
      el.textContent = "0";
      const obs = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        gsap.to(counter, {
          value: to,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => { el.textContent = format(counter.value); },
        });
      }, { threshold: 0.5 });
      obs.observe(el);
      return () => {
        obs.disconnect();
        el.textContent = format(to);
      };
    });
    return () => media.revert();
  }, [to]);
  return <span ref={ref}>{format(to)}</span>;
}

function FactItem({ before = "", count, after = "", label }: Fact) {
  return (
    <li className="flex-1 px-6 py-5 text-center md:py-8">
      <p className="font-display text-4xl tabular-nums text-white">
        <span className="sr-only">{before}{count !== undefined && format(count)}{after}</span>
        <span aria-hidden="true">{before}{count !== undefined && <CountUp to={count} />}{after}</span>
      </p>
      <p className="mx-auto mt-2 max-w-60 text-sm text-white/80">{label}</p>
    </li>
  );
}

export default function Facts() {
  const today = useToday();
  return (
    <ul className="panel flex flex-col divide-y divide-white/10 md:flex-row md:divide-x md:divide-y-0">
      {facts.map((fact, i) => {
        if (fact !== "term") return <FactItem key={i} {...fact} />;
        // Holds the space until the browser knows the date.
        if (!today) return <li key={i} aria-hidden="true" className="min-h-28 flex-1" />;
        const current = termFact(today);
        return current && <FactItem key={i} {...current} />;
      })}
    </ul>
  );
}
