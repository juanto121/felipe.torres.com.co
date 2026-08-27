# Portfolio backend

Minimal FastAPI service backing the portfolio site.

## Endpoints

| Method | Path           | Purpose                                  |
| ------ | -------------- | ---------------------------------------- |
| GET    | `/health`      | Liveness probe → `{"status": "ok"}`      |
| POST   | `/api/contact` | Record a contact message → `201`         |
| GET    | `/docs`        | Swagger UI / OpenAPI schema              |

`POST /api/contact` body: `{ "name"?: string, "email"?: string, "message": string }`
(`message` is required and non-empty). Messages are logged and kept in memory
only — `app/store.py` is the seam to swap for real persistence.

## Run locally

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

cp .env.example .env          # optional; edit FRONTEND_ORIGIN if the frontend runs elsewhere
uvicorn app.main:app --reload --port 8000
```

- API: http://localhost:8000
- Docs: http://localhost:8000/docs

## Configuration

| Variable          | Default                 | Purpose                                   |
| ----------------- | ----------------------- | ----------------------------------------- |
| `FRONTEND_ORIGIN` | `http://localhost:5173` | Browser origin(s) allowed via CORS        |

## Deployment

Not deployed yet — run locally for now. Backend hosting is a later change.
