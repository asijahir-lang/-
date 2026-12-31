import React, { useCallback, useRef } from 'react';
import { computePressTilt3D, computeTilt3D } from '../../lib/motion3d';

interface Tilt3DCardProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  maxDeg?: number;
  liftPx?: number;
  glare?: boolean;
  children: React.ReactNode;
}

/**
 * Tactile 3D perspective button card with zero-rerender pointer tilt,
 * specular light sheen, and physical press-in depression.
 */
export function Tilt3DCard({
  maxDeg = 12,
  liftPx = 8,
  glare = true,
  className = '',
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  style,
  children,
  ...rest
}: Tilt3DCardProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const pressedRef = useRef(false);

  const applyVars = useCallback(
    (rx: number, ry: number, tz: number, gx: number, gy: number, glareOpacity: number) => {
      const el = ref.current;
      if (!el) return;
      el.style.setProperty('--t-rx', `${rx}deg`);
      el.style.setProperty('--t-ry', `${ry}deg`);
      el.style.setProperty('--t-tz', `${tz}px`);
      el.style.setProperty('--t-gx', `${gx}%`);
      el.style.setProperty('--t-gy', `${gy}%`);
      el.style.setProperty('--t-go', `${glareOpacity}`);
    },
    [],
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'mouse' && !pressedRef.current) {
      const el = ref.current;
      if (el) {
        const res = computeTilt3D(e.clientX, e.clientY, el.getBoundingClientRect(), maxDeg, liftPx);
        applyVars(res.rotateX, res.rotateY, res.translateZ, res.glareX, res.glareY, 0.22);
      }
    }
    onPointerMove?.(e);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    pressedRef.current = true;
    const el = ref.current;
    if (el) {
      const res = computePressTilt3D(e.clientX, e.clientY, el.getBoundingClientRect(), maxDeg + 2);
      applyVars(res.rotateX, res.rotateY, res.translateZ, res.glareX, res.glareY, 0.3);
    }
    onPointerDown?.(e);
  };

  const reset = () => {
    pressedRef.current = false;
    applyVars(0, 0, 0, 50, 50, 0);
  };

  return (
    <button
      ref={ref}
      type={rest.type ?? 'button'}
      className={`tilt-3d-card ${className}`}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={(e) => {
        reset();
        onPointerUp?.(e);
      }}
      onPointerLeave={(e) => {
        reset();
        onPointerLeave?.(e);
      }}
      onPointerCancel={(e) => {
        reset();
        onPointerCancel?.(e);
      }}
      {...rest}
    >
      {children}
      {glare && <span className="tilt-3d-glare pointer-events-none" aria-hidden="true" />}
    </button>
  );
}
