import { useState } from 'react';

export function FloatingChat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[360px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-line bg-canvas shadow-2xl">
          <div className="flex items-center justify-between border-b border-line bg-surface/80 px-4 py-2">
            <span className="text-sm font-semibold text-heading">🤖 Tiago AI</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-muted transition hover:text-heading"
              aria-label="Fechar chat"
            >
              ✕
            </button>
          </div>
          <iframe
            title="Tiago AI chat"
            src={`${window.location.origin}${window.location.pathname}#/chat`}
            className="h-[480px] w-full border-0 bg-canvas"
          />
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Fechar chat' : 'Abrir chat'}
        className="float-btn flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-2xl text-canvas shadow-lg transition hover:brightness-110"
      >
        💬
      </button>
    </div>
  );
}