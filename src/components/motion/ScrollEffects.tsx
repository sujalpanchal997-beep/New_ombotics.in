import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowDown } from 'lucide-react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#1E3A8A] origin-left z-50 pointer-events-none"
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 24,
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TextRevealProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  highlightWord?: string;
  highlightClassName?: string;
  delay?: number;
  immediate?: boolean;
}

export function TextReveal({
  text,
  className = '',
  as = 'h2',
  highlightWord,
  highlightClassName = 'text-[#1E3A8A]',
  delay = 0,
  immediate = false,
}: TextRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className} style={{ textWrap: 'balance' }}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className={
              highlightWord &&
              word.toLowerCase().includes(highlightWord.toLowerCase())
                ? highlightClassName
                : undefined
            }
          >
            {word}
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className} style={{ textWrap: 'balance' }}>
      {words.map((word, idx) => {
        const isHighlighted =
          highlightWord &&
          word.toLowerCase().includes(highlightWord.toLowerCase());
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
          >
            <motion.span
              initial={{ y: '108%', opacity: 0 }}
              animate={immediate ? { y: '0%', opacity: 1 } : undefined}
              whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
              viewport={immediate ? undefined : { once: true, amount: 0.02 }}
              transition={{
                duration: 0.52,
                delay: delay + idx * 0.045,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`inline-block will-change-transform ${
                isHighlighted ? highlightClassName : ''
              }`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

interface CountUpNumberProps {
  value: string;
  className?: string;
}

export function CountUpNumber({ value, className = '' }: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();

  const match = value.match(/^(\d+)(.*)$/);
  const targetNum = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : '';

  const [displayNum, setDisplayNum] = useState(prefersReduced ? targetNum : 0);

  useEffect(() => {
    if (!inView || prefersReduced || !match) {
      if (prefersReduced) setDisplayNum(targetNum);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setDisplayNum(Math.round(eased * targetNum));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReduced, targetNum, match]);

  if (!match) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {displayNum}
      {suffix}
    </span>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxFrame({
  children,
  className = '',
  offset = 32,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 20 });
  const springY = useSpring(y, { stiffness: 320, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.12);
    y.set(dy * 0.16);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

interface ScrollDownCueProps {
  targetId: string;
  label?: string;
  light?: boolean;
}

export function ScrollDownCue({
  targetId,
  label = 'Scroll Down',
  light = false,
}: ScrollDownCueProps) {
  const prefersReduced = useReducedMotion();

  const handleClick = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center gap-2.5 text-xs font-semibold transition-colors group ${
        light
          ? 'text-[#FAF7F0]/80 hover:text-white'
          : 'text-[#5C574E] hover:text-[#1E3A8A]'
      }`}
    >
      <span>{label}</span>
      <motion.span
        animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        className={`inline-flex items-center justify-center w-7 h-7 rounded-full border transition-colors ${
          light
            ? 'border-white/30 bg-white/10 text-white group-hover:border-white'
            : 'border-[#D5CCB8] bg-white text-[#181715] group-hover:border-[#1E3A8A] group-hover:text-[#1E3A8A]'
        }`}
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </motion.span>
    </button>
  );
}
