"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

export const revealEase = [0.22, 1, 0.36, 1] as const;

const viewOpts = {
  once: true,
  amount: "some" as const,
  margin: "80px 0px" as const,
};

export const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.04 },
  },
};

export const rise = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: revealEase },
  },
};

const IntroCtx = createContext(false);

/** `once` latches the observer, so being in view a single time is enough. */
function useReveal<T extends Element>() {
  const ref = useRef<T | null>(null);
  const ready = useInView(ref, viewOpts);

  return { ref, ready };
}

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
  const { ref, ready } = useReveal<HTMLDivElement>();
  const hidden =
    variant === "fade"
      ? { opacity: 0 }
      : variant === "left"
        ? { opacity: 0, x: -24 }
        : variant === "right"
          ? { opacity: 0, x: 24 }
          : variant === "scale"
            ? { opacity: 0, scale: 0.94 }
            : { opacity: 0, y: 24 };
  const shown = { opacity: 1, x: 0, y: 0, scale: 1 };

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={hidden}
      animate={ready ? shown : hidden}
      transition={{ duration: 0.65, ease: revealEase, delay }}
    >
      {children}
    </motion.div>
  );
}

export function RevealList({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <ul className={className}>{children}</ul>;
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, ready } = useReveal<HTMLLIElement>();

  return (
    <motion.li
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.65, ease: revealEase }}
    >
      {children}
    </motion.li>
  );
}

export function RevealBlock({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function RevealChild({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const inIntro = useContext(IntroCtx);
  const { ref, ready } = useReveal<HTMLDivElement>();

  if (inIntro) {
    return (
      <motion.div className={className} variants={rise}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.65, ease: revealEase }}
    >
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
    <IntroCtx.Provider value={true}>
      <motion.div
        className={className}
        initial="hidden"
        animate="show"
        variants={stagger}
      >
        {children}
      </motion.div>
    </IntroCtx.Provider>
  );
}
