import { describe, expect, it } from 'vitest';
import {
  STAGE_BOUNDS,
  coverRect,
  frameIndexForProgress,
  nearestLoaded,
  stageForProgress,
  stageOpacityKeyframes,
} from '../Component/heroMath';
import heroFrames from '../Component/heroFrames.json';
import { FAQ_ITEMS, faqSchema } from '../content/faq';

describe('hero frame math', () => {
  it('maps progress to the full frame range, reaching the last frame', () => {
    const n = heroFrames.count;
    expect(frameIndexForProgress(0, n)).toBe(0);
    expect(frameIndexForProgress(1, n)).toBe(n - 1);
    expect(frameIndexForProgress(0.5, n)).toBe(Math.round(0.5 * (n - 1)));
    expect(frameIndexForProgress(-1, n)).toBe(0);
    expect(frameIndexForProgress(2, n)).toBe(n - 1);
  });

  it('falls back to the nearest loaded frame', () => {
    const loaded = [true, false, false, false, true];
    expect(nearestLoaded(1, loaded)).toBe(0);
    expect(nearestLoaded(3, loaded)).toBe(4);
    expect(nearestLoaded(2, [false, false, false])).toBe(-1);
  });

  it('cover-fits with a 70% horizontal focal point', () => {
    // 16:9 image into a tall box → crop horizontally, biased right
    const r = coverRect(1280, 720, 900, 900, 0.7, 0.5);
    expect(r.sh).toBeCloseTo(720);
    expect(r.sw).toBeCloseTo(720);
    expect(r.sx).toBeCloseTo((1280 - 720) * 0.7);
  });
});

describe('hero stages', () => {
  it('shows every stage across the scroll', () => {
    const seen = new Set([0.1, 0.35, 0.6, 0.9].map((p) => stageForProgress(p)));
    expect([...seen]).toEqual([0, 1, 2, 3]);
  });

  it('first stage is visible at load and last stage holds to the end', () => {
    const [firstIn, firstOut] = stageOpacityKeyframes(0);
    expect(firstIn[0]).toBe(0);
    expect(firstOut[0]).toBe(1);
    const last = STAGE_BOUNDS.length - 2;
    const [lastIn, lastOut] = stageOpacityKeyframes(last);
    expect(lastIn.at(-1)).toBe(1);
    expect(lastOut.at(-1)).toBe(1);
  });

  it('uses increasing keyframe inputs (valid for useTransform)', () => {
    for (let i = 0; i < STAGE_BOUNDS.length - 1; i++) {
      const [input, output] = stageOpacityKeyframes(i);
      expect(input.length).toBe(output.length);
      for (let k = 1; k < input.length; k++) expect(input[k]).toBeGreaterThan(input[k - 1]);
    }
  });
});

describe('FAQ', () => {
  it('schema matches the visible FAQ exactly', () => {
    const schema = faqSchema();
    expect(schema.mainEntity.map((q) => q.name)).toEqual(FAQ_ITEMS.map((i) => i.q));
    expect(schema.mainEntity.map((q) => q.acceptedAnswer.text)).toEqual(FAQ_ITEMS.map((i) => i.a));
  });

  it('keeps answers within the 40–60 word AEO range', () => {
    for (const { a } of FAQ_ITEMS) {
      const words = a.split(/\s+/).length;
      expect(words).toBeGreaterThanOrEqual(40);
      expect(words).toBeLessThanOrEqual(60);
    }
  });
});
