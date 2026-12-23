import React, { useState } from 'react';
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
  Menu,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from './config/siteConfig';
import { useLatestRelease } from './hooks/useLatestRelease';
import ScreenshotFrame from './components/ScreenshotFrame';
import FeaturesSection from './components/FeaturesSection';
import DocumentationSection from './components/DocumentationSection';

const FAQS = [
  {
    q: 'كيف تعمل الفترة التجريبية المجانية لمدة 3 أيام؟',
    a: 'بمجرد تحميل وتشغيل CommercePro لأول مرة على جهاز الكمبيوتر (Windows)، يتم تفعيل فترة تجريبية مجانية كاملة لمدة 3 أيام تلقائياً بدون بطاقة بنكية أو أي إعدادات.',
  },
  {
    q: 'هل تُحفظ بياناتي بعد شراء وتفعيل الترخيص النهائي؟',
    a: 'نعم، بنسبة 100%. جميع المنتجات، الزبائن، الفواتير، الديون والإعدادات التي أنشأتها خلال الأيام الثلاثة تبقى محفوظة كما هي عند إدخال مفتاح التفعيل.',
  },
  {
    q: 'هل يحتاج البرنامج إلى اتصال دائم بالإنترنت؟',
    a: 'لا. يعمل CommercePro محلياً بنسبة 100% على جهازك لسرعة فائقة وأمان تام. الإنترنت مطلوب فقط عند التحميل الأول أو عند رغبتك في تنزيل تحديث جديد.',
  },
  {
    q: 'ما هي الطابعات المدعومة؟',
    a: 'يدعم CommercePro جميع طابعات الوصولات الحرارية (80mm / 58mm مثل Xprinter وEpson)، طابعات ملصقات الباركود (XP-350B / XP-420B وغيرها)، بالإضافة إلى طابعات A4 العادية.',
  },
  {
    q: 'هل يتأثر الزبائن المفعلون مسبقاً بالتحديثات الجديدة؟',
    a: 'لا أبداً. جميع التراخيص المفعلة مسبقاً (مدى الحياة أو العروض الأخرى) تبقى فعالة دون أي تغيير، وتُمنح الفترة التجريبية فقط للتحميلات الجديدة غير المفعلة.',
  },
];

export default function App() {
  const release = useLatestRelease();
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 overflow-x-hidden">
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
                من تطوير {SITE_CONFIG.companyName}
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-bold text-slate-600">
            <a href="#fonctionnalites" className="hover:text-blue-600 transition whitespace-nowrap">
              المميزات
            </a>
            <a href="#documentation" className="hover:text-blue-600 transition whitespace-nowrap">
              دليل الاستخدام
            </a>
            <a href="#offres" className="hover:text-blue-600 transition whitespace-nowrap">
              التجربة والترخيص
            </a>
            <a href="#faq" className="hover:text-blue-600 transition whitespace-nowrap">
              الأسئلة الشائعة
            </a>
            <a href="#contact" className="hover:text-blue-600 transition whitespace-nowrap">
              اتصل بنا
            </a>
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition whitespace-nowrap"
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
              <span>تحميل (تجربة 3 أيام)</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="القائمة"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2.5 text-sm font-bold text-slate-700">
              <a href="#fonctionnalites" onClick={() => setMobileMenuOpen(false)}>
                المميزات
              </a>
              <a href="#documentation" onClick={() => setMobileMenuOpen(false)}>
                دليل الاستخدام
              </a>
              <a href="#offres" onClick={() => setMobileMenuOpen(false)}>
                التجربة والترخيص
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>
                الأسئلة الشائعة
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                اتصل بنا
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
                <span>تحميل CommercePro ({release.version})</span>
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
                <span>فترة تجريبية مجانية كاملة لمدة 3 أيام مفعلة تلقائياً</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.2]">
                سيّر صندوقك، مخزونك، زبائنك وأرباحك بكل بساطة واحترافية.
              </h1>

              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
                <strong>CommercePro</strong> هو برنامج سطح مكتب لنظام Windows من تطوير{' '}
                <strong>{SITE_CONFIG.companyName}</strong>، مخصص للمحلات، التجار وتجار الجملة: نقطة بيع سريعة (POS)، تسيير المخزون والباقات، ديون الزبائن، الموردين، الصيانة (SAV) وطباعة الوصولات والملصقات.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={release.downloadUrl}
                  download
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl text-sm sm:text-base font-black text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-xl shadow-blue-600/25 transition"
                >
                  <Download className="w-5 h-5 shrink-0" />
                  <span>تحميل مجاني ({release.version})</span>
                </a>
                <a
                  href="#documentation"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm sm:text-base font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 transition"
                >
                  <span>تصفح دليل الاستخدام</span>
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                Windows 10 / 11 (64-bit) • <span dir="ltr">{release.fileName}</span> (~{release.sizeMB} Mo) • بدون بطاقة بنكية • يعمل 100% بدون إنترنت
              </p>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <ScreenshotFrame
                src="/screenshots/dashboard.png"
                alt="لوحة التحكم CommercePro"
                label={`CommercePro ${release.version} — لوحة التحكم ومؤشرات الأداء`}
              />
            </div>
          </div>

          {/* Key Advantages Strip */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 sm:mt-16">
            {[
              {
                icon: Clock,
                title: 'تجربة مجانية 3 أيام',
                desc: 'تُفعل تلقائياً فور التثبيت لاختبار جميع مميزات البرنامج.',
              },
              {
                icon: WifiOff,
                title: 'بدون إنترنت وسريع جداً',
                desc: 'قاعدة بيانات محلية آمنة وسريعة بدون أي تقطعات.',
              },
              {
                icon: Printer,
                title: 'وصولات وملصقات باركود',
                desc: 'طباعة مباشرة على الطابعات الحرارية، A4 وطابعات الملصقات.',
              },
              {
                icon: Headphones,
                title: 'دعم ومرافقة مباشرة',
                desc: `دعم فني مباشر من ${SITE_CONFIG.companyName} على الرقم ${SITE_CONFIG.phoneDisplay}.`,
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <card.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">{card.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Features + Screenshots */}
      <FeaturesSection />

      {/* Client Documentation */}
      <DocumentationSection />

      {/* Offers & Trial Section */}
      <section id="offres" className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              جرّب البرنامج مجاناً قبل التفعيل
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              ابدأ فوراً بالفترة التجريبية المجانية لمدة 3 أيام، ثم انتقل إلى الترخيص الكامل مع الاحتفاظ بجميع بياناتك.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Free Trial Card */}
            <div className="rounded-3xl p-6 sm:p-8 bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold mb-4">
                  اكتشاف البرنامج
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">تجربة مجانية 3 أيام</h3>
                <p className="text-sm text-slate-600 mt-2">
                  تُفعل تلقائياً فور التحميل على أي جهاز Windows جديد.
                </p>
                <div className="mt-5 text-3xl sm:text-4xl font-black text-slate-900">
                  0 دج <span className="text-sm font-semibold text-slate-500">/ 3 أيام</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    جميع المميزات مفتوحة (POS، المخزون، الباقات، SAV…)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    بدون أي إعدادات أو بطاقة بنكية
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    الحفاظ على كل البيانات عند الترقية للترخيص الكامل
                  </li>
                </ul>
              </div>
              <a
                href={release.downloadUrl}
                download
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-black transition"
              >
                <Download className="w-4 h-4" />
                <span>تحميل التجربة المجانية</span>
              </a>
            </div>

            {/* Full License Card */}
            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white border border-blue-800 shadow-xl flex flex-col justify-between space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-extrabold mb-4">
                  الترخيص الرسمي
                </span>
                <h3 className="text-xl sm:text-2xl font-black">الترخيص الكامل CommercePro</h3>
                <p className="text-sm text-slate-300 mt-2">
                  تفعيل دائم على جهازك مع الدعم الفني والتحديثات المستمرة.
                </p>
                <div className="mt-5 flex items-center gap-2 text-lg font-bold text-blue-300">
                  <KeyRound className="w-5 h-5" />
                  <span>مفتاح تفعيل مخصص لجهازك</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    ترخيص مرتبط بجهازك (مدى الحياة أو حسب العرض)
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    مرافقة في التثبيت وضبط الطابعات
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    تحديثات بضغطة زر مباشرة من داخل البرنامج
                  </li>
                </ul>
              </div>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-sm font-black transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>اطلب ترخيصك الآن ({SITE_CONFIG.phoneDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">الأسئلة الشائعة</h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              كل ما تحتاج معرفته قبل البدء باستخدام CommercePro.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-right font-bold text-slate-900 text-sm sm:text-base cursor-pointer"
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
          <h2 className="text-2xl sm:text-3xl font-black">
            هل تحتاج إلى عرض توضيحي أو ترخيص لمتجرك؟
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            تواصل مع فريق <strong>{SITE_CONFIG.companyName}</strong> مباشرة عبر الهاتف أو واتساب للحصول على مفتاح التفعيل أو مرافقة مخصصة.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-900 font-black text-sm hover:bg-slate-100 transition"
            >
              <Phone className="w-4 h-4 text-blue-600" />
              <span dir="ltr">اتصل بنا: {SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>تواصل عبر واتساب</span>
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
              المميزات
            </a>
            <a href="#documentation" className="hover:text-white transition">
              دليل الاستخدام
            </a>
            <a href={release.downloadUrl} download className="hover:text-white transition">
              تحميل
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
