import { createLocale } from "./common.ru";
import type { PreactTranslations } from "./preact.en";

export const preactRu: PreactTranslations = {
  ...createLocale("Preact"),
  infoWindow: {
    open: "Открыть окно с информацией",
    close: "Закрыть",
    move: "Переместить окно клавишами со стрелками",
    left: "Сдвинуть левую границу стрелками влево и вправо",
    right: "Сдвинуть правую границу стрелками влево и вправо",
    top: "Сдвинуть верхнюю границу стрелками вверх и вниз",
    bottom: "Сдвинуть нижнюю границу стрелками вверх и вниз",
  },
};
