# Optional StoryForge Python API

This FastAPI service is an optional development component. The static browser editor and its
PWA installation do not require Python, a server, an account, or an internet connection after
the application shell has been cached.

## Run locally

From the repository root:

```bash
python -m venv .venv
# Activate the environment, then:
pip install -e ./backend
uvicorn app.main:app --app-dir backend --reload
```

Health check: `GET /health`

Project validation: `POST /projects/validate` with JSON body:

```json
{
  "project": {
    "pages": [
      { "layers": [] }
    ]
  }
}
```

Do not store private project data on a public server without adding authentication, access
controls, transport security, retention rules, and an explicit user consent flow.
