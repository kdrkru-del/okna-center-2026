import React from "react";
import { ArrowUpRight, AppWindow, Wind } from "lucide-react";
import { KOND_SITE } from "@/data/sisterSite";
import { COMPANY_INFO } from "@/data/company_info";

/**
 * Связка с сайтом кондиционеров. Клики по ссылкам с data-sister-site
 * уходят целью click_sister_site (YandexMetrika.tsx).
 * Телефон кондиционеров — текстом, без tel:, чтобы не засчитывался в цель «клик по телефону» окон.
 */
function SisterLink({ placement, className, children }: { placement: string; className: string; children: React.ReactNode }) {
  return (
    <a href={KOND_SITE.url} target="_blank" rel="noopener" data-sister-site={placement} className={className}>
      {children}
    </a>
  );
}

/** Строка в подвале на всех страницах. */
export function SisterFooterLine() {
  return (
    <div className="mb-8 text-xs sm:text-sm text-slate-600">
      Наше направление: кондиционеры с установкой —{" "}
      <SisterLink placement="footer" className="font-semibold text-cyan-800 underline underline-offset-2 hover:text-slate-900 transition-colors">
        {KOND_SITE.domain}
      </SisterLink>
    </div>
  );
}

/** Блок внизу страниц установки, замены и лоджий. */
export function SisterServiceBlock() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200/80">
      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-5">
        <div className="w-12 h-12 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0">
          <Wind className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight mb-1">Нужен ещё и кондиционер?</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Место под кондиционер лучше продумать до отделки. Подберём и установим: {KOND_SITE.cities}.
          </p>
        </div>
        <SisterLink
          placement="service_block"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-semibold hover:border-cyan-500 hover:text-cyan-700 transition-colors shrink-0"
        >
          <span>Смотреть кондиционеры</span>
          <ArrowUpRight className="w-4 h-4" />
        </SisterLink>
      </div>
    </section>
  );
}

/** Карточки «Направления компании»: контакты и «О компании». */
export function CompanyDirections() {
  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Направления компании</h2>
          <p className="text-sm text-slate-600 mt-2">{COMPANY_INFO.shortLegalName}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col gap-3">
            <AppWindow className="w-7 h-7 text-cyan-600" />
            <h3 className="text-lg font-bold text-slate-900">Окна Центр</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Окна, балконы и лоджии. Работаем с 2004 года.</p>
            <a href={`tel:${COMPANY_INFO.mainPhoneRaw}`} className="text-sm font-semibold text-slate-900 hover:text-cyan-700 transition-colors">
              {COMPANY_INFO.mainPhone}
            </a>
            <span className="mt-auto pt-2 text-xs text-slate-500">Вы на этом сайте</span>
          </div>
          <SisterLink
            placement="directions"
            className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-cyan-400 hover:shadow-md transition-all flex flex-col gap-3 group"
          >
            <Wind className="w-7 h-7 text-cyan-600" />
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">{KOND_SITE.name}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">Кондиционеры с установкой: {KOND_SITE.cities}.</p>
            <span className="text-sm font-semibold text-slate-900">{KOND_SITE.phone}</span>
            <span className="mt-auto pt-2 text-xs font-semibold text-cyan-700 inline-flex items-center gap-1">
              {KOND_SITE.domain} <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </SisterLink>
        </div>
      </div>
    </section>
  );
}
