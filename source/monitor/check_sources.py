#!/usr/bin/env python3
"""Daily watch on the source URLs already stored for transactions and people.

A page that answers is not a confirmation. A page that fails is not an unchanged page.
A changed page is not a new transaction and not proof that a person still holds a role.
"""

import csv
import hashlib
import json
import ssl
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
STATE = Path(__file__).resolve().parent / "state.json"
LATEST = Path(__file__).resolve().parent / "latest.json"
LIMIT = 200_000
TIMEOUT = 12

def urls_from(path, *columns):
    found = []
    with path.open(newline="", encoding="utf-8-sig") as handle:
        for row in csv.DictReader(handle):
            key = row.get("master_record_id") or row.get("Person ID") or ""
            for column in columns:
                raw = row.get(column) or ""
                for token in raw.replace(",", " ").split():
                    token = token.strip(").,;\"'")
                    if token.startswith("http"):
                        found.append((token, key, column))
    return found

def collect():
    seen = {}
    pairs = urls_from(ROOT / "master" / "GSI_Research_Master.csv", "primary_source", "independent_source", "claim_evidence_url", "geography_primary_evidence_url", "reassessment_evidence_url")
    pairs += urls_from(ROOT / "people" / "People_Role_Evidence.csv", "Source URL as recorded")
    for url, record, column in pairs:
        item = seen.setdefault(url, {"url": url, "records": [], "columns": []})
        if record and record not in item["records"]:
            item["records"].append(record)
        if column not in item["columns"]:
            item["columns"].append(column)
    return seen

def fetch(url):
    request = Request(url, headers={"User-Agent": "GSI-source-monitor/1.0"})
    context = ssl.create_default_context()
    try:
        with urlopen(request, timeout=TIMEOUT, context=context) as response:
            body = response.read(LIMIT)
            code = getattr(response, "status", 200)
        if not body:
            return {"http": code, "result": "empty", "hash": None}
        digest = hashlib.sha256(body).hexdigest()
        return {"http": code, "result": "answered", "hash": digest}
    except Exception as error:
        return {"http": None, "result": "failed", "hash": None, "error": type(error).__name__}

def main():
    previous = {}
    if STATE.exists():
        previous = {item["url"]: item for item in json.loads(STATE.read_text()).get("sources", [])}
    sources = collect()
    results = []
    with ThreadPoolExecutor(max_workers=16) as pool:
        futures = {pool.submit(fetch, url): url for url in sources}
        for future in as_completed(futures):
            url = futures[future]
            outcome = future.result()
            prior = previous.get(url, {}).get("hash")
            if outcome["result"] == "answered":
                if prior is None:
                    outcome["result"] = "first_observation"
                elif prior == outcome["hash"]:
                    outcome["result"] = "nothing_new"
                else:
                    outcome["result"] = "changed"
            item = {"url": url, "records": sources[url]["records"][:8], "record_count": len(sources[url]["records"]), **outcome}
            results.append(item)
    results.sort(key=lambda item: item["url"])
    counts = {}
    for item in results:
        counts[item["result"]] = counts.get(item["result"], 0) + 1
    payload = {
        "ran_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "urls": len(results),
        "counts": counts,
        "rule": "A failed source is not an unchanged page. A changed page is not a new transaction and does not confirm that a person still holds a role.",
        "sources": results,
    }
    LATEST.write_text(json.dumps(payload, indent=2))
    STATE.write_text(json.dumps({"ran_at": payload["ran_at"], "sources": results}, indent=2))
    print(json.dumps({"ran_at": payload["ran_at"], "urls": len(results), "counts": counts}))

if __name__ == "__main__":
    main()
