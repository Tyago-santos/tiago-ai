import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

function ExternalLink({
  href,
  children,
}: {
  href?: string;
  children?: React.ReactNode;
}) {
  const external = href?.startsWith('http');
  return (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      {children}
    </a>
  );
}

const AVATAR = 'https://avatars.githubusercontent.com/u/222115985?v=4';

/**
 * Mensagem no híbrido ChatGPT + GitHub:
 * pergunta em balão à direita, resposta em bloco com avatar e Markdown estilo GitHub.
 */
export function ChatMessage({ message }: { message: Message }) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-3xl rounded-br-md border border-line bg-subtle px-4 py-2.5 text-sm leading-relaxed text-heading">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3">
      <img
        src={AVATAR}
        alt=""
        className="mt-0.5 h-7 w-7 shrink-0 rounded-full border border-line bg-surface"
      />
      <div className="min-w-0 flex-1">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="text-sm font-semibold text-heading">Tiago AI</span>
          <span className="rounded-full border border-line px-1.5 py-px text-[10px] font-medium uppercase tracking-wide text-muted">
            IA
          </span>
        </div>
        <div className="chat-md text-sm leading-relaxed text-[#c9d1d9] break-words">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: ExternalLink }}>
            {message.content}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
