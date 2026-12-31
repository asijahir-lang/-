import { createPortal } from 'react-dom';
import { toBnNum, type LawMeta } from '../../data';
import { BOOK_THEMES, LawEmblemSvg } from './LawBookIcon';

interface BookOpen3DTransitionProps {
  law: LawMeta;
  sectionCount: number;
  closing?: boolean;
}

/**
 * Full-screen cinematic CSS 3D hardcover book-opening transition.
 * Swings the embossed leather front cover open around its stitched spine
 * while flipping two parchment leaves to reveal the title page.
 */
export function BookOpen3DTransition({
  law,
  sectionCount,
  closing = false,
}: BookOpen3DTransitionProps) {
  const theme = BOOK_THEMES[law.id];

  const content = (
    <div
      className={`book-open-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 ${
        closing ? 'book-open-backdrop-out' : ''
      }`}
      role="status"
      aria-live="polite"
      aria-label={`${law.nameBn} খোলা হচ্ছে`}
      data-testid="book-open-3d-stage"
    >
      <div className="perspective-deep flex flex-col items-center">
        <div
          className={`book-3d-stage-wrap preserve-3d relative ${
            closing ? 'book-3d-stage-close' : 'book-3d-stage-open'
          }`}
        >
          {/* Ground contact shadow */}
          <div className="book-open-ground-shadow" aria-hidden="true" />

          {/* Outer hardcover rim behind pages */}
          <div
            className="pointer-events-none absolute -inset-[3px] rounded-l-[7px] rounded-r-[16px]"
            style={{ backgroundColor: theme.spine, transform: 'translateZ(-5px)' }}
            aria-hidden="true"
          />

          {/* Back cover / inner right-hand title page base */}
          <div
            className="book-stage-base preserve-3d relative flex h-[284px] w-[212px] flex-col justify-between overflow-hidden rounded-l-[6px] rounded-r-[14px] border border-[#DFD6C0] bg-[#FAF6EC] p-5 text-[#1C2823] shadow-2xl sm:h-[324px] sm:w-[244px] sm:p-6 dark:border-[#3A4338] dark:bg-[#19231F] dark:text-[#ECF2EE]"
          >
            {/* Spine gutter crease shadow on left of inner page */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/18 via-black/5 to-transparent dark:from-black/45"
              aria-hidden="true"
            />
            {/* Ruled parchment page stack edge on right */}
            <div
              className="book-page-stack-edge pointer-events-none absolute inset-y-[3px] -right-[11px] w-[11px] rounded-r-[6px]"
              aria-hidden="true"
            />

            <div className="relative space-y-1.5 pl-2" style={{ transform: 'translateZ(1px)' }}>
              <div className="text-[10px] font-semibold tracking-wider text-[#8C6D2B] dark:text-[#DFBA67]">
                {law.category}
              </div>
              <div className="h-px w-12 bg-[#D6C79F] dark:bg-[#49574D]" />
              <div className="pt-1 font-serif-bn text-[11px] font-medium text-[#5B6861] dark:text-[#98A8A0]">
                {law.actNumber}
              </div>
            </div>

            <div className="relative space-y-2 pl-2" style={{ transform: 'translateZ(1px)' }}>
              <div className="font-serif-bn text-lg font-bold leading-snug text-[#18221E] sm:text-xl dark:text-[#F2F6F3]">
                {law.nameBn}
              </div>
              <div className="text-[11px] leading-snug text-[#596861] dark:text-[#98A8A0]">
                {law.nameEn}
              </div>
            </div>

            <div
              className="relative flex items-center justify-between border-t border-[#E6DEC8] pt-3 pl-2 text-[11px] font-medium text-[#596861] dark:border-[#2C3B35] dark:text-[#9BB0A6]"
              style={{ transform: 'translateZ(1px)' }}
            >
              <span className="font-mono-num">{toBnNum(sectionCount)}টি ধারা</span>
              <span className="font-mono-num">{toBnNum(law.pageCount)} পৃ. PDF</span>
            </div>
          </div>

          {/* Flipping parchment page leaf #2 (slight delay) */}
          <div
            className="book-stage-leaf book-stage-leaf-2 preserve-3d pointer-events-none absolute inset-y-[4px] left-[2px] right-[4px] origin-left rounded-l-[3px] rounded-r-[11px] border border-[#E5DEC9] bg-[#F7F2E4] dark:border-[#323E37] dark:bg-[#1E2A25]"
            aria-hidden="true"
          >
            <div className="flex h-full flex-col justify-center gap-2.5 px-6 opacity-50">
              <div className="h-1.5 w-3/4 rounded-full bg-[#C9BEA1] dark:bg-[#46574E]" />
              <div className="h-1.5 w-full rounded-full bg-[#D9D0B6] dark:bg-[#3A4A42]" />
              <div className="h-1.5 w-5/6 rounded-full bg-[#D9D0B6] dark:bg-[#3A4A42]" />
              <div className="h-1.5 w-2/3 rounded-full bg-[#D9D0B6] dark:bg-[#3A4A42]" />
            </div>
          </div>

          {/* Flipping parchment page leaf #1 */}
          <div
            className="book-stage-leaf book-stage-leaf-1 preserve-3d pointer-events-none absolute inset-y-[3px] left-[2px] right-[3px] origin-left rounded-l-[3px] rounded-r-[11px] border border-[#E2D9C2] bg-[#FCF8EE] dark:border-[#36443D] dark:bg-[#22302A]"
            aria-hidden="true"
          >
            <div className="flex h-full flex-col justify-center gap-2 px-6 opacity-55">
              <div className="h-1.5 w-2/3 rounded-full bg-[#BFA972] dark:bg-[#6E5C35]" />
              <div className="h-1.5 w-full rounded-full bg-[#D9D0B6] dark:bg-[#3A4A42]" />
              <div className="h-1.5 w-11/12 rounded-full bg-[#D9D0B6] dark:bg-[#3A4A42]" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#D9D0B6] dark:bg-[#3A4A42]" />
              <div className="h-1.5 w-3/5 rounded-full bg-[#D9D0B6] dark:bg-[#3A4A42]" />
            </div>
          </div>

          {/* Bound 3D Left Spine Wall */}
          <div
            className="book-stage-spine pointer-events-none absolute inset-y-0 left-0 w-[26px] origin-left rounded-l-[4px]"
            style={{
              background: `linear-gradient(90deg, ${theme.spine} 0%, ${theme.coverTo} 65%, ${theme.spine} 100%)`,
            }}
            aria-hidden="true"
          >
            <div
              className="absolute inset-x-0 top-[20%] h-0.5 opacity-45"
              style={{ backgroundColor: theme.foil }}
            />
            <div
              className="absolute inset-x-0 bottom-[20%] h-0.5 opacity-45"
              style={{ backgroundColor: theme.foil }}
            />
          </div>

          {/* Swinging 3D Front Hardcover */}
          <div
            className="book-stage-cover preserve-3d absolute inset-0 origin-left"
            aria-hidden="true"
          >
            {/* Outer embossed leather face */}
            <div
              className="backface-hidden absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-l-[6px] rounded-r-[14px] px-5 py-7 shadow-[0_18px_40px_rgba(0,0,0,0.45)] sm:px-6 sm:py-8"
              style={{
                background: `linear-gradient(145deg, ${theme.coverFrom} 0%, ${theme.coverTo} 100%)`,
              }}
            >
              {/* Left spine band */}
              <div
                className="absolute inset-y-0 left-0 w-[18px]"
                style={{ backgroundColor: theme.spine }}
              />
              {/* Stitched gold hinge groove */}
              <div
                className="absolute inset-y-0 left-[18px] w-px opacity-40"
                style={{ backgroundColor: theme.foil }}
              />
              {/* Inner gold-foil embossed frame */}
              <div
                className="pointer-events-none absolute inset-y-4 left-7 right-3.5 rounded-[7px] border opacity-45"
                style={{ borderColor: theme.foil }}
              />
              {/* Specular moving gloss sweep */}
              <div className="book-cover-gloss pointer-events-none absolute inset-0" />

              <div
                className="relative pl-3 text-[10px] font-semibold tracking-wider opacity-85"
                style={{ color: theme.foil }}
              >
                {law.actNumber}
              </div>

              <div className="relative flex flex-col items-center gap-3 pl-3">
                <div className="h-16 w-16 sm:h-20 sm:w-20">
                  <LawEmblemSvg lawId={law.id} color={theme.foil} />
                </div>
                <div
                  className="text-center font-serif-bn text-base font-bold leading-snug sm:text-lg"
                  style={{ color: theme.foil }}
                >
                  {law.shortName}
                </div>
              </div>

              <div
                className="relative pl-3 text-[10px] font-medium opacity-75"
                style={{ color: theme.foil }}
              >
                Law Study BD
              </div>
            </div>

            {/* Inner endpaper (back face of the swinging front cover) */}
            <div
              className="book-stage-endpaper backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-l-[14px] rounded-r-[6px] border border-[#D8CEB4] bg-[#F1EBD9] p-6 text-center dark:border-[#2E3C35] dark:bg-[#17211D]"
            >
              <div
                className="h-12 w-12 opacity-20"
                style={{ filter: 'grayscale(1)' }}
              >
                <LawEmblemSvg lawId={law.id} color="#18221E" />
              </div>
              <p className="mt-3 font-serif-bn text-xs font-medium text-[#596861] dark:text-[#98A8A0]">
                {law.category}
              </p>
              <p className="mt-1 text-[11px] text-[#7A8881] dark:text-[#7E9288]">
                অধ্যায় ও ধারা খুলছে...
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
}
