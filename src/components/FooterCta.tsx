"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isSalesPath } from "@/lib/salesPaths";
import { useMeasurementModal } from "@/context/ModalContext";

const CTA_CLASS =
  "inline-block px-4 py-2.5 bg-slate-900 hover:bg-black text-white rounded-xl text-xs uppercase font-bold tracking-wide transition-colors shadow-sm";

/** Кнопка в подвале. На странице продажи готовых окон — заказ окон (форма покупки), на остальных — замер. */
export default function FooterCta() {
  const pathname = usePathname();
  const { openMeasurementModal } = useMeasurementModal();

  if (isSalesPath(pathname)) {
    return (
      <button
        type="button"
        onClick={() => openMeasurementModal("Подвал сайта")}
        className={`${CTA_CLASS} cursor-pointer`}
      >
        Заказать окна с доставкой
      </button>
    );
  }

  return (
    <Link href="/zaiavka_na_uslughi_kompanii_oknatsientr" className={CTA_CLASS}>
      Вызвать мастера на замер
    </Link>
  );
}
