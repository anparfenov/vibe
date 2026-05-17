import type { ComponentChildren } from "preact";
import { createPortal, useRef, useState } from "preact/compat";
import styles from "./FloatingWindow.module.css";
import { useDraggablePosition } from "./useDraggablePosition";

type Position = { x: number; y: number };

type Props = {
  title: string;
  children: ComponentChildren;
  onClose: () => void;
  defaultPosition?: Position;
};

export function FloatingWindow({
  title,
  children,
  onClose,
  defaultPosition = { x: 80, y: 80 },
}: Props) {
  const [size, setSize] = useState({ width: 400, height: 200 });
  const callbackRef = useRef<((e: MouseEvent) => void) | null>(null);
  const positionRef = useRef<Position>({ x: 0, y: 0 });
  const sizeRef = useRef(size);
  const { pos, onDragStart, setPos } = useDraggablePosition(defaultPosition);
  const startPosRef = useRef<Position>(pos);

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape") onClose();
  }

  function onCloseMouseDown(e: MouseEvent) {
    e.stopPropagation();
  }

  function onChangeSizeStart(
    e: MouseEvent,
    direction: "left" | "right" | "top" | "bottom",
  ) {
    callbackRef.current = (e) => onChangeSize(e, direction);
    positionRef.current = { x: e.clientX, y: e.clientY };
    startPosRef.current = { ...pos };

    window.addEventListener("mousemove", callbackRef.current);
    window.addEventListener("mouseup", onChangeSizeEnd, { once: true });
  }

  // TODO: fix top and bottom
  function onChangeSize(
    e: MouseEvent,
    direction: "left" | "right" | "top" | "bottom",
  ) {
    if (!callbackRef.current) return;

    if (direction === "left") {
      const diff = positionRef.current.x - e.clientX;
      console.log("diff", diff);
      console.log("positionRef.current.x", positionRef.current.x);
      const newWidth = size.width + diff;
      sizeRef.current = { width: newWidth, height: size.height };
      const widthDiff = startPosRef.current.x - diff;
      console.log("widthDiff", widthDiff);
      console.log("newWidth", newWidth);
      if (newWidth < 100) return;
      setSize((s) => ({ ...s, width: newWidth }));
      setPos((p) => ({ ...p, x: widthDiff }));
    } else if (direction === "right") {
      const newWidth = size.width + e.clientX - positionRef.current.x;
      if (newWidth < 100) return;
      setSize((s) => ({ ...s, width: newWidth }));
    } else if (direction === "top") {
      const newHeight = size.height - positionRef.current.y + e.clientY;
      if (newHeight < 50) return;
      setSize((s) => ({ ...s, height: newHeight }));
    } else if (direction === "bottom") {
      const newHeight = size.height + positionRef.current.y - e.clientY;
      if (newHeight < 50) return;
      setSize((s) => ({ ...s, height: newHeight }));
    }
  }

  function onChangeSizeEnd(e: MouseEvent) {
    if (callbackRef.current) {
      window.removeEventListener("mousemove", callbackRef.current);
      callbackRef.current = null;
    }
  }

  const window_ = (
    <div
      class={styles.window}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        width: size.width,
        height: size.height,
      }}
      role="dialog"
      aria-modal="false"
      aria-label={title}
      onKeyDown={onKeyDown}
    >
      <div
        role="button"
        tabIndex={0}
        onMouseDown={(e) => onChangeSizeStart(e, "left")}
        class={styles.dragLeft}
      ></div>
      <div
        role="button"
        tabIndex={0}
        onMouseDown={(e) => onChangeSizeStart(e, "right")}
        class={styles.dragRight}
      ></div>
      <div
        role="button"
        tabIndex={0}
        onMouseDown={(e) => onChangeSizeStart(e, "top")}
        class={styles.dragTop}
      ></div>
      <div
        role="button"
        tabIndex={0}
        onMouseDown={(e) => onChangeSizeStart(e, "bottom")}
        class={styles.dragBottom}
      ></div>
      {/* biome-ignore lint/a11y/useSemanticElements: the draggable header is intentionally implemented as a div */}
      <div
        class={styles.header}
        onMouseDown={onDragStart}
        role="button"
        tabIndex={0}
        aria-label={`Drag ${title} window`}
      >
        <span class={styles.title}>{title}</span>
        <button
          type="button"
          class={styles.closeBtn}
          onMouseDown={onCloseMouseDown}
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>
      </div>
      <div class={styles.body}>{children}</div>
    </div>
  );

  return createPortal(window_, document.body);
}
