import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computePressTilt3D,
  computeShadowOffset,
  computeTilt3D,
  resolveMotionDuration,
  BOOK_OPEN_DURATION_MS,
} from './motion3d';

test('clamp limits values and handles non-finite inputs', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(Number.NaN, 0, 10), 0);
});

test('computeTilt3D returns neutral values at exact center', () => {
  const rect = { left: 100, top: 200, width: 200, height: 100 };
  const result = computeTilt3D(200, 250, rect, 12, 8);
  assert.equal(result.rotateX, 0);
  assert.equal(result.rotateY, 0);
  assert.equal(result.glareX, 50);
  assert.equal(result.glareY, 50);
  assert.equal(result.translateZ, 8);
});

test('computeTilt3D clamps rotation at outer edges and beyond rect', () => {
  const rect = { left: 0, top: 0, width: 100, height: 100 };
  const topLeft = computeTilt3D(-50, -50, rect, 10, 6);
  assert.equal(topLeft.rotateX, 10);
  assert.equal(topLeft.rotateY, -10);
  assert.equal(topLeft.glareX, 0);
  assert.equal(topLeft.glareY, 0);

  const bottomRight = computeTilt3D(250, 250, rect, 10, 6);
  assert.equal(bottomRight.rotateX, -10);
  assert.equal(bottomRight.rotateY, 10);
  assert.equal(bottomRight.glareX, 100);
  assert.equal(bottomRight.glareY, 100);
});

test('computeTilt3D safely returns neutral on zero-size rect', () => {
  const result = computeTilt3D(50, 50, { left: 0, top: 0, width: 0, height: 0 }, 12, 8);
  assert.deepEqual(result, {
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    translateZ: 0,
  });
});

test('computePressTilt3D inverts tilt and presses inward on Z axis', () => {
  const rect = { left: 0, top: 0, width: 100, height: 100 };
  const pressRight = computePressTilt3D(100, 0, rect, 14);
  assert.equal(pressRight.rotateY, -14);
  assert.equal(pressRight.rotateX, -14);
  assert.equal(pressRight.translateZ, -6);
});

test('computeShadowOffset shifts opposite to tilt and clamps bounds', () => {
  const neutral = computeShadowOffset(0, 0);
  assert.equal(neutral.x, 0);
  assert.equal(neutral.y, 8);

  const tilted = computeShadowOffset(10, 10);
  assert.equal(tilted.x, -4.5);
  assert.equal(tilted.y, 12.5);

  const extreme = computeShadowOffset(-100, -100);
  assert.equal(extreme.x, 10);
  assert.equal(extreme.y, 3);
});

test('resolveMotionDuration zeroes duration when reduced motion is enabled', () => {
  assert.equal(resolveMotionDuration(BOOK_OPEN_DURATION_MS, false), BOOK_OPEN_DURATION_MS);
  assert.equal(resolveMotionDuration(BOOK_OPEN_DURATION_MS, true), 0);
  assert.equal(resolveMotionDuration(-100, false), 0);
});
