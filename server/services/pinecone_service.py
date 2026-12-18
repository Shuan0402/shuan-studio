import logging
import os

from pinecone import Pinecone
from pinecone_plugins.assistant.models.chat import Message

logger = logging.getLogger(__name__)


# Pinecone Assistant has no per-request system prompt, so the reply language is
# requested in a short instruction sent along with the user's question.
REPLY_LANGUAGE_INSTRUCTIONS = {
    "zh-TW": "請使用繁體中文回答。",
    "en": "Please reply in English.",
}


class AIServiceError(Exception):
    """Raised when the AI backend cannot produce a reply."""


class PineconeAIService:
    def __init__(self):
        api_key = os.getenv("PINECONE_API_KEY")
        if not api_key:
            raise ValueError("PINECONE_API_KEY is not set in environment variables")

        self.pc = Pinecone(api_key=api_key)
        self.assistant = self.pc.assistant.Assistant(assistant_name="shuan")

    def get_ai_response(self, user_message: str, locale: str = "zh-TW") -> str:
        """Ask the Pinecone Assistant, replying in `locale`. Blocking call: run it off the event loop."""
        instruction = REPLY_LANGUAGE_INSTRUCTIONS.get(locale, REPLY_LANGUAGE_INSTRUCTIONS["zh-TW"])
        try:
            msg = Message(role="user", content=f"{user_message}\n\n({instruction})")
            resp = self.assistant.chat(messages=[msg])
            return resp.message.content
        except Exception as e:
            logger.exception("Pinecone Assistant request failed")
            raise AIServiceError("AI service request failed") from e


ai_service = PineconeAIService()
