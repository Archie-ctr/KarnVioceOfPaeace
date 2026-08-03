# Radio Karn Voice of Peace 102.5 FM - Database Schema & Seed Data

This file contains the complete database schema and seed data for the Radio Karn broadcasting management system.

## Database Overview

- **17 tables** total across the public schema
- **Row Level Security (RLS)** enabled on all tables
- **22 user accounts** pre-created (one per role, password: `1234`)
- Realistic seed data for all modules

## Tables

| Table | Purpose | Seed Rows |
|-------|---------|-----------|
| departments | Broadcasting departments | 12 |
| employees | Staff members | 15 |
| programs | Radio show definitions | 12 |
| program_schedule | Weekly broadcast schedule | 26 |
| news_articles | Published and draft news | 8 |
| podcasts | Podcast episodes | 6 |
| events | Community events | 6 |
| advertisements | Ad campaigns | 5 |
| donations | Public donations | 5 |
| inventory_items | Studio equipment | 10 |
| settings | Station configuration | 12 |
| audit_logs | Action logs | 5 |
| newsletter_subscribers | Email subscribers | 0 |
| user_profiles | Extended user profiles | 22 |
| news_comments | Article comments | 4 |
| news_article_reactions | Article likes | 0 |
| news_comment_likes | Comment likes | 0 |

## User Accounts (22 roles, password: 1234)

| # | Role | Email | Department |
|---|------|-------|------------|
| 1 | Super Administrator | superadmin@radiokarn.lr | Administration |
| 2 | Station Director / General Manager | director@radiokarn.lr | Administration |
| 3 | Deputy Station Manager | deputy@radiokarn.lr | Administration |
| 4 | Administrator | admin@radiokarn.lr | Administration |
| 5 | News Director | newsdirector@radiokarn.lr | News |
| 6 | News Editor | editor@radiokarn.lr | News |
| 7 | Journalist / Reporter | journalist@radiokarn.lr | News |
| 8 | Program Manager | programs@radiokarn.lr | Programs |
| 9 | Presenter / Host | presenter@radiokarn.lr | Education |
| 10 | Producer | producer@radiokarn.lr | Religion |
| 11 | DJ / Music Coordinator | dj@radiokarn.lr | Entertainment |
| 12 | Engineering Manager | engmanager@radiokarn.lr | Engineering |
| 13 | Broadcast Engineer / Technician | engineer@radiokarn.lr | Engineering |
| 14 | Marketing & Advertising Manager | marketing@radiokarn.lr | Marketing |
| 15 | Finance Manager | finmanager@radiokarn.lr | Finance |
| 16 | Accountant | accountant@radiokarn.lr | Finance |
| 17 | Human Resource Manager | hr@radiokarn.lr | Human Resources |
| 18 | IT Administrator | itadmin@radiokarn.lr | Engineering |
| 19 | Receptionist / Secretary | receptionist@radiokarn.lr | Administration |
| 20 | Librarian / Media Archivist | librarian@radiokarn.lr | Administration |
| 21 | Registered Listener / Member | listener@radiokarn.lr | — |
| 22 | Guest / Public Visitor | guest@radiokarn.lr | — |

## Migration Files

The SQL migrations are in `supabase/migrations/`:

1. `20260803200852_radio_karn_schema.sql` - Core schema (all tables, RLS, seed data)
2. `20260803203236_add_user_profiles_and_video.sql` - User profiles, roles, video support
3. `20260803205920_comments_likes_and_all_user_accounts.sql` - Comments, likes, 22 user accounts

## Running the Migrations

These migrations are applied via the Supabase MCP `apply_migration` tool. If running manually in Supabase SQL Editor, execute them in order.

## Environment Variables

The following are set in `.env`:
- `VITE_SUPABASE_URL` - Supabase project URL
- `VITE_SUPABASE_ANON_KEY` - Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key (server-side only)
- `SUPABASE_DB_URL` - Direct database connection string
