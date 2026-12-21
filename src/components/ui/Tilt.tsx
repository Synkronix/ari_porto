import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useReducedMotion } from '../../context/MotionContext';
import { cn } from '../../lib/cn';
import { SPRING_CONFIG } from '../../lib/motion';

interface TiltProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function Tilt({ children, className, maxTilt = 4 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const rotateX = useSpring(0, SPRING_CONFIG);
  const rotateY = useSpring(0, SPRING_CONFIG);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const active = finePointer && !reduced;

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || !active) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 2 * maxTilt);
    rotateX.set(-py * 2 * maxTilt);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn('relative', className)}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        style={{
          rotateX: active ? rotateX : 0,
          rotateY: active ? rotateY : 0,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
