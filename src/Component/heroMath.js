// Pure helpers for the scroll hero — kept separate so they are unit-testable.

/** Scroll-progress windows for each text stage (must cover 0 → 1). */
export const STAGE_BOUNDS = [0, 0.25, 0.5, 0.75, 1];

/** Half-width of the cross-fade around each stage boundary. */
export const FADE = 0.03;

/** Map scroll progress (0–1) to a frame index in [0, count - 1]. */
export function frameIndexForProgress(p, count) {
  if (count <= 1) return 0;
  const c = Math.min(1, Math.max(0, p));
  return Math.round(c * (count - 1));
}

/** Which stage is dominant at progress p. */
export function stageForProgress(p, bounds = STAGE_BOUNDS) {
  const c = Math.min(1, Math.max(0, p));
  for (let i = bounds.length - 2; i >= 0; i--) {
    if (c >= bounds[i]) return i;
  }
  return 0;
}

/**
 * Keyframes for a stage's opacity: [input[], output[]].
 * First stage is fully visible at p = 0; last stage holds until p = 1.
 */
export function stageOpacityKeyframes(i, bounds = STAGE_BOUNDS, fade = FADE) {
  const last = bounds.length - 2;
  const start = bounds[i];
  const end = bounds[i + 1];
  if (i === 0) return [[0, end - fade, end + fade], [1, 1, 0]];
  if (i === last) return [[start - fade, start + fade, 1], [0, 1, 1]];
  return [
    [start - fade, start + fade, end - fade, end + fade],
    [0, 1, 1, 0],
  ];
}

/** Clamped piecewise-linear interpolation (same semantics as useTransform keyframes). */
export function interpolate(p, input, output) {
  if (p <= input[0]) return output[0];
  for (let k = 1; k < input.length; k++) {
    if (p <= input[k]) {
      const t = (p - input[k - 1]) / (input[k] - input[k - 1]);
      return output[k - 1] + t * (output[k] - output[k - 1]);
    }
  }
  return output[output.length - 1];
}

/** Nearest already-loaded frame to `target` (so the canvas never goes blank). */
export function nearestLoaded(target, loaded) {
  if (loaded[target]) return target;
  for (let d = 1; d < loaded.length; d++) {
    if (loaded[target - d]) return target - d;
    if (loaded[target + d]) return target + d;
  }
  return -1;
}

/**
 * Cover-fit source rect with a horizontal focal point (0–1),
 * equivalent to CSS `object-fit: cover; object-position: <fx*100>% <fy*100>%`.
 */
export function coverRect(imgW, imgH, boxW, boxH, fx = 0.5, fy = 0.5) {
  const scale = Math.max(boxW / imgW, boxH / imgH);
  const sw = boxW / scale;
  const sh = boxH / scale;
  return { sx: (imgW - sw) * fx, sy: (imgH - sh) * fy, sw, sh };
}
