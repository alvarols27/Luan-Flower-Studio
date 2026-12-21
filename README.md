# Luan FLower Studio (version 1)
Catalogue, product page, cart and demo orders. React + TypeScript, FastAPI, SQLite.
No real payments are taken.

## Run it (two terminals). Needs Python 3.10+ and Node 20.19+ (or 22.12+)
Terminal 1:

    cd backend
    python -m venv .venv
    source .venv/bin/activate      # Windows: .venv\Scripts\activate
    pip install -r requirements.txt
    fastapi dev main.py

Terminal 2:

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173

## Before selling for real
Payment provider, SUNAT receipts, Libro de Reclamaciones, privacy, delivery rules,
an admin panel, hosting with backups.
