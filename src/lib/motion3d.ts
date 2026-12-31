export interface Tilt3DResult {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  translateZ: number;
}

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export const BOOK_OPEN_DURATION_MS = 680;
export const BOOK_OPEN_SWAP_MS = 520;
export const VIEW_TRANSITION_MS = 320;

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(max, Math.max(min, value));
}

/**
 * Pure calculation for tactile 3D pointer tilt and specular glare coordinates.
 * Given a pointer position inside an element's bounding rect, returns clamped
 * CSS rotation angles (deg), glare percentage offsets (0..100), and lift (px).
 */
export function computeTilt3D(
  clientX: number,
  clientY: number,
  rect: RectLike,
  maxDeg = 12,
  liftPx = 8,
): Tilt3DResult {
  if (rect.width <= 0 || rect.height <= 0 || maxDeg <= 0) {
    return {
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      translateZ: 0,
    };
  }

  const normX = clamp((clientX - rect.left) / rect.width, 0, 1);
  const normY = clamp((clientY - rect.top) / rect.height, 0, 1);

  // Moving pointer right tilts right edge back slightly (-ry for natural push-in feel? Or +ry to face pointer)
  // Using +ry on right edge makes the card look toward the cursor (convex floating feel).
  const dx = normX - 0.5;
  const dy = normY - 0.5;

  const rotateY = round2(dx * 2 * maxDeg);
  const rotateX = round2(-dy * 2 * maxDeg);
  const glareX = round2(normX * 100);
  const glareY = round2(normY * 100);

  return {
    rotateX,
    rotateY,
    glareX,
    glareY,
    translateZ: Math.max(0, round2(liftPx)),
  };
}

/**
 * Returns press-down tilt so tapping/clicking an edge visibly depresses that corner in 3D.
 */
export function computePressTilt3D(
  clientX: number,
  clientY: number,
  rect: RectLike,
  maxDeg = 14,
): Tilt3DResult {
  const base = computeTilt3D(clientX, clientY, rect, maxDeg, 0);
  return {
    rotateX: round2(-base.rotateX),
    rotateY: round2(-base.rotateY),
    glareX: base.glareX,
    glareY: base.glareY,
    translateZ: -6,
  };
}

/**
 * Computes normalized 3D shadow offset opposite the tilt direction to ground elevated cards.
 */
export function computeShadowOffset(rotateX: number, rotateY: number): { x: number; y: number } {
  const x = round2(clamp(-rotateY * 0.45, -10, 10));
  const y = round2(clamp(8 + rotateX * 0.45, 3, 18));
  return { x, y };
}

/**
 * Checks user reduced-motion preference safely in browser or Node environments.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Computes safe animation duration respecting reduced-motion preference.
 */
export function resolveMotionDuration(durationMs: number, reducedMotion: boolean): number {
  if (reducedMotion || durationMs <= 0) return 0;
  return durationMs;
}

function round2(n: number): number {
  const val = Math.round(n * 100) / 100;
  return val === 0 ? 0 : val;
}
