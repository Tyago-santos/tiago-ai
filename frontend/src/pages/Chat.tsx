import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChatInput } from '../components/ChatInput';
import { ChatMessage, type Message } from '../components/ChatMessage';
import { SuggestionChips } from '../components/SuggestionChips';
import { GitHubMark, IconSparkle } from '../components/icons';
import { fetchSuggestions, sendChatStream, type ChatTurn } from '../services/api';

const AVATAR = 'https://avatars.githubusercontent.com/u/222115985?v=4';

let idCounter = 0;
function nextId(): string {
  idCounter += 1;
  return `msg-${idCounter}`;
}

/**
 * Chat em coluna única: cabeçalho no estilo GitHub, área central de conversa
 * e composer em caixa no estilo ChatGPT.
 */
export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const scrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetchSuggestions()
      .then((items) => {
        if (!cancelled) setSuggestions(items);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (typeof el.scrollTo === 'function') {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    } else {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading]);

  async function handleSend() {
    const message = input.trim();
    if (!message || loading) return;

    const history: ChatTurn[] = messages.slice(-6).map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      content: item.content,
    }));

    const assistantId = nextId();
    setMessages((prev) => [
      ...prev,
      { id: nextId(), role: 'user', content: message },
      { id: assistantId, role: 'assistant', content: '' },
    ]);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      await sendChatStream(message, history, (fullText) => {
        setMessages((prev) =>
          prev.map((item) => (item.id === assistantId ? { ...item, content: fullText } : item)),
        );
      });
    } catch (err) {
      // remove o balão vazio se nada chegou; mantém o texto parcial se chegou algo
      setMessages((prev) => prev.filter((item) => !(item.id === assistantId && item.content === '')));
      setError(
        err instanceof Error
          ? err.message
          : 'Não foi possível responder agora. Tente novamente em instantes.',
      );
    } finally {
      setLoading(false);
    }
  }

  const lastMessage = messages[messages.length - 1];
  const waiting =
    loading && (!lastMessage || (lastMessage.role === 'assistant' && lastMessage.content === ''));

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <header className="shrink-0 border-b border-line bg-surface/70 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-3xl items-center gap-3 px-4">
          <Link
            to="/"
            aria-label="Voltar para a página inicial"
            className="text-heading transition hover:text-accent-blue"
          >
            <GitHubMark className="h-6 w-6" />
          </Link>

          <nav aria-label="Caminho do projeto" className="flex min-w-0 items-center gap-1.5 text-sm">
            <span className="hidden text-muted sm:inline">Tyago-santos</span>
            <span className="hidden text-line sm:inline">/</span>
            <span className="truncate font-semibold text-heading">tiago-ai</span>
            <span className="rounded-full border border-line px-2 py-px text-[10px] font-medium uppercase tracking-wide text-muted">
              chat
            </span>
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <span className="hidden items-center gap-1.5 text-xs text-muted sm:flex">
              <span className="inline-block h-2 w-2 rounded-full bg-accent-green" aria-hidden="true" />
              online
            </span>
            <a
              href="https://github.com/Tyago-santos"
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir perfil no GitHub"
              className="text-muted transition hover:text-heading"
            >
              <GitHubMark className="h-5 w-5" />
            </a>
            <img src={AVATAR} alt="Tiago Santos" className="h-7 w-7 rounded-full border border-line" />
          </div>
        </div>
      </header>

      <main ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-6 scroll-thin">
        <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col gap-6">
          {messages.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-5 py-6 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface text-accent-green">
                <IconSparkle className="h-6 w-6" />
              </span>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">
                  Tiago AI — Converse comigo
                </h1>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                  Pergunte sobre os projetos, tecnologias e a experiência de Tiago Santos. Exemplo:{' '}
                  <span className="text-accent-blue">“Quais projetos ele desenvolveu com IA?”</span>
                </p>
              </div>
              <SuggestionChips suggestions={suggestions} onSelect={setInput} />
            </div>
          ) : (
            messages
              .filter((message) => message.role === 'user' || message.content.length > 0)
              .map((message) => <ChatMessage key={message.id} message={message} />)
          )}

          {waiting && (
            <div role="status" className="flex items-center gap-2 text-sm text-muted">
              <span className="flex gap-1" aria-hidden="true">
                <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-accent-green [animation-delay:0ms]" />
                <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-accent-green [animation-delay:150ms]" />
                <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-accent-green [animation-delay:300ms]" />
              </span>
              Tiago AI está digitando
              <span className="animate-pulse">…</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-[#f85149]/40 bg-[#f85149]/10 px-3 py-2 text-sm text-[#ff7b72]"
            >
              {error}
            </div>
          )}
        </div>
      </main>

      <footer className="shrink-0 bg-canvas px-4 pb-4 pt-3">
        <div className="mx-auto w-full max-w-3xl">
          <ChatInput value={input} onChange={setInput} onSend={handleSend} disabled={loading} />
          <p className="mt-2 text-center text-[11px] text-muted">
            As respostas usam a base pública do perfil de Tiago Santos.
          </p>
        </div>
      </footer>
    </div>
  );
}
