# BugRecall – AI Debugging Mentor

> **“BugRecall doesn’t just fix today's bug. It remembers yesterday's debugging experience to help the student solve tomorrow's similar bug.”**

BugRecall is a full-stack, AI-powered debugging mentor crafted specifically for programming students. Rather than acting as a simple code corrector or generic chatbot, BugRecall guides students pedagogically: diagnosing root causes, referencing concepts, searching the student's personal debugging memory, and recalling similar bugs they solved previously.

---

## Architecture & Workflows

### The BugRecall Workflow

```text
              STUDENT
                 │
                 ▼
          Login / Signup
                 │
                 ▼
             Dashboard
                 │
                 ▼
        Debugging Workspace
                 │
           Code + Error
                 │
                 ▼
          ┌─────────────┐
          │ AI Debugger │
          └──────┬──────┘
                 │
                 ▼
          Recall Engine
                 │
        ┌────────┴────────┐
        │                 │
   Similar Bug       No Similar Bug
     Found                │
        │                 │
        └────────┬────────┘
                 ▼
          AI Explanation
                 │
                 ▼
          Suggested Fix
                 │
                 ▼
          Student Solves
                 │
                 ▼
            Save to DB
                 │
                 ▼
            Bug Memory
                 │
                 ▼
          Future Recall 🧠
```

### System Architecture Layers

1. **Layer 1 — Student & Presentation**
   - React 19 + TypeScript + Vite + Tailwind CSS
   - Student Authentication (JWT, bcrypt)
   - Pages: Dashboard, Debug Workspace, Bug Memory, Bug Detail, Progress/Analytics, Profile
2. **Layer 2 — AI Debugger**
   - Pluggable AI Provider (`GeminiProvider` using Google Gemini 2.5 Flash)
   - Structured pedagogical analysis: Error Type, What Happened, Root Cause, Problematic Code, Why This Happened, Suggested Fix, Corrected Code, and Learning Tip
3. **Layer 3 — Bug Memory & Recall Engine**
   - Relational Database (SQLite default / PostgreSQL compatible via SQLAlchemy)
   - Multi-metric weighted similarity engine (error type 40%, language 20%, error message 30%, root cause 10%)
   - Automated linking of historical bugs (`bug_relations`) and session recall auditing (`was_recalled`)

---

## Project Structure

```text
BugRecall/
│
├── frontend/
│   ├── src/
│   │   ├── components/       # BugCard, BugAnalysisPanel, RecallBanner, StatsCard, ProgressBar, etc.
│   │   ├── context/          # AuthContext with persistent session management
│   │   ├── layouts/          # AppLayout (Sidebar, Top navigation)
│   │   ├── lib/              # Typed api.ts client with JWT authorization interceptors
│   │   ├── pages/            # LoginPage, SignupPage, Dashboard, DebugWorkspace, BugMemoryPage, BugDetailPage, ProgressPage, ProfilePage
│   │   ├── types.ts          # TypeScript interfaces for Student, Bug, BugAnalysis, Stats, etc.
│   │   ├── index.css         # Styling variables & dark theme design system
│   │   ├── App.tsx           # React Router v7 routes with ProtectedRoute guards
│   │   └── main.tsx          # Application entrypoint
│   ├── package.json
│   ├── vite.config.ts
│   └── Dockerfile
│
├── backend/
│   ├── app/
│   │   ├── ai/               # AIProvider abstraction + GeminiProvider (Gemini 2.5 Flash)
│   │   ├── auth/             # JWT token issuance, verification & bcrypt password hashing
│   │   ├── database/         # SQLAlchemy engine, session maker, get_db dependency
│   │   ├── models/           # Student, Bug, DebuggingSession, BugRelation, BugSession, Evidence, Hypothesis
│   │   ├── recall/           # Recall Engine with weighted token & Jaccard similarity
│   │   ├── routers/          # auth.py, bugs.py, bug_session.py, evidence.py, hypothesis.py, chat.py
│   │   ├── schemas/          # Pydantic validation schemas
│   │   └── main.py           # FastAPI application entrypoint and middleware
│   ├── seed.py               # Pre-populated demo students and historical bugs
│   ├── requirements.txt      # Python dependencies
│   ├── .env.example          # Environment variables template
│   └── Dockerfile
│
├── docker-compose.yml        # Multi-container setup (Backend, Frontend, PostgreSQL)
├── .env.example              # Root environment template
└── README.md
```

---

## Database Design

### Relational Schema

```text
STUDENTS
├── id (PK, Integer)
├── name (String)
├── email (String, Unique, Indexed)
├── password_hash (String)
└── created_at (DateTime)

BUGS
├── id (PK, Integer)
├── student_id (FK -> STUDENTS.id)
├── language (String)
├── code (Text)
├── error_message (Text)
├── error_type (String)
├── root_cause (Text, Nullable)
├── explanation (Text, Nullable)
├── solution (Text, Nullable)
├── corrected_code (Text, Nullable)
├── learning_tip (Text, Nullable)
├── status (String: 'unsolved' | 'solved')
├── expected_output (Text, Nullable)
├── actual_output (Text, Nullable)
└── created_at (DateTime)

DEBUGGING_SESSIONS
├── id (PK, Integer)
├── student_id (FK -> STUDENTS.id)
├── bug_id (FK -> BUGS.id)
├── started_at (DateTime)
├── completed_at (DateTime, Nullable)
└── was_recalled (Boolean)

BUG_RELATIONS
├── id (PK, Integer)
├── bug_id (FK -> BUGS.id)
├── related_bug_id (FK -> BUGS.id)
└── similarity_score (Float)
```

Each student's bugs and debugging sessions are strictly isolated using their authenticated `student_id`.

---

## How the Recall Engine Works

When a student submits code with an error message:

1. **Preliminary Identification**: The error signature is scanned for known error classes (e.g., `IndexError`, `TypeError`, `NullPointerException`, `segmentation fault`).
2. **History Retrieval**: The engine queries all previous bugs belonging to that specific student.
3. **Similarity Metric Computation**:
   $$\text{Score} = S_{\text{type}} + S_{\text{lang}} + S_{\text{msg}} + S_{\text{cause}}$$
   - **Error Type Match ($40\%$)**: Exact match of the error type adds 40 points.
   - **Language Match ($20\%$)**: Same programming language adds 20 points.
   - **Error Message Token Overlap ($30\%$)**: Tokenized Jaccard similarity over alphanumeric keywords (excluding stop words) scaled to 30 points.
   - **Root Cause & Concept Overlap ($10\%$)**: Tokenized Jaccard similarity comparing message and error terms with prior root cause descriptions scaled to 10 points.
4. **Threshold Evaluation**: Any prior bug scoring $\ge 40.0$ is classified as a similar bug.
5. **Context Augmentation**: If similar bugs exist, the Recall Engine formats the past experiences (language, error type, original root cause, prior learning tip) and feeds them into the AI prompt.
6. **Relation Persistence**: The relationship is saved in `bug_relations` with the calculated similarity score, and the session is logged with `was_recalled = True`.

---

## How the AI Module Works

- **Provider Abstraction**: Defined via `AIProvider` base class in `app/ai/provider.py`, enabling zero-downtime swapping of AI backends (e.g. Gemini, OpenAI, Claude, local Ollama).
- **Gemini Integration**: Built on Google's `gemini-2.5-flash` model with temperature controlled at `0.2` for deterministic and pedagogical output.
- **Pedagogical Prompting**: The model is instructed to avoid just spitting out the solution. It breaks down the response into:
  1. `error_type`
  2. `what_happened`
  3. `root_cause`
  4. `problematic_code`
  5. `why_this_happened`
  6. `suggested_fix`
  7. `corrected_code`
  8. `learning_tip`
- **Memory-Conditioned Guidance**: When the Recall Engine supplies previous bug context, the AI addresses the student directly (e.g., *"Just like in your previous IndexError, list indices start at 0..."*), reinforcing long-term retention.

---

## Setup & Running Instructions

### Prerequisites
- Python 3.10+ (or Python 3.12)
- Node.js 18+ and npm
- A Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/)

---

### Backend Setup

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Create and activate a virtual environment**:
   - On Windows (PowerShell):
     ```powershell
     python -m venv .venv
     .\.venv\Scripts\Activate.ps1
     ```
   - On Linux/macOS:
     ```bash
     python -m venv .venv
     source .venv/bin/activate
     ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**:
   Create a `.env` file in `backend/` with:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   DATABASE_URL=sqlite:///./bugrecall.db
   SECRET_KEY=bugrecall-super-secret-key-change-in-production
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=60
   AI_PROVIDER=gemini
   ```

5. **Seed the database with sample students and bugs**:
   ```bash
   python seed.py
   ```

6. **Start the backend server**:
   ```bash
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```
   Interactive Swagger documentation is available at: `http://127.0.0.1:8000/docs`

---

### Frontend Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the Vite development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

### Running with Docker Compose (Optional)

```bash
# Ensure GEMINI_API_KEY is exported in your environment
docker-compose up --build
```
This runs PostgreSQL, FastAPI, and Vite in interconnected containers.

---

## Demo Credentials

The database seed provides two separate demo student accounts with pre-loaded debugging histories:

| Student Name | Email | Password | Pre-seeded Bugs |
|---|---|---|---|
| **Alice Johnson** | `alice@demo.com` | `demo123` | 7 bugs (Python IndexError, NameError, TypeError, JS TypeError, Java NullPointerException) |
| **Bob Smith** | `bob@demo.com` | `demo123` | 3 bugs (Python ValueError, C Segfault, JS SyntaxError) |

### Demonstration Steps

1. Log in as **Alice Johnson** (`alice@demo.com` / `demo123`).
2. Notice the Dashboard displays her historical statistics (7 bugs solved, most common error: `TypeError`).
3. Click **Debug Workspace**.
4. Enter a Python list index error:
   - **Language**: Python
   - **Code**:
     ```python
     numbers = [1, 2, 3]
     print(numbers[3])
     ```
   - **Error**: `IndexError: list index out of range`
5. Click **🔍 Analyze Bug**.
6. Observe the **Recall Banner**:
   - `🧠 We found a similar bug from your previous debugging history.`
   - Shows Alice's previous `IndexError` on list access.
   - The AI explanation references her past experience.
7. Click **✓ Mark as Solved**.
8. Navigate to **Bug Memory** to search, sort, and inspect previous bugs.
9. Navigate to **Progress** to see error distributions, language breakdowns, and concepts encountered.

---

## Implemented Features

- [x] **Student Authentication Module**: Secure signup, login, JWT issuance, bcrypt password hashing, auth guards, profile management, and per-student data isolation.
- [x] **Student Dashboard**: Stat metric cards (Total Bugs Solved, Sessions, Recalled Bugs, Top Error), recent bug cards, and quick actions.
- [x] **Debugging Workspace**: Programming language selector (Python, JS, TS, Java, C, C++, Rust, Go), code and error inputs, optional expected/actual outputs, and interactive analysis trigger.
- [x] **AI Debugger**: Structured 8-part pedagogical breakdown powered by Google Gemini 2.5 Flash.
- [x] **Bug Memory Persistence**: Persistent database tracking of all submitted bugs, code, causes, solutions, and solved status.
- [x] **Recall Engine**: Weighted similarity engine detecting recurring error patterns, surfacing previous experiences, and conditioning the AI analysis.
- [x] **Bug Memory Page**: Interactive search, language filter, error type filter, date sorting, and bug card grid.
- [x] **Bug Detail View**: Comprehensive view with original code, root cause, suggested fix, corrected code, learning tip, and related bugs.
- [x] **Progress & Analytics**: Visual error distribution bars, programming languages distribution, monthly solved trend chart, and concepts list.
- [x] **Dark Developer Theme**: Minimalist, distraction-free UI with monospace code styling and accessible contrast.
- [x] **Seed Data Generator**: Pre-loaded student accounts with realistic multi-language bugs.

---

## Known Limitations & Future Improvements

### Limitations
- **Syntax Highlighting**: Code blocks are currently styled with monospace font and copy buttons; full Monaco editor embedding can be expanded for in-line linting and breakpoint simulation.
- **Local SQLite Locking**: By default SQLite runs in single-file mode. High concurrent loads should point `DATABASE_URL` to PostgreSQL.

### Future Improvements
- **Vector Embeddings**: Incorporate vector embeddings (e.g. `text-embedding-004` or ChromaDB/pgvector) to complement Jaccard lexical matching for cross-lingual code similarity.
- **In-Browser Code Execution**: Integrate Pyodide / WebAssembly runtimes to allow students to run their fixes directly in the browser.
- **Classroom / Instructor Dashboard**: Enable teachers to view common stumbling blocks across their class cohorts.