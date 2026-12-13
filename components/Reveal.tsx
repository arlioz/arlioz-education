"use client";

import { motion } from "motion/react";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Décalage en secondes, pour échelonner les éléments d'un même groupe. */
  delay?: number;
  as?: "div" | "p" | "h2" | "article" | "li";
  id?: string;
  style?: React.CSSProperties;
};

/** Apparition douce au scroll (opacité + 26 px), une seule fois, comme sur arlioz.be. */
export function Reveal({ children, className, delay = 0, as = "div", id, style }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      id={id}
      style={style}
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px", amount: 0.15 }}
      transition={{ opacity: { duration: 0.5, ease: "easeOut", delay }, y: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1], delay } }}
    >
      {children}
    </Tag>
  );
}
