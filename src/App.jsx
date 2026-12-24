import React, { useState, useEffect } from 'react';
import {
  Download,
  ShieldCheck,
  WifiOff,
  Printer,
  Headphones,
  CheckCircle2,
  Phone,
  MessageCircle,
  ChevronDown,
  Sparkles,
  Clock,
  KeyRound,
  ArrowLeft,
  ArrowRight,
  Globe,
  Menu,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from './config/siteConfig';
import { useLatestRelease } from './hooks/useLatestRelease';
import { TRANSLATIONS } from './data/translations';
import ScreenshotFrame from './components/ScreenshotFrame';
import FeaturesSection from './components/FeaturesSection';
import DocumentationSection from './components/DocumentationSection';

const ADVANTAGE_ICONS = [Clock, WifiOff, Printer, Headphones];

export default function App() {
  const release = useLatestRelease();
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('commercepro_web_lang');
      return saved === 'fr' ? 'fr' : 'ar';
    } catch {
      return 'ar';
    }
  });
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isRTL = lang === 'ar';
  const t = TRANSLATIONS[lang] || TRANSLATIONS.ar;
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('commercepro_web_lang', lang);
    } catch {}
  }, [lang, isRTL]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'fr' : 'ar'));
  };

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/logo.png"
              alt="CommercePro"
              className="w-9 h-9 rounded-xl shadow-sm object-cover"
            />
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-black text-lg tracking-tight text-slate-900" dir="ltr">
                  Commerce<span className="text-blue-600">Pro</span>
                </span>
                <span
                  dir="ltr"
                  className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-extrabold border border-blue-200"
                >
                  {release.version}
                </span>
              </div>
              <p className="text-[10px] font-semibold text-slate-500">
                {t.brandBy} {SITE_CONFIG.companyName}
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-bold text-slate-600">
            <a href="#fonctionnalites" className="hover:text-blue-600 transition whitespace-nowrap">
              {t.nav.features}
            </a>
            <a href="#documentation" className="hover:text-blue-600 transition whitespace-nowrap">
              {t.nav.docs}
            </a>
            <a href="#offres" className="hover:text-blue-600 transition whitespace-nowrap">
              {t.nav.offers}
            </a>
            <a href="#faq" className="hover:text-blue-600 transition whitespace-nowrap">
              {t.nav.faq}
            </a>
            <a href="#contact" className="hover:text-blue-600 transition whitespace-nowrap">
              {t.nav.contact}
            </a>
          </nav>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition cursor-pointer whitespace-nowrap"
              title="Changer de langue / تغيير اللغة"
            >
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              <span>{lang === 'ar' ? 'FR' : 'عربي'}</span>
            </button>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={release.downloadUrl}
              download
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 transition whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{t.nav.downloadShort}</span>
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-extrabold text-slate-700 bg-slate-100 border border-slate-200 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              <span>{lang === 'ar' ? 'FR' : 'عربي'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label={t.nav.menuLabel}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2.5 text-sm font-bold text-slate-700">
              <a href="#fonctionnalites" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.features}
              </a>
              <a href="#documentation" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.docs}
              </a>
              <a href="#offres" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.offers}
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.faq}
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                {t.nav.contact}
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                dir="ltr"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={release.downloadUrl}
                download
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-black text-white bg-blue-600"
              >
                <Download className="w-4 h-4" />
                <span>{t.nav.downloadFull} ({release.version})</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 bg-gradient-to-b from-white via-slate-50 to-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 min-w-0 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.2]">
                {t.hero.title}
              </h1>

              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
                <strong>CommercePro</strong> {t.hero.subtitlePrefix}{' '}
                <strong>{SITE_CONFIG.companyName}</strong> {t.hero.subtitleSuffix}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={release.downloadUrl}
                  download
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl text-sm sm:text-base font-black text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-600/25 transition"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  <span>{t.hero.ctaDownload} ({release.version})</span>
                </a>
                <a
                  href="#documentation"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm sm:text-base font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 transition"
                >
                  <span>{t.hero.ctaDocs}</span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Windows 10 / 11 (64-bit) • <span dir="ltr">{release.fileName}</span> (~{release.sizeMB} Mo) • {t.hero.metaEnd}
              </p>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <ScreenshotFrame
                src="/screenshots/dashboard.png"
                alt={`CommercePro — ${t.hero.previewLabel}`}
                label={`CommercePro ${release.version} — ${t.hero.previewLabel}`}
                labels={t.screenshot}
              />
            </div>
          </div>

          {/* Key Advantages Strip */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 sm:mt-16">
            {t.advantages.map((card, i) => {
              const Icon = ADVANTAGE_ICONS[i];
              const desc = card.desc
                ? card.desc
                : `${card.descPrefix} ${SITE_CONFIG.companyName} ${card.descMid} ${SITE_CONFIG.phoneDisplay}.`;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900">{card.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Features + Screenshots */}
      <FeaturesSection lang={lang} t={t} />

      {/* Client Documentation */}
      <DocumentationSection lang={lang} t={t} />

      {/* Offers & Trial Section */}
      <section id="offres" className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {t.offers.title}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              {t.offers.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Free Trial Card */}
            <div className="rounded-3xl p-6 sm:p-8 bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold mb-4">
                  {t.offers.trialBadge}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">{t.offers.trialTitle}</h3>
                <p className="text-sm text-slate-600 mt-2">{t.offers.trialDesc}</p>
                <div className="mt-5 text-3xl sm:text-4xl font-black text-slate-900">
                  {t.offers.trialPrice} <span className="text-sm font-semibold text-slate-500">{t.offers.trialUnit}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  {t.offers.trialPoints.map((pt, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={release.downloadUrl}
                download
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-black transition"
              >
                <Download className="w-4 h-4" />
                <span>{t.offers.trialCta}</span>
              </a>
            </div>

            {/* Full License Card */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white border border-blue-800 shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-extrabold mb-4">
                  {t.offers.proBadge}
                </span>
                <h3 className="text-xl sm:text-2xl font-black">{t.offers.proTitle}</h3>
                <p className="text-sm text-slate-300 mt-2">{t.offers.proDesc}</p>
                <div className="mt-5 flex items-center gap-2 text-lg font-bold text-blue-300">
                  <KeyRound className="w-5 h-5" />
                  <span>{t.offers.proKey}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  {t.offers.proPoints.map((pt, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.offers.proCta} ({SITE_CONFIG.phoneDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{t.faq.title}</h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">{t.faq.subtitle}</p>
          </div>

          <div className="space-y-3">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start font-bold text-slate-900 text-sm sm:text-base cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact / CTA Banner */}
      <section id="contact" className="py-14 sm:py-16 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black">{t.contact.title}</h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            {t.contact.subtitlePrefix} <strong>{SITE_CONFIG.companyName}</strong> {t.contact.subtitleSuffix}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-black text-sm hover:bg-slate-100 transition"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              <span dir="ltr">{t.contact.callBtn} {SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.contact.waBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white" dir="ltr">CommercePro {release.version}</span>
            <span>•</span>
            <span>© {new Date().getFullYear()} {SITE_CONFIG.companyName}</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#fonctionnalites" className="hover:text-white transition">
              {t.nav.features}
            </a>
            <a href="#documentation" className="hover:text-white transition">
              {t.nav.docs}
            </a>
            <a href={release.downloadUrl} download className="hover:text-white transition">
              {t.footer.download}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
