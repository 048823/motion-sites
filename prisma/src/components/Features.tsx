import { useRef, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { WordsPullUpMultiStyle } from './animations';

const CARD_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4';

const ICON_STORYBOARD =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85';
const ICON_CRITIQUES =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85';
const ICON_CAPSULE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FeatureCardData {
  icon: string;
  number: string;
  title: string;
  items: string[];
}

const CARDS: FeatureCardData[] = [
  {
    icon: ICON_STORYBOARD,
    number: '01',
    title: 'Project Storyboard.',
    items: [
      'Plan scenes with drag-and-drop frames',
      'Generate shot lists automatically',
      'Shared asset library for your crew',
      'Version history on every board',
    ],
  },
  {
    icon: ICON_CRITIQUES,
    number: '02',
    title: 'Smart Critiques.',
    items: [
      'AI analysis of pacing and composition',
      'Creative notes pinned to exact frames',
      'Integrations with your editing tools',
    ],
  },
  {
    icon: ICON_CAPSULE,
    number: '03',
    title: 'Immersion Capsule.',
    items: [
      'Silences notifications during deep work',
      'Ambient soundscapes tuned to your scene',
      'Syncs sessions with your schedule',
    ],
  },
];

function CardShell({
  index,
  children,
  className = '',
}: {
  index: number;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{ delay: index * 0.15, duration: 0.7, ease: EASE }}
      className={`rounded-2xl overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}

function ChecklistCard({ card, index }: { card: FeatureCardData; index: number }) {
  return (
    <CardShell index={index} className="bg-[#212121] p-5 sm:p-6 flex flex-col">
      <img
        src={card.icon}
        alt=""
        className="w-10 h-10 sm:w-12 sm:h-12 rounded object-cover"
      />
      <h3 className="text-primary mt-5 mb-4 text-base sm:text-lg">
        {card.title} <span className="text-gray-500 text-xs align-top">({card.number})</span>
      </h3>
      <ul className="flex flex-col gap-3 flex-1">
        {card.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span className="text-gray-400 text-xs sm:text-sm">{item}</span>
          </li>
        ))}
      </ul>
      <a
        href="#"
        className="group inline-flex items-center gap-2 text-primary text-sm mt-6"
      >
        Learn more
        <ArrowRight className="w-4 h-4 -rotate-45 transition-transform group-hover:rotate-0" />
      </a>
    </CardShell>
  );
}

export default function Features() {
  return (
    <section className="relative min-h-screen bg-black px-4 sm:px-6 md:px-10 py-20 md:py-28">
      {/* Subtle noise backdrop */}
      <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 md:mb-20">
          <WordsPullUpMultiStyle
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal"
            segments={[
              {
                text: 'Studio-grade workflows for visionary creators.',
                className: 'text-primary',
              },
            ]}
          />
          <br />
          <WordsPullUpMultiStyle
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal"
            segments={[
              { text: 'Built for pure vision. Powered by art.', className: 'text-gray-500' },
            ]}
          />
        </div>

        {/* 4-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1 lg:h-[480px]">
          {/* Card 1 — video */}
          <CardShell index={0} className="relative min-h-[320px] lg:min-h-0">
            <video
              src={CARD_VIDEO}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <p
              className="absolute bottom-5 left-5 right-5 text-sm sm:text-base"
              style={{ color: '#E1E0CC' }}
            >
              Your creative canvas.
            </p>
          </CardShell>

          {/* Cards 2–4 — checklists */}
          {CARDS.map((card, i) => (
            <ChecklistCard key={card.number} card={card} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
