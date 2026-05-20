# 🕵️ Unmasking AI's Lies — An AI Detective Game

> Crack murder cases by outsmarting AI suspects — each one a live LLM. Engineer prompts, tune temperature, and inject evidence to expose lies while learning real prompt engineering.

**🎮 Live demo:** https://app-bnmxw13s9p8h.appmedo.com

A mobile-first H5 detective game where every suspect is a real Large Language Model with a hidden persona and alibi. You play a detective and must *engineer your way to a confession* — writing prompts, tuning model parameters, injecting system instructions, and mounting evidence. Every game mechanic maps one-to-one onto a real AI concept, so you learn prompt engineering as a side effect of solving the case.

## ✨ Features

- **AI-driven suspects** — each NPC is a live Gemini instance with a secret system prompt; only one is the killer.
- **Parameter tuning** — *Emotional Pressure* and *Logical Rigor* sliders map directly to the model's `temperature` and `top-P`.
- **System Prompt Injection** — append high-priority directives to a suspect's hidden prompt to break their defenses.
- **RAG Evidence Mounting** — attach discovered documents to the model's context to confront suspects with proof.
- **X-Ray Mode** — inspect the raw `generationConfig` and system-prompt layers behind every reply.
- **Streaming interrogations** — token-by-token replies over Server-Sent Events.
- **Bilingual** (English / 中文), one-handed mobile UX, instant play, local save — no login required.

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, Framer Motion |
| State | Zustand (`persist` → `localStorage`) |
| Backend | Supabase Edge Functions (Deno) — secure streaming AI proxy |
| AI | Google Gemini 2.5 Flash (`streamGenerateContent`, SSE) |
| Streaming | `ky` + `eventsource-parser` |

## 🏗️ Architecture

```
React (Zustand store) ──▶ Supabase Edge Function (Deno proxy)
        ▲                          │
        │  SSE token stream         ▼
        └──────────  Gemini 2.5 Flash (streamGenerateContent)
```

The AI API key never reaches the browser — every model call is proxied through a Supabase Edge Function that handles auth, CORS, and rate limits.

## 🚀 Getting Started

This is a Vite + React app. Set up your environment variables first:

```bash
cp .env.example .env   # then fill in your own values
```

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon (public) key |
| `VITE_APP_ID` | Application identifier |
| `VITE_LOGIN_TYPE` | Login provider |

The production build and lint pipeline run on the [Miaoda](https://medo.dev) platform (`pnpm lint` → `.rules/lint.sh`).

## 📁 Project Structure

```
src/
├── components/   # Game screens (Intro, Investigation, Accusation, ...)
├── store/        # Zustand game store
├── data/         # Case definitions (suspects, evidence, ground truth)
├── lib/          # i18n, SSE streaming, utilities
└── db/           # Supabase client
supabase/
└── functions/    # Edge Function — Gemini streaming proxy
```

## 📄 License

Built for a hackathon. All rights reserved by the author unless stated otherwise.
