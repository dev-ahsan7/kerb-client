import type { ChatMessage } from './types';

const API_URI = process.env.NEXT_PUBLIC_API_URI;
const storageKey = 'kerb-chat';

export const askAssistant = async (messages: ChatMessage[], signal: AbortSignal) => {
  const response = await fetch(`${API_URI}/assistant`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Only the last messages, the server does not need more
    body: JSON.stringify({ messages: messages.slice(-11) }),
    signal,
  }).catch(() => {
    throw new Error('Our server did not answer. Please check your internet and try again.');
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result.answer as string;
};

// The chat stays in this browser tab only, until it is closed
export const getSavedChat = (): ChatMessage[] => {
  try {
    return JSON.parse(sessionStorage.getItem(storageKey) ?? '[]');
  } catch {
    return [];
  }
};

export const saveChat = (messages: ChatMessage[]) => {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(messages));
  } catch {
    // Some browsers block this, then the chat is just not kept
  }
};
