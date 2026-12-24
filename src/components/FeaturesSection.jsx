import React, { useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { FEATURES_BY_LANG } from '../data/features';
import ScreenshotFrame from './ScreenshotFrame';

export default function FeaturesSection({ lang = 'ar', t }) {
  const features = FEATURES_BY_LANG[lang] || FEATURES_BY_LANG.ar;
  const [activeId, setActiveId] = useState(features[0].id);
  const current = features.find((f) => f.id === activeId) || features[0];

  return (
    <section id="fonctionnalites" className="py-16 sm:py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 mb-3">
            <Sparkles className="w-3.5 h-3.5" /> {t.features.badge}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t.features.title}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-lg">
            {t.features.subtitle}
          </p>
        </div>

        {/* Module Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 sm:mb-10">
          {features.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer border ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* Active Module Content + Screenshot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 rounded-3xl p-5 sm:p-8 border border-slate-200">
          <div className="lg:col-span-5 min-w-0 space-y-4 sm:space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-extrabold">
              {current.badge}
            </span>
            <h3 className="text-xl sm:text-3xl font-black text-slate-900 leading-tight">
              {current.title}
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {current.subtitle}
            </p>
            <ul className="space-y-3 pt-1">
              {current.points.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <ScreenshotFrame
              key={`${lang}-${current.id}`}
              src={current.screenshot}
              alt={current.title}
              label={current.screenshotLabel}
              labels={t.screenshot}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
