# Fresher Job Feed

A lightweight, fresher-friendly job discovery application built as part of the Beep hiring assignment.

The application cleans and filters a fictional dataset of 325 job postings and provides a searchable feed for fresh graduates.

## Features

### Backend
- Load job postings from a JSON dataset.
- Normalize city names and aliases.
- Parse experience ranges correctly to identify fresher-friendly roles.
- Remove duplicate job postings while ignoring case differences and URL tracking parameters.
- Filter jobs by city, role and experience.
- REST API built using FastAPI.
- Return job listings sorted by newest posting date first.

### Frontend
- Mobile-first responsive interface.
- Search jobs by title or role.
- Filter opportunities by city.
- Combine multiple filters.
- Display company, job title, location, experience and posting date.
- Direct application links.
- Loading, error and empty-result states.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Backend | Python, FastAPI |
| Data | JSON |
| Testing | Pytest |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

## Project Structure

```text
Beep_Assignment/
│
├── backend/
│   ├── data/
│   │   └── jobs.json
│   │
│   ├── jobfeed/
│   │   ├── __init__.py
│   │   └── feed.py
│   │
│   ├── tests/
│   │   └── test_feed.py
│   │
│   ├── app.py
│   ├── requirements.txt
│   ├── ISSUE.md
│   └── README.md
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── JobCard.jsx
│   │   │   └── SearchFilters.jsx
│   │   │
│   │   ├── services/
│   │   │   └── jobService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── NOTES.md
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/sourav-sm/Beep_Assignment.git

cd Beep_Assignment
```

### 2. Setup the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

**macOS / Linux**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the tests:

```bash
python3 -m pytest -q
```

Start the FastAPI server:

```bash
python3 -m uvicorn app:app --reload
```

Backend will be available at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Setup the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Frontend will be available at:

```text
http://localhost:5173
```

Build the production version:

```bash
npm run build
```

## API Documentation

### GET /

Returns a welcome message and API information.

### GET /jobs

Returns fresher-friendly job postings.

**Supported query parameters:**

| Parameter | Type | Default | Description |
|---|---|---|---|
| city | String | None | Filter by city |
| q | String | None | Search by job role/title |
| fresher_only | Boolean | true | Filter fresher-friendly jobs |

**Example requests:**

Get all fresher jobs:

```http
GET /jobs
```

Filter by city:

```http
GET /jobs?city=Pune
```

Search by role:

```http
GET /jobs?q=analyst
```

Combine city and role filters:

```http
GET /jobs?city=Pune&q=analyst
```

Include non-fresher jobs:

```http
GET /jobs?fresher_only=false
```

**Example response:**

```json
{
  "total": 1,
  "filters": {
    "city": "Pune",
    "q": "analyst",
    "fresher_only": true
  },
  "jobs": [
    {
      "id": "J001",
      "title": "Data Analyst",
      "company": "Example Company",
      "city": "Pune",
      "experience": "0-1 years",
      "posted_on": "2026-11-22",
      "url": "https://jobs.example.com/1"
    }
  ]
}
```

The response above is illustrative; actual results depend on the dataset.

## Deployment

The application uses separate hosting for the frontend and backend.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |

### Backend Deployment

- Root directory: `backend`
- Build command: `pip install -r requirements.txt`
- Start command:

```bash
uvicorn app:app --host 0.0.0.0 --port $PORT
```

### Frontend Deployment

- Root directory: `Frontend`
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

Configure the following environment variable in Vercel:

```env
VITE_API_URL=https://YOUR-BACKEND-URL
```

Configure the deployed frontend origin in the backend CORS settings.

## Testing

The backend uses Pytest.

Run the test suite:

```bash
cd backend
python3 -m pytest -v
```

The tests cover:
- Case-insensitive city alias normalization.
- Correct minimum experience parsing.
- Case-insensitive duplicate detection and URL tracking parameter handling.

## Known Limitations

- The dataset contains fictional job postings.
- Job application URLs are example URLs and do not represent verified vacancies.
- The application does not include user authentication or saved jobs.
- Job data is loaded from a local JSON file rather than a live recruitment platform.
- The application is intended as a lightweight assignment project, not a production recruitment system.

## AI Assistance

AI tools were used during development, in accordance with the assignment rules.

Areas where AI assistance was used:
- Understanding and debugging the original failing tests.
- Reviewing experience parsing, city normalization and duplicate detection.
- Implementing and reviewing the FastAPI search endpoint.
- Structuring the React frontend into reusable components.
- Troubleshooting development and deployment configuration.

All suggested changes were reviewed and integrated into the project.

### Prompts Used

Representative prompts used during development:

1. "Correct it so that all the test cases passed."
2. "Add search(jobs, city=None, role_contains=None, fresher_only=True) to jobfeed/feed.py and serve it as GET /jobs?city=Pune&q=analyst."
3. "Build one mobile-first page that shows the fresher feed with a city filter and a search box."
4. "Let's build the frontend using React Vite."
5. "Let's make it proper folder and file wise separate it."

## Author

**Sourav Mohanta**

GitHub: https://github.com/sourav-sm

---

*Built as part of the Beep hiring assignment. Pehla Kadam and all job posting data are fictional.*
