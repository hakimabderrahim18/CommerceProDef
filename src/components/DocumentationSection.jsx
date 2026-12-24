import React, { useState, useMemo } from 'react';
import { BookOpen, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { DOCS_BY_LANG } from '../data/docs';
import ScreenshotFrame from './ScreenshotFrame';

export default function DocumentationSection({ lang = 'ar', t }) {
  const isRTL = lang === 'ar';
  const docModules = DOCS_BY_LANG[lang] || DOCS_BY_LANG.ar;
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(docModules[0].id);

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return docModules;
    return docModules.filter(
      (doc) =>
        doc.title.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.steps.some((s) => s.toLowerCase().includes(q))
    );
  }, [query, docModules]);

  const activeDoc =
    filteredDocs.find((d) => d.id === selectedId) || filteredDocs[0] || docModules[0];

  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  return (
    <section id="documentation" className="py-16 sm:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 mb-3">
              <BookOpen className="w-3.5 h-3.5" /> {t.docs.badge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {t.docs.title}
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              {t.docs.subtitle}
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.docs.searchPlaceholder}
              className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar list */}
          <div className="lg:col-span-4 min-w-0 bg-white rounded-2xl border border-slate-200 p-3 space-y-1 shadow-xs">
            {filteredDocs.length === 0 ? (
              <p className="p-4 text-sm text-slate-500 text-center">
                {t.docs.emptySearch} « {query} ».
              </p>
            ) : (
              filteredDocs.map((doc) => {
                const isActive = doc.id === activeDoc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setSelectedId(doc.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-start text-sm font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate">{doc.title}</span>
                    <ChevronIcon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-white' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })
            )}
          </div>

          {/* Guide Details */}
          <div className="lg:col-span-8 min-w-0 bg-white rounded-3xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">{activeDoc.title}</h3>
              <p className="text-slate-600 text-sm sm:text-base mt-1">{activeDoc.summary}</p>
            </div>

            <ol className="space-y-3.5">
              {activeDoc.steps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"
                >
                  <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed pt-0.5">{step}</p>
                </li>
              ))}
            </ol>

            <ScreenshotFrame
              key={`${lang}-${activeDoc.id}`}
              src={activeDoc.screenshot}
              alt={activeDoc.title}
              label={`${t.docs.previewPrefix} ${activeDoc.title}`}
              labels={t.screenshot}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
