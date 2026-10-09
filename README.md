# Notion Clone: Real-Time Collaborative Docs with AI

A Notion-style document editor where multiple people edit the same page at the same time, see each other's cursors, and use AI to summarize, translate and ask questions about a document.

## Features

- **Real-time collaboration:** multiplayer editing with live cursors, powered by Liveblocks.
- **Block-based editor:** rich text, headings, lists and more with BlockNote.
- **Document management:** create, rename and delete documents. Each document is its own Liveblocks room.
- **Sharing and permissions:** invite users by email, and manage or remove collaborators.
- **AI translate:** summarizes a document and translates the summary using Cloudflare Workers AI (`bart-large-cnn` + `m2m100`).
- **Chat to document:** ask questions about the document's content (OpenAI).
- **Auth:** sign-in and protected routes with Clerk.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui |
| Editor | BlockNote, Liveblocks (Yjs-based multiplayer) |
| Auth | Clerk |
| Database | Firebase Firestore (Admin SDK for server actions) |
| AI service | Cloudflare Worker built with Hono: Workers AI + OpenAI |

## Getting started

```bash
git clone https://github.com/aseel332/notion-clone.git
cd notion-clone
npm install
npm run dev
```

Add a `.env.local` with your Clerk keys, `NEXT_PUBLIC_FIREBASE_*` keys, `NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY`, `LIVEBLOCKS_PRIVATE_KEY` and `NEXT_PUBLIC_BASE_URL` (the URL of your deployed worker). Firebase Admin needs a service account key in the project root.

The AI worker lives in `notion-clone-cloudflare-workers/` and deploys with Wrangler (`npx wrangler deploy`), using an `OPEN_AI_KEY` secret.

## Project structure

```
app/                                  routes: home, /doc/[id], Liveblocks auth endpoint
actions/                              server actions: create/delete docs, invite/remove users
components/                           editor, sidebar, sharing, AI dialogs, live cursors
notion-clone-cloudflare-workers/      Hono worker for translation and chat-to-document
```
