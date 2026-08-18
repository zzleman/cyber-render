"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

export const revealEase = [0.22, 1, 0.36, 1] as const;

const viewport = { once: true, margin: "-10% 0px", amount: 0.2 } as const;

export const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.06 },
  },
};

export const rise = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: revealEase },
  },
};

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "fade" | "left" | "right" | "scale";
}) {
  const initial =
    variant === "fade"
      ? { opacity: 0 }
      : variant === "left"
        ? { opacity: 0, x: -28 }
        : variant === "right"
          ? { opacity: 0, x: 28 }
          : variant === "scale"
            ? { opacity: 0, scale: 0.92 }
            : { opacity: 0, y: 32 };

  return (
    <motion.div
      className={cn(className)}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={viewport}
      transition={{ duration: 0.75, ease: revealEase, delay }}
    >
      {children}
    </motion.div>
  );
}

export function RevealList({
  children,
  className,
  delayChildren = 0.06,
  staggerChildren = 0.12,
  ...props
}: HTMLMotionProps<"ul"> & {
  children: ReactNode;
  delayChildren?: number;
  staggerChildren?: number;
}) {
  return (
    <motion.ul
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren, delayChildren },
        },
      }}
      {...props}
    >
      {children}
    </motion.ul>
  );
}

export function RevealItem({
  children,
  className,
  ...props
}: HTMLMotionProps<"li"> & { children: ReactNode }) {
  return (
    <motion.li className={className} variants={rise} {...props}>
      {children}
    </motion.li>
  );
}

export function RevealBlock({
  children,
  className,
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={stagger}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function RevealChild({
  children,
  className,
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode }) {
  return (
    <motion.div className={className} variants={rise} {...props}>
      {children}
    </motion.div>
  );
}

export function RevealIntro({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="show"
      variants={stagger}
    >
      {children}
    </motion.div>
  );
}
