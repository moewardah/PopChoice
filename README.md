# PopChoice

A movie picker built on retrieval-augmented generation (RAG). Answer three questions (your favourite movie, whether you want something new or a classic, and the vibe you're after) and PopChoice finds the closest match in a vector database, then explains why it fits.

## How it works

1. **Seed:** each movie in `src/movies/movies.js` is turned into a document (title, year, synopsis), embedded with **Jina embeddings** and stored in **Supabase** (Postgres + `pgvector`).
2. **Search:** your three answers are combined into one query, embedded the same way and matched with a `match_movies` similarity search (cosine, threshold 0.4).
3. **Generate:** the best match is passed to an LLM through **Groq**, which writes a short, natural recommendation. The model only presents the match; it doesn't pick the movie.

## Tech

React 19 · Vite · Supabase (pgvector) · Jina embeddings · Groq (OpenAI SDK) · LangChain

## Run locally

```bash
npm install
npm run seed   # embed the movie list and insert it into Supabase (run once)
npm run dev
```

Create a `.env` file:

```env
VITE_AI_URL=https://api.groq.com/openai/v1
VITE_AI_KEY=your_groq_key
VITE_AI_MODEL=your_chat_model
VITE_JINA_URL=https://api.jina.ai/v1
VITE_JINA_API_KEY=your_jina_key
VITE_JINA_MODEL=jina-embeddings-v3
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_API_KEY=your_supabase_key
```

Supabase needs a `movies` table with `description` (text) and `embedding` (vector) columns, plus a `match_movies(query_embedding, match_threshold, match_count)` function.

> API keys are used from the browser, so this setup is meant for local use.
