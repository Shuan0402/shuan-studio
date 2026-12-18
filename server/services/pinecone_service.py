import logging
import os

from pinecone import Pinecone
from pinecone_plugins.assistant.models.chat import Message

logger = logging.getLogger(__name__)


class AIServiceError(Exception):
    """Raised when the AI backend cannot produce a reply."""


class PineconeAIService:
    def __init__(self):
        api_key = os.getenv("PINECONE_API_KEY")
        if not api_key:
            raise ValueError("PINECONE_API_KEY is not set in environment variables")

        self.pc = Pinecone(api_key=api_key)
        self.assistant = self.pc.assistant.Assistant(assistant_name="shuan")

    def get_ai_response(self, user_message: str) -> str:
        """Ask the Pinecone Assistant. Blocking call: run it off the event loop."""
        try:
            msg = Message(role="user", content=user_message)
            resp = self.assistant.chat(messages=[msg])
            return resp.message.content
        except Exception as e:
            logger.exception("Pinecone Assistant request failed")
            raise AIServiceError("AI service request failed") from e


ai_service = PineconeAIService()
