# shuan-studio

Personal portfolio website of Ho Ying-Hsuan (何穎宣): a single-page site covering
profile, experience, and projects, plus an AI chat that answers questions about
my background using retrieval-augmented generation (RAG).

**Live site:** https://shuan0402.github.io/shuan-studio/

## Features

- **Home**: profile card, education, contact links, and skill tags
- **Experience**: work, research, competitions, and activities, grouped by category
- **Projects**: auto-playing carousel with image slideshows and demo videos (swipe on mobile)
- **Chat AI**: ask questions about me; answers come from a Pinecone Assistant
  grounded in the documents under [`data/`](data/), in the visitor's language
- **Bilingual**: Traditional Chinese (default) and English, switchable from the navbar

## Languages

The language is chosen in this order: the `?lang=` URL parameter (`?lang=en` or `?lang=zh-TW`),
then the visitor's saved choice from the navbar toggle, then the browser language
(any Chinese variant → `zh-TW`, any English variant → `en`), and finally `zh-TW`.

To edit text:

- UI labels: `client/src/i18n/locales/{zh-TW,en}.ts`
- Profile, experience, and project text: `client/src/data/locales/{zh-TW,en}/`
- Links, images, technologies, and dates: `client/src/data/{profile,experience,projects}.ts`

TypeScript fails the build if a language is missing a key or a project/experience entry.

## Tech stack

| Part | Stack |
| --- | --- |
| Frontend (`client/`) | React 19, TypeScript, Vite 7, Tailwind CSS v4, react-markdown |
| Backend (`server/`) | Python, FastAPI, Pinecone Assistant |
| Hosting | GitHub Pages (frontend), Render (backend) |

## Project structure

```
shuan-studio/
├── client/                   # React frontend
│   ├── public/               # Static assets (profile photo, project images and videos)
│   └── src/
│       ├── api/              # Backend API calls
│       ├── components/
│       │   ├── layout/       # Navbar
│       │   ├── sections/     # One folder per page section (home, experience, projects, chatAI)
│       │   └── ui/           # Shared building blocks (Card, SectionHeading, brand icons)
│       ├── data/             # Site content: language-independent fields + getX(lang) helpers
│       │   └── locales/      # Per-language content text (zh-TW/...), keyed by stable ids
│       ├── hooks/            # Shared React hooks (incl. useProfile/useExperience/useProjects)
│       ├── i18n/             # react-i18next setup, supported languages, UI string dictionaries
│       ├── types/            # Shared TypeScript types
│       └── utils/            # Small helpers (e.g. assetUrl for files in public/)
├── server/                   # FastAPI backend for the chat
│   ├── routes/               # API routes
│   └── services/             # Pinecone Assistant integration
└── data/                     # Knowledge-base documents used by the chat (RAG source)
```

## Getting started

### Frontend

Requires Node.js 20.19 or later.

```bash
cd client
npm install
npm run dev        # http://localhost:5173/shuan-studio/
```

By default the frontend calls the backend at `http://127.0.0.1:8000`.
Set `VITE_API_URL` to use a different backend (the production value is in `client/.env.production`).

### Backend

Requires Python 3.14 and a Pinecone API key with an assistant named `shuan`.
Dependencies in `requirements.txt` are fully pinned; `pinecone` must stay on 8.x
(9+ removed the `pinecone_plugins.assistant` package the service imports).

```bash
cd server
python -m venv studio_venv
studio_venv\Scripts\activate          # macOS/Linux: source studio_venv/bin/activate
pip install -r requirements.txt
```

Create `server/.env`:

```
PINECONE_API_KEY=your-api-key
```

Then start the API:

```bash
python main.py     # http://127.0.0.1:8000
```

| Endpoint | Description |
| --- | --- |
| `GET /` | Health check |
| `POST /api/chat` | Body `{ "message": "...", "locale": "zh-TW" \| "en" }` (`locale` optional, default `zh-TW`), returns `{ "content": "..." }` |

The assistant's persona and rules (reply language, grounding, no phone number) are kept in
[`docs/pinecone-assistant-instructions.md`](docs/pinecone-assistant-instructions.md) and pasted into the Pinecone console.

Errors: `422` for an invalid request (blank or over 1000 characters, unknown `locale`),
`502` when the AI service is unavailable or `PINECONE_API_KEY` is not set.

#### Deploying on Render

| Setting | Value |
| --- | --- |
| Root Directory | `server` |
| Build Command | `pip install -r requirements.txt` |
| Start Command | `uvicorn main:app --host 0.0.0.0 --port $PORT` (or `python main.py`, which reads `PORT`) |
| Environment | `PINECONE_API_KEY`; optionally `PYTHON_VERSION=3.14.3` to pin the Python version |
| Health Check Path | `/` |

## Scripts (in `client/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build to `client/dist` |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |
| `npm run deploy` | Build and publish `client/dist` to GitHub Pages |
