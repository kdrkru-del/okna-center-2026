'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('okna_cookie_consent');
      if (!consent) {
        setShow(true);
      }
    } catch {}
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('okna_cookie_consent', 'accepted');
    } catch {}
    setShow(false);
  };

  if (!show) return null;

  return (
    <aside
      aria-label="Уведомление об использовании файлов cookie"
      // На телефонах баннер стоит над нижней панелью «Позвонить / WhatsApp / MAX / Замер» (md:hidden, ~65-70 px)
      // и не закрывает кнопки связи; на планшетах и ПК остаётся полосой внизу.
      className="fixed inset-x-3 bottom-[84px] md:inset-x-0 md:bottom-0 z-50 p-3 md:p-5 rounded-2xl md:rounded-none bg-slate-950/95 backdrop-blur-md text-slate-100 border border-slate-800 md:border-x-0 md:border-b-0 shadow-2xl transition-transform animate-fade-in"
    >
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-3 md:gap-4 text-xs">
        <p className="leading-snug md:leading-relaxed text-slate-300 text-left text-[11px] md:text-xs">
          <span className="md:hidden">Мы используем cookie и Яндекс.Метрику.{' '}</span>
          <span className="hidden md:inline">Мы используем файлы cookie и сервис веб-аналитики Яндекс.Метрика для технического обеспечения работы сайта, сбора статистики и улучшения пользовательского опыта в соответствии с Федеральным законом № 152-ФЗ. Ознакомьтесь с{' '}</span>
          <Link href="/privacy" className="text-cyan-400 hover:text-cyan-300 underline font-medium">
            <span className="md:hidden">Подробнее</span>
            <span className="hidden md:inline">Политикой конфиденциальности</span>
          </Link>.
        </p>
        <button
          onClick={handleAccept}
          className="shrink-0 px-4 py-2 md:px-6 md:py-2.5 bg-cyan-700 hover:bg-cyan-600 text-white font-bold rounded-xl text-[11px] md:text-xs uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
        >
          Принять и продолжить
        </button>
      </div>
    </aside>
  );
}
