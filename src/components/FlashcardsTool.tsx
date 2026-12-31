import React, { useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, RotateCcw, Shuffle } from 'lucide-react';
import type { AutoTrackOptions } from '../lib/autoTrack';
import { FLASHCARD_DECKS, FLASHCARDS, type FlashcardDeck } from '../lib/prepContent';
import type { AppState } from '../types';

export const FlashcardsTool: React.FC<{
  state: AppState;
  onUpdate: (fn: (prev: AppState) => AppState) => void;
  onLogActivity: (opts: AutoTrackOptions, extra?: { silent?: boolean }) => void;
}> = ({ state, onUpdate, onLogActivity }) => {
  const [deck, setDeck] = useState<FlashcardDeck>(FLASHCARD_DECKS[0]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seed, setSeed] = useState(0);

  const cards = useMemo(() => {
    const list = FLASHCARDS.filter((c) => c.deck === deck);
    if (seed === 0) return list;
    return [...list].sort((a, b) => {
      const ha = (a.id.charCodeAt(a.id.length - 1) * 31 + seed * 17) % 97;
      const hb = (b.id.charCodeAt(b.id.length - 1) * 31 + seed * 17) % 97;
      return ha - hb;
    });
  }, [deck, seed]);

  const knownInDeck = cards.filter((c) => state.flashcardStatus[c.id] === 'known').length;
  const reviewInDeck = cards.filter((c) => state.flashcardStatus[c.id] === 'review').length;
  const card = cards[index] || cards[0];
  const cardState = card ? state.flashcardStatus[card.id] : undefined;

  const switchDeck = (next: FlashcardDeck) => {
    setDeck(next);
    setIndex(0);
    setFlipped(false);
  };

  const markCard = (status: 'known' | 'review') => {
    if (!card) return;
    onUpdate((prev) => ({
      ...prev,
      flashcardStatus: { ...prev.flashcardStatus, [card.id]: status },
    }));
    if (status === 'known') {
      onLogActivity(
        {
          category: 'study',
          label: `Mastered card: ${deck}`,
          detail: card.front.slice(0, 60),
          matchKeywords: ['revision', 'flashcard', deck],
        },
        { silent: true }
      );
    }
    setFlipped(false);
    setIndex((i) => (i + 1) % cards.length);
  };

  const resetDeck = () => {
    onUpdate((prev) => {
      const nextMap = { ...prev.flashcardStatus };
      for (const c of cards) delete nextMap[c.id];
      return { ...prev, flashcardStatus: nextMap };
    });
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto eh-no-scrollbar pb-1">
        {FLASHCARD_DECKS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => switchDeck(d)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              deck === d ? 'eh-accent-bg' : 'eh-surface-2 eh-muted hover:text-[var(--eh-text)]'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs eh-muted tabular-nums">
        <span>
          Card {index + 1} / {cards.length} · Mastered {knownInDeck} · To review {reviewInDeck}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 1);
              setIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1 hover:text-[var(--eh-text)] cursor-pointer"
          >
            <Shuffle size={13} /> Shuffle
          </button>
          <button
            type="button"
            onClick={resetDeck}
            className="inline-flex items-center gap-1 hover:text-[var(--eh-text)] cursor-pointer"
          >
            <RotateCcw size={13} /> Reset deck
          </button>
        </div>
      </div>

      <div className="h-1.5 rounded-full eh-surface-2 overflow-hidden">
        <div
          className="h-full eh-accent-bg rounded-full transition-all duration-300"
          style={{ width: `${Math.round((knownInDeck / cards.length) * 100)}%` }}
        />
      </div>

      {card && (
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="w-full min-h-[210px] p-6 sm:p-8 rounded-3xl eh-surface-2 border eh-border hover:border-[var(--eh-accent)]/50 transition-colors text-left flex flex-col justify-between gap-5 cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2 text-xs eh-muted">
            <span>{flipped ? 'Answer' : 'Question'} · {card.deck}</span>
            <span>{cardState === 'known' ? 'Mastered' : cardState === 'review' ? 'Needs review' : 'Tap to flip'}</span>
          </div>
          <p className={`text-lg sm:text-xl font-semibold leading-snug ${flipped ? 'eh-accent-text' : ''}`}>
            {flipped ? card.back : card.front}
          </p>
          <p className="text-xs eh-muted">
            {flipped ? 'Mark below to track recall and move on.' : 'Think of the answer first, then tap anywhere to reveal.'}
          </p>
        </button>
      )}

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label="Previous card"
          onClick={() => {
            setFlipped(false);
            setIndex((i) => (i - 1 + cards.length) % cards.length);
          }}
          className="min-h-[42px] min-w-[42px] rounded-xl eh-surface-2 flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex flex-1 justify-center gap-2">
          <button
            type="button"
            onClick={() => markCard('review')}
            className="flex-1 max-w-[170px] min-h-[42px] px-4 rounded-xl eh-surface-2 border eh-border hover:border-amber-500/50 text-xs font-semibold cursor-pointer"
          >
            Review Again
          </button>
          <button
            type="button"
            onClick={() => markCard('known')}
            className="flex-1 max-w-[170px] min-h-[42px] px-4 rounded-xl eh-accent-bg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Check size={14} /> Got It
          </button>
        </div>

        <button
          type="button"
          aria-label="Next card"
          onClick={() => {
            setFlipped(false);
            setIndex((i) => (i + 1) % cards.length);
          }}
          className="min-h-[42px] min-w-[42px] rounded-xl eh-surface-2 flex items-center justify-center cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};
