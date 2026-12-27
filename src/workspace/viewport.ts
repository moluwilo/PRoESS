import { page } from "./preview.ts";

export type Size = { width: number; height: number };
export type Point = { x: number; y: number };
export type View = Point & { scale: number };

// 100% is a CSS reference size, not a calibration of the physical display.
const cssPixelsPerMm = 96 / 25.4;
export const sheet = {
  width: page.width * cssPixelsPerMm,
  height: page.height * cssPixelsPerMm,
};
export const minScale = 0.1;
export const maxScale = 4;

export function fit(area: Size): View {
  const scale = Math.min(area.width / sheet.width, area.height / sheet.height);
  return { x: 0, y: 0, scale: Math.min(maxScale, scale) };
}

// Keep part of the page reachable even after a long drag or a window resize.
export function constrain(view: View, area: Size): View {
  const limit = (value: number, extent: number) => {
    const max = Math.max(0, extent / 2 - 32);
    return Math.max(-max, Math.min(max, value));
  };
  return {
    x: limit(view.x, area.width + sheet.width * view.scale),
    y: limit(view.y, area.height + sheet.height * view.scale),
    scale: view.scale,
  };
}

// The origin is the center of the usable canvas. Keep the point under the cursor fixed.
export function zoomAt(view: View, scale: number, anchor: Point): View {
  const next = Math.max(minScale, Math.min(maxScale, scale));
  const ratio = next / view.scale;
  return {
    x: anchor.x + (view.x - anchor.x) * ratio,
    y: anchor.y + (view.y - anchor.y) * ratio,
    scale: next,
  };
}
