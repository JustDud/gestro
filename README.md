## Gestro Setup

This project bundles a Flask backend (Python 3.10+) and a React/Vite frontend. Use the steps below to get both sides running locally.

### Backend (Python)
1. From the repo root create/activate the provided virtual environment (or any Python 3.10+ venv):
   ```bash
   python3.10 -m venv venv310
   source venv310/bin/activate
   ```
2. Install dependencies from the root level `requirements.txt`:
   ```bash
   pip install -r requirements.txt
   ```

### Frontend (React/Vite)
1. Install Node.js 20.x (Vite 5 currently targets the Node 18/20 LTS line; newer majors like Node 25 can behave unpredictably).
2. Install packages from the `frontend` directory:
   ```bash
   cd frontend
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev        # dev server on http://localhost:5173 by default
   npm run build      # production build
   ```
   You can also run these from the repo root with `npm run dev --prefix frontend`, etc.

### Notes
- `node_modules/` is intentionally ignored. If you ever need to reset the frontend deps, run `rm -rf frontend/node_modules && npm install`.
- If you previously pulled the repo and had `frontend/node_modules` tracked, clean it up by running `git rm -r frontend/node_modules` before reinstalling deps.
