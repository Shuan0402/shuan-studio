import logging
import os
import threading
from collections.abc import Iterator

from pinecone import Pinecone
from pinecone_plugins.assistant.models.chat import Message

logger = logging.getLogger(__name__)

ASSISTANT_NAME = "shuan"

# Pinecone Assistant has no per-request system prompt, so the reply language is
# requested in a short instruction sent along with the user's question.
REPLY_LANGUAGE_INSTRUCTIONS = {
    "zh-TW": "請使用繁體中文回答。",
    "en": "Please reply in English.",
}


class AIServiceError(Exception):
    """Raised when the AI backend cannot produce a reply."""


class PineconeAIService:
    """Connects to Pinecone lazily, on the first chat request.

    Looking up the assistant is a network call; doing it at import time would
    stop the whole server from starting if the key were missing or Pinecone
    were briefly unreachable. Lazily, the server starts and chat requests
    return an error (and are logged) until Pinecone is reachable.
    """

    def __init__(self):
        self._assistant = None
        self._lock = threading.Lock()

    def _get_assistant(self):
        if self._assistant is None:
            with self._lock:
                if self._assistant is None:
                    api_key = os.getenv("PINECONE_API_KEY")
                    if not api_key:
                        raise AIServiceError("PINECONE_API_KEY is not set")
                    pc = Pinecone(api_key=api_key)
                    self._assistant = pc.assistant.Assistant(assistant_name=ASSISTANT_NAME)
        return self._assistant

    @staticmethod
    def _build_message(user_message: str, locale: str) -> Message:
        instruction = REPLY_LANGUAGE_INSTRUCTIONS.get(locale, REPLY_LANGUAGE_INSTRUCTIONS["zh-TW"])
        return Message(role="user", content=f"{user_message}\n\n({instruction})")

    def get_ai_response(self, user_message: str, locale: str = "zh-TW") -> str:
        """Ask the Pinecone Assistant, replying in `locale`. Blocking call: run it off the event loop."""
        try:
            assistant = self._get_assistant()
            resp = assistant.chat(messages=[self._build_message(user_message, locale)])
            return resp.message.content
        except Exception as e:
            logger.exception("Pinecone Assistant request failed")
            if isinstance(e, AIServiceError):
                raise
            raise AIServiceError("AI service request failed") from e

    def stream_ai_response(self, user_message: str, locale: str = "zh-TW") -> Iterator[str]:
        """Yield the reply's text pieces as Pinecone streams them. Blocking iterator: consume it off the event loop.

        Only `content_chunk` events carry text; message_start, citation and message_end are skipped.
        Any failure, before or during the stream, is raised as AIServiceError.
        """
        try:
            assistant = self._get_assistant()
            chunks = assistant.chat(messages=[self._build_message(user_message, locale)], stream=True)
            for chunk in chunks:
                if getattr(chunk, "type", None) != "content_chunk":
                    continue
                text = chunk.delta.content if chunk.delta else None
                if text:
                    yield text
        except Exception as e:
            logger.exception("Pinecone Assistant streaming request failed")
            if isinstance(e, AIServiceError):
                raise
            raise AIServiceError("AI service request failed") from e


ai_service = PineconeAIService()
