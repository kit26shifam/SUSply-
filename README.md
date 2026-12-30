# SUSPLY – Next-Generation Campus Reuse Ecosystem
> **"Don't Waste It. Pass It On."**

Full-stack campus sustainability web application aligned with **UN Sustainable Development Goal 12 – Responsible Consumption and Production**.

## Project Structure

```text
susply/
├── frontend/              # React 18 + TypeScript + Vite + Tailwind CSS
│   ├── src/
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig*.json
│   ├── vite.config.ts
│   └── .env.example
├── backend/               # FastAPI + SQLAlchemy + PostgreSQL / SQLite
│   ├── app/
│   │   ├── main.py        # REST API endpoints & lifecycle seeding
│   │   ├── models.py      # SQLAlchemy ORM models
│   │   ├── schemas.py     # Pydantic request/response schemas
│   │   ├── auth.py        # JWT auth, bcrypt hashing & RBAC guards
│   │   ├── ai_utils.py    # Heuristic AI categorizer & NL search parser
│   │   ├── config.py      # Environment settings
│   │   ├── database.py    # DB engine & session dependency
│   │   └── seed.py        # Initial demo seed data
│   ├── schema.sql         # PostgreSQL / Supabase DDL schema
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .env.example
│   └── README.md
├── docker-compose.yml     # PostgreSQL + FastAPI + Vite dev stack
└── README.md
```

## Quick Start

### 1. Run Frontend (`frontend/`)

```bash
cd frontend
npm install
npm run dev
```

Open **http://127.0.0.1:5173/** in your browser.
*(By default, the frontend also includes a built-in LocalStorage demo mode so you can explore every workflow immediately even without starting the backend.)*

### 2. Run Backend (`backend/`)

```bash
cd backend
python -m venv .venv

# Windows PowerShell
.venv\Scripts\Activate.ps1
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

Interactive API docs: **http://127.0.0.1:8000/docs**

### 3. Run Everything with Docker Compose

```bash
docker compose up --build
```

- Frontend: **http://localhost:5173**
- Backend API: **http://localhost:8000/docs**
- PostgreSQL: **localhost:5432** (`susply` / `postgres`)

## Seeded Demo Accounts

Backend password for all demo accounts: **`susply123`**

- `alex.rivera@techuniv.edu` (`student` – Computer Science)
- `priya.sharma@techuniv.edu` (`student` – Biotechnology & Bioengineering)
- `marcus.chen@techuniv.edu` (`student` – Mechanical Engineering)
- `aris.thorne@techuniv.edu` (`admin` – Campus Sustainability Office)

> **Transparency Notice:** All impact metrics and sustainability statistics included in the seed data are clearly labelled sample/demo figures (`isSampleData: true`), not verified real-world measurements.
