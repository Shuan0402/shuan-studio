# server/main.py
import logging
import os
from pathlib import Path

from dotenv import load_dotenv

# Load server/.env (local development only; on Render, set env vars in the dashboard)
# before importing modules that read environment variables.
env_path = Path(__file__).parent / ".env"
if env_path.exists():
    load_dotenv(dotenv_path=env_path)

import uvicorn  # noqa: E402
from fastapi import FastAPI  # noqa: E402
from fastapi.middleware.cors import CORSMiddleware  # noqa: E402

from routes.chat import router as chat_router  # noqa: E402

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
logger = logging.getLogger(__name__)

if not os.getenv("PINECONE_API_KEY"):
    logger.warning("PINECONE_API_KEY is not set: /api/chat will return 502 until it is configured")

app = FastAPI()


@app.get("/")
def read_root():
    return {"status": "Shuan Studio API is running"}


# For uptime monitors (UptimeRobot, cron-job.org) that ping to keep the free instance awake.
# Deliberately touches nothing else (no Pinecone, no LLM, no database), so it is instant and costs nothing.
# HEAD is accepted too: some monitors send HEAD by default.
@app.api_route("/health", methods=["GET", "HEAD"])
async def health():
    return {"status": "ok"}


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://shuan0402.github.io",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    # The frontend sends no cookies or auth headers, only JSON.
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

app.include_router(chat_router, prefix="/api")

if __name__ == "__main__":
    # Render (and most hosts) provide PORT and need 0.0.0.0; locally default to 127.0.0.1:8000 with reload.
    port = os.getenv("PORT")
    if port:
        uvicorn.run(app, host="0.0.0.0", port=int(port))
    else:
        uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
