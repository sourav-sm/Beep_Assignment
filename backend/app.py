
from datetime import datetime
from pathlib import Path

from fastapi import FastAPI, Query

from jobfeed.feed import load, search

from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(
    title="Job Feed API",
    description="A simple fresher-friendly job search API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://beep-assignment-lime.vercel.app/"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Absolute path to jobs.json
BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "data" / "jobs.json"


def get_posted_date(job):
    """
    Extract the posting date from a job.
    Jobs without a valid date are placed last.
    """

    value = job.get("posted_on")

    if not value:
        return float("-inf")

    try:
        return datetime.fromisoformat(
            str(value).replace("Z", "+00:00")
        ).timestamp()
    except (ValueError, TypeError, OverflowError):
        return float("-inf")

    


@app.get("/")
def home():
    return {
        "message": "Welcome to Job Feed API",
        "docs": "/docs",
        "endpoint": "/jobs"
    }


@app.get("/jobs")
def get_jobs(
    city: str | None = Query(default=None),
    q: str | None = Query(default=None),
    fresher_only: bool = Query(default=True)
):
    # Load jobs from JSON
    jobs = load(str(DATA_PATH))

    # Apply filters
    results = search(
        jobs,
        city=city,
        role_contains=q,
        fresher_only=fresher_only
    )

    # Sort newest first
    results.sort(
        key=get_posted_date,
        reverse=True
    )

    return {
        "total": len(results),
        "filters": {
            "city": city,
            "q": q,
            "fresher_only": fresher_only
        },
        "jobs": results
    }
