"use client";
import { useToday } from "@/lib/today";

export default function CurrentYear() {
  return <>{useToday()?.slice(0, 4)}</>;
}
