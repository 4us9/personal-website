"use client";
import { useEffect, useRef } from "react";
import { facts, type Fact } from "@/content/site";
import { termFact, useToday } from "@/lib/today";

const format = (n: number) => Math.round(n).toLocaleString("en-US");

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    el.textContent = "0";
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / 1400));
        el.textContent = format(to * (1 - (1 - progress) ** 3));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = format(to);
    };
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
