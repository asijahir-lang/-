import { Bookmark, Eye, EyeOff, FileText } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ALL_LAWS, ALL_VIVA, LAW_BY_ID, toBnNum, type LawId, type LawMeta, type VivaQuestion } from '../../data';

interface VivaViewProps {
  selectedLawId: LawId | 'all';
  onChangeLaw: (lawId: LawId | 'all') => void;
  globalSearch: string;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onOpenPdf: (law: LawMeta, page?: number) => void;
}

const CATEGORIES: Array<VivaQuestion['category'] | 'all'> = ['all', 'সংজ্ঞা', 'পার্থক্য', 'ব্যাখ্যা', 'তথ্য'];

export function VivaView({
  selectedLawId,
  onChangeLaw,
  globalSearch,
  bookmarkedIds,
  onToggleBookmark,
  onOpenPdf,
}: VivaViewProps) {
  const [category, setCategory] = useState<VivaQuestion['category'] | 'all'>('all');
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);
  const revealedSet = useMemo(() => new Set(revealedIds), [revealedIds]);
  const query = globalSearch.trim().toLowerCase();

  const filtered = useMemo(() => {
    return ALL_VIVA.filter((v) => {
      if (selectedLawId !== 'all' && v.lawId !== selectedLawId) return false;
      if (category !== 'all' && v.category !== category) return false;
      if (!query) return true;
      return (
        v.question.toLowerCase().includes(query) ||
        v.answer.toLowerCase().includes(query) ||
        v.sectionRef.toLowerCase().includes(query) ||
        LAW_BY_ID[v.lawId].nameBn.toLowerCase().includes(query)
      );
    });
  }, [selectedLawId, category, query]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-serif-bn text-xl font-bold text-[#18221E] sm:text-2xl dark:text-[#EDF2EF]">
            ৮. ভাইভা প্রস্তুতি ({toBnNum(ALL_VIVA.length)}টি প্রশ্নোত্তর)
          </h1>
          <p className="text-sm text-[#596861] dark:text-[#98A8A0]">
            নিজেকে যাচাই করতে উত্তর মনে মনে ভেবে “কার্ড উল্টে উত্তর দেখুন” চাপুন।
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setRevealedIds(revealedIds.length === filtered.length ? [] : filtered.map((f) => f.id))
          }
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#D4DCD7] bg-white px-3 text-xs font-medium text-[#18221E] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]"
        >
          {revealedIds.length === filtered.length && filtered.length > 0 ? (
            <>
              <EyeOff className="h-3.5 w-3.5" />
              <span>সব লুকান</span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" />
              <span>সব উত্তর দেখুন</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-col gap-2.5 rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[36px] rounded-lg border px-3 text-xs font-medium ${
                category === cat
                  ? 'border-[#9A7428] bg-[#9A7428] text-white dark:border-[#C99D4A] dark:bg-[#C99D4A] dark:text-[#18150D]'
                  : 'border-[#E3E7E3] text-[#4C5B54] dark:border-[#23332D] dark:text-[#A6B5AE]'
              }`}
            >
              {cat === 'all' ? 'সকল ধরন' : cat}
            </button>
          ))}
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => onChangeLaw('all')}
            className={`min-h-[36px] shrink-0 rounded-lg border px-3 text-xs font-medium ${
              selectedLawId === 'all'
                ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
                : 'border-[#E3E7E3] text-[#4C5B54] dark:border-[#23332D] dark:text-[#A6B5AE]'
            }`}
          >
            সকল আইন
          </button>
          {ALL_LAWS.map((law) => (
            <button
              key={law.id}
              type="button"
              onClick={() => onChangeLaw(law.id)}
              className={`min-h-[36px] shrink-0 rounded-lg border px-3 text-xs font-medium ${
                selectedLawId === law.id
                  ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
                  : 'border-[#E3E7E3] text-[#4C5B54] dark:border-[#23332D] dark:text-[#A6B5AE]'
              }`}
            >
              {law.shortName}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {filtered.map((item) => {
          const law = LAW_BY_ID[item.lawId];
          const isRevealed = revealedSet.has(item.id);
          const isBookmarked = bookmarkedSet.has(item.id);

          return (
            <div key={item.id} className="cv-auto flip-card-3d">
              <div className={`flip-card-inner ${isRevealed ? 'is-flipped' : ''}`}>
                {/* FRONT FACE: Question */}
                <article
                  aria-hidden={isRevealed}
                  className="flip-card-face plaque-3d flex flex-col rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs text-[#596861] dark:text-[#98A8A0]">
                      <span className="font-semibold text-[#0B4F3A] dark:text-[#34A882]">{law.shortName}</span>
                      <span> · {item.category} · {item.sectionRef} · পৃ. {toBnNum(item.pdfPage)}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        tabIndex={isRevealed ? -1 : 0}
                        onClick={() => onOpenPdf(law, item.pdfPage)}
                        aria-label="PDF পৃষ্ঠা"
                        className="btn-3d inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4DCD7] bg-white text-[#596861] dark:border-[#2E4039] dark:bg-[#172520] dark:text-[#98A8A0]"
                      >
                        <FileText className="icon-3d h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        tabIndex={isRevealed ? -1 : 0}
                        onClick={() => onToggleBookmark(item.id)}
                        aria-label="বুকমার্ক"
                        className={`btn-3d inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                          isBookmarked
                            ? 'border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:border-[#C99D4A] dark:bg-[#2A2416] dark:text-[#D4AB58]'
                            : 'border-[#D4DCD7] bg-white text-[#596861] dark:border-[#2E4039] dark:bg-[#172520] dark:text-[#98A8A0]'
                        }`}
                      >
                        <Bookmark className="icon-3d h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>

                  <h2 className="mt-2.5 font-serif-bn text-base font-bold leading-snug text-[#18221E] dark:text-[#EDF2EF]">
                    {item.question}
                  </h2>

                  <div className="mt-auto pt-3.5">
                    <button
                      type="button"
                      tabIndex={isRevealed ? -1 : 0}
                      onClick={() => toggleReveal(item.id)}
                      className="btn-3d group inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#0B4F3A] bg-[#F6FBF8] text-xs font-semibold text-[#0B4F3A] hover:bg-[#E7F4ED] dark:border-[#34A882] dark:bg-[#12261F] dark:text-[#6EE0B8] dark:hover:bg-[#173228]"
                    >
                      <Eye className="icon-3d h-4 w-4" />
                      <span>কার্ড উল্টে উত্তর দেখুন</span>
                    </button>
                  </div>
                </article>

                {/* BACK FACE: Answer */}
                <article
                  aria-hidden={!isRevealed}
                  className="flip-card-face flip-card-back plaque-3d flex flex-col rounded-2xl border border-[#0B4F3A]/40 bg-[#F2F8F5] p-4 dark:border-[#34A882]/45 dark:bg-[#12241D]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-semibold text-[#0B4F3A] dark:text-[#6EE0B8]">
                      উত্তর · {law.shortName} · {item.sectionRef}
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        tabIndex={isRevealed ? 0 : -1}
                        onClick={() => onOpenPdf(law, item.pdfPage)}
                        aria-label="PDF পৃষ্ঠা"
                        className="btn-3d inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#B9D6C9] bg-white text-[#0B4F3A] dark:border-[#2C5244] dark:bg-[#172B23] dark:text-[#86C9AE]"
                      >
                        <FileText className="icon-3d h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        tabIndex={isRevealed ? 0 : -1}
                        onClick={() => onToggleBookmark(item.id)}
                        aria-label="বুকমার্ক"
                        className={`btn-3d inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                          isBookmarked
                            ? 'border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:border-[#C99D4A] dark:bg-[#2A2416] dark:text-[#D4AB58]'
                            : 'border-[#B9D6C9] bg-white text-[#0B4F3A] dark:border-[#2C5244] dark:bg-[#172B23] dark:text-[#86C9AE]'
                        }`}
                      >
                        <Bookmark className="icon-3d h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 font-serif-bn text-sm leading-relaxed text-[#142B22] dark:text-[#E1F3EB]">
                    {item.answer}
                  </p>

                  <div className="mt-auto pt-3.5">
                    <button
                      type="button"
                      tabIndex={isRevealed ? 0 : -1}
                      onClick={() => toggleReveal(item.id)}
                      className="btn-3d inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#B9D6C9] bg-white text-xs font-medium text-[#0B4F3A] hover:bg-[#EAF4EF] dark:border-[#2C5244] dark:bg-[#172B23] dark:text-[#86C9AE]"
                    >
                      <EyeOff className="icon-3d h-4 w-4" />
                      <span>প্রশ্নে ফিরে যান</span>
                    </button>
                  </div>
                </article>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
