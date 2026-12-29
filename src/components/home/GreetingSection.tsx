"use client";

import { motion } from "motion/react";
import { GALLERY_PHOTOS, GREETING_CONTENT } from "@/data/weddingData";

export default function GreetingSection() {
  return (
    <section
      id="nossaHistoria"
      className="py-16 md:py-24 px-5 md:px-8 scroll-mt-20"
      aria-labelledby="greeting-heading"
    >
      <div className="max-w-[1140px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 md:mb-16"
        >
          <h2
            id="greeting-heading"
            className="text-2xl sm:text-3xl font-medium text-[var(--ink-primary)] tracking-tight"
          >
            Você é parte desse sonho!
          </h2>
          <p className="mt-5 uppercase text-xs sm:text-sm tracking-[0.12em] leading-relaxed text-[var(--ink-secondary)]">
            Nosso coração se alegra em saber que você faz parte dessa história de amor
            que Deus tem escrito para nós.
          </p>
        </motion.div>

        {/* Signature opposing vertical slide staggered gallery */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 md:gap-6 items-start">
          {GALLERY_PHOTOS.map((photo, index) => {
            const comesFromTop = index % 2 === 0;
            return (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, y: comesFromTop ? -34 : 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group overflow-hidden rounded-sm bg-[var(--bg-sand)] aspect-[3/4] ${
                  !comesFromTop ? "mt-6 lg:mt-10" : ""
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  loading={index < 2 ? "eager" : "lazy"}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Open-canvas editorial blessing prose (no card box) */}
        <div className="mt-16 md:mt-24 max-w-[820px] mx-auto space-y-5 text-[15px] sm:text-base leading-[1.9] text-[var(--ink-secondary)] text-justify">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-medium text-[var(--ink-primary)] text-left"
          >
            {GREETING_CONTENT.opening}
          </motion.p>

          {GREETING_CONTENT.paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {paragraph}
            </motion.p>
          ))}

          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 pl-5 border-l-2 border-[#E5C5AE] text-left"
          >
            <p className="font-medium text-[var(--ink-primary)] leading-relaxed">
              {GREETING_CONTENT.verseText}{" "}
              <span className="font-normal text-[var(--ink-muted)]">
                — {GREETING_CONTENT.verseRef}
              </span>
            </p>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
