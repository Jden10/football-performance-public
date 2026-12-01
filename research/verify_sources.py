#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Проверка DOI через Crossref (резерв - OpenAlex).

Использование:
    python research/verify_sources.py research/sources.csv
    python research/verify_sources.py --doi 10.1234/abc --doi 10.5678/def

Результат: research/doi_checks.csv, по одной строке на DOI.
Код возврата 1, если хотя бы один DOI не подтверждён.
"""

import argparse
import csv
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

UA = "football-performance-research/1.0 (mailto:research@example.org)"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "doi_checks.csv")
PREFIXES = (
    "https://doi.org/",
    "http://doi.org/",
    "https://dx.doi.org/",
    "http://dx.doi.org/",
    "doi:",
)


def norm_doi(value):
    d = (value or "").strip()
    for prefix in PREFIXES:
        if d.lower().startswith(prefix):
            d = d[len(prefix):]
    return d.strip().rstrip(".").strip()


def get_json(url, timeout=25):
    request = urllib.request.Request(
        url, headers={"User-Agent": UA, "Accept": "application/json"}
    )
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return json.loads(response.read().decode("utf-8", "replace"))


def crossref(doi):
    url = "https://api.crossref.org/works/" + urllib.parse.quote(doi, safe="")
    try:
        message = get_json(url)["message"]
        parts = (message.get("issued") or {}).get("date-parts") or [[None]]
        return {
            "status": "ok",
            "provider": "crossref",
            "title": (message.get("title") or [""])[0],
            "year": parts[0][0],
            "journal": (message.get("container-title") or [""])[0],
            "type": message.get("type", ""),
        }
    except urllib.error.HTTPError as exc:
        status = "not_found" if exc.code == 404 else "http_%d" % exc.code
        return {"status": status, "provider": "crossref"}
    except Exception as exc:  # noqa: BLE001
        return {"status": "error_%s" % type(exc).__name__, "provider": "crossref"}


def openalex(doi):
    url = "https://api.openalex.org/works/doi:" + urllib.parse.quote(doi, safe="")
    try:
        message = get_json(url)
        source = ((message.get("primary_location") or {}).get("source") or {})
        return {
            "status": "ok",
            "provider": "openalex",
            "title": message.get("title") or "",
            "year": message.get("publication_year"),
            "journal": source.get("display_name") or "",
            "type": message.get("type") or "",
        }
    except Exception as exc:  # noqa: BLE001
        return {"status": "error_%s" % type(exc).__name__, "provider": "openalex"}


def read_dois(path):
    dois = []
    with open(path, newline="", encoding="utf-8-sig") as handle:
        reader = csv.DictReader(handle)
        field = None
        for name in reader.fieldnames or []:
            if name.strip().lower() in ("doi", "doi_url"):
                field = name
                break
        if field is None:
            raise SystemExit("В CSV нет колонки doi: %s" % path)
        for row in reader:
            value = norm_doi(row.get(field, ""))
            if value:
                dois.append(value)
    return dois


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("csv", nargs="?", help="CSV с колонкой doi")
    parser.add_argument("--doi", action="append", default=[], help="отдельный DOI")
    args = parser.parse_args()

    dois = [norm_doi(item) for item in args.doi]
    if args.csv:
        dois.extend(read_dois(args.csv))

    seen, unique = set(), []
    for doi in dois:
        key = doi.lower()
        if key not in seen:
            seen.add(key)
            unique.append(doi)

    if not unique:
        raise SystemExit("Нет DOI для проверки")

    rows = []
    for doi in unique:
        result = crossref(doi)
        if result["status"] != "ok":
            alternative = openalex(doi)
            if alternative["status"] == "ok":
                result = alternative
        rows.append(
            {
                "doi": doi,
                "status": result["status"],
                "provider": result.get("provider", ""),
                "year": result.get("year", ""),
                "title": result.get("title", ""),
                "journal": result.get("journal", ""),
                "type": result.get("type", ""),
            }
        )
        print("%-12s %-9s %s" % (result["status"], result.get("year", ""), doi))
        time.sleep(0.2)

    # Накопительный режим: старые результаты сохраняются, новые обновляют записи.
    merged = {}
    if os.path.exists(OUT):
        with open(OUT, newline="", encoding="utf-8-sig") as handle:
            for row in csv.DictReader(handle):
                key = (row.get("doi") or "").strip().lower()
                if key:
                    merged[key] = row
    for row in rows:
        merged[row["doi"].strip().lower()] = row

    with open(OUT, "w", newline="", encoding="utf-8-sig") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=["doi", "status", "provider", "year", "title", "journal", "type"],
        )
        writer.writeheader()
        for key in sorted(merged):
            writer.writerow(merged[key])

    confirmed = sum(1 for row in rows if row["status"] == "ok")
    print("\nИтого в этой проверке: %d из %d подтверждены. Всего в базе: %d. Файл: %s"
          % (confirmed, len(rows), len(merged), OUT))
    return 0 if confirmed == len(rows) else 1


if __name__ == "__main__":
    sys.exit(main())
