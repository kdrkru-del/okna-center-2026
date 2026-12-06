"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, ChevronDown, ChevronRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company_info";
import { useMeasurementModal } from "@/context/ModalContext";
import WhatsAppButton from "@/components/WhatsAppButton";
import MaxButton from "@/components/MaxButton";
import { usePathname } from "next/navigation";
import { isSalesPath } from "@/lib/salesPaths";

interface NavSubItem {
  label: string;
  href: string;
  desc?: string;
}

interface NavSection {
  id: string;
  label: string;
  href: string;
  items?: NavSubItem[];
  xlOnly?: boolean;
  wideOnly?: boolean;
}

export default function Header() {
  const { openMeasurementModal } = useMeasurementModal();
  // Страница продажи готовых окон: кнопки про покупку, а не про замер
  const isSales = isSalesPath(usePathname());
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const navSections: NavSection[] = [
    {
      id: "windows",
      label: "Окна",
      href: "/kupit_plastikovye_okna_vladivostok",
      items: [
        { label: "Продажа и доставка окон", href: "/kupit_plastikovye_okna_vladivostok", desc: "По всему Дальнему Востоку от завода" },
        { label: "Установка пластиковых окон", href: "/ustanovka_plastikovykh_okon_vo_vladivostokie", desc: "Монтаж по ГОСТ с гарантией по договору" },
        { label: "Замена старых окон", href: "/zamena_plastic_okon_vladivostok", desc: "Демонтаж и замена холодных рам" },
        { label: "Окна под дерево (ламинация)", href: "/okna_pod_derevo_vladivostok", desc: "Более 40 фактур дуба и ореха" },
        { label: "Окна для дачи", href: "/okna_dlya_dachi_vladivostok", desc: "Экономичные готовые решения от 4 000 ₽" },
        { label: "Профили Rehau, KBE, Funke", href: "/profil_dlya_okon", desc: "Обзор оригинальных немецких систем" },
        { label: "Жалюзи и рулонные шторы", href: "/ievro_zhaliuzi", desc: "Зебра, еврожалюзи точно в размер" },
      ],
    },
    {
      id: "balconies",
      label: "Балконы",
      href: "/osteklenie_balkona_vladivostok",
      items: [
        { label: "Остекление и утепление балконов и лоджий", href: "/osteklenie_balkona_vladivostok", desc: "Теплый ПВХ и раздвижной алюминий" },
        { label: "Лоджия под ключ", href: "/lodgia_pod_klyuch_vladivostok", desc: "Остекление, утепление и отделка" },
        { label: "Ремонт балконов (сварка/вынос)", href: "/riemont_balkonov_vo_vladivostokie", desc: "Усиление плиты, сварка парапета" },
        { label: "Ремонт лоджий (в комнату)", href: "/riemont_lodzhii_vo_vladivostokie", desc: "Трансформация в жилой кабинет" },
        { label: "Утепление лоджий и балконов", href: "/uteplenie_lodgiy_vladivostok", desc: "Изопинк, ПСБС, теплый пол" },
        { label: "Отделочные материалы", href: "/otdielochnyie_matierialy", desc: "МДФ, ПВХ-панели, утеплители" },
        { label: "Фасадные панели Ханьи", href: "/panieli_khani", desc: "Премиальная отделка камнем и кирпичом" },
        { label: "Виниловый сайдинг", href: "/vinilovyi_saidingh", desc: "Легкая ветрозащитная обшивка парапета" },
      ],
    },
    {
      id: "aluminum",
      label: "Алюминий",
      href: "/alyuminievye_okna_vladivostok",
      items: [
        { label: "Алюминиевые окна и витражи", href: "/alyuminievye_okna_vladivostok", desc: "Теплый и холодный профиль, RAL" },
        { label: "Двери и фасады ALT F50 / 150", href: "/aliuminiievyie_okna_i_dvieri", desc: "Входные группы, витражи, вентфасады" },
      ],
    },
    {
      id: "repairs",
      label: "Ремонт",
      href: "/remont-plastikovyh-okon",
    },
    {
      id: "prices",
      label: "Цены",
      href: "/ceny",
      items: [
        { label: "Окна с установкой", href: "/ustanovka_plastikovykh_okon_vo_vladivostokie", desc: "Монтаж по ГОСТ под ключ от 19 500 ₽" },
        { label: "Продажа и доставка окон", href: "/kupit_plastikovye_okna_vladivostok", desc: "По всему Дальнему Востоку от 14 000 ₽" },
        { label: "Остекление и утепление балконов", href: "/osteklenie_balkona_vladivostok", desc: "Теплый ПВХ и раздвижной алюминий от 55 000 ₽" },
        { label: "Лоджии под ключ", href: "/lodgia_pod_klyuch_vladivostok", desc: "Остекление, утепление, отделка от 79 000 ₽" },
        { label: "Ремонт и регулировка окон", href: "/remont-plastikovyh-okon", desc: "Регулировка створок, уплотнители от 250 ₽" },
        { label: "Окна для дачи", href: "/okna_dlya_dachi_vladivostok", desc: "Экономичные решения от 4 000 ₽" },
      ],
    },
    { id: "projects", label: "Работы", href: "/ghalierieia_rabot", xlOnly: true },
    {
      id: "company",
      label: "О компании",
      href: "/okonnaia_kompaniia_vladivostok",
      items: [
        { label: "О компании и производство", href: "/okonnaia_kompaniia_vladivostok", desc: "Собственный цех с 2004 года, ГОСТ" },
        { label: "Ключевые объекты и ЖК", href: "/klyuchevye-obekty", desc: "Крупные реализованные проекты компании" },
        { label: "Галерея выполненных работ", href: "/ghalierieia_rabot", desc: "Реальные объекты по Приморью" },
        { label: "Контакты и адреса офисов", href: "/contacts", desc: "Владивосток, Ильичева 29 / Уссурийск, Кирова 12" },
      ],
    },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-2xl border-b border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.06)] py-2 sm:py-2.5"
            : "bg-white/70 backdrop-blur-2xl border-b border-white/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)] py-2.5 sm:py-3"
        }`}
      >
        <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-5 xl:px-6 2xl:px-8">
          <div className="flex items-center justify-between gap-2 xl:gap-3 2xl:gap-4">
            {/* Left Group: Brand + Navigation adjacent */}
            <div className="flex items-center gap-2 lg:gap-2.5 xl:gap-3 2xl:gap-4 min-w-0">
              {/* Architectural Emblem & Brand */}
              <Link href="/" className="flex items-center gap-1.5 sm:gap-2.5 group shrink-0">
                <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-red-600 via-rose-600 to-red-700 flex items-center justify-center p-1.5 shadow-sm text-white shrink-0 group-hover:scale-105 transition-transform ring-1 ring-red-500/30">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <rect x="3" y="3" width="18" height="18" rx="2.5" />
                    <line x1="12" y1="3" x2="12" y2="21" strokeWidth="2" />
                    <line x1="3" y1="12" x2="21" y2="12" strokeWidth="2" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-[14px] sm:text-lg xl:text-[18px] font-black tracking-tight text-slate-950 uppercase leading-none group-hover:text-cyan-700 transition-colors drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] whitespace-nowrap">
                    ОКНА<span className="text-red-600">-</span>ЦЕНТР
                  </span>
                  <span className="hidden 2xl:flex text-[9px] text-slate-600 font-medium tracking-wide mt-0.5 items-center gap-1.5 drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Владивосток · Уссурийск · с 2004 г.
                  </span>
                </div>
              </Link>

              {/* Desktop Navigation immediately follows Brand */}
              <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0" aria-label="Основная навигация">
                {navSections.map((sec) => {
                  const responsiveClass = sec.xlOnly
                    ? "hidden xl:block"
                    : sec.wideOnly
                    ? "hidden 2xl:block"
                    : "";

                  return sec.items ? (
                    <div
                      key={sec.id}
                      className={`relative group ${responsiveClass}`}
                      onMouseEnter={() => setOpenDropdown(sec.id)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <Link
                        href={sec.href}
                        className="px-1.5 py-1.5 xl:px-2 2xl:px-2.5 text-[11.5px] xl:text-[12px] 2xl:text-[12.5px] font-semibold text-slate-900 hover:text-cyan-700 hover:bg-slate-100/60 transition-colors flex items-center gap-0.5 rounded-lg drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)] whitespace-nowrap"
                      >
                        <span>{sec.label}</span>
                        <ChevronDown className="w-3 h-3 opacity-60 group-hover:rotate-180 transition-transform" />
                      </Link>

                      {openDropdown === sec.id && (
                        <div className="absolute top-full left-0 w-80 pt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-200">
                          <div className="bg-white/98 backdrop-blur-2xl border border-slate-200/90 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.12)] p-2 space-y-1">
                            {sec.items.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="block p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                                onClick={() => setOpenDropdown(null)}
                              >
                                <div className="text-xs font-bold text-slate-950 group-hover/item:text-cyan-700 transition-colors">
                                  {item.label}
                                </div>
                                {item.desc && (
                                  <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                                    {item.desc}
                                  </div>
                                )}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={sec.id}
                      href={sec.href}
                      className={`px-1.5 py-1.5 xl:px-2 2xl:px-2.5 text-[11.5px] xl:text-[12px] 2xl:text-[12.5px] font-semibold text-slate-900 hover:text-cyan-700 hover:bg-slate-100/60 transition-colors rounded-lg drop-shadow-[0_1px_1px_rgba(255,255,255,0.7)] whitespace-nowrap ${responsiveClass}`}
                    >
                      {sec.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Right actions: Phone numbers & CTA */}
            <div className="flex items-center gap-2 sm:gap-2.5 2xl:gap-4 shrink-0">
              {/* Desktop phone numbers */}
              <div className="hidden lg:flex flex-col text-right justify-center space-y-0.5">
                <a
                  href="tel:+74232725725"
                  className="text-[11.5px] xl:text-[12px] 2xl:text-[12.5px] font-bold text-slate-950 hover:text-cyan-700 transition-colors flex items-center justify-end gap-1 whitespace-nowrap leading-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]"
                  title="Офис Владивосток: ул. Ильичева, 29, оф. 8"
                >
                  <span className="hidden 2xl:inline text-[10px] font-semibold text-slate-500">Владивосток:</span>
                  <span className="text-slate-950 hover:text-cyan-700 font-bold">8 (423) 2-725-725</span>
                </a>
                <a
                  href="tel:+79502800300"
                  className="text-[11px] xl:text-[11px] 2xl:text-[11.5px] font-bold text-slate-700 hover:text-cyan-700 transition-colors flex items-center justify-end gap-1 whitespace-nowrap leading-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]"
                  title="Офис Уссурийск: ул. Кирова, 12, оф. 202"
                >
                  <span className="hidden 2xl:inline text-[10px] font-semibold text-slate-500">Уссурийск:</span>
                  <span className="text-slate-700 hover:text-cyan-700 font-semibold">8 (950) 2-800-300</span>
                </a>
              </div>

              {/* Mobile phone call link: visible below lg */}
              <a
                href={`tel:${COMPANY_INFO.mainPhoneRaw}`}
                className="lg:hidden flex items-center gap-1 py-1.5 px-2 sm:px-2.5 rounded-xl bg-slate-100/90 hover:bg-slate-200/90 text-slate-950 font-bold text-[11px] sm:text-xs tracking-tight transition-colors border border-slate-200/80 shadow-2xs whitespace-nowrap"
              >
                <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-600 shrink-0" />
                <span className="hidden sm:inline">8 (423) </span>
                <span>2-725-725</span>
              </a>

              {/* Desktop quick messengers */}
              <div className="hidden xl:flex items-center gap-1.5 shrink-0">
                <WhatsAppButton placement="header_desktop" variant="header" />
                <MaxButton placement="header_desktop" variant="header" />
              </div>

              {/* Desktop CTA Button: Заявка на замер */}
              <button
                type="button"
                onClick={() => openMeasurementModal("Шапка сайта")}
                className="hidden lg:inline-flex px-3 py-2 2xl:px-4 2xl:py-2.5 bg-slate-950 hover:bg-cyan-700 text-white font-bold rounded-xl text-[11.5px] 2xl:text-xs uppercase tracking-wider shadow-sm hover:shadow-cyan-700/20 transition-all transform hover:-translate-y-0.5 whitespace-nowrap cursor-pointer shrink-0"
              >
                {isSales ? "Заказать окна" : "Заявка на замер"}
              </button>

              {/* Mobile Menu Text Button («Меню» without hamburger 3-lines icon) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation-panel"
                className={`lg:hidden px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl font-bold text-xs uppercase tracking-wider border transition-all cursor-pointer select-none whitespace-nowrap ${
                  mobileMenuOpen
                    ? "bg-slate-950 text-white border-slate-950 shadow-sm"
                    : "bg-white/90 hover:bg-white text-slate-950 border-slate-300/90 shadow-2xs backdrop-blur-md"
                }`}
              >
                Меню
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Fullscreen Navigation Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-panel"
            role="region"
            aria-label="Мобильное меню"
            className="lg:hidden fixed inset-x-0 top-full z-[60] bg-white/98 backdrop-blur-2xl border-b border-slate-200 max-h-[85vh] overflow-y-auto p-5 animate-in slide-in-from-top-2 duration-300 shadow-2xl"
          >
            <div className="space-y-3">
              {navSections.map((sec) => (
                <div key={sec.id} className="border-b border-slate-100 pb-2.5">
                  {sec.items ? (
                    <div>
                      <div className="flex items-center justify-between">
                        <Link
                          href={sec.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-base font-bold text-slate-950 uppercase tracking-wider block py-1"
                        >
                          {sec.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(mobileExpanded === sec.id ? null : sec.id)}
                          className="p-2 text-slate-500 hover:text-cyan-700"
                          aria-label={`Развернуть ${sec.label}`}
                          aria-expanded={mobileExpanded === sec.id}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileExpanded === sec.id ? "rotate-180 text-cyan-600" : ""
                            }`}
                          />
                        </button>
                      </div>
                      {mobileExpanded === sec.id && (
                        <div className="grid grid-cols-1 gap-1 pl-2 pt-1 pb-1 animate-in fade-in duration-150">
                          {sec.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="text-xs text-slate-600 hover:text-cyan-700 py-1.5 flex items-center justify-between border-l-2 border-slate-200 pl-3 hover:border-cyan-600 transition-colors"
                            >
                              <span>{item.label}</span>
                              <ChevronRight className="w-3.5 h-3.5 opacity-40 flex-shrink-0" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={sec.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-base font-bold text-slate-950 uppercase tracking-wider block py-1"
                    >
                      {sec.label}
                    </Link>
                  )}
                </div>
              ))}

              {/* Mobile Quick Action Buttons & Offices */}
              <div className="pt-3 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openMeasurementModal("Мобильное меню");
                  }}
                  className="block w-full text-center py-3.5 rounded-xl bg-slate-950 hover:bg-cyan-600 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md cursor-pointer"
                >
                  {isSales ? "Заказать окна с доставкой" : "Вызвать мастера на замер"}
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <WhatsAppButton placement="mobile_menu" variant="compact" className="justify-center py-2.5" />
                  <MaxButton placement="mobile_menu" variant="outline" className="justify-center py-2.5" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    href="tel:+74232725725"
                    className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-cyan-600" />
                    <span>Владивосток: 8 (423) 2-725-725</span>
                  </a>
                  <a
                    href="tel:+79502800300"
                    className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-cyan-600" />
                    <span>Уссурийск: 8 (950) 2-800-300</span>
                  </a>
                </div>

                <div className="pt-2 text-[11px] text-slate-500 text-center leading-relaxed font-normal">
                  <div>г. Владивосток, ул. Ильичева, 29, оф. 8</div>
                  <div>г. Уссурийск, ул. Кирова, 12, оф. 202</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
