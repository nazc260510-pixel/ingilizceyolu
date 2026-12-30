import { useMemo } from 'react';
import { BookOpen, Volume2, X } from 'lucide-react';
import type { GradeLevel } from '@/src/types/curriculum';
import { LISTENING_NORMAL_RATE, speakEnglish } from '@/src/utils/audio';
import { tokenizeTextWithGlossary, type GlossaryEntry } from '@/src/utils/glossary';

interface InteractiveGlossaryTextProps {
  text: string;
  entries: GlossaryEntry[];
  activeWord: GlossaryEntry | null;
  onSelectWord: (entry: GlossaryEntry) => void;
}

/**
 * Renders English text with dotted amber highlights on unit/grade target words.
 * Clicking a highlighted word reveals its Turkish meaning and pronunciation without
 * triggering parent click handlers (safe inside clickable story cards/lines).
 */
export function InteractiveGlossaryText({
  text,
  entries,
  activeWord,
  onSelectWord,
}: InteractiveGlossaryTextProps) {
  const tokens = useMemo(() => tokenizeTextWithGlossary(text, entries), [text, entries]);

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token.entry) {
          return <span key={idx}>{token.text}</span>;
        }
        const entry = token.entry;
        const isActive = activeWord?.word.toLowerCase() === entry.word.toLowerCase();
        return (
          <button
            key={`${idx}-${token.text}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectWord(entry);
            }}
            title={`${entry.word}: ${entry.tr}`}
            className={`inline rounded px-1 font-semibold underline decoration-dotted underline-offset-4 transition-colors cursor-pointer ${
              isActive
                ? 'bg-amber-200 text-amber-950 decoration-amber-700'
                : 'bg-amber-50 text-amber-900 decoration-amber-500 hover:bg-amber-100'
            }`}
          >
            {token.text}
          </button>
        );
      })}
    </>
  );
}

interface GlossaryDefinitionBoxProps {
  entry: GlossaryEntry | null;
  grade?: GradeLevel;
  onClear?: () => void;
  emptyText?: string;
  className?: string;
}

/**
 * Matching ReadingModule's amber glossary card: displays the selected English word,
 * optional phonetic pronunciation / part of speech, Turkish meaning, and audio playback.
 */
export function GlossaryDefinitionBox({
  entry,
  grade,
  onClear,
  emptyText = 'Kelime anlamı burada görünecek. Metindeki altı çizili vurgulu kelimelerden birine tıkla.',
  className = '',
}: GlossaryDefinitionBoxProps) {
  return (
    <div
      className={`rounded-2xl border border-amber-200 bg-amber-50/75 p-3.5 sm:p-4 transition-all ${className}`}
    >
      {entry ? (
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="text-sm font-bold text-amber-950">{entry.word}</span>
              {entry.pos && (
                <span className="text-[11px] font-medium text-amber-700/80">({entry.pos})</span>
              )}
              {entry.pronunciation && (
                <span className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-[11px] font-medium text-amber-800">
                  /{entry.pronunciation}/
                </span>
              )}
              <span className="text-amber-500">—</span>
              <span className="text-sm font-semibold text-amber-900">{entry.tr}</span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                speakEnglish(entry.word, LISTENING_NORMAL_RATE, undefined, undefined, { grade });
              }}
              aria-label={`${entry.word} telaffuzunu dinle`}
              title="Telaffuzu dinle"
              className="rounded-lg bg-white p-1.5 text-amber-800 shadow-2xs ring-1 ring-amber-200/70 hover:bg-amber-100 cursor-pointer"
            >
              <Volume2 className="h-4 w-4" />
            </button>
            {onClear && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClear();
                }}
                aria-label="Kelime açıklamasını kapat"
                title="Kapat"
                className="rounded-lg p-1.5 text-amber-700/80 hover:bg-amber-100 hover:text-amber-950 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-xs font-medium text-amber-900">
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>{emptyText}</span>
        </div>
      )}
    </div>
  );
}
