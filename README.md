# AlphaOne — Vue 3 RBAC Portal (Light Theme)

A minimal, production-ready Vue 3 + Vite starter implementing role-based access control, route guards, and a Compliance Knowledge Base.

## Quick start

### Frontend Setup

```bash
# 1) Install frontend dependencies
npm install

# 2) Run frontend dev server
npm run dev

# 3) Open the URL printed (usually http://localhost:5173)
```

### Backend Setup

#### Option 1: PHP Backend (Recommended for Development)

```bash
# 1) Navigate to backend-php directory
cd backend-php

# 2) Start PHP built-in server
php -S localhost:8000 server.php

# 3) Backend will be available at http://localhost:8000
# 4) Test with: curl http://localhost:8000/api/health
```

**Note:** Make sure you have PHP 7.4+ installed. Check with `php -v`

#### Option 2: FastAPI Backend (Python)

```bash
# 1) Install Python dependencies
pip install -r requirements.txt

# 2) Run FastAPI backend server
python backend/run.py

# Or using uvicorn directly:
uvicorn backend.main:app --reload --port 8000

# 3) Backend will be available at http://localhost:8000
# 4) API documentation available at http://localhost:8000/docs
```

#### Option 3: Apache/XAMPP/WAMP

1. Copy the `backend-php` folder to your web server directory (e.g., `htdocs` or `www`)
2. Ensure mod_rewrite is enabled in Apache
3. Access via: `http://localhost/backend-php/api/health`

### Demo Accounts (password: 1234)

- employee — Basic User
- sandrina — Manager (read-only Compliance)
- reginald — Manager
- joao — Admin
- patricia — Compliance Officer
- stephen — Trainer
- dipshi — R&D / Innovation
- leon — R&D / Innovation
- itops — IT Operations

## Tech

### Frontend
- Vue 3 (Composition API)
- Vue Router 4 (hash history for easy localhost)
- TailwindCSS 3
- Vite 5

### Backend
- PHP 7.4+
- RESTful API
- Modular route structure

## Notes

- Manager can open **Compliance** in read-only (Knowledge Base only).
- Compliance Officer/Admin/IT Ops see **Audit & Flags** + **Knowledge Base** tabs.
- Backend API endpoints:
  - `POST /api/login` - User authentication
  - `GET /api/permissions?role={role}` - Get permissions for a role
  - `GET /api/user?id={id}` - Get user by ID
