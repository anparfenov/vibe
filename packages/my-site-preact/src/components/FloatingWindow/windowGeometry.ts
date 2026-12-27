export type Position = { x: number; y: number };
type Size = { width: number; height: number };
export type WindowRect = Position & Size;
export const edges = ["left", "right", "top", "bottom"] as const;
export type Action = "move" | (typeof edges)[number];

const minWidth = 280;
const minHeight = 120;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function fitWindow(rect: WindowRect, viewport: Size): WindowRect {
  const width = clamp(rect.width, minWidth, viewport.width);
  const height = clamp(rect.height, minHeight, viewport.height);
  return {
    width,
    height,
    x: clamp(rect.x, 0, viewport.width - width),
    y: clamp(rect.y, 0, viewport.height - height),
  };
}

export function changeWindow(
  start: WindowRect,
  action: Action,
  delta: Position,
  viewport: Size,
): WindowRect {
  const rect = fitWindow(start, viewport);
  const right = rect.x + rect.width;
  const bottom = rect.y + rect.height;
  switch (action) {
    case "move":
      return fitWindow(
        { ...rect, x: rect.x + delta.x, y: rect.y + delta.y },
        viewport,
      );
    case "left": {
      const width = clamp(rect.width - delta.x, minWidth, right);
      return { ...rect, width, x: right - width };
    }
    case "right":
      return {
        ...rect,
        width: clamp(rect.width + delta.x, minWidth, viewport.width - rect.x),
      };
    case "top": {
      const height = clamp(rect.height - delta.y, minHeight, bottom);
      return { ...rect, height, y: bottom - height };
    }
    case "bottom":
      return {
        ...rect,
        height: clamp(
          rect.height + delta.y,
          minHeight,
          viewport.height - rect.y,
        ),
      };
  }
}
