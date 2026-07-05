import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export function useMotionMode() {
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = React.useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  });

  React.useEffect(() => {
    const query = window.matchMedia('(max-width: 767px), (pointer: coarse)');
    const update = () => setIsMobile(query.matches);

    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return { shouldReduceMotion: Boolean(shouldReduceMotion), isMobile };
}

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export function Reveal({ children, className, delay = 0, direction = 'up' }: RevealProps) {
  const { shouldReduceMotion, isMobile } = useMotionMode();
  const distance = isMobile ? 14 : 36;
  const sideDistance = isMobile ? 10 : 24;
  const yOffset = shouldReduceMotion ? 0 : direction === 'up' ? distance : direction === 'down' ? -distance : 0;
  const xOffset = shouldReduceMotion ? 0 : direction === 'left' ? sideDistance : direction === 'right' ? -sideDistance : 0;
  const animationDelay = isMobile ? Math.min(delay, 0.08) : delay;

  return (
    <motion.div
      initial={{ opacity: 1, y: yOffset, x: xOffset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: isMobile ? 0.28 : 0.45, delay: animationDelay, ease: [0.25, 0.1, 0.25, 1.0] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

function ParallaxMotion({ children, className, offset = 50 }: ParallaxProps) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, offset]);

  return (
    <motion.div className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

export function Parallax(props: ParallaxProps) {
  const { shouldReduceMotion, isMobile } = useMotionMode();

  if (shouldReduceMotion) {
    return <div className={props.className}>{props.children}</div>;
  }

  return <ParallaxMotion {...props} offset={isMobile ? (props.offset ?? 50) * 0.25 : props.offset} />;
}
