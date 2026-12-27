import type { ComponentChildren } from "preact";
import { createPortal } from "preact/compat";
import { useLayoutEffect, useRef } from "preact/hooks";
import { useTranslations } from "../../i18n/i18n";
import styles from "./FloatingWindow.module.css";
import { useWindowInteraction } from "./useWindowInteraction";
import { edges, type Position } from "./windowGeometry";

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
  const labels = useTranslations().infoWindow;
  const { rect, handlers } = useWindowInteraction(defaultPosition);
  const closeButton = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    closeButton.current?.focus();
  }, []);

  useLayoutEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && !e.defaultPrevented) onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return createPortal(
    <div
      class={styles.window}
      style={{
        transform: `translate(${rect.x}px, ${rect.y}px)`,
        width: rect.width,
        height: rect.height,
      }}
      role="dialog"
      aria-label={title}
    >
      <div class={styles.header}>
        <button
          type="button"
          class={styles.title}
          aria-label={labels.move}
          {...handlers("move")}
        >
          {title}
        </button>
        <button
          type="button"
          ref={closeButton}
          class={styles.closeBtn}
          onClick={onClose}
          aria-label={labels.close}
        >
          ✕
        </button>
      </div>
      <div class={styles.body}>{children}</div>
      {edges.map((edge) => (
        <button
          key={edge}
          type="button"
          aria-label={labels[edge]}
          class={styles.handle}
          data-edge={edge}
          {...handlers(edge)}
        />
      ))}
    </div>,
    document.body,
  );
}
