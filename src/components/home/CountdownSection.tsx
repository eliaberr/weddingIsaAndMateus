"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { WEDDING_INFO } from "@/data/weddingData";
import { padTwo } from "@/utils/formatters";

interface TimeDiff {
  isPast: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeDiff(targetIso: string): TimeDiff {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const isPast = nowMs >= targetMs;
  const diff = Math.abs(targetMs - nowMs);

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  return {
    isPast,
    days: Math.floor(diff / day),
    hours: Math.floor((diff % day) / hour),
    minutes: Math.floor((diff % hour) / minute),
    seconds: Math.floor((diff % minute) / second),
  };
}

export default function CountdownSection() {
  const [time, setTime] = useState<TimeDiff | null>(null);

  useEffect(() => {
    setTime(computeDiff(WEDDING_INFO.dateISO));
    const timer = window.setInterval(() => {
      setTime(computeDiff(WEDDING_INFO.dateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = time
    ? [
        { label: time.days === 1 ? "Dia" : "Dias", value: String(time.days) },
        { label: time.hours === 1 ? "Hora" : "Horas", value: padTwo(time.hours) },
        {
          label: time.minutes === 1 ? "Minuto" : "Minutos",
          value: padTwo(time.minutes),
        },
        {
          label: time.seconds === 1 ? "Segundo" : "Segundos",
          value: padTwo(time.seconds),
        },
      ]
    : [
        { label: "Dias", value: "--" },
        { label: "Horas", value: "--" },
        { label: "Minutos", value: "--" },
        { label: "Segundos", value: "--" },
      ];

  return (
    <section
      id="countdown"
      className="pt-20 pb-10 px-5 md:px-8 scroll-mt-20"
      aria-labelledby="countdown-heading"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[760px] mx-auto text-center"
      >
        <h2
          id="countdown-heading"
          className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[var(--ink-secondary)]"
        >
          {time?.isPast
            ? "Celebrando nossa união"
            : "Contagem para o nosso grande dia"}
        </h2>

        <div
          className="mt-8 grid grid-cols-4 gap-2.5 sm:gap-5 max-w-[540px] mx-auto"
          role="timer"
          aria-live="off"
        >
          {units.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col items-center"
            >
              <div className="relative w-full aspect-[4/4.3] rounded-md bg-[#E5C5AE] flex items-center justify-center shadow-[0_6px_18px_rgba(124,90,66,0.16)] overflow-hidden">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-px bg-white/65 z-10 pointer-events-none"
                />
                <span className="font-sans text-2xl sm:text-4xl md:text-[2.65rem] font-medium text-white tabular-nums tracking-tight">
                  {unit.value}
                </span>
              </div>
              <span className="mt-2.5 text-[10px] sm:text-xs font-medium tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        {time?.isPast && (
          <p className="mt-5 text-xs tracking-[0.16em] uppercase text-[var(--ink-muted)]">
            Desde {WEDDING_INFO.dateFormatted}
          </p>
        )}
      </motion.div>
    </section>
  );
}
