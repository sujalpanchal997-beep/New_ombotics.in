import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

export function CursorEffect() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isPointerHover, setIsPointerHover] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  const ringX = useSpring(rawX, { stiffness: 300, damping: 28, mass: 0.45 });
  const ringY = useSpring(rawY, { stiffness: 300, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, select, textarea, [role="button"]'
      );
      setIsPointerHover(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [prefersReduced, rawX, rawY]);

  if (!enabled || !visible) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isPressed ? 0.78 : isPointerHover ? 1.55 : 1,
          borderColor: isPointerHover
            ? 'rgba(30, 58, 138, 0.75)'
            : 'rgba(24, 23, 21, 0.25)',
          backgroundColor: isPointerHover
            ? 'rgba(30, 58, 138, 0.06)'
            : 'rgba(24, 23, 21, 0)',
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed top-0 left-0 w-7 h-7 rounded-full border z-50 will-change-transform"
      />
      <motion.div
        aria-hidden="true"
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isPointerHover ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="pointer-events-none fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#1E3A8A] z-50 will-change-transform"
      />
    </>
  );
}
