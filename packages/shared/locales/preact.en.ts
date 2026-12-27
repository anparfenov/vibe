import { createLocale } from "./common.en";

export const preactEn = {
  ...createLocale("Preact"),
  infoWindow: {
    open: "Open info window",
    close: "Close",
    move: "Move window with arrow keys",
    left: "Resize left edge with left and right arrows",
    right: "Resize right edge with left and right arrows",
    top: "Resize top edge with up and down arrows",
    bottom: "Resize bottom edge with up and down arrows",
  },
};

export type PreactTranslations = typeof preactEn;
