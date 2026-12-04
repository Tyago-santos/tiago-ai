import { useEffect, useRef } from 'react';
import { IconArrowUp } from './icons';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
}

/** Composer no estilo ChatGPT, com o visual de caixa do GitHub. */
export function ChatInput({ value, onChange, onSend, disabled = false }: ChatInputProps) {
  const canSend = value.trim().length > 0 && !disabled;
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // caixa de texto cresce junto com o texto
  useEffect(() => {
    const element = textareaRef.current;
    if (!element) return;
    element.style.height = 'auto';
    element.style.height = `${Math.min(element.scrollHeight, 176)}px`;
  }, [value]);

  function submit() {
    if (canSend) onSend();
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <div className="rounded-2xl border border-line bg-surface px-3 py-2 shadow-[0_8px_24px_rgba(1,4,9,0.6)] transition focus-within:border-accent-green/70">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Escreva sua pergunta sobre Tiago…"
          rows={2}
          aria-label="Sua pergunta"
          className="max-h-44 min-h-[44px] w-full resize-none bg-transparent px-1 py-1.5 text-sm text-heading placeholder:text-muted focus:outline-none"
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              submit();
            }
          }}
        />

        <div className="mt-1 flex items-center justify-between gap-3">
          <p className="hidden text-[11px] text-muted sm:block">
            <kbd className="rounded border border-line bg-subtle px-1 py-px text-[10px]">Enter</kbd>{' '}
            envia ·{' '}
            <kbd className="rounded border border-line bg-subtle px-1 py-px text-[10px]">Shift</kbd>+
            <kbd className="rounded border border-line bg-subtle px-1 py-px text-[10px]">Enter</kbd>{' '}
            quebra linha
          </p>

          <button
            type="submit"
            disabled={!canSend}
            aria-label="Enviar mensagem"
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-full bg-btn text-white transition hover:bg-btn-hover disabled:cursor-not-allowed disabled:bg-subtle disabled:text-muted"
          >
            <IconArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </form>
  );
}
