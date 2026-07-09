# Ruben — EU-first AI Email Assistant

AI email teammate for European service SMEs. Privacy-first, GDPR-first,
draft-only by default: Ruben classifies incoming mail on shared inboxes
(info@, support@, billing@), drafts replies from your knowledge base, and a
human approves every send.

## Architecture

Two hard-separated shells sharing only design tokens and UI primitives:

- **Marketing shell** — `(marketing)` route group: `/`, `/product`,
  `/solutions`, `/integrations`, `/security`, `/pricing`, `/contact`.
- **Auth shell** — `(auth)` route group: `/login`, `/signup`, `/onboarding`.
- **App shell** — `(dashboard)` route group: `/app`, `/app/inbox`,
  `/app/review`, `/app/escalations`, `/app/playbooks`, `/app/knowledge`,
  `/app/integrations`, `/app/analytics`, `/app/settings`.

Unauthenticated visits to `/app/*` redirect to `/login` (middleware cookie
check + authoritative server-side session validation in the dashboard layout).

## Stack

- Next.js (App Router) + React + TypeScript + Tailwind CSS v4
- NextAuth v5 (credentials, JWT sessions)
- Neon Postgres + Drizzle ORM
- Framer Motion, Lenis smooth scroll, custom cursor (marketing shell)

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in DATABASE_URL + AUTH_SECRET
npm run db:push              # create tables in Neon
npm run dev
```

On Vercel, `DATABASE_URL` is injected by the Neon integration; add
`AUTH_SECRET` in project environment variables.

## Database

Schema lives in `src/lib/db/schema.ts` and covers the full MVP data model:
`workspace`, `user`, `mailbox_connection`, `email_thread`, `email_message`,
`classification_result`, `draft`, `draft_feedback`, `knowledge_item`,
`playbook`, `escalation_case`, `activity_event` (append-only audit trail),
and `subscription`.

```bash
npm run db:push       # push schema to the database
npm run db:studio     # inspect data with Drizzle Studio
```

## Current status (Phase 1 complete)

- ✅ Route groups + dual layouts, shared design tokens and primitives
- ✅ Authentication (signup, login, onboarding) with tenant model
- ✅ Protected `/app/*` routing
- ✅ Full dashboard UI for inbox triage, review queue, escalations,
  playbooks, knowledge base, integrations, analytics, settings
  (sample data until mailbox OAuth lands in Phase 2)
- ⏭ Phase 2: Gmail + Microsoft Graph OAuth, sync workers, message ingestion

## Safety posture

- Draft-only mode: nothing is ever sent without human approval.
- Escalation by rule: low confidence, legal/medical/financial sensitivity,
  angry tone, contract language, high-value refunds, personal sensitive data.
- Immutable audit events for every AI and user action.
- Customer content is never used to train public AI models. EU data residency.
