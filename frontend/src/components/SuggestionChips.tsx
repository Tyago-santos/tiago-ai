import { IconArrowRight } from './icons';

interface SuggestionChipsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
}

/** Sugestões em grade de cartões (ChatGPT) com visual de card do GitHub. */
export function SuggestionChips({ suggestions, onSelect }: SuggestionChipsProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-2 sm:grid-cols-2">
      {suggestions.map((suggestion) => (
        <button
          key={suggestion}
          type="button"
          onClick={() => onSelect(suggestion)}
          className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-left text-sm text-muted transition hover:-translate-y-px hover:border-accent-green/60 hover:bg-subtle hover:text-heading"
        >
          <span className="min-w-0">{suggestion}</span>
          <IconArrowRight className="h-4 w-4 shrink-0 text-muted transition group-hover:text-accent-green" />
        </button>
      ))}
    </div>
  );
}
