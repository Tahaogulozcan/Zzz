import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { CyberArticle } from '../data/articles';

interface ArticleModalProps {
  article: CyberArticle | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ArticleModal({ article, onClose, onPrev, onNext }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose, onPrev, onNext]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-zinc-800 bg-[#09090b] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-zinc-900 px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-zinc-400">
            <span className="text-rose-500 tabular-nums">{article.number}</span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span>{article.category}</span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span>{article.readTime}</span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span>{article.date}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Yazıyı kapat"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto px-6 py-7 sm:px-8 sm:py-9">
          <h2
            id="article-modal-title"
            className="font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl [text-wrap:balance]"
          >
            {article.title}
          </h2>

          <p className="mt-5 text-base font-medium leading-relaxed text-zinc-200 sm:text-lg">
            {article.lead}
          </p>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-zinc-400 sm:text-base">
            {article.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 border-t border-zinc-900 pt-6">
            <h3 className="font-display text-sm font-semibold text-white">Öne Çıkan Notlar</h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-300">
              {article.keyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono text-xs text-rose-500 tabular-nums pt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between gap-4 border-t border-zinc-900 bg-[#070709] px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Önceki Yazı</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            <span>Sonraki Yazı</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
