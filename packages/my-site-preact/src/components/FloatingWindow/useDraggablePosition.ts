import { useEffect, useRef, useState } from "preact/hooks";

type Position = { x: number; y: number };

type DragOrigin = { mx: number; my: number; px: number; py: number };

export function useDraggablePosition(defaultPosition: Position) {
  const [pos, setPos] = useState<Position>(defaultPosition);
  const dragOrigin = useRef<DragOrigin | null>(null);
  const prevPos = useRef<Position>(defaultPosition);
  const frameId = useRef<number | null>(null);
  const pendingEvent = useRef<MouseEvent | null>(null);

  useEffect(() => {
    // TODO: add screen boundaries
    function updatePosition(e: MouseEvent) {
      if (!dragOrigin.current) return;
      const { mx, my, px, py } = dragOrigin.current;
      const x = px + e.clientX - mx;
      const y = py + e.clientY - my;

      console.log("e.clientX", e.clientX, "e.clientY", e.clientY);

      const newPos = { x, y };

      if (x < 0) {
        newPos.x = 0;
      }
      if (y < 0) {
        newPos.y = 0;
      }
      if (x > window.innerWidth) {
        newPos.x = window.innerWidth;
      }
      if (y > window.innerHeight - 145) {
        newPos.y = window.innerHeight - 145;
      }

      setPos(newPos);
      prevPos.current = newPos;
    }

    function flushPendingPosition() {
      frameId.current = null;
      if (!pendingEvent.current) return;
      updatePosition(pendingEvent.current);
      pendingEvent.current = null;
    }

    function onMouseMove(e: MouseEvent) {
      pendingEvent.current = e;
      if (frameId.current !== null) return;
      frameId.current = window.requestAnimationFrame(flushPendingPosition);
    }

    function onMouseUp() {
      dragOrigin.current = null;
      pendingEvent.current = null;
      if (frameId.current !== null) {
        window.cancelAnimationFrame(frameId.current);
        frameId.current = null;
      }
    }

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      if (frameId.current !== null) {
        window.cancelAnimationFrame(frameId.current);
      }
    };
  }, []);

  function onDragStart(e: MouseEvent) {
    e.preventDefault();
    dragOrigin.current = { mx: e.clientX, my: e.clientY, px: pos.x, py: pos.y };
  }

  return { pos, onDragStart, setPos };
}
