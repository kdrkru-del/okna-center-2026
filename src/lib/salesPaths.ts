/**
 * Страница продажи готовых окон с доставкой по Приморью и ДФО.
 * На неё ведёт реклама «Продажа и доставка окон» (Владивосток, Приморье, Сахалин, Камчатка, Магадан).
 * Здесь формы — про покупку окон, а не про выезд замерщика.
 */
export const SALES_ROUTES = ["/kupit_plastikovye_okna_vladivostok"] as const;

export function isSalesPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const clean = pathname.replace(/\/+$/, "");
  return SALES_ROUTES.some((r) => clean === r || clean.startsWith(`${r}/`));
}

/** Города в форме покупки. Неизвестные городу контакты уходят на Владивосток (getCityContact). */
export const SALES_CITIES = [
  "Владивосток",
  "Артём",
  "Уссурийск",
  "Южно-Сахалинск",
  "Петропавловск-Камчатский",
  "Магадан",
  "Анадырь",
  "Другой город",
] as const;
