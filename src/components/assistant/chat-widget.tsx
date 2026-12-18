'use client';
import { useRef, useState } from 'react';
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { Chat } from '@/components/assistant/chat';
import { BagFace } from '@/components/assistant/bag-face';
import { Dialog, DialogPortal, DialogTrigger } from '@/components/ui/dialog';
import { getSavedChat, saveChat } from '@/lib/assistant';
import type { ChatMessage } from '@/lib/types';

// The round button in the corner and the chat that opens from it
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleOpen = (isOpen: boolean) => {
    // The chat goes on when the customer comes from another page
    if (isOpen) setMessages(getSavedChat());
    setOpen(isOpen);
  };

  const handleChange = (chat: ChatMessage[]) => {
    setMessages(chat);
    saveChat(chat);
  };

  return (
    // Not modal, so the page behind the chat can still be used
    <Dialog open={open} onOpenChange={handleOpen} modal={false} disablePointerDismissal>
      <DialogTrigger
        className={`fixed right-4 bottom-4 z-40 flex h-14 items-center gap-2 rounded-full border border-white/15 bg-forest p-1.5 text-white shadow-lg transition-all duration-500 outline-none hover:bg-primary focus-visible:ring-3 focus-visible:ring-ring sm:right-6 sm:bottom-6 sm:pr-5 ${
          open ? 'pointer-events-none scale-75 opacity-0' : ''
        }`}
      >
        <BagFace className="size-11" />
        <span className="font-medium max-sm:sr-only">Ask Kerb</span>
      </DialogTrigger>

      <DialogPortal>
        <DialogPrimitive.Popup
          initialFocus={inputRef}
          // A link in an answer opens its page, so the chat makes room for it
          onClick={(event) => {
            if ((event.target as HTMLElement).closest('a')) setOpen(false);
          }}
          className="fixed inset-0 z-50 flex origin-bottom-right flex-col overflow-hidden bg-background shadow-2xl ring-1 ring-foreground/10 transition duration-300 ease-out outline-none data-ending-style:translate-y-4 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:scale-95 data-starting-style:opacity-0 sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(42rem,calc(100dvh-3rem))] sm:w-105 sm:rounded-[2rem]"
        >
          <Chat messages={messages} onChange={handleChange} inputRef={inputRef} />
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  );
}
