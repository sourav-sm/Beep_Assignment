"""Tiny job feed for freshers. Read data/jobs.json, clean it, and filter it."""
import json
import re
from urllib.parse import urlsplit,urlunsplit,parse_qsl,urlencode

CITY_ALIASES = {"bangalore": "Bengaluru", "gurgaon": "Gurugram", "delhi": "New Delhi", "navi mumbai": "Mumbai"}

def load(path="data/jobs.json"):
    with open(path) as f:
        return json.load(f)

def normalize_city(city):
    if not city:
        return ""
    
    c = city.strip()
    return CITY_ALIASES.get(c.casefold(), c.title())

def min_years(experience):
    """Smallest number of years a post accepts. 'Fresher'/'Internship' = 0."""
    if not experience:
        return ""
    
    e = experience.lower()
    if "fresher" in e or "intern" in e:
        return 0
    nums = re.findall(r"\d+", e)
    return int(nums[0]) if nums else None

def is_fresher(job):
    """A post is for freshers if it accepts 0 or 1 years."""
    y = min_years(job["experience"])
    return y is not None and y <= 1

def normalize_url(url):
    """Remove tracking parameters from URLs"""
    if not url:
        return ""

    parts=urlsplit(url.strip())

    tracking_params={
        "fbclid",
        "gclid",
        "ref",
        "source",
    }

    query = [
        (key, value)
        for key, value in parse_qsl(parts.query)
        if not key.lower().startswith("utm_")
        and key.lower() not in tracking_params
    ]

    return urlunsplit((
        parts.scheme.lower(),
        parts.netloc.lower(),
        parts.path.rstrip("/"),
        urlencode(query),
        ""
    ))

def dedupe(jobs):
    """Remove the same post listed twice (same company + title + city)."""
    seen, seen_urls,out = set(),set(), []
    for j in jobs:
        company=j.get("company","").strip().casefold()
        title=j.get("title","").strip().casefold()
        city=normalize_city(j.get("city","")).casefold()
        
        key=(company,title,city)

        url=normalize_url(j.get("url",""))

        if key in seen or (url and url in seen_urls):
            continue

        seen.add(key)

        if url:
            seen_urls.add(url)

        out.append(j)
    return out

def fresher_feed(jobs):
    return [dict(j, city=normalize_city(j["city"])) for j in dedupe(jobs) if is_fresher(j)]


def search(jobs, city=None, role_contains=None, fresher_only=True):
    """
    Search jobs by city and role.

    Args:
        jobs: List of job dictionaries.
        city: Optional city filter.
        role_contains: Optional substring to search in job title.
        fresher_only: If True, return only fresher-friendly jobs.

    Returns:
        Filtered list of jobs.
    """

    # Step 1: Clean and deduplicate jobs
    if fresher_only:
        results = fresher_feed(jobs)
    else:
        results = [
            dict(j, city=normalize_city(j.get("city", "")))
            for j in dedupe(jobs)
        ]

    # Step 2: Filter by city
    if city:
        normalized_filter_city = normalize_city(city).casefold()

        results = [
            job for job in results
            if normalize_city(job.get("city", "")).casefold()
            == normalized_filter_city
        ]

    # Step 3: Filter by role/title
    if role_contains:
        query = role_contains.strip().casefold()

        results = [
            job for job in results
            if query in job.get("title", "").casefold()
        ]

    return results
