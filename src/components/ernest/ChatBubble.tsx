import { useEffect, useRef } from 'react';
import { ConversationMessage } from '@/types/ernest';
import { Sparkles } from 'lucide-react';

interface ChatBubbleProps {
  message: ConversationMessage;
}

export const ChatBubble = ({ message }: ChatBubbleProps) => {
  const isErnest = message.sender === 'ernest';
  const text = message.text || '';
  const isCorrect = !isErnest && /✅/.test(text);
  const isIncorrect = !isErnest && /❌/.test(text);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;

    node.classList.remove('message-appear-active');
    const frame = requestAnimationFrame(() => {
      node.classList.add('message-appear-active');
    });

    return () => {
      cancelAnimationFrame(frame);
      node.classList.remove('message-appear-active');
    };
  }, [message.id, message.typing, message.text]);

  const bubbleBaseClass = isErnest
    ? 'chat-bubble-ernest'
    : isCorrect
      ? 'chat-bubble-user-correct'
      : isIncorrect
        ? 'chat-bubble-user-incorrect'
        : 'chat-bubble-user';

  return (
    <div
      ref={wrapperRef}
      className={`flex items-start gap-3 mb-4 message-appear will-change-transform-opacity ${
        isErnest ? 'justify-start' : 'justify-end'
      }`}
    >
      {isErnest && (
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-sky-100 to-blue-200 text-blue-600 shadow-sm ring-1 ring-primary/20 ${message.typing ? '' : 'animate-pulse'}`}>
          <Sparkles className="w-5 h-5" />
        </div>
      )}
      
      <div
        className={`${bubbleBaseClass} ${message.typing && isErnest ? 'chat-bubble-typing' : ''}`}
      >
        {message.typing ? (
          <div className="typing-dots" aria-label="En train d'écrire">
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
          </div>
        ) : (
          <p className="leading-relaxed whitespace-pre-line">{message.text}</p>
        )}
        {message.image && isErnest && (
          <img 
            src={message.image} 
            alt="Illustration de la conversation sur la cybersécurité" 
            className="mt-3 rounded-lg w-full max-w-md"
          />
        )}
      </div>

      {!isErnest && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white text-xl">
          👤
        </div>
      )}
    </div>
  );
};
