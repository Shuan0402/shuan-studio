import type { Language } from '../i18n/config';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

/** Keep in sync with MAX_MESSAGE_LENGTH in server/routes/chat.py */
export const MAX_MESSAGE_LENGTH = 1000;

interface ChatResponse {
  content: string;
}

/** Send a chat message; `locale` tells the server which language the assistant should reply in. */
export const sendChatMessage = async (message: string, locale: Language): Promise<string> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, locale }),
    });

    // fetch only rejects on network errors, so check HTTP status explicitly (axios did this implicitly).
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = (await response.json()) as ChatResponse;
    return data.content;
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Failed to reach the AI service', { cause: error });
  }
};
