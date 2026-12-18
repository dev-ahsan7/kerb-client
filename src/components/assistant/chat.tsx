'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUp, RotateCcw, X } from 'lucide-react';
import { AnswerText } from '@/components/assistant/answer-text';
import { BagFace } from '@/components/assistant/bag-face';
import { Button } from '@/components/ui/button';
import { DialogClose, DialogTitle } from '@/components/ui/dialog';
import { askAssistant } from '@/lib/assistant';
import type { ChatMessage } from '@/lib/types';

const examples = [
  'Where does a broken phone go?',
  'How is glass recycled?',
  'How do I book a pickup?',
  'How can I use less plastic?',
];

const maxLength = 500;

type ChatProps = {
  messages: ChatMessage[];
  onChange: (messages: ChatMessage[]) => void;
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
};

export function Chat({ messages, onChange, inputRef }: ChatProps) {
  const [text, setText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController>(null);

  // Keeps the newest question at the top, so a long answer is read from its start
  useEffect(() => {
    const list = listRef.current;
    const questions = list?.querySelectorAll<HTMLElement>('[data-question]');
    const newest = questions?.[questions.length - 1];
    if (list && newest) list.scrollTo({ top: newest.offsetTop - 20, behavior: 'smooth' });
  }, [messages, isThinking, error]);

  // The chat can not wait for an answer after it is gone
  useEffect(() => () => request.current?.abort(), []);

  const getAnswer = async (chat: ChatMessage[]) => {
    const controller = new AbortController();
    request.current = controller;
    setError('');
    setIsThinking(true);
    try {
      const answer = await askAssistant(chat, controller.signal);
      onChange([...chat, { role: 'assistant', text: answer }]);
    } catch (error) {
      if (controller.signal.aborted) return;
      setError((error as Error).message);
    }
    setIsThinking(false);
  };

  const handleSend = (question: string) => {
    if (!question.trim() || isThinking) return;
    const last = messages.at(-1);
    // A question without an answer is replaced by the new one
    const before = last?.role === 'user' ? messages.slice(0, -1) : messages;
    const chat: ChatMessage[] = [...before, { role: 'user', text: question.trim() }];
    onChange(chat);
    setText('');
    inputRef.current?.focus();
    getAnswer(chat);
  };

  const handleNewChat = () => {
    request.current?.abort();
    setIsThinking(false);
    setError('');
    onChange([]);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    // Shift and Enter makes a new line. Some keyboards use Enter to finish a word
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      handleSend(text);
    }
  };

  // After a reload the last question can still wait for its answer
  const canRetry = !isThinking && messages.at(-1)?.role === 'user';

  return (
    <>
      <div className="flex items-center gap-3 bg-forest py-3 pr-3 pl-5 text-white">
        <BagFace className="size-10" thinking={isThinking} />
        <div className="min-w-0 flex-1">
          <DialogTitle className="text-lg leading-6">Ask Kerb</DialogTitle>
          <p className="text-sm text-white/75">AI help with your waste</p>
        </div>
        {messages.length > 0 && (
          <Button
            size="icon"
            variant="ghost"
            aria-label="Start a new chat"
            title="Start a new chat"
            className="hover:bg-white/10 hover:text-white"
            onClick={handleNewChat}
          >
            <RotateCcw aria-hidden />
          </Button>
        )}
        <DialogClose
          render={
            <Button
              size="icon"
              variant="ghost"
              aria-label="Close the chat"
              className="hover:bg-white/10 hover:text-white"
            />
          }
        >
          <X className="size-5" aria-hidden />
        </DialogClose>
      </div>

      <div ref={listRef} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">
        {messages.length === 0 && (
          <div className="flex min-h-full flex-col justify-end">
            <h2 className="text-3xl">What do you want to get rid of?</h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              Describe it, and I tell you where it belongs. Or start with one of these.
            </p>
            <ul className="mt-5 flex flex-col items-start gap-2">
              {examples.map((example) => (
                <li key={example}>
                  <Button variant="secondary" onClick={() => handleSend(example)}>
                    {example}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div role="log" aria-label="Chat" className="space-y-4 text-base leading-7">
          {messages.map((message, index) =>
            message.role === 'user' ? (
              <p
                key={index}
                data-question
                className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-md bg-primary px-4 py-2.5 break-words whitespace-pre-line text-primary-foreground"
              >
                {message.text}
              </p>
            ) : (
              <div
                key={index}
                className="max-w-[92%] animate-in rounded-3xl rounded-bl-md bg-muted px-4 py-3 break-words duration-500 fade-in slide-in-from-bottom-2"
              >
                <AnswerText text={message.text} />
              </div>
            ),
          )}
          {isThinking && (
            <p className="flex items-center gap-3 text-muted-foreground">
              <BagFace className="size-9" thinking />
              One moment
            </p>
          )}
          {canRetry && (
            <div className="rounded-3xl rounded-bl-md border border-destructive/30 bg-destructive/5 px-4 py-3">
              <p role="alert">{error || 'This question has no answer yet.'}</p>
              <Button size="sm" className="mt-3" onClick={() => getAnswer(messages)}>
                Try again
              </Button>
            </div>
          )}
        </div>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleSend(text);
        }}
        className="px-4 pb-4"
      >
        <div className="flex items-end gap-2 rounded-[1.75rem] border bg-card p-1.5 transition-shadow focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/30">
          <textarea
            ref={inputRef}
            rows={1}
            value={text}
            maxLength={maxLength}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about your waste"
            aria-label="Your question"
            className="field-sizing-content max-h-32 min-h-10 flex-1 resize-none bg-transparent py-2 pr-1 pl-3.5 text-base leading-6 outline-none placeholder:text-muted-foreground"
          />
          <Button
            type="submit"
            size="icon"
            aria-label="Send"
            disabled={!text.trim() || isThinking}
          >
            <ArrowUp className="size-5" aria-hidden />
          </Button>
        </div>
        <p className="mt-2.5 text-center text-xs text-muted-foreground">
          {text.length > maxLength - 100
            ? `${maxLength - text.length} characters left`
            : 'Answers come from AI and can be wrong.'}
        </p>
      </form>
    </>
  );
}
