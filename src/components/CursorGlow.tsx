import { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const springX = useSpring(-400, { stiffness: 180, damping: 28, mass: 0.5 });
  const springY = useSpring(-400, { stiffness: 180, damping: 28, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      springX.set(e.clientX - 180);
      springY.set(e.clientY - 180);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [springX, springY, visible]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      className="pointer-events-none fixed top-0 left-0 z-30 w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(165,255,0,0.12)_0%,rgba(165,255,0,0.03)_40%,transparent_72%)] blur-2xl"
    />
  );
}
