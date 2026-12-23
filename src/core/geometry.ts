import type { Layer } from "./model";

export type ResizeHandle = "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "nw";

export interface LayerTransform {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PointerDelta {
  dx: number;
  dy: number;
}

const MIN_SIZE = 2;

/** Move an object in page-relative percentage coordinates. */
export function moveLayer(
  layer: LayerTransform,
  delta: PointerDelta,
  bounds = 100,
): LayerTransform {
  return {
    ...layer,
    x: clamp(layer.x + delta.dx, -20, bounds),
    y: clamp(layer.y + delta.dy, -20, bounds),
  };
}

/** Resize from any of the eight handles while preserving the opposite edge. */
export function resizeLayer(
  layer: LayerTransform,
  handle: ResizeHandle,
  delta: PointerDelta,
  minSize = MIN_SIZE,
): LayerTransform {
  let { x, y, w, h } = layer;

  if (handle.includes("e")) w = Math.max(minSize, layer.w + delta.dx);
  if (handle.includes("s")) h = Math.max(minSize, layer.h + delta.dy);

  if (handle.includes("w")) {
    const nextWidth = Math.max(minSize, layer.w - delta.dx);
    x = layer.x + layer.w - nextWidth;
    w = nextWidth;
  }
  if (handle.includes("n")) {
    const nextHeight = Math.max(minSize, layer.h - delta.dy);
    y = layer.y + layer.h - nextHeight;
    h = nextHeight;
  }

  return { x, y, w, h };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
