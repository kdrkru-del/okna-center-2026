/** Второе направление той же компании (ООО «Окна-Центр»): кондиционеры. */
export const KOND_SITE = {
  name: "Центр кондиционеров",
  url: "https://xn----dtbfccranzcdhectkw3ek.xn--p1ai/",
  domain: "центр-кондиционеров.рф",
  phone: "+7 (4232) 76-11-61",
  cities: "Владивосток, Артём, Уссурийск",
} as const;

/** Страницы, где внизу стоит блок про кондиционеры. Рекламные страницы продажи и ремонта сюда не добавлять. */
export const KOND_BLOCK_SLUGS: readonly string[] = [
  "ustanovka_plastikovykh_okon_vo_vladivostokie",
  "zamena_plastic_okon_vladivostok",
  "lodgia_pod_klyuch_vladivostok",
];

/** Страницы с карточками «Направления компании». */
export const DIRECTIONS_SLUGS: readonly string[] = ["okonnaia_kompaniia_vladivostok"];
