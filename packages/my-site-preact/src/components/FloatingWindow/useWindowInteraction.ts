import type { JSX } from "preact";
import { useLayoutEffect, useRef, useState } from "preact/hooks";
import {
  type Action,
  changeWindow,
  fitWindow,
  type Position,
  type WindowRect,
} from "./windowGeometry";

type Gesture = {
  id: number;
  action: Action;
  origin: Position;
  start: WindowRect;
};

function viewport() {
  return {
    width: document.documentElement.clientWidth,
    height: window.innerHeight,
  };
}

export function useWindowInteraction(position: Position) {
  const [rect, setRect] = useState(() =>
    fitWindow({ ...position, width: 400, height: 200 }, viewport()),
  );
  const gesture = useRef<Gesture | null>(null);

  useLayoutEffect(() => {
    function onResize() {
      gesture.current = null;
      setRect((current) => fitWindow(current, viewport()));
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  function update(e: PointerEvent) {
    const active = gesture.current;
    if (active?.id !== e.pointerId) return;
    const delta = {
      x: e.clientX - active.origin.x,
      y: e.clientY - active.origin.y,
    };
    setRect(changeWindow(active.start, active.action, delta, viewport()));
  }

  function cancel(e: PointerEvent) {
    if (gesture.current?.id === e.pointerId) gesture.current = null;
  }

  function handlers(action: Action): JSX.DOMAttributes<HTMLButtonElement> {
    return {
      onPointerDown(e) {
        if (e.button !== 0 || gesture.current) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        gesture.current = {
          id: e.pointerId,
          action,
          origin: { x: e.clientX, y: e.clientY },
          start: rect,
        };
      },
      onPointerMove: update,
      onPointerUp(e) {
        update(e);
        cancel(e);
      },
      onPointerCancel: cancel,
      onLostPointerCapture: cancel,
      onKeyDown(e) {
        if (gesture.current) return;
        const step = e.shiftKey ? 1 : 10;
        const x =
          e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
        const y =
          e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
        if (!x && !y) return;
        e.preventDefault();
        setRect((current) =>
          changeWindow(current, action, { x, y }, viewport()),
        );
      },
    };
  }
  return { rect, handlers };
}
