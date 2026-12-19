import json
from collections.abc import Iterator
from typing import Literal

from fastapi import APIRouter, HTTPException, status
from fastapi.concurrency import run_in_threadpool
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from services.pinecone_service import AIServiceError, ai_service

# Keep in sync with MAX_MESSAGE_LENGTH in client/src/api/chat.ts
MAX_MESSAGE_LENGTH = 1000

# Keep in sync with SUPPORTED_LANGUAGES in client/src/i18n/config.ts
Locale = Literal["zh-TW", "en"]
DEFAULT_LOCALE: Locale = "zh-TW"

SERVICE_UNAVAILABLE = "AI service is temporarily unavailable"

router = APIRouter()


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=MAX_MESSAGE_LENGTH)
    locale: Locale = DEFAULT_LOCALE


class ChatResponse(BaseModel):
    content: str


def _clean_message(request: ChatRequest) -> str:
    message = request.message.strip()
    if not message:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_CONTENT, detail="Message must not be blank")
    return message


@router.post("/chat", response_model=ChatResponse)
async def chat_with_shuan(request: ChatRequest) -> ChatResponse:
    message = _clean_message(request)

    try:
        # The Pinecone SDK is synchronous; run it in a worker thread so it doesn't block the event loop.
        content = await run_in_threadpool(ai_service.get_ai_response, message, request.locale)
    except AIServiceError:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=SERVICE_UNAVAILABLE)

    return ChatResponse(content=content)


def _sse(event: str, data: dict) -> str:
    # JSON-encode the payload so newlines in the reply can't break the SSE framing.
    return f"event: {event}\ndata: {json.dumps(data, ensure_ascii=False)}\n\n"


@router.post("/chat/stream")
async def stream_chat_with_shuan(request: ChatRequest):
    """Same request as /chat, answered as Server-Sent Events:

    - `event: delta`  data `{"text": "..."}`   a piece of the reply (repeated)
    - `event: done`   data `{}`                the reply is complete
    - `event: error`  data `{"detail": "..."}` the reply broke off; text sent so far is incomplete

    Failures before the first piece of text are returned as a plain 502, like /chat.
    """
    message = _clean_message(request)
    chunks = ai_service.stream_ai_response(message, request.locale)

    # Pull the first piece before answering, so a Pinecone outage is a normal HTTP error
    # instead of a 200 stream that fails straight away. The SDK is blocking: use a worker thread.
    def first_piece() -> str | None:
        return next(chunks, None)

    try:
        first = await run_in_threadpool(first_piece)
    except AIServiceError:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=SERVICE_UNAVAILABLE)

    # A plain (sync) generator: Starlette iterates it in a worker thread, so the blocking SDK is fine here.
    def events() -> Iterator[str]:
        try:
            if first is not None:
                yield _sse("delta", {"text": first})
            for text in chunks:
                yield _sse("delta", {"text": text})
        except AIServiceError:
            yield _sse("error", {"detail": SERVICE_UNAVAILABLE})
            return
        finally:
            chunks.close()  # stop reading from Pinecone if the visitor disconnected
        yield _sse("done", {})

    return StreamingResponse(
        events(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            # Ask proxies not to buffer the stream, so tokens reach the browser as they are produced.
            "X-Accel-Buffering": "no",
        },
    )
