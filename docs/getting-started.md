# Getting Started — Rare

This guide walks a new developer through standing up the full stack locally: PostgreSQL database, Django REST API, and React client.

---

## Prerequisites

Install the following before you begin:

| Tool | Version | Notes |
|---|---|---|
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | Latest | Runs the PostgreSQL database |
| [Python](https://www.python.org/downloads/) | 3.12 | Use pyenv or the official installer |
| [pipenv](https://pipenv.pypa.io/en/latest/) | Latest | `pip install pipenv` |
| [Node.js](https://nodejs.org/) | 18+ (LTS) | Includes npm |

Verify your installs:

```bash
docker --version
python --version    # should be 3.12.x
pipenv --version
node --version
npm --version
```

---

## 1. Clone the Repository

```bash
git clone <repo-url> rare-project
cd rare-project
```

The project has two sub-directories — each is worked on independently:

```
rare-project/
├── rare-api/      # Django REST API  →  http://localhost:8000
└── rare-client/   # React SPA        →  http://localhost:3000
```

---

## 2. Database Setup

The database runs in Docker. From the `rare-api` directory, start it:

```bash
cd rare-api
docker-compose up -d
```

This starts a **PostgreSQL 16** container with the following credentials (pre-configured — no `.env` required):

| Setting | Value |
|---|---|
| Host | `localhost` |
| Port | `5432` |
| Database | `rare` |
| Username | `rare_user` |
| Password | `rare_password` |

Verify it is running:

```bash
docker ps
# You should see a container named "rare-api-db-1" with status "Up"
```

To stop the database later: `docker-compose down`  
To stop and wipe all data: `docker-compose down -v`

---

## 3. API Setup

From the `rare-api` directory:

### 3a. Install Python dependencies

```bash
pipenv install
```

### 3b. Run database migrations

```bash
pipenv run python manage.py migrate
```

This creates all tables in the `rare` database.

### 3c. Start the API server

```bash
pipenv run python manage.py runserver
```

The API will be available at **http://localhost:8000**.

> **Note:** The VSCode `launch.json` in this repo runs the server on port `8088`. Use the command above (port `8000`) so the React client can reach it — the client has `http://localhost:8000` hardcoded as its API base URL.

---

## 4. Seeding the Database

To populate the database with sample data (users, posts, categories, tags, comments, and reactions):

```bash
pipenv run python manage.py loaddata initial_data
```

This loads the fixture at `rareapi/fixtures/initial_data.json` — 314 records in total.

---

## 5. Client Setup

Open a **second terminal** and navigate to the client directory:

```bash
cd rare-client
npm install
npm start
```

The React app will open at **http://localhost:3000**.

> The API must already be running (step 3) before using the client — all data requests go to `localhost:8000`.

---

## 6. Login Credentials

### Option A — Register a new account (recommended)

Click **Register** on the login page and create your own account. This is the easiest way to get started.

### Option B — Use a seeded account

After loading the fixture (step 4), the following accounts are available. Ask your team lead for the shared development password.

| Username | Role |
|---|---|
| `admin_sarah` | Admin |
| `admin_marcus` | Admin |
| `dev_diana` | User |
| `wanderlust_joe` | User |
| `chef_maya` | User |
| `bookworm_alex` | User |
| `fit_jordan` | User |
| `gamer_priya` | User |
| `eco_oliver` | User |
| `music_luna` | User |
| `startup_raj` | User |
| `photo_emma` | User |

### Option C — Create a Django superuser

For admin panel access (`/admin`), create a superuser directly:

```bash
cd rare-api
pipenv run python manage.py createsuperuser
```

---

## Quick-Start Checklist

```
[ ] Docker Desktop is running
[ ] cd rare-api && docker-compose up -d
[ ] pipenv install
[ ] pipenv run python manage.py migrate
[ ] pipenv run python manage.py loaddata initial_data   (optional)
[ ] pipenv run python manage.py runserver
[ ] cd rare-client && npm install && npm start
[ ] Open http://localhost:3000 and register or log in
```

---

## Running Tests

### Backend

```bash
cd rare-api
pipenv run pytest
```

### Frontend

```bash
cd rare-client
npm test
```

---

## Troubleshooting

**`django.db.OperationalError: could not connect to server`**  
The database container is not running. Run `docker-compose up -d` from `rare-api/`.

**`port 5432 already in use`**  
Another PostgreSQL instance is running locally. Stop it (`brew services stop postgresql` on Mac) or change the host port in `docker-compose.yml`.

**`Module not found` errors in React**  
Run `npm install` from the `rare-client/` directory.

**API requests fail in the browser**  
Confirm the Django server is running on port `8000` (not `8088`). The client's API base URL is hardcoded to `http://localhost:8000` in `src/managers/api.js`.
