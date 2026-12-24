import React, { useState } from 'react';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';

export default function ScreenshotFrame({ src, alt, label, labels = {}, className = '' }) {
  const [missing, setMissing] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <div
        className={`group relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-xl ${className}`}
      >
        {/* Window Chrome Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800 gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80 shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shrink-0" />
            <span className="mx-2 text-[11px] font-medium text-slate-400 truncate">
              {label || alt}
            </span>
          </div>
          {!missing && (
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer shrink-0"
              title={labels.zoom || 'Zoom'}
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {!missing ? (
          <div
            className="relative bg-slate-950 cursor-zoom-in"
            onClick={() => setZoomed(true)}
          >
            <img
              src={src}
              alt={alt}
              onError={() => setMissing(true)}
              className="w-full h-auto object-cover block"
            />
          </div>
        ) : (
          <div className="aspect-[16/10] bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-3 text-blue-400">
              <ImageIcon className="w-7 h-7" />
            </div>
            <p className="text-sm font-bold text-white mb-1">{label || alt}</p>
            <p className="text-xs text-slate-400 max-w-sm">
              {labels.placeholderStart || ''}{' '}
              <code dir="ltr" className="px-1.5 py-0.5 rounded bg-slate-950 text-blue-300 font-mono text-[11px]">
                public{src}
              </code>{' '}
              {labels.placeholderEnd || ''}
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {zoomed && !missing && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomed(false)}
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            className="absolute top-4 end-4 p-2 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition cursor-pointer"
            aria-label={labels.close || 'Close'}
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={src}
            alt={alt}
            className="max-w-6xl w-full max-h-[90vh] object-contain rounded-xl shadow-2xl border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
