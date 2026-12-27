import { describe, expect, it } from "vitest";
import { changeWindow, edges, fitWindow } from "./windowGeometry";

const viewport = { width: 800, height: 600 };
const start = { x: 80, y: 80, width: 400, height: 200 };

describe("window geometry", () => {
  it.each([
    ["left", { x: 100, width: 380 }],
    ["right", { width: 420 }],
    ["top", { y: 100, height: 180 }],
    ["bottom", { height: 220 }],
  ] as const)("moves only the %s edge", (edge, changes) => {
    expect(changeWindow(start, edge, { x: 20, y: 20 }, viewport)).toEqual({
      ...start,
      ...changes,
    });
  });

  it("keeps the opposite edge fixed at minimum size", () => {
    const delta = { x: 900, y: 900 };
    expect(changeWindow(start, "left", delta, viewport)).toEqual({
      ...start,
      x: 200,
      width: 280,
    });
    expect(changeWindow(start, "top", delta, viewport)).toEqual({
      ...start,
      y: 160,
      height: 120,
    });
  });

  it("keeps the entire window visible when dragged", () => {
    expect(changeWindow(start, "move", { x: 900, y: 900 }, viewport)).toEqual({
      ...start,
      x: 400,
      y: 400,
    });
    expect(changeWindow(start, "move", { x: -900, y: -900 }, viewport)).toEqual(
      { ...start, x: 0, y: 0 },
    );
  });

  it.each(edges)("bounds the %s edge even on tiny screens", (edge) => {
    const tiny = { width: 240, height: 100 };
    expect(changeWindow(start, edge, { x: 900, y: -900 }, tiny)).toEqual({
      ...tiny,
      x: 0,
      y: 0,
    });
  });

  it("adjusts the initial position to fit a mobile viewport", () => {
    expect(fitWindow(start, { width: 375, height: 640 })).toEqual({
      ...start,
      x: 0,
      width: 375,
    });
  });
});
