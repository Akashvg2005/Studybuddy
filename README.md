# StudyBuddy

StudyBuddy is an AI study assistant featuring a 3D spatial knowledge map and retrieval-augmented Q&A over your own study notes.

## Features

- **Document Ingestion**: Drag-and-drop or pick `.pdf`, `.md`, and `.txt` files with per-file upload progress. Text is split into ~500-token chunks (50-token overlap), embedded locally with `all-MiniLM-L6-v2`, and persisted to ChromaDB and SQLite under `./data/`.
- **3D Spatial Knowledge Map**: Interactive Three.js 3D view where each chunk is colored by topic cluster (KMeans + UMAP/PCA 3D projection), labeled with its top 3 TF-IDF keywords, and connected to its 3 nearest semantic neighbors. Includes live node search with camera fly-to, cluster legend filtering, and a collapsible source inspector showing passage text and past questions that retrieved it.
- **Grounded Ask Mode**: Retrieval-augmented Q&A over top-k chunks with expandable inline citations, automatic Q&A note saving, and direct jump-to-map links. Works out of the box without an API key by returning ranked retrieved passages directly.
- **Cluster Quiz Mode**: Generates 5-question quizzes per topic cluster (via Anthropic Claude or local template generation when no key is set), grades answers with explanations, and prioritizes the least-reviewed clusters first.
- **Library & Dashboard**: Lists uploaded documents, chunk counts, last studied dates, and quiz scores over time.

- **Authentication & Cloud Firestore**: Optional Firebase Authentication (Email/Password + Continue with Google) and Cloud Firestore per-user database (`users/{uid}/...`) paired with user-scoped ChromaDB vector search (`firebase_web_config.json`, `firestore.rules`, `storage.rules`).
- **Rate Limiting & Memory-Aware Embeddings**: Per-user sliding-window rate limiting on `/api/ask` (`429 Too Many Requests`), configurable upload size limits (`MAX_UPLOAD_MB`), and a hosted `GeminiEmbedder` (`models/gemini-embedding-001` at 384 dims) to avoid loading PyTorch / `all-MiniLM-L6-v2` into host RAM when `GEMINI_API_KEY` is set.

- **Authentication & Cloud Firestore**: Optional Firebase Authentication (Email/Password + Continue with Google) and Cloud Firestore per-user database (`users/{uid}/...`) paired with user-scoped ChromaDB vector search (`firebase_web_config.json`, `firestore.rules`, `storage.rules`).
- **Rate Limiting & Memory-Aware Embeddings**: Per-user sliding-window rate limiting on `/api/ask` (`429 Too Many Requests`), configurable upload size limits (`MAX_UPLOAD_MB`), and a hosted `GeminiEmbedder` (`models/gemini-embedding-001` at 384 dims) to avoid loading PyTorch / `all-MiniLM-L6-v2` into host RAM when `GEMINI_API_KEY` is set.

## Setup

1. Create and activate a virtual environment (Python 3.11+ recommended):

```bash
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS / Linux:
source .venv/bin/activate
```

2. Install dependencies:

```bash
# Cloud / Vercel stateless mode (Gemini API + Firestore):
pip install -r requirements.txt

# Or full local offline mode (adds ChromaDB, all-MiniLM-L6-v2, scikit-learn, UMAP, pytest):
pip install -r requirements-local.txt
```

3. (Optional) Configure an LLM API key for generated answers and quizzes (defaults to Anthropic via `ANTHROPIC_API_KEY`, or supports Google Gemini via `GEMINI_API_KEY`):

```powershell
# Windows PowerShell (Anthropic default)
$env:ANTHROPIC_API_KEY = "sk-ant-..."
# Or use Google Gemini instead:
$env:GEMINI_API_KEY = "AIza..."
```

```bash
# macOS / Linux (Anthropic default)
export ANTHROPIC_API_KEY="sk-ant-..."
# Or use Google Gemini instead:
export GEMINI_API_KEY="AIza..."
```

If neither `ANTHROPIC_API_KEY` nor `GEMINI_API_KEY` is set, StudyBuddy runs in local fallback mode: **Ask** returns the top retrieved note passages directly, and **Quiz** generates template-based questions from your notes.

4. Start the server:

```bash
uvicorn app.main:app --reload
```

Open `http://127.0.0.1:8000` in your browser.

## Usage Walkthrough

1. **Upload Notes**: Click **Upload Notes** in the left sidebar (or in any empty state) and drop a `.pdf`, `.md`, or `.txt` file. Each file displays upload and indexing progress.
2. **Explore the 3D Map**: Orbit and zoom the 3D scene. Use the top-left search box to highlight matching concepts and fly the camera to them, or click any node to inspect its passage and linked questions in the right panel.
3. **Ask Questions**: Switch to **Ask**, enter a question about your material, and inspect the expandable source citations beneath the saved answer.
4. **Take a Quiz**: Switch to **Quiz**, pick a topic cluster (least-reviewed clusters appear at the top), answer the 5 questions, and save your score.
5. **Track Progress**: Open **Library** to review uploaded documents, last studied timestamps, and your quiz score trend chart.

## Running Tests

```bash
pytest
```

## Public Deployment (Vercel or Cloud Run)

StudyBuddy runs **statelessly** when `firebase_web_config.json` and `GEMINI_API_KEY` are configured: documents, chunks, 384-dim embeddings, clusters, notes, and quiz history are persisted per user in Cloud Firestore under `users/{uid}/...` with no local disk state.

### Deploy to Vercel

1. Import your GitHub repository in the Vercel dashboard (uses `vercel.json` + `api/index.py` and slim `requirements.txt`).
2. Add environment variable `GEMINI_API_KEY` (and optionally `ASK_RATE_LIMIT_MAX`, `UPLOAD_RATE_LIMIT_MAX`, `QUIZ_RATE_LIMIT_MAX`, `MAX_UPLOAD_MB`).
3. Copy your deployed Vercel domain (e.g. `your-app.vercel.app`) into **Firebase Console -> Authentication -> Settings -> Authorized domains** so **Continue with Google** works on your live URL.

### Deploy to Google Cloud Run / Render (Docker)

Use the included `Dockerfile` (`PORT=8080`, `EMBEDDING_PROVIDER=gemini`) if you expect very large PDF uploads that take longer than Vercel's serverless timeout.

