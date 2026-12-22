"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import type { Experience } from "@/lib/siteData";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Splits "built a **key phrase** for…" into plain text + emphasized key phrases. */
function renderBullet(text: string): ReactNode[] {
  return text.split("**").map((segment, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="experience-key">
        {segment}
      </strong>
    ) : (
      segment
    ),
  );
}

type ExperienceItemProps = {
  experience: Experience;
  variants: Variants;
};

export function ExperienceItem({ experience, variants }: ExperienceItemProps) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const baseId = useId();
  const headerId = `${baseId}-header`;
  const panelId = `${baseId}-panel`;
  const { details } = experience;

  const rowContent = (
    <div className="grid gap-5 md:grid-cols-[1.35fr_0.9fr] md:items-start">
      <div>
        <p className="courier-text text-[1rem] tracking-[var(--track-label)] text-[var(--text)]">
          {">_"} {experience.role}
        </p>
        <p className="meta-text pl-8 pt-3">{experience.subtext}</p>
      </div>

      <div className="flex flex-col gap-2 text-right text-[var(--muted)] md:items-end">
        <span className="text-[1rem] font-[400] tracking-[var(--track-label)] text-[var(--text)]">
          {experience.company}
        </span>
        <span className="text-[0.85rem] tracking-[var(--track-wide)] text-[var(--muted)]">
          {experience.timeFrame}
        </span>
      </div>
    </div>
  );

  // Panel output "prints" line by line, like a command writing to stdout.
  const panelVariants: Variants = {
    hidden: {},
    visible: {
      transition: reduceMotion ? {} : { staggerChildren: 0.05, delayChildren: 0.08 },
    },
  };
  const lineVariants: Variants = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 },
    visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.3, ease: EASE } },
  };

  return (
    <motion.article variants={variants} className="border-b border-[var(--border)] pb-7">
      {details ? (
        <button
          type="button"
          id={headerId}
          className="experience-row is-interactive"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {rowContent}
          <span className="experience-toggle" aria-hidden="true">
            <span className="experience-toggle-plus">[+]</span>
            <span className="experience-toggle-minus">[-]</span>
          </span>
        </button>
      ) : (
        <div className="experience-row">
          {rowContent}
          {/* keeps company/date columns aligned with expandable rows */}
          <span className="experience-toggle is-placeholder" aria-hidden="true">
            [+]
          </span>
        </div>
      )}

      {details && (
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="panel"
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: "auto",
                opacity: 1,
                transition: { duration: reduceMotion ? 0 : 0.35, ease: EASE },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: { duration: reduceMotion ? 0 : 0.25, ease: EASE },
              }}
            >
              <motion.div
                className="experience-panel"
                variants={panelVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.p variants={lineVariants} className="experience-cmd">
                  $ head -n {details.bullets.length} {details.slug}/notes.md
                </motion.p>

                <ul className="experience-bullets">
                  {details.bullets.map((bullet) => (
                    <motion.li key={bullet} variants={lineVariants}>
                      <span>{renderBullet(bullet)}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  variants={lineVariants}
                  className="experience-stack"
                  aria-label={`${experience.company} tech stack`}
                >
                  {details.stack.map((item) => (
                    <span key={item} className="project-stack-item">
                      {item}
                    </span>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.article>
  );
}
