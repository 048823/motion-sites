import { useRef } from 'react';
import { motion, useInView, useTransform, MotionValue } from 'framer-motion';

/* ----------------------------------------------------------------
   WordsPullUp
   Splits text by spaces; each word slides up (y:20 → 0) with a
   staggered 0.08s delay. Triggered once by useInView.
   showAsterisk: superscript * after the final "a" of the last word.
---------------------------------------------------------------- */
interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
}

export function WordsPullUp({ text, className = '', showAsterisk = false }: WordsPullUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(' ');

  return (
    <div ref={ref} className={className}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block relative"
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
            {isLast && showAsterisk && (
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
            )}
            {!isLast && '\u00A0'}
          </motion.span>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------
   WordsPullUpMultiStyle
   Takes an array of {text, className} segments, splits into words
   preserving per-word className. Same staggered pull-up animation.
---------------------------------------------------------------- */
interface Segment {
  text: string;
  className?: string;
}

interface MultiStyleProps {
  segments: Segment[];
  className?: string;
}

export function WordsPullUpMultiStyle({ segments, className = '' }: MultiStyleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const words = segments.flatMap((seg) =>
    seg.text.split(' ').map((word) => ({ word, className: seg.className ?? '' }))
  );

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {words.map((item, i) => (
        <motion.span
          key={`${item.word}-${i}`}
          className={`inline-block ${item.className}`}
          initial={{ y: 20, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {item.word}
          {i < words.length - 1 && '\u00A0'}
        </motion.span>
      ))}
    </div>
  );
}

/* ----------------------------------------------------------------
   AnimatedLetter
   Single character whose opacity transitions 0.2 → 1, driven by
   scroll progress. Stagger window derives from character index.
---------------------------------------------------------------- */
interface AnimatedLetterProps {
  char: string;
  index: number;
  totalChars: number;
  progress: MotionValue<number>;
}

export function AnimatedLetter({ char, index, totalChars, progress }: AnimatedLetterProps) {
  const charProgress = index / totalChars;
  const opacity = useTransform(
    progress,
    [charProgress - 0.1, charProgress + 0.05],
    [0.2, 1]
  );

  return <motion.span style={{ opacity }}>{char}</motion.span>;
}
