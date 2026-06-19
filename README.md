# CampusQuest

CampusQuest turns university life into an RPG. Students set personal goals (academic, social, health, career), and the app generates personalized quests, tracks XP and character stats, and uses AI to narrate level-ups and boss battles.

## Tech Stack

- [Next.js 15](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS + shadcn/ui components
- [Genkit](https://genkit.dev) with Google Gemini for AI quest generation and story narration

## Prerequisites

- [Node.js](https://nodejs.org) 18.18 or later (LTS recommended)
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root (if not already present) and add your Gemini key:
   ```
   GEMINI_API_KEY=your_key_here
   ```
   If `generativelanguage.googleapis.com` is blocked on your network (e.g. behind the GFW in China), also set a local proxy:
   ```
   HTTPS_PROXY=http://127.0.0.1:7890
   ```
   (adjust the port to match your proxy app — e.g. Clash's default mixed port). Leave this unset if you don't need it.
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:9002](http://localhost:9002) — note this app runs on port **9002**, not the default 3000.

## Other Scripts

| Command | What it does |
|---|---|
| `npm run build` | Production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Lint the codebase |
| `npm run typecheck` | Type-check without emitting files |
| `npm run genkit:dev` | Launch the Genkit developer UI to test AI flows in isolation |

## Project Structure

```
src/
  app/            Pages (App Router): login, onboarding, quests, boss, character, etc.
  ai/flows/       Genkit AI flows: quest generation, boss narration, story progression
  components/     Reusable UI components (shadcn/ui based)
  hooks/          Custom React hooks
  lib/            Shared utilities
```

## Notes

- `src/app/lib/game-state.ts` currently uses mock data for the logged-in user; there's no real auth/database wired up yet.
- Never commit your `.env` file — it's already excluded via `.gitignore`.
