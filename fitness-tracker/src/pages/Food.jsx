import React from 'react';
import { Apple, Download, ExternalLink } from 'lucide-react';
import { CALORIE_APP } from '../lib/features';

// Food tracking lives in a separate app for now; this page links to it.
export default function Food() {
  return (
    <div className="max-w-lg mx-auto px-4 pt-6 pb-8">
      <h1 className="text-2xl font-bold text-zinc-100">Food</h1>
      <p className="text-zinc-500 text-sm mt-1 mb-6">Calories and macros are tracked in a separate app.</p>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">
        <div className="bg-teal-900 rounded-2xl h-32 flex items-center justify-center mb-5">
          <Apple className="w-12 h-12 text-teal-300" aria-hidden />
        </div>
        <h2 className="text-xl font-bold text-zinc-100">{CALORIE_APP.name}</h2>
        <p className="text-zinc-400 text-sm mt-1 leading-relaxed">{CALORIE_APP.blurb}</p>

        <div className="flex items-center justify-between gap-3 mt-5">
          <a
            href={CALORIE_APP.aboutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-zinc-300 hover:text-zinc-100 text-sm font-semibold"
          >
            <ExternalLink className="w-4 h-4" aria-hidden />
            About
          </a>
          <a
            href={CALORIE_APP.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden />
            Get the app
          </a>
        </div>
      </div>
    </div>
  );
}
