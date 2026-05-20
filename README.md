<div align="center">

# Unmasking AI's Lies

**An AI detective game — interrogate LLM-powered suspects to crack the case.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Play_Now-2ea44f?style=flat-square)](https://app-bnmxw13s9p8h.appmedo.com)
&nbsp;
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-bundler-646CFF?style=flat-square&logo=vite&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Edge_Functions-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-2.5_Flash-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)

[Play the game](https://app-bnmxw13s9p8h.appmedo.com)

</div>

---

## Overview

Unmasking AI's Lies is a mobile-first H5 detective game where **every suspect is a real Large Language Model** with a hidden persona and alibi. You play a detective and must *engineer your way to a confession* — writing prompts, tuning model parameters, injecting system instructions, and mounting evidence.

Every game mechanic maps one-to-one onto a real AI concept, so players learn practical prompt engineering as a side effect of solving the case. The slider is not a metaphor — it is the API parameter.

## Features

- **AI-driven suspects** — each NPC is a live Gemini instance with a secret system prompt; only one is the killer.
- **Parameter tuning** — *Emotional Pressure* and *Logical Rigor* sliders map directly to the model's `temperature` and `top-P`.
- **System Prompt Injection** — append high-priority directives to a suspect's hidden prompt to break their defenses.
- **RAG Evidence Mounting** — attach discovered documents to the model's context to confront suspects with proof.
- **X-Ray Mode** — inspect the raw `generationConfig` and system-prompt layers behind every reply.
- **Streaming interrogations** — token-by-token replies over Server-Sent Events.
- **Bilingual** (English / 中文), one-handed mobile UX, instant play, local save — no login required.

## Tech Stack

| Layer      | Technology                                                  |
| ---------- | ----------------------------------------------------------- |
| Frontend   | React 19, TypeScript, Vite, Tailwind CSS, Framer Motion     |
| State      | Zustand (`persist` to `localStorage`)                       |
| Backend    | Supabase Edge Functions (Deno) — secure streaming AI proxy  |
| AI         | Google Gemini 2.5 Flash (`streamGenerateContent`, SSE)      |
| Streaming  | `ky` + `eventsource-parser`                                 |

## Architecture

```
React (Zustand store) ──▶ Supabase Edge Function (Deno proxy)
        ▲                          │
        │  SSE token stream         ▼
        └──────────  Gemini 2.5 Flash (streamGenerateContent)
```

The AI API key never reaches the browser — every model call is proxied through a Supabase Edge Function that handles authentication, CORS, and rate limits.

## Getting Started

This is a Vite + React application. Set up your environment variables first:

```bash
cp .env.example .env   # then fill in your own values
```

| Variable                | Description                  |
| ----------------------- | ---------------------------- |
| `VITE_SUPABASE_URL`     | Supabase project URL         |
| `VITE_SUPABASE_ANON_KEY`| Supabase anon (public) key   |
| `VITE_APP_ID`           | Application identifier       |
| `VITE_LOGIN_TYPE`       | Login provider               |

The production build and lint pipeline run on the [Miaoda](https://medo.dev) platform (`pnpm lint` runs `.rules/lint.sh`).

## Project Structure

```
src/
  components/   Game screens (Intro, Investigation, Accusation, ...)
  store/        Zustand game store
  data/         Case definitions (suspects, evidence, ground truth)
  lib/          i18n, SSE streaming, utilities
  db/           Supabase client
supabase/
  functions/    Edge Function — Gemini streaming proxy
```

## License

Built for a hackathon. All rights reserved by the author unless stated otherwise.
