from typing import Literal

from fastapi import APIRouter, HTTPException, status
from fastapi.concurrency import run_in_threadpool
from pydantic import BaseModel, Field

from services.pinecone_service import AIServiceError, ai_service

# Keep in sync with MAX_MESSAGE_LENGTH in client/src/api/chat.ts
MAX_MESSAGE_LENGTH = 1000

# Keep in sync with SUPPORTED_LANGUAGES in client/src/i18n/config.ts
Locale = Literal["zh-TW", "en"]
DEFAULT_LOCALE: Locale = "zh-TW"

router = APIRouter()


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=MAX_MESSAGE_LENGTH)
    locale: Locale = DEFAULT_LOCALE


class ChatResponse(BaseModel):
    content: str


@router.post("/chat", response_model=ChatResponse)
async def chat_with_shuan(request: ChatRequest) -> ChatResponse:
    message = request.message.strip()
    if not message:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_CONTENT, detail="Message must not be blank")

    try:
        # The Pinecone SDK is synchronous; run it in a worker thread so it doesn't block the event loop.
        content = await run_in_threadpool(ai_service.get_ai_response, message, request.locale)
    except AIServiceError:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="AI service is temporarily unavailable",
        )

    return ChatResponse(content=content)
