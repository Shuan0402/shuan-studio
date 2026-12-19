import type { Language } from '../i18n/config';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

/** Keep in sync with MAX_MESSAGE_LENGTH in server/routes/chat.py */
export const MAX_MESSAGE_LENGTH = 1000;

interface ChatResponse {
  content: string;
}

const postChat = (path: string, message: string, locale: Language) =>
  fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, locale }),
  });

const serviceError = (cause: unknown) => {
  console.error('API Error:', cause);
  return new Error('Failed to reach the AI service', { cause });
};

/** Send a chat message and wait for the whole reply; `locale` sets the reply language. */
export const sendChatMessage = async (message: string, locale: Language): Promise<string> => {
  try {
    const response = await postChat('/api/chat', message, locale);
    // fetch only rejects on network errors, so check HTTP status explicitly.
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = (await response.json()) as ChatResponse;
    return data.content;
  } catch (error) {
    throw serviceError(error);
  }
};

interface SseEvent {
  event: string;
  data: string;
}

/** Split complete events off the front of `buffer` (events end with a blank line). */
function takeEvents(buffer: string): { events: SseEvent[]; rest: string } {
  const blocks = buffer.split('\n\n');
  const rest = blocks.pop() ?? '';
  const events = blocks.map((block) => {
    let event = 'message';
    const data: string[] = [];
    for (const line of block.split('\n')) {
      if (line.startsWith('event:')) event = line.slice(6).trim();
      else if (line.startsWith('data:')) data.push(line.slice(5).replace(/^ /, ''));
    }
    return { event, data: data.join('\n') };
  });
  return { events, rest };
}

/**
 * Send a chat message and receive the reply as it is written (Server-Sent Events from
 * /api/chat/stream). `onText` gets each new piece; the full reply is returned at the end.
 * If the server has no streaming route (an older deploy), falls back to /api/chat and
 * passes the whole reply to `onText` at once.
 * Throws if the request fails or the stream breaks off; pieces already passed to `onText` stay valid.
 */
export const streamChatMessage = async (
  message: string,
  locale: Language,
  onText: (text: string) => void,
): Promise<string> => {
  let response: Response;
  try {
    response = await postChat('/api/chat/stream', message, locale);
  } catch (error) {
    throw serviceError(error);
  }

  if (response.status === 404 || response.status === 405) {
    const reply = await sendChatMessage(message, locale);
    onText(reply);
    return reply;
  }
  if (!response.ok || !response.body) {
    throw serviceError(new Error(`HTTP ${response.status}`));
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let reply = '';

  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer = (buffer + decoder.decode(value, { stream: true })).replaceAll('\r\n', '\n');

      const { events, rest } = takeEvents(buffer);
      buffer = rest;
      for (const { event, data } of events) {
        if (event === 'delta') {
          const { text } = JSON.parse(data) as { text: string };
          reply += text;
          onText(text);
        } else if (event === 'done') {
          return reply;
        } else if (event === 'error') {
          throw new Error(`Stream error: ${data}`);
        }
      }
    }
    throw new Error('Stream ended before the reply was complete');
  } catch (error) {
    throw serviceError(error);
  } finally {
    reader.cancel().catch(() => {});
  }
};
