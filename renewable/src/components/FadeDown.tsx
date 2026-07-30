import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface FadeDownProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function FadeDown({ children, delay = 0, className }: FadeDownProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: -20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}
