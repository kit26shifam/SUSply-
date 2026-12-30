# SUSPLY Backend (FastAPI + SQLAlchemy + PostgreSQL / SQLite)

REST API for the **SUSPLY – Next-Generation Campus Reuse Ecosystem**.

## Quick Start (Local Development)

```bash
cd backend
python -m venv .venv

# Windows (PowerShell)
.venv\Scripts\Activate.ps1
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Open interactive Swagger API docs at: **http://127.0.0.1:8000/docs**

By default, the backend uses a local SQLite database (`susply.db`) and automatically seeds demo users, items, requests, notifications, reports, and sustainability metrics on first startup.

## PostgreSQL / Supabase Setup

1. Create a PostgreSQL database (or Supabase project).
2. Run [`schema.sql`](./schema.sql) (optional; SQLAlchemy also auto-creates tables on startup).
3. Update `DATABASE_URL` in `.env`:
   ```env
   DATABASE_URL=postgresql://postgres:password@localhost:5432/susply
   ```

## Demo Accounts (Seeded Password: `susply123`)

| Email | Role | Major |
| --- | --- | --- |
| `alex.rivera@techuniv.edu` | `student` | Computer Science |
| `priya.sharma@techuniv.edu` | `student` | Biotechnology & Bioengineering |
| `marcus.chen@techuniv.edu` | `student` | Mechanical Engineering |
| `aris.thorne@techuniv.edu` | `admin` | Campus Sustainability Office |

## Key API Endpoints

- `GET  /api/v1/health` — Service health check
- `POST /api/v1/auth/register` — Register with `.edu` email
- `POST /api/v1/auth/login` — Obtain JWT Bearer token
- `GET  /api/v1/auth/me` — Authenticated user profile
- `GET  /api/v1/items` — List/filter/sort items (`q`, `category`, `condition`, `listing_type`, `max_price`, `only_available`, `sort`)
- `POST /api/v1/items` — Create listing *(auth required)*
- `DELETE /api/v1/items/{item_id}` — Delete own listing or admin *(auth required)*
- `POST /api/v1/items/{item_id}/save` — Toggle bookmark *(auth required)*
- `GET  /api/v1/requests?scope=all|incoming|outgoing` — View requests *(auth required)*
- `POST /api/v1/requests` — Submit request & generate 4-digit Handover PIN *(auth required)*
- `PATCH /api/v1/requests/{request_id}/status` — Accept / Reject *(owner or admin)*
- `POST /api/v1/requests/{request_id}/verify` — Verify 4-digit Handover PIN *(owner or admin)*
- `GET  /api/v1/notifications` — List user notifications *(auth required)*
- `PATCH /api/v1/notifications/{notification_id}/read` — Mark notification read *(auth required)*
- `POST /api/v1/reports` — Report a suspicious listing *(auth required)*
- `GET  /api/v1/admin/reports` — List moderation queue *(admin only)*
- `PATCH /api/v1/admin/reports/{report_id}` — Dismiss or remove listing *(admin only)*
- `GET  /api/v1/admin/users` — List platform users *(admin only)*
- `GET  /api/v1/sustainability/metrics` — Platform sustainability metrics (marked `isSampleData: true`)
- `POST /api/v1/ai/analyze-item` — Simulated smart categorization & LCA estimate
- `POST /api/v1/ai/parse-search` — Natural-language query to filter parser
