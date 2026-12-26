import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Flies in from below when it scrolls into view (and back out when it leaves). */
export function Reveal({
  children,
  className,
  style,
  delay = 0,
  from = 140,
  once = false,
}: {
  children: ReactNode;
  className?: string;
  style?: MotionStyle;
  delay?: number;
  from?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : { y: from, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 70, damping: 16, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Moves a layer at its own speed while its section scrolls past (parallax). */
export function Parallax({
  children,
  className,
  style,
  speed = 0.3,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  style?: MotionStyle;
  speed?: number;
  rotate?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 300, speed * -300]);
  const r = useTransform(scrollYProgress, [0, 1], [-rotate, rotate]);
  return (
    <motion.div ref={ref} className={className} style={{ ...style, y: reduce ? 0 : y, rotate: reduce ? 0 : r }}>
      {children}
    </motion.div>
  );
}

/** Page-level scroll value mapped to a range, for the hero layers. */
export function usePageScroll(range: [number, number], out: [number, number]): MotionValue<number> {
  const { scrollY } = useScroll();
  return useTransform(scrollY, range, out);
}
